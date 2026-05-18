import { Locator, Page } from "@playwright/test";

export class LoginButton {

    page: Page;

    baseURL: string = 'https://voice.botnoi.ai/';


    constructor(page: Page) {
        this.page = page;
    }

    // TC_001: Navigate to Login Button
    async gotoLogin() {
        await this.page.goto(this.baseURL);
        await this.closeAdsIfPresent();
    }

    // TC_002: Login Flow
    async Login() {
        await this.closeAdsIfPresent();
        await this.page.getByText('เข้าสู่ระบบ').click();
        await this.page.getByRole('button', { name: 'เข้าสู่ระบบด้วย Email' }).click();
        await this.page.getByRole('textbox', { name: 'อีเมล' }).click();
        await this.page.getByRole('textbox', { name: 'อีเมล' }).fill('ittipon.wak@gmail.com');
        await this.page.getByRole('textbox', { name: 'รหัสผ่าน' }).click();
        await this.page.getByRole('textbox', { name: 'รหัสผ่าน' }).fill('Boom0934871909');
        await this.page.getByRole('button', { name: 'เข้าสู่ระบบ' }).click();
        await this.page.waitForTimeout(3000);
        await this.closeAdsIfPresent(10000);
    }

    async closeAdsIfPresent(timeout: number = 5000) {
        const closeButtons = [
            this.page.getByRole("dialog").getByRole("button", { name: /^(close|Close|ปิด|ยกเลิก|X|×)$/ }),
            this.page.locator('[role="dialog"] button:has-text("×")'),
            this.page.locator('[role="dialog"] button:has-text("X")'),
            this.page.locator('[role="dialog"] button:has(mat-icon:text("close"))'),
            this.page.locator('[role="dialog"] mat-icon:text("close")'),
            this.page.locator('[role="dialog"] .mat-icon.close, [role="dialog"] .close, [role="dialog"] [aria-label="close"], [role="dialog"] [aria-label="Close"]'),
            this.page.locator('[role="dialog"] img').first(),
            this.page.locator('.cdk-overlay-pane img').first(),
        ];

        const deadline = Date.now() + timeout;
        let closedAny = false;
        while (Date.now() < deadline) {
            const closed = await this.clickFirstVisible(closeButtons);
            if (!closed) {
                if (closedAny) {
                    break;
                }

                await this.page.waitForTimeout(500);
                continue;
            }

            closedAny = true;
            await this.page.waitForTimeout(500);
        }
    }

    private async clickFirstVisible(locators: Locator[]) {
        for (const locator of locators) {
            const closeButton = locator.first();

            try {
                await closeButton.waitFor({ state: "visible", timeout: 1000 });
                await closeButton.click({ force: true, timeout: 1000 });
                return true;
            } catch {
                // No visible ad close button for this selector.
            }
        }

        return false;
    }

}
