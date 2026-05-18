import { Page } from "playwright-core";

export class PremiumPage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigateToPremium() {
        await this.page.getByRole('button', { name: 'Premium' }).click();
    }
}