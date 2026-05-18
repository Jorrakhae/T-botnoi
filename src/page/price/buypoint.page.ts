import { Page } from "playwright-core";

export class BuyPointPage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigateToBuyPoint() {
        await this.page.getByRole('button', { name: 'ซื้อพอยท์' }).click();
    }
}