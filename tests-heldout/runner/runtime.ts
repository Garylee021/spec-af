// MirrorSpec runtime for bound acceptance scenarios.
import type { FrameLocator, Locator, Page, Request, Response } from '@playwright/test';
import { measureVisual } from './visual_probe.js';
import { namespace, ResourceLedger } from './heldout_lifecycle';
import { configuredProbes } from './system_state_probe';

type Dict = Record<string, unknown>;
type Expr = unknown[];
type Target = {
  by: string;
  name?: string;
  role?: Parameters<Page['getByRole']>[0];
  selector?: string;
  frame?: string | string[];
  scope_selector?: string;
  exact?: boolean;
  url?: string;
  value?: string;
};
type Action = { action: string; api?: string; target?: Target; value?: unknown; method?: string; path?: string; body?: unknown; headers?: Record<string, string> };
type Check = { target: string; api?: string; path: string; status: number | null; assertion: Expr; headers?: Record<string, string> | null };
type Resource = { id: string; name: string; depends_on?: string[]; feature?: string; featureDependencies?: string[]; cleanup: Endpoint };
type Probe = { id: string; type: string; query: Dict; assertion: Expr };
type Expectation = { target: string; api?: string; locator?: Target; route?: string; assertion: Expr };
type Endpoint = { method: string; path: string; headers?: Record<string, string> };
type VisualPlan = {
  bindings: Record<string, string>;
  expected: Dict;
  ready: Target | null;
  viewport: { width: number; height: number };
};
export type PersistencePlan = {
  actions: Action[];
  checks: Check[];
  clock: string | null;
  timezone?: string | null;
  browser_required?: boolean;
  setup?: Action[];
  expectations?: Expectation[];
  observed?: Record<string, Endpoint>;
  negative?: boolean;
  authenticated?: boolean;
  visual?: VisualPlan;
  probes?: Probe[];
  resources?: Resource[];
  feature?: string;
  dependencies?: string[];
};
type Read = { status: number; body: unknown };
type Transport = (url: string, method: string, body?: unknown, headers?: Record<string, string>) => Promise<Read>;

const record = (value: unknown): Dict =>
  typeof value === 'object' && value !== null && !Array.isArray(value) ? value as Dict : {};

