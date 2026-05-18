import { Page } from "playwright-core";

export class PricePage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigateToPrice() {
        await this.page.getByRole('button', { name: 'Voice Studio' }).click();
    }
}