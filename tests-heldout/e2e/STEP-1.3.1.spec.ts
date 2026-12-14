import { test } from '@playwright/test';
import { runBrowserPersistence, type PersistencePlan } from '../runner/runtime';
import { ResourceLedger } from '../runner/heldout_lifecycle';

const plan: PersistencePlan = {"actions":[{"action":"fill","target":{"by":"css","selector":"main input[placeholder=\"\u641c\u7d22\u5173\u952e\u5b57\"]:visible"},"value":""},{"action":"press","target":{"by":"css","selector":"main input[placeholder=\"\u641c\u7d22\u5173\u952e\u5b57\"]:visible"},"value":"Enter"}],"checks":[],"setup":[{"action":"goto","target":{"by":"url","url":"/framework.php#/mod_policy/network_object/index"}},{"action":"fill","target":{"by":"css","selector":"main input[placeholder=\"\u641c\u7d22\u5173\u952e\u5b57\"]:visible"},"value":"MirrorSpecAbsent891"},{"action":"press","target":{"by":"css","selector":"main input[placeholder=\"\u641c\u7d22\u5173\u952e\u5b57\"]:visible"},"value":"Enter"},{"action":"wait","target":{"by":"css","selector":"main .x-grid-empty:visible"},"value":null}],"observed":{"API-NETWORK-OBJECTS-LIST":{"method":"GET","path":"/api/v1/namespaces/public/ipgroups"}},"expectations":[{"target":"ui @network-objects-name","assertion":["bin","==",["path","visible"],["lit",true]],"locator":{"by":"css","selector":"main .x-grid3-hd-inner:visible:text-is(\"\u540d\u79f0\")"}},{"target":"api API-NETWORK-OBJECTS-LIST","assertion":["bin","and",["bin","and",["bin","and",["bin","==",["path","status"],["lit",200]],["bin","==",["path","body.code"],["lit",0]]],["bin",">",["path","body.data.totalItems"],["lit",0]]],["bin",">",["path","body.data.itemLength"],["lit",0]]],"api":"API-NETWORK-OBJECTS-LIST"}],"clock":null,"timezone":"Asia/Shanghai","authenticated":true,"browser_required":true,"negative":false,"probes":[],"resources":[],"feature":"FEAT-NAV-OBJECT-001","dependencies":["FEAT-AUTH","FEAT-BACKEND-CORE","FEAT-SHELL"]};
const ledger = new ResourceLedger();
test.afterEach(() => ledger.cleanup());
test.afterAll(() => ledger.cleanup());
test.use({ storageState: process.env.MIRRORSPEC_TEST_STORAGE_STATE });
test.use({ timezoneId: "Asia/Shanghai" });
test("STEP-1.3.1", async ({ page }) => {
  if (plan.authenticated && !process.env.MIRRORSPEC_TEST_STORAGE_STATE) throw new Error('Set MIRRORSPEC_TEST_STORAGE_STATE');
  await runBrowserPersistence(page, plan, process.env.MIRRORSPEC_TEST_BASE_URL, ledger);
});
