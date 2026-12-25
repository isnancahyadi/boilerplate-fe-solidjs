import { expect, test } from "@playwright/test";

test.describe("UI Docs E2E Suite (Dual-Scenario)", () => {
  test.describe("Positive Scenarios (Happy Path)", () => {
    test("[POS-01] halaman overview menampilkan navigasi dan kartu empat komponen", async ({ page }) => {
      const response = await page.goto("/docs/ui");
      expect(response?.status()).toBeLessThan(400);

      await expect(page.getByRole("heading", { level: 1, name: "UI primitives" })).toBeVisible();

      const navigation = page.getByRole("navigation", { name: "UI documentation components" });
      await expect(navigation.getByRole("link")).toHaveCount(5);

      await expect(page.locator('main a[href="/docs/ui/accordion"]')).toBeVisible();
      await expect(page.locator('main a[href="/docs/ui/avatar"]')).toBeVisible();
      await expect(page.locator('main a[href="/docs/ui/checkbox"]')).toBeVisible();
      await expect(page.locator('main a[href="/docs/ui/combobox"]')).toBeVisible();
    });

    test("[POS-02] navigasi katalog berpindah ke halaman komponen yang dipilih", async ({ page }) => {
      await page.goto("/docs/ui");

      await page.getByRole("navigation").getByRole("link", { name: "Combobox", exact: true }).click();

      await expect(page).toHaveURL(/\/docs\/ui\/combobox$/);
      await expect(page.getByRole("heading", { level: 1, name: "Combobox" })).toBeVisible();

      await expect(page.getByRole("columnheader", { name: "Type" })).toBeVisible();
      await expect(page.getByRole("cell", { name: "groupBy", exact: true })).toBeVisible();
    });

    test("[POS-03] halaman combobox dapat mencari dan memilih framework", async ({ page }) => {
      await page.goto("/docs/ui/combobox");

      const combobox = page.getByRole("combobox").first();
      await combobox.fill("Sol");

      const solidOption = page.getByRole("option", { name: "Solid" });
      await expect(solidOption).toBeVisible();
      await solidOption.click();
      await expect(combobox).toHaveValue("Solid");
    });

    test("[POS-04] halaman menggunakan kamus UI Docs bahasa Indonesia saat locale id dipilih", async ({ page }) => {
      await page.goto("/docs/ui");
      await page.evaluate(async (modulePath) => {
        const { Cookies } = await import(modulePath);
        Cookies.set("lang", "id");
      }, "/src/config/cookies.ts");
      await page.reload();

      await expect(page.getByRole("heading", { level: 1, name: "Primitif UI" })).toBeVisible();
      await expect(page.getByRole("navigation", { name: "Navigasi dokumentasi komponen UI" })).toBeVisible();
    });

    test("[POS-05] layout mobile tidak menimbulkan overflow horizontal pada halaman", async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto("/docs/ui");

      const hasHorizontalOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );

      expect(hasHorizontalOverflow).toBe(false);
    });
  });

  test.describe("Negative Scenarios (Unhappy Path & Boundary)", () => {
    test("[NEG-01] pencarian combobox tanpa hasil menampilkan empty state", async ({ page }) => {
      await page.goto("/docs/ui/combobox");

      await page.getByRole("combobox").first().fill("no matching framework");

      await expect(page.locator('[data-part="empty"]:visible')).toHaveText("No matching frameworks.");
    });

    test("[NEG-02] checkbox disabled tidak dapat dipilih", async ({ page }) => {
      await page.goto("/docs/ui/checkbox");

      const disabledCheckbox = page.getByRole("checkbox", { name: "Unavailable option" });
      await expect(disabledCheckbox).toBeDisabled();
      await expect(disabledCheckbox).not.toBeChecked();
    });

    test("[NEG-03] slug komponen tidak dikenal menampilkan pesan dan tautan kembali", async ({ page }) => {
      await page.goto("/docs/ui/unknown-component");

      await expect(page.getByRole("heading", { level: 1, name: "Component not found." })).toBeVisible();
      await expect(page.getByRole("article").getByRole("link", { name: "Overview" })).toBeVisible();
    });
  });
});
