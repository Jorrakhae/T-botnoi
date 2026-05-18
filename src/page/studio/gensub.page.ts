import { expect, Page } from "@playwright/test";
import { createDummyFile } from "../../utils/createDummyFile";

export class GenSubPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async TC_003_navigateToGenSub() {
    const genSubMenu = this.page.getByRole("button", { name: "Gen Sub" });
    await genSubMenu.scrollIntoViewIfNeeded();
    await expect(genSubMenu).toBeVisible({ timeout: 20000 });
    await genSubMenu.click();

    await expect(this.page).toHaveURL(/\/gensub/, { timeout: 30000 });
    await expect(this.page.getByRole("heading", { name: "Botnoi GenSub" })).toBeVisible({ timeout: 30000 });
    await expect(this.page.getByRole("button", { name: "ถอดไฟล์เสียง" })).toBeVisible();
  }

  async TC_004_uploadLargeFile(sizeMB: number = 210) {
    const filePath = createDummyFile(
      `dummy-${sizeMB}mb.bin`,
      sizeMB
    );

    await this.uploadFile(filePath);
  }

  async TC_005_uploadAudioTranscribeAndConfirm() {
    const filePath = "D:/Users/OT/Downloads/ดีนะ.mp3";

    await this.uploadFile(filePath);
    await expect(this.page.getByText("ดีนะ.mp3")).toBeVisible({ timeout: 10000 });
    await expect(this.page.getByText("เวลาของไฟล์")).toBeVisible({ timeout: 10000 });

    const transcribeButton = this.page.getByRole("button", { name: "ถอดไฟล์เสียง" });
    await transcribeButton.scrollIntoViewIfNeeded();
    await expect(transcribeButton).toBeEnabled({ timeout: 10000 });
    await transcribeButton.click();

    await this.waitForTranscriptionResult();
    await this.confirmFirstTranscript();
  }

  private async uploadFile(filePath: string) {
    const fileInput = this.page.locator('input[type="file"]').first();

    if (await fileInput.count()) {
      await fileInput.setInputFiles(filePath);
      return;
    }

    const [fileChooser] = await Promise.all([
      this.page.waitForEvent("filechooser"),
      this.page.getByRole("button", {
        name: "อัปโหลด",
        exact: true,
      }).click(),
    ]);

    await fileChooser.setFiles(filePath);
  }

  private async waitForTranscriptionResult() {
    await expect(this.page.getByRole("button", { name: "ดาวน์โหลด" })).toBeVisible({ timeout: 90000 });
    await expect(this.page.getByText("ยืนยันข้อความแล้ว")).toBeVisible({ timeout: 90000 });
    await expect(this.page.getByText("0/1")).toBeVisible({ timeout: 90000 });
    await expect(this.page.getByText("ดีนะ").first()).toBeVisible({ timeout: 90000 });
  }

  private async confirmFirstTranscript() {
    const confirmButton = this.page.locator(".list-box .config .check-btn").first();
    await confirmButton.scrollIntoViewIfNeeded();
    await expect(confirmButton).toBeVisible({ timeout: 10000 });
    await confirmButton.click();

    await expect(this.page.locator(".count-confirm-box").getByText("1/1")).toBeVisible({ timeout: 30000 });
    await this.page.waitForTimeout(5000);
  }
}