function lookup(value: unknown, path: string): unknown {
  const head = /^[A-Za-z_]\w*/.exec(path);
  if (!head) throw new Error(`Invalid assertion path: ${path}`);
  const keys = [head[0]];
  const parts = /\.([A-Za-z_]\w*)|\[(\*|\d+|'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")\]/gy;
  parts.lastIndex = head[0].length;
  while (parts.lastIndex < path.length) {
    const match = parts.exec(path);
    if (!match) throw new Error(`Invalid assertion path: ${path}`);
    const part = match[1] ?? match[2];
    keys.push(/^['"]/.test(part) ? part.slice(1, -1) : part);
  }
  function walk(current: unknown, index: number): unknown {
    if (index === keys.length) return current;
    if (current === undefined || current === null) return undefined;
    const key = keys[index];
    if (key === '*' && Array.isArray(current)) return current.map(item => walk(item, index + 1));
    return Object.prototype.hasOwnProperty.call(current, key)
      ? walk((current as Dict)[key], index + 1) : undefined;
  }
  return walk(value, 0);
}

function compare(left: unknown, right: unknown): number {
  if (typeof left === 'number' && typeof right === 'number') return left - right;
  if (typeof left === 'string' && typeof right === 'string') return left < right ? -1 : left > right ? 1 : 0;
  return NaN;
}

function contains(value: unknown, wanted: unknown): boolean {
  if (Array.isArray(value)) return value.includes(wanted);
  if (typeof value === 'string') return typeof wanted === 'string' && value.includes(wanted);
  return typeof wanted === 'string' && Object.prototype.hasOwnProperty.call(record(value), wanted);
}

function binary(op: string, left: unknown, right: unknown): unknown {
  switch (op) {
    case '==': return left !== undefined && right !== undefined && left === right;
    case '!=': return left !== undefined && right !== undefined && left !== right;
    case '<': return compare(left, right) < 0;
    case '<=': return compare(left, right) <= 0;
    case '>': return compare(left, right) > 0;
    case '>=': return compare(left, right) >= 0;
    case 'in': return contains(right, left);
    case 'matches': return typeof left === 'string' && new RegExp(String(right)).test(left);
    case '+': return Number(left) + Number(right);
    case '-': return Number(left) - Number(right);
    case '*': return Number(left) * Number(right);
    case '/': return Number(left) / Number(right);
    case '%': return Number(left) % Number(right);
    default: throw new Error(`Unrecognized operator ${op}`);
  }
}

function evaluate(node: Expr, context: Dict): unknown {
  const [type, value, left, right] = node;
  const read = (expr: unknown) => evaluate(expr as Expr, context);
  if (type === 'lit') return value;
  if (type === 'path') return lookup(context, String(value));
  if (type === 'list') return (value as Expr[]).map(read);
  if (type === 'un') return value === '-' ? -Number(read(left)) : !read(left);
  if (type === 'bin') {
    const first = read(left);
    if (value === 'and') return Boolean(first && read(right));
    if (value === 'or') return Boolean(first || read(right));
    return binary(String(value), first, read(right));
  }
  if (type !== 'call') throw new Error(`Unrecognized expression node ${type}`);
  const args = left as Expr[];
  const first = args.length ? read(args[0]) : undefined;
  if (value === 'all' || value === 'any') {
    if (!Array.isArray(first)) return false;
    const test = (item: unknown) => args.length === 1 ? Boolean(item) :
      Boolean(evaluate(args[1], { ...context, ...record(item), item }));
    return value === 'all' ? first.every(test) : first.some(test);
  }
  if (value === 'sorted_by' && Array.isArray(first)) {
    const field = args[1]?.[0] === 'path' ? args[1][1] : args[1] && read(args[1]);
    const descending = args[2]?.[0] === 'path' ? args[2][1] === 'desc' : args[2] && read(args[2]) === 'desc';
    const get = (item: unknown) => field === undefined ? item : lookup(item, String(field));
    return first.every((item, i) => !i || compare(get(first[i - 1]), get(item)) * (descending ? -1 : 1) <= 0);
  }
  const second = args.length > 1 ? read(args[1]) : undefined;
  switch (value) {
    case 'count':
    case 'length':
      return Array.isArray(first) || typeof first === 'string' ? first.length :
        typeof first === 'object' && first !== null ? Object.keys(first).length : undefined;
    case 'exists': return first !== undefined && first !== null;
    case 'contains': return args.length === 1 ? contains(context.body, first) : contains(first, second);
    case 'matches': return args.length === 1 ? binary('matches', context.body, first) : binary('matches', first, second);
    case 'date': {
      if (typeof first === 'string' && /^\d{4}-\d{2}-\d{2}/.test(first)) return first.slice(0, 10);
      const date = new Date(Number(first));
      return Number.isFinite(date.getTime()) ? date.toISOString().slice(0, 10) : undefined;
    }
    case 'now': return new Date(typeof context.clock === 'string' ? context.clock : Date.now()).toISOString();
    case 'abs': return Math.abs(Number(first));
    case 'min': return Math.min(...args.map(arg => Number(read(arg))));
    case 'max': return Math.max(...args.map(arg => Number(read(arg))));
    case 'sum': return Array.isArray(first) ? first.reduce((sum, item) => sum + Number(item), 0) : undefined;
    case 'lower': return String(first).toLowerCase();
    case 'upper': return String(first).toUpperCase();
    case 'trim': return String(first).trim();
    case 'to_number': return Number(first);
    case 'coalesce': return args.map(read).find(item => item !== undefined && item !== null);
    default: throw new Error(`Unrecognized function ${value}`);
  }
}

function testBase(value: string | undefined): URL {
  if (!value) throw new Error('Set MIRRORSPEC_TEST_BASE_URL to the implementation under test');
  const url = new URL(value);
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) {
    throw new Error('MIRRORSPEC_TEST_BASE_URL must be an HTTP(S) URL without credentials');
  }
  return url;
}

function sameOrigin(base: URL, path: string | undefined, context: Dict): string {
  if (!path?.startsWith('/') || path.startsWith('//') || path.includes('\\')) throw new Error('Invalid test path');
  const resolved = path.replace(/\$\{([^{}]+)\}/g, (_, key) => {
    const value = lookup(context, key);
    if (typeof value !== 'string' && typeof value !== 'number') throw new Error(`Unbound path value ${key}`);
    return encodeURIComponent(String(value));
  });
  if (resolved.includes('${')) throw new Error('Invalid path interpolation');
  const url = new URL(resolved, base);
  if (url.origin !== base.origin) throw new Error('Test request must use the configured origin');
  return url.href;
}

function interpolate(value: unknown, context: Dict): unknown {
  if (Array.isArray(value)) return value.map(item => interpolate(item, context));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, interpolate(item, context)]));
  }
  if (typeof value !== 'string') return value;
  return value.replace(/\$\{([A-Za-z_][A-Za-z0-9_.]*)\}/g, (_, path) => {
    const resolved = lookup(context, path);
    if (typeof resolved !== 'string' && typeof resolved !== 'number') throw new Error(`Unbound context value ${path}`);
    return String(resolved);
  });
}

