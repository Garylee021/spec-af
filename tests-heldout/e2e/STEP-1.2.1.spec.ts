import { test } from '@playwright/test';
import { runBrowserPersistence, type PersistencePlan } from '../runner/runtime';
import { ResourceLedger } from '../runner/heldout_lifecycle';

const plan: PersistencePlan = {"actions":[{"action":"goto","target":{"by":"url","url":"/framework.php#/mod_policy/network_object/index"}},{"action":"click","target":{"by":"css","selector":":is([role=tab], .x-tab-right):visible:has-text(\"\u670d\u52a1\u5668\u8bc6\u522b\")"},"value":null},{"action":"request","api":"API-SERVER-IDENTIFICATION-LIST","method":"GET","path":"/api/v1/namespaces/public/netidentify/identifyservices","headers":{},"body":null}],"checks":[],"setup":[],"observed":{},"expectations":[{"target":"ui @identified-server-address","assertion":["bin","==",["path","visible"],["lit",true]],"locator":{"by":"css","selector":"main .x-grid3-hd-inner:visible:text-is(\"\u670d\u52a1\u5668IP\")"}},{"target":"api API-SERVER-IDENTIFICATION-LIST","assertion":["bin","and",["bin","==",["path","status"],["lit",200]],["bin",">=",["path","body.data.totalItems"],["lit",0]]],"api":"API-SERVER-IDENTIFICATION-LIST"}],"clock":null,"timezone":"Asia/Shanghai","authenticated":true,"browser_required":true,"negative":false,"probes":[],"resources":[],"feature":"FEAT-NAV-OBJECT-001","dependencies":["FEAT-AUTH","FEAT-BACKEND-CORE","FEAT-SHELL"]};
const ledger = new ResourceLedger();
test.afterEach(() => ledger.cleanup());
test.afterAll(() => ledger.cleanup());
test.use({ storageState: process.env.MIRRORSPEC_TEST_STORAGE_STATE });
test.use({ timezoneId: "Asia/Shanghai" });
test("STEP-1.2.1", async ({ page }) => {
  if (plan.authenticated && !process.env.MIRRORSPEC_TEST_STORAGE_STATE) throw new Error('Set MIRRORSPEC_TEST_STORAGE_STATE');
  await runBrowserPersistence(page, plan, process.env.MIRRORSPEC_TEST_BASE_URL, ledger);
});
