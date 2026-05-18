import { Page } from "playwright-core";

export class RecordVoicePage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigateToRecordVoice() {
        await this.page.getByRole('button', { name: 'อัดเสียง' }).click();
    }
}