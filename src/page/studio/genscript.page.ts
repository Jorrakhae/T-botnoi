import { expect, Locator, Page } from "@playwright/test";

export class GenScriptPage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigateToGenSkript() {
        await this.page.locator(".button-area.active-nav").click();

        const genSkriptMenu = this.page.getByRole("button", { name: "Gen Skript" });
        await expect(genSkriptMenu).toBeVisible({ timeout: 20000 });
        await genSkriptMenu.click();

        await this.waitForGenSkriptPage();
    }

    async navigateToGenScript() {
        await this.navigateToGenSkript();
    }

    async waitForGenSkriptPage() {
        await expect(this.page).toHaveURL(/\/gen-skript/, { timeout: 30000 });
        await expect(this.page.getByRole("heading", { name: "อัพสไลด์ ได้สคริปต์ !" })).toBeVisible({ timeout: 30000 });
        await expect(this.page.getByRole("button", { name: "Upload" })).toBeVisible();
        await expect(this.page.getByRole("button", { name: "History" })).toBeVisible();
        await expect(this.page.getByPlaceholder(/เขียนสคริปต์สำหรับสไลด์/)).toBeVisible();
        await expect(this.page.getByRole("button", { name: "สร้างข้อความ" })).toBeVisible();
    }

    async TC_187_promptInputVisible() {
        const promptBox = this.page.getByPlaceholder(/เขียนสคริปต์สำหรับสไลด์/);
        await promptBox.fill("เขียนสคริปต์ขาย Samsung Galaxy S23 Ultra สำหรับวิดีโอสั้น");
        await expect(promptBox).toHaveValue("เขียนสคริปต์ขาย Samsung Galaxy S23 Ultra สำหรับวิดีโอสั้น");
    }

    async TC_188_uploadImageAndGenerateScript() {
        const imagePath = "C:/Users/OT/Pictures/c14aa6354b0b3a8151bed2e76ff28296.png";

        await this.page.getByRole("button", { name: "รูปภาพ" }).click();
        await this.page.locator('input[type="file"]').setInputFiles(imagePath);
        await expect(this.page.getByText("1 ไฟล์ที่เลือก")).toBeVisible({ timeout: 10000 });

        await this.selectPresentationContentType();

        const promptBox = this.page.getByPlaceholder(/เขียนสคริปต์สำหรับสไลด์/);
        await promptBox.scrollIntoViewIfNeeded();
        await promptBox.fill("เขียนสคริปต์นำเสนองานจากรูปภาพนี้ให้กระชับ ชัดเจน และเหมาะกับการพรีเซนต์");

        const generateButton = this.page.getByRole("button", { name: "สร้างข้อความ" });
        await generateButton.scrollIntoViewIfNeeded();
        await expect(generateButton).toBeEnabled({ timeout: 10000 });
        await generateButton.click();

        await this.waitForGeneratedResult();
    }

    private async selectPresentationContentType() {
        const contentTypeButton = this.page.getByRole("button", { name: /เลือกประเภทเนื้อหา|นำเสนองาน/ }).first();
        await this.scrollToLocator(contentTypeButton);
        await expect(contentTypeButton).toBeVisible({ timeout: 10000 });
        await contentTypeButton.click();

        const presentationOption = this.page.getByRole("option", { name: "นำเสนองาน" })
            .or(this.page.getByRole("button", { name: "นำเสนองาน" }))
            .or(this.page.getByText("นำเสนองาน"));
        await expect(presentationOption.first()).toBeVisible({ timeout: 10000 });
        await presentationOption.first().click();

        await expect(this.page.getByText("นำเสนองาน").first()).toBeVisible();
    }

    private async waitForGeneratedResult() {
        const createAudioButton = this.page.getByRole("button", { name: "สร้างเสียง" });
        await expect(createAudioButton).toBeVisible({ timeout: 90000 });
        await expect(this.page.getByText(/Error generating script|unsupported image|image_parse_error/)).toHaveCount(0);

        await createAudioButton.scrollIntoViewIfNeeded();
        await this.page.waitForTimeout(10000);
    }

    private async scrollToLocator(locator: Locator) {
        await locator.scrollIntoViewIfNeeded();
        await this.page.waitForTimeout(300);

        const box = await locator.boundingBox();
        if (!box || box.y < 80 || box.y > 620) {
            await this.page.mouse.wheel(0, 450);
            await locator.scrollIntoViewIfNeeded();
            await this.page.waitForTimeout(300);
        }
    }
}
