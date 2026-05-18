import { Page } from "playwright-core";

export class InviteFriendPage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigateToInviteFriend() {
        await this.page.getByRole('button', { name: 'เชิญเพื่อน' }).click();
    }
}