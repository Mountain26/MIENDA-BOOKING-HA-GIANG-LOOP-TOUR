import { chromium } from "../temp/browser/node_modules/playwright/index.mjs";
import fs from "node:fs/promises";
import path from "node:path";
const root = process.cwd();
process.env.TEMP = path.join(root, "temp");
process.env.TMP = process.env.TEMP;
const dir = "docs/validation/phase1/stage1";
await fs.mkdir(dir, { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
});
const page = await context.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
await page.goto("http://localhost:3100", { waitUntil: "networkidle" });
await page.waitForTimeout(3000);
await page.screenshot({ path: `${dir}/desktop-1440-hero.png` });
const widget = page.locator("#booking");
await widget.getByRole("tab", { name: "Homestay", exact: true }).click();
await widget
  .getByRole("combobox", { name: "Nơi muốn ở" })
  .selectOption("Du Già");
await widget.getByRole("textbox", { name: "Ngày bắt đầu" }).count();
await widget.locator('input[aria-label="Ngày bắt đầu"]').fill("2027-01-15");
await widget.locator('input[aria-label="Ngày kết thúc"]').fill("2027-01-17");
await widget.getByRole("button", { name: "Tìm homestay", exact: true }).click();
await page
  .getByRole("heading", { name: "1 lựa chọn cho chuyến đi của bạn." })
  .waitFor();
await page
  .locator(".search-results")
  .getByRole("button", { name: "Hiên Mây Lodge", exact: true })
  .click();
await page.getByRole("dialog").waitFor();
await page.getByRole("button", { name: "Xác nhận đặt thử" }).click();
await page.getByRole("heading", { name: "Đã hoàn tất đặt thử." }).waitFor();
await page.screenshot({ path: `${dir}/mock-confirmation.png` });
await page.getByRole("button", { name: "Tiếp tục khám phá" }).click();
await page.setViewportSize({ width: 390, height: 844 });
await page.goto("http://localhost:3100", { waitUntil: "networkidle" });
await page.waitForTimeout(3000);
await page.screenshot({ path: `${dir}/mobile-390-hero.png` });
await page.mouse.wheel(0, 600);
await page.waitForTimeout(400);
await page.screenshot({ path: `${dir}/mobile-390-widget.png` });
if (
  await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)
)
  throw Error("Mobile horizontal overflow");
await page.getByRole("button", { name: "Mở menu", exact: true }).click();
await page.getByRole("dialog", { name: "Điều hướng di động" }).waitFor();
await page.keyboard.press("Escape");
await page.getByRole("button", { name: "Mở menu", exact: true }).waitFor();
if (errors.length) throw Error(errors.join("\n"));
await fs.writeFile(
  `${dir}/results.json`,
  JSON.stringify(
    {
      passed: true,
      checks: [
        "Desktop hero",
        "Mobile hero/widget without overflow",
        "Stay search date range + location filtering",
        "Mock confirmation",
        "Mobile modal menu / Escape",
      ],
      pageErrors: errors,
    },
    null,
    2,
  ),
);
await browser.close();
console.log("Stage 1 browser checks passed.");