function targetLocator(page: Page, target: Target): Locator {
  let root: Page | FrameLocator | Locator = page;
  const frames = typeof target.frame === 'string' ? [target.frame] : target.frame ?? [];
  for (const selector of frames) root = root.frameLocator(selector);
  if (target.scope_selector) root = root.locator(target.scope_selector);
  const name = target.name ?? target.value;
  const exact = target.exact ?? true;
  if (target.by === 'role' && target.role) return root.getByRole(target.role, { name, exact });
  if (target.by === 'label' && name) return root.getByLabel(name, { exact });
  if (target.by === 'text' && name) return root.getByText(name, { exact });
  if (target.by === 'testid' && name) return root.getByTestId(name);
  if (target.by === 'css' && target.selector) return root.locator(target.selector);
  throw new Error(`Unbound locator ${target.by}`);
}

async function performUi(page: Page, action: Action, base: URL, context: Dict): Promise<void> {
  if (action.action === 'goto') {
    const response = await page.goto(sameOrigin(base, action.target?.url, context));
    if (!response?.ok() || new URL(page.url()).origin !== base.origin) throw new Error('Invalid test navigation');
    return;
  }
  if (!action.target) throw new Error('Missing UI action target');
  const control = targetLocator(page, action.target);
  switch (action.action) {
    case 'click': await control.click(); break;
    case 'fill': await control.fill(String(interpolate(action.value ?? '', context))); break;
    case 'select': await control.selectOption(String(interpolate(action.value ?? '', context))); break;
    case 'press': await control.press(String(interpolate(action.value ?? 'Enter', context))); break;
    case 'check': await control.check(); break;
    case 'uncheck': await control.uncheck(); break;
    case 'wait': await control.waitFor(); break;
    default: throw new Error(`Unsupported UI action ${action.action}`);
  }
}

async function uiScope(page: Page, assertion: Expectation, base: URL, context: Dict): Promise<Dict> {
  if (assertion.route) {
    return { at_route: new URL(page.url()).href === sameOrigin(base, assertion.route, context) };
  }
  const nodes = targetLocator(page, assertion.locator!);
  return nodes.evaluateAll(elements => {
    const text = elements.map(element => element.textContent ?? '').join('\n');
    const first = elements[0];
    const value = first && 'value' in first ? first.value : undefined;
    const fields = first instanceof HTMLElement ? { ...first.dataset } : {};
    if (typeof fields.field === 'string') fields[fields.field] = String(value ?? text);
    return { ...fields, body: text, text, count: elements.length, value, visible: elements.some(element =>
      Boolean(element.getClientRects().length) && getComputedStyle(element).visibility !== 'hidden') };
  });
}

