import { expect, test } from "@playwright/test";

test.describe("Sriranganathan J Portfolio", () => {
  test("renders hero, 3D canvases, and real contact details", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: /Sriranganathan J\./i })
    ).toBeVisible();

    // Verify 3D canvases exist (CyberCity + HoloCore)
    await expect(page.locator("canvas")).toHaveCount(2);

    // Verify real contact details & resume link
    await expect(
      page.getByRole("link", { name: /sriranganathanj893@gmail\.com/i })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /\+91 9342217610/i })
    ).toBeVisible();

    expect(errors).toEqual([]);
  });

  test("filters and searches projects, and opens dedicated case study page", async ({
    page,
  }) => {
    await page.goto("/");

    const search = page.getByPlaceholder("Search projects or technologies...");
    await search.fill("Proplilly");
    await expect(
      page.getByRole("heading", {
        name: /Proplilly AI-Powered Enterprise Web Application/i,
      })
    ).toBeVisible();

    // Navigate to dedicated separate case study page (no popup)
    await page
      .getByRole("link", {
        name: /Proplilly AI-Powered Enterprise Web Application/i,
      })
      .click();

    await expect(page).toHaveURL(/\/projects\/proplilly-web$/);
    await expect(
      page.getByRole("heading", {
        name: /Six-Role RBAC & MCP Architecture/i,
      })
    ).toBeVisible();
  });

  test("interactive Portfolio Guide, How I Build, and Contact validation work", async ({
    page,
  }) => {
    await page.goto("/");

    // Portfolio Guide
    await page.getByRole("button", { name: /Portfolio Guide/i }).click();
    await page.getByRole("button", { name: /Who is he\?/i }).click();
    await expect(
      page.getByText(/Rubixe AI Solutions since March 2025/i)
    ).toBeVisible();

    // How I Build
    await page.getByRole("button", { name: /Design architecture/i }).click();
    await expect(
      page.getByText(/Plan relational data models, user roles, RBAC/i)
    ).toBeVisible();

    // Contact form validation
    await page.getByRole("button", { name: /Prepare Message/i }).click();
    await expect(page.getByText(/Please enter your name\./i)).toBeVisible();
  });

  test("has no horizontal overflow on mobile", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const hasOverflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth
    );
    expect(hasOverflow).toBe(false);
  });
});
