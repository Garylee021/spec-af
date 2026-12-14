import { spawn } from 'node:child_process';
import { isAbsolute } from 'node:path';

export type ProbeResult =
  | { available: false; reason: string }
  | { available: true; state: unknown };

export interface SystemStateProbe {
  read(query: Record<string, unknown>): Promise<ProbeResult>;
}

export class NoopProbe implements SystemStateProbe {
  async read(): Promise<ProbeResult> {
    return { available: false, reason: 'No system-state adapter is configured' };
  }
}

export class VyOSConfigProbe implements SystemStateProbe {
  async read(): Promise<ProbeResult> {
    return { available: false, reason: 'Connect a read-only configuration-tree adapter for this environment' };
  }
}

export class CommandProbe implements SystemStateProbe {
  async read(query: Record<string, unknown>): Promise<ProbeResult> {
    if (process.env.MIRRORSPEC_ALLOW_COMMAND_PROBE !== '1') {
      return { available: false, reason: 'Command probe execution is disabled' };
    }
    const commands = JSON.parse(process.env.MIRRORSPEC_PROBE_COMMANDS ?? '{}') as Record<string, unknown>;
    const { command, ...parameters } = query;
    const argv = typeof command === 'string' && Object.hasOwn(commands, command) ? commands[command] : null;
    if (!Array.isArray(argv) || !argv.every(value => typeof value === 'string') || !isAbsolute(argv[0] ?? '')) {
      return { available: false, reason: 'The command alias is not configured' };
    }
    const [program, ...args] = argv as string[];
    const state = await new Promise<unknown>((resolve, reject) => {
      const child = spawn(program, args, { shell: false, timeout: 10_000, stdio: ['pipe', 'pipe', 'ignore'] });
      const chunks: Buffer[] = [];
      let size = 0;
      child.stdout.on('data', (chunk: Buffer) => {
        size += chunk.length;
        if (size > 1024 * 1024) {
          child.kill();
          reject(new Error('Command probe output limit exceeded'));
        } else {
          chunks.push(chunk);
        }
      });
      child.on('error', reject);
      child.stdin.on('error', reject);
      child.on('close', code => {
        if (code !== 0) {
          reject(new Error(`Command probe exited with status ${code}`));
          return;
        }
        try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8'))); }
        catch { reject(new Error('Command probe output must be JSON')); }
      });
      child.stdin.end(JSON.stringify(parameters));
    });
    return { available: true, state };
  }
}

export class ProbeRegistry {
  private readonly adapters = new Map<string, SystemStateProbe>([
    ['noop', new NoopProbe()], ['command', new CommandProbe()], ['vyos', new VyOSConfigProbe()],
  ]);

  register(type: string, adapter: SystemStateProbe): void {
    this.adapters.set(type, adapter);
  }

  async read(type: string, query: Record<string, unknown>): Promise<ProbeResult> {
    return (this.adapters.get(type) ?? this.adapters.get('noop')!).read(query);
  }
}

export const systemStateProbes = new ProbeRegistry();

let configured: Promise<void> | undefined;
export async function configuredProbes(): Promise<ProbeRegistry> {
  configured ??= (async () => {
    const modulePath = process.env.MIRRORSPEC_PROBE_MODULE;
    if (!modulePath) return;
    if (!isAbsolute(modulePath)) throw new Error('MIRRORSPEC_PROBE_MODULE must be an absolute module path');
    const { pathToFileURL } = await import('node:url');
    const { registerProbes } = await import(pathToFileURL(modulePath).href);
    await registerProbes(systemStateProbes);
  })();
  await configured;
  return systemStateProbes;
}
