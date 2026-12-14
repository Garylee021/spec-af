import { test } from '@playwright/test';
import { runBrowserPersistence, type PersistencePlan } from '../runner/runtime';
import { ResourceLedger } from '../runner/heldout_lifecycle';

const plan: PersistencePlan = {"actions":[{"action":"goto","target":{"by":"url","url":"/login.php"}}],"checks":[],"clock":null,"timezone":"Asia/Shanghai","browser_required":true,"authenticated":false,"visual":{"bindings":{"header_nav":"header [role=menuitem]","sidebar":"aside","content":"main","login_username":"input[name=user]","login_submit":"button.uedc-ppkg-login_product-submit","right_panel":".uedc-ppkg-login_logbox","login_center":".uedc-ppkg-login_logbox-inner-table","login_title":".uedc-ppkg-login_product-name","login_version":".uedc-ppkg-login_product-version-text","login_form":"form.uedc-ppkg-login_product-form","login_agreement":"input[type=checkbox]"},"expected":{"login_controls":{"submit_label":"\u7acb\u5373\u767b\u5f55","agreement_label":"\u6211\u5df2\u9605\u8bfb\u5e76\u540c\u610f"},"login_slots":{"title":true,"version":true,"form":true}},"ready":null,"viewport":{"width":1440,"height":900}}};
const ledger = new ResourceLedger();
test.afterEach(() => ledger.cleanup());
test.afterAll(() => ledger.cleanup());

test.use({ timezoneId: "Asia/Shanghai" });
test("FRAMEWORK-VISUAL-FRAMEWORK-ROUTE-LOGIN-1440x900", async ({ page }) => {
  if (plan.authenticated && !process.env.MIRRORSPEC_TEST_STORAGE_STATE) throw new Error('Set MIRRORSPEC_TEST_STORAGE_STATE');
  await runBrowserPersistence(page, plan, process.env.MIRRORSPEC_TEST_BASE_URL, ledger);
});