async function run(plan: PersistencePlan, base: URL, transport: Transport, ledger: ResourceLedger, page?: Page): Promise<void> {
  const prefix = namespace();
  const resourceNames = Object.fromEntries((plan.resources ?? []).map(item => [item.id, prefix + item.name]));
  const context: Dict = { clock: plan.clock, write: null, namespace: prefix, resources: resourceNames };
  for (const item of plan.resources ?? []) {
    const endpoint = item.cleanup;
    const url = sameOrigin(base, endpoint.path, context);
    ledger.add({
      id: resourceNames[item.id], feature: item.feature ?? plan.feature!, featureDependencies: item.featureDependencies ?? [],
      dependencies: (item.depends_on ?? []).map(id => resourceNames[id]),
      async remove() {
        const response = await transport(url, endpoint.method, undefined, endpoint.headers);
        if (response.status !== 404 && (response.status < 200 || response.status >= 300)) {
          throw new Error(`Cleanup ${item.id}: HTTP ${response.status}`);
        }
      },
    });
  }
  const responses = new Map<string, Promise<Read>[]>();
  const recordResponse = (api: string, response: Promise<Read>) => {
    // Handle detached responses without an unhandled rejection before assertions run.
    void response.catch(() => {});
    const previous = responses.get(api) ?? [];
    previous.push(response);
    responses.set(api, previous);
  };
  const perform = async (action: Action, setup = false) => {
    if (action.action !== 'request') {
      if (!page) throw new Error('Browser required');
      await performUi(page, action, base, context);
      return;
    }
    const method = action.method ?? 'GET';
    const url = sameOrigin(base, action.path, context);
    const response = await transport(url, method, interpolate(action.body, context), action.headers);
    const expectedFailure = plan.negative && !setup &&
      plan.expectations?.some(check => check.api === action.api);
    if (!expectedFailure && (response.status < 200 || response.status >= 300)) {
      throw new Error(`Setup/action HTTP ${response.status}`);
    }
    if (action.api && !setup) recordResponse(action.api, Promise.resolve(response));
    context.response = response;
    if (method !== 'GET') context.write = response;
  };
  for (const action of plan.setup ?? []) await perform(action, true);
  const endpoints = Object.entries(plan.observed ?? {}).map(([id, endpoint]) => {
    const path = new URL(sameOrigin(base, endpoint.path.replace(/\{[A-Za-z_][A-Za-z0-9_]*\}/g, '__parameter__'), context));
    const segments = path.pathname.split('/');
    return { id, method: endpoint.method, path, segments };
  });
  const requests = new Map<Request, string[]>();
  const collectRequest = (request: Request) => {
    const url = new URL(request.url());
    const segments = url.pathname.split('/');
    const ids = endpoints.filter(endpoint => request.method() === endpoint.method &&
      url.origin === endpoint.path.origin && segments.length === endpoint.segments.length &&
      endpoint.segments.every((segment, index) => segment === '__parameter__' ? segments[index] : segment === segments[index]) &&
      (!endpoint.path.search || url.search === endpoint.path.search)).map(endpoint => endpoint.id);
    if (ids.length) requests.set(request, ids);
  };
  const collectResponse = (response: Response) => {
    const request = response.request();
    const ids = requests.get(request);
    if (!ids) return;
    const status = response.status();
    const read = status >= 300 && status < 400
      ? Promise.resolve({ status, body: null })
      : response.text().then(text => ({ status, body: parseBody(text) }));
    for (const id of ids) recordResponse(id, read);
    requests.delete(request);
  };
  if (endpoints.length) {
    page?.on('request', collectRequest);
    page?.on('response', collectResponse);
  }
  try {
    for (const action of plan.actions) await perform(action);
    for (const check of plan.checks) {
      const response = await transport(sameOrigin(base, check.path, context), 'GET', undefined, check.headers ?? undefined);
      if (check.api) recordResponse(check.api, Promise.resolve(response));
      context.readback = response;
      const statusOk = check.status === null ? response.status >= 200 && response.status < 300
        : response.status === check.status;
      if (!statusOk) throw new Error(`Readback ${check.target}: HTTP ${response.status}`);
      if (evaluate(check.assertion, { ...record(response.body), ...context, ...response }) !== true) {
        throw new Error(`Persistence failed: ${check.target}`);
      }
    }
    for (const check of plan.probes ?? []) {
      const result = await (await configuredProbes()).read(check.type, record(interpolate(check.query, context)));
      if (!result.available) throw new Error(`System-state probe ${check.id} unavailable: ${result.reason}`);
      if (evaluate(check.assertion, { ...context, state: result.state }) !== true) {
        throw new Error(`System-state assertion failed: ${check.id}`);
      }
    }
    // Observe terminal UI first, then inspect the corresponding network activity.
    const assertions = plan.expectations ?? [];
    for (const check of [...assertions.filter(item => !item.api), ...assertions.filter(item => item.api)]) {
      const deadline = performance.now() + 3000;
      while (true) {
        const reads = check.api ? responses.get(check.api) ?? [] : [];
        const last = await reads.at(-1);
        const scope = check.api
          ? { ...record(last?.body), ...context, ...last, count: reads.length }
          : { ...context, ...await uiScope(page!, check, base, context) };
        if (evaluate(check.assertion, scope) === true) break;
        if (!page || performance.now() >= deadline) throw new Error(`Expectation failed: ${check.target}`);
        await new Promise(resolve => setTimeout(resolve, 50));
      }
    }
  } finally {
    page?.off('request', collectRequest);
    page?.off('response', collectResponse);
  }
}

