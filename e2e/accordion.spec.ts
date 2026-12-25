import { expect, test } from "@playwright/test";

test.describe("Accordion Component E2E Suite (Dual-Scenario)", () => {
  test.describe("Positive Scenarios (Happy Path)", () => {
    test("[POS-01] halaman /docs/ui termuat, accordion terlihat, dan konten belum ada sebelum dibuka (lazyMount)", async ({
      page,
    }) => {
      const response = await page.goto("/docs/ui/accordion");
      expect(response?.status()).toBeLessThan(400);

      const verticalRoot = page.locator('[data-part="root"][data-scope="accordion"][data-orientation="vertical"]');
      const firstTrigger = verticalRoot.getByRole("button", { name: "What is Ark UI?" });
      await expect(firstTrigger).toBeVisible();

      await expect(verticalRoot.locator('[data-part="item-content"]')).toHaveCount(0);
      await expect(page.getByRole("cell", { name: "classes", exact: true })).toBeVisible();
    });

    test("[POS-02] klik dua trigger harus membuka kedua konten bersamaan (mode multiple)", async ({ page }) => {
      await page.goto("/docs/ui/accordion");

      const verticalRoot = page.locator('[data-part="root"][data-scope="accordion"][data-orientation="vertical"]');
      const firstTrigger = verticalRoot.getByRole("button", { name: "What is Ark UI?" });
      const secondTrigger = verticalRoot.getByRole("button", { name: "How do I get started?" });

      await firstTrigger.click();
      const firstContent = page.locator('[data-part="item-content"]').filter({
        hasText: "A headless component library",
      });
      await expect(firstContent).toBeVisible();

      await secondTrigger.click();
      const secondContent = page.locator('[data-part="item-content"]').filter({
        hasText: "Import a component from this project",
      });
      await expect(secondContent).toBeVisible();
      await expect(firstContent).toBeVisible();

      await expect(firstTrigger).toHaveAttribute("aria-expanded", "true");
      await expect(secondTrigger).toHaveAttribute("aria-expanded", "true");
    });

    test("[POS-03] accordion dengan orientasi horizontal harus membuka kontennya saat trigger diklik", async ({
      page,
    }) => {
      await page.goto("/docs/ui/accordion");

      const horizontalRoot = page.locator('[data-part="root"][data-scope="accordion"][data-orientation="horizontal"]');
      await expect(horizontalRoot).toHaveCount(1);

      const firstTrigger = horizontalRoot.locator('[data-part="item-trigger"]').first();
      await firstTrigger.click();

      const firstContent = horizontalRoot.locator('[data-part="item-content"]').filter({
        hasText: "A headless component library",
      });
      await expect(firstContent).toBeVisible();
      await expect(firstTrigger).toHaveAttribute("aria-expanded", "true");
    });
  });

  test.describe("Negative Scenarios (Unhappy Path & Boundary)", () => {
    test("[NEG-01] klik trigger yang sudah terbuka harus menutup kontennya kembali", async ({ page }) => {
      await page.goto("/docs/ui/accordion");

      const verticalRoot = page.locator('[data-part="root"][data-scope="accordion"][data-orientation="vertical"]');
      const firstTrigger = verticalRoot.getByRole("button", { name: "What is Ark UI?" });
      const firstContent = verticalRoot.locator('[data-part="item-content"]').filter({
        hasText: "A headless component library",
      });

      await firstTrigger.click();
      await expect(firstContent).toBeVisible();

      await firstTrigger.click();
      await expect(firstTrigger).toHaveAttribute("aria-expanded", "false");
      await expect(firstContent).not.toBeVisible();
    });
  });
});
