import { expect, test } from "@playwright/test";

test("home profile shares playback and closes image preview before the gallery", async ({ page }) => {
  await page.goto("/");
  const trigger = page.locator(".ff-profile-trigger");
  const profile = page.locator(".ff-profile-dialog");
  await trigger.click();
  await expect(profile).toBeVisible();
  await expect(profile.locator("main img")).toHaveCount(22);
  await profile.locator("main img").evaluateAll(images =>
    Promise.all(images.map(image => (image as HTMLImageElement).decode())),
  );
  expect(await profile.evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
  await profile.locator(".stack button").first().click();
  await expect(profile.locator("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(profile.locator("dialog")).toBeHidden();
  await expect(profile).toBeVisible();
  await profile.getByText("services", { exact: true }).click();
  await expect(profile.locator("output")).toContainText("HAProxy");
  await profile.locator("#play").click();
  await expect(page.locator(".ff-bento-audio")).toHaveAttribute("data-state", "playing");
  await profile.locator("#play").click();
  await expect(page.locator(".ff-bento-audio")).toHaveAttribute("data-state", "idle");
  await profile.locator(".close").click();
  await expect(profile).toHaveCount(0);
  await trigger.click();
  await page.keyboard.press("Escape");
  await expect(profile).toHaveCount(0);
});