function parseBody(body: string): unknown {
  try { return JSON.parse(body); } catch { return body; }
}

async function runVisual(page: Page, plan: VisualPlan): Promise<void> {
  if (plan.ready) await targetLocator(page, plan.ready).first().waitFor({ state: 'visible' });
  await page.evaluate(() => Promise.race([
    document.fonts.ready.then(() => undefined),
    new Promise<void>(resolve => setTimeout(resolve, 2000)),
  ]));
  const deadline = performance.now() + 3000;
  const { bindings, expected } = plan;
  while (true) {
    const { errors } = await page.evaluate(measureVisual, { bindings, expected });
    if (!errors.length) break;
    if (performance.now() >= deadline) throw new Error(`Visual acceptance failed:\n- ${errors.join('\n- ')}`);
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  if (record(expected.login_controls).agreement_label) {
    const agreement = page.locator(bindings.login_agreement).first();
    const selector = 'input[type="checkbox"],[role="checkbox"]';
    const checkbox = await agreement.evaluate((element, checkboxSelector) => element.matches(checkboxSelector), selector)
      ? agreement : agreement.locator(selector).first();
    const initial = await checkbox.isChecked();
    await checkbox.click();
    if (await checkbox.isChecked() === initial) throw new Error('Login agreement checkbox does not toggle');
    await checkbox.click();
    if (await checkbox.isChecked() !== initial) throw new Error('Login agreement checkbox does not restore its initial state');
  }
}

export async function runBrowserPersistence(page: Page, plan: PersistencePlan, baseUrl?: string, ledger = new ResourceLedger()): Promise<void> {
  const base = testBase(baseUrl);
  if (plan.clock) await page.clock.setFixedTime(new Date(plan.clock));
  if (plan.visual) await page.setViewportSize(plan.visual.viewport);
  await run(plan, base, async (url, method, body, headers) => {
    const response = await page.request.fetch(url, { method, headers, maxRedirects: 0,
      ...(body === null || body === undefined ? {} : { data: body }) });
    try {
      return { status: response.status(), body: parseBody(await response.text()) };
    } finally {
      await response.dispose();
    }
  }, ledger, page);
  if (plan.visual) await runVisual(page, plan.visual);
}

export async function runApiPersistence(plan: PersistencePlan, baseUrl?: string, ledger = new ResourceLedger()): Promise<void> {
  const base = testBase(baseUrl);
  await run(plan, base, async (url, method, body, headers) => {
    const requestHeaders = new Headers(headers);
    const hasBody = body !== null && body !== undefined;
    if (hasBody && !requestHeaders.has('Content-Type')) requestHeaders.set('Content-Type', 'application/json');
    const response = await fetch(url, { method, headers: requestHeaders, redirect: 'manual',
      body: hasBody ? JSON.stringify(body) : undefined });
    return { status: response.status, body: parseBody(await response.text()) };
  }, ledger);
}
