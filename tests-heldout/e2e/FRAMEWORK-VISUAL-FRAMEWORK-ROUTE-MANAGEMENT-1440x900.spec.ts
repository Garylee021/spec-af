import { test } from '@playwright/test';
import { runBrowserPersistence, type PersistencePlan } from '../runner/runtime';
import { ResourceLedger } from '../runner/heldout_lifecycle';

const plan: PersistencePlan = {"actions":[{"action":"goto","target":{"by":"url","url":"/framework.php"}}],"checks":[],"clock":null,"timezone":"Asia/Shanghai","browser_required":true,"authenticated":true,"visual":{"bindings":{"header_nav":"header [role=menuitem]","sidebar":"aside","content":"main","login_username":"input[name=user]","login_submit":"button.uedc-ppkg-login_product-submit","right_panel":".uedc-ppkg-login_logbox","login_center":".uedc-ppkg-login_logbox-inner-table","login_title":".uedc-ppkg-login_product-name","login_version":".uedc-ppkg-login_product-version-text","login_form":"form.uedc-ppkg-login_product-form","login_agreement":"input[type=checkbox]"},"expected":{"layout_mode":"app_shell","density":{"header_height":64,"sidebar_width":224}},"ready":null,"viewport":{"width":1440,"height":900}}};
const ledger = new ResourceLedger();
test.afterEach(() => ledger.cleanup());
test.afterAll(() => ledger.cleanup());
test.use({ storageState: process.env.MIRRORSPEC_TEST_STORAGE_STATE });
test.use({ timezoneId: "Asia/Shanghai" });
test("FRAMEWORK-VISUAL-FRAMEWORK-ROUTE-MANAGEMENT-1440x900", async ({ page }) => {
  if (plan.authenticated && !process.env.MIRRORSPEC_TEST_STORAGE_STATE) throw new Error('Set MIRRORSPEC_TEST_STORAGE_STATE');
  await runBrowserPersistence(page, plan, process.env.MIRRORSPEC_TEST_BASE_URL, ledger);
});
