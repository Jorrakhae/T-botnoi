import { Page } from "playwright-core";

export class GensubApiPage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigateToGensubApi() {
        await this.page.getByRole('button', { name: 'GenSub API' }).click();
    }
}