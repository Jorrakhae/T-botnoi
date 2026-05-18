import { Page } from "playwright-core";

export class CouponPage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigateToCoupon() {
        await this.page.getByRole('button', { name: 'ใช้คูปอง' }).click();
    }
}