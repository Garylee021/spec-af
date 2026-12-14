import { execFile } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { isAbsolute } from 'node:path';
import { promisify } from 'node:util';

const execute = promisify(execFile);

type Resource = {
  id: string;
  feature: string;
  featureDependencies: string[];
  dependencies: string[];
  remove: () => Promise<void>;
};

export function namespace(runId = process.env.MIRRORSPEC_RUN_ID ?? randomBytes(6).toString('hex')): string {
  if (!/^[a-zA-Z0-9]{1,32}$/.test(runId)) throw new Error('Invalid MIRRORSPEC_RUN_ID');
  return `ms_${runId}_${randomBytes(6).toString('hex')}_`;
}

export async function resetEnvironment(hook = process.env.MIRRORSPEC_RESET_HOOK): Promise<void> {
  if (!hook) return;
  if (!isAbsolute(hook)) throw new Error('MIRRORSPEC_RESET_HOOK must be an absolute executable path');
  await execute(hook, [], { timeout: 60_000 });
}

export class ResourceLedger {
  private readonly entries: Resource[] = [];

  add(resource: Resource): void {
    if (this.entries.some(entry => entry.id === resource.id)) {
      throw new Error(`Duplicate resource ${resource.id}`);
    }
    this.entries.push(resource);
  }

  async cleanup(): Promise<void> {
    const pending = [...this.entries];
    const errors: unknown[] = [];
    while (pending.length > 0) {
      const reverseIndex = [...pending].reverse().findIndex(candidate => !pending.some(other =>
        other.dependencies.includes(candidate.id) ||
        other.featureDependencies.includes(candidate.feature)
      ));
      if (reverseIndex === -1) throw new Error('Resource cleanup dependency cycle');
      const [entry] = pending.splice(pending.length - 1 - reverseIndex, 1);
      if (this.entries.some(other => other !== entry &&
          (other.dependencies.includes(entry.id) || other.featureDependencies.includes(entry.feature)))) {
        continue;
      }
      try {
        await entry.remove();
        this.entries.splice(this.entries.indexOf(entry), 1);
      } catch (error) {
        errors.push(error);
      }
    }
    if (errors.length) throw new AggregateError(errors, 'Resource cleanup failed');
  }
}
