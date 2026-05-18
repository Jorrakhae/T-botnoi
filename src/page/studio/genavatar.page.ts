import { Page } from "playwright-core";

export class GenAvatarPage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigateToGenAvatar() {
        await this.page.getByRole('button', { name: 'avatar Gen Avatar' }).click();
    }
}