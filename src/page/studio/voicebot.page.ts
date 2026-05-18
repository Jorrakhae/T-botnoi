import { Page } from "playwright-core";

export class VoicebotPage {
    page: Page;
    constructor(page: Page) {
        this.page = page;
    }
    async navigateToVoicebot() {
        await this.page.getByRole("button", { name: "Voicebot" }).click();
    }
}
