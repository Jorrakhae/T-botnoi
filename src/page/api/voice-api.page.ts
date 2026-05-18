import { Page } from "playwright-core";

export class VoiceApiPage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigateToVoiceApi() {
        await this.page.getByRole('button', { name: 'Voice API' }).click();
    }
}