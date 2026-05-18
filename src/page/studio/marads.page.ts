import { Page } from "playwright-core";
import { expect } from "playwright/test";

export class MaradsPage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // TC_129_navigateToMarads
    async TC_129_navigateToMarads() {
        await this.page.locator(".button-area.active-nav").click();
        await this.page.getByRole("button", { name: "MarAds" }).click();
    }

    async navigateToAdvanceMode() {
        await this.page.getByRole('button', { name: 'Basic mode' }).click();
        await this.page.getByRole('option', { name: 'Advanced' }).click();
    }

    // TC_130_basicProductInput
    async TC_130_basicProductInput() {
        const productBox = this.page.getByRole("textbox", { name: "ขายคอร์สสอนภาษา, โทรศัพท์มือถือ" });
        await productBox.click();
        await productBox.fill("Samsung Galaxy S23 Ultra");
    }

    // TC_131_basicProductInputEmpty
    async TC_131_basicProductInputEmpty() {
        await this.page.getByRole("textbox", { name: "ขายคอร์สสอนภาษา, โทรศัพท์มือถือ" }).click();
    }

    // TC_132_basicBrandInput
    async TC_132_basicBrandInput() {
        await this.page.getByRole("textbox", { name: "บอทน้อย" }).fill("Samsung");
    }

    // TC_133_basicPriceInput
    async TC_133_basicPriceInput() {
        const priceBox = this.page.getByRole("textbox", { name: "ถูกมาก แค่ 99 บาท จาก 129 บาท" });
        await priceBox.click();
        await priceBox.fill("28,990");
    }

    // TC_134_basicStyleSelect
    async TC_134_basicStyleSelect() {
        await this.page.locator('mat-select[formcontrolname="contentStyle"]').click();
        const option = this.page.getByRole("option", { name: "รีวิวสินค้า" });
        await option.dispatchEvent("click");
    }

    // TC_135_basicButtonInfo
    async TC_135_basicButtonInfo() {
        await this.page.locator('label > .mat-icon').click();
    }

    // TC_136_basicSelectTime
    async TC_136_basicSelectTime() {
        await this.page.getByRole("button", { name: "~15 วิ" }).click();
    }

    // TC_137_basicAdditionalInfo
    async TC_137_basicAdditionalInfo() {
        const infoBox = this.page.getByRole('textbox', { name: 'พลาดไม่ได้ ภายในวันนี้' });
        await infoBox.scrollIntoViewIfNeeded();
        await infoBox.click();
        await infoBox.fill("พร้อมรับส่วนลดพิเศษ");
    }

    // TC_138_basicButtonGenerateCount
    async TC_138_basicButtonGenerateCount() {
        const generateBtn = this.page.getByRole("button", { name: /สร้างได้/ });
        await generateBtn.scrollIntoViewIfNeeded();
        await generateBtn.click();
        const closeBtn = this.page.getByRole("button", { name: "close" }).or(this.page.locator('mat-icon:text("close")'));
        await closeBtn.waitFor({ state: 'visible' });
        await closeBtn.click();
    }

    // TC_139_basicButtonGenerate
    async TC_139_basicButtonGenerate() {
        await this.page.getByRole('button', { name: 'สร้างข้อความ' }).click();
        await this.page.getByText('ใส่ข้อมูลเข้าไปทางซ้ายก็ได้ผลลัพธ์เลย!').waitFor({ state: 'hidden', timeout: 60000 });
    }

    // TC_140_advTopicMenuToggle
    async TC_140_advTopicMenuToggle() {
        await this.page.locator('.topic').first().click();
        await this.page.waitForTimeout(500);
        await this.page.locator('.topic').first().click();
    }

    // TC_141_advProductInput
    async TC_141_advProductInput() {
        const productBox = this.page.getByRole("textbox", { name: "ขายคอร์สสอนภาษา, โทรศัพท์มือถือ" });
        await productBox.click();
        await productBox.fill("Samsung Galaxy S23 Ultra");
    }

    // TC_142_advBrandNotInput
    async TC_142_advBrandNotInput() {
        await this.page.getByRole("textbox", { name: "ขายคอร์สสอนภาษา, โทรศัพท์มือถือ" }).click();
    }

    // TC_143_advBrandInput
    async TC_143_advBrandInput() {
        await this.page.getByRole("textbox", { name: "บอทน้อย" }).fill("Samsung");
    }

    // TC_144_advPriceInput
    async TC_144_advPriceInput() {
        const priceBox = this.page.getByRole("textbox", { name: "ถูกมาก แค่ 99 บาท จาก 129 บาท" });
        await priceBox.click();
        await priceBox.fill("28,990");
    }

    // TC_145_advOpenFeaturePopup
    async TC_145_advOpenFeaturePopup() {
        await this.page.getByText('คุณสมบัติของสินค้า').click();
    }

    // TC_146_advFeatureQuantity
    async TC_146_advFeatureQuantity() {
        await this.page.getByRole('textbox', { name: '256GB' }).click();
        await this.page.getByRole('textbox', { name: '256GB' }).fill('6.1 นิ้ว');
    }

    // TC_147_advFeatureModel
    async TC_147_advFeatureModel() {
        await this.page.getByRole('textbox', { name: 'No.11' }).click();
        await this.page.getByRole('textbox', { name: 'No.11' }).fill('S23');
    }

    // TC_148_advFeatureColor
    async TC_148_advFeatureColor() {
        await this.page.getByRole('button', { name: 'เขียว' }).click();
    }

    // TC_149_advFeatureSpec
    async TC_149_advFeatureSpec() {
        await this.page.getByRole('textbox', { name: 'M4 Chip' }).click();
        await this.page.getByRole('textbox', { name: 'M4 Chip' }).fill('หน้าจอ Dynamic AMOLED 2X');
    }

    // TC_150_advFeatureOk
    async TC_150_advFeatureOk() {
        await this.page.getByRole('button', { name: 'ตกลง' }).click();
    }

    // TC_151_advFeatureCloseIcon
    async TC_151_advFeatureCloseIcon() {
        await this.page.getByText('คุณสมบัติของสินค้า').click();
        const closeBtn = this.page.locator('.mat-icon.notranslate.close');
        await closeBtn.waitFor({ state: 'visible', timeout: 5000 });
        await closeBtn.click({ force: true, delay: 200 });
        await closeBtn.waitFor({ state: 'hidden', timeout: 5000 });
    }

    // TC_152_advDeleteProperty
    async TC_152_advDeleteProperty() {
        await this.page.locator('.property > div:nth-child(3) > .mat-icon').click();
    }

    // TC_153_advStyleDropdownToggle
    async TC_153_advStyleDropdownToggle() {
        const styleToggle = this.page.locator('.topic.margin-12').first();
        await styleToggle.waitFor({ state: 'visible' });
        await styleToggle.click();
        await this.page.waitForTimeout(800);
        await styleToggle.click();
    }

    // TC_154_advCharacterSelect
    async TC_154_advCharacterSelect() {
        await this.page.getByRole('button', { name: 'แม่ค้าสาวสุดสวย แม่ค้าสาวสุดสวย' }).click();
        await this.page.getByRole('option', { name: 'แม่ค้าสาวสุดสวย' }).click();
    }

    // TC_155_advStyleSelect
    async TC_155_advStyleSelect() {
        await this.page.locator('mat-select[formcontrolname="contentStyle"]').click();
        const option = this.page.getByRole("option", { name: "รีวิวสินค้า" });
        await option.dispatchEvent("click");
    }

    // TC_156_dropdownPromotion
    async TC_156_dropdownPromotion() {
        await this.page.locator('.padding-r-8 > div:nth-child(9)').click();
        await this.page.locator('.padding-r-8 > div:nth-child(9)').click();
    }

    // TC_157_boxPromotion
    async TC_157_boxPromotion() {
        await this.page.getByRole('textbox', { name: 'แถมฟรีหนังสือการสอน' }).click();
        await this.page.getByRole('textbox', { name: 'แถมฟรีหนังสือการสอน' }).fill('โปรโมชั่น: ผ่อน 0% นาน 10 เดือน พร้อมรับของแถมพิเศษ');
    }

    // TC_158_targetGroup
    async TC_158_targetGroup() {
        await this.page.getByRole('textbox', { name: 'คนชอบเทคโนโลยี' }).click();
        await this.page.getByRole('textbox', { name: 'คนชอบเทคโนโลยี' }).fill('กลุ่มเป้าหมาย: ผู้ที่ชื่นชอบเทคโนโลยีล้ำสมัย');
    }

    // TC_159_sellingPoint
    async TC_159_sellingPoint() {
        await this.page.getByRole('textbox', { name: 'ขายถูกสุดในย่าน' }).press('ControlOrMeta+a');
        await this.page.getByRole('textbox', { name: 'ขายถูกสุดในย่าน' }).fill('จุดขายที่ดีกว่าคู่แข่ง: กล้องความละเอียดสูง 50MP');
    }

    // TC_160_randomSellingPoint
    async TC_160_randomSellingPoint() {
        await this.page.getByText('สุ่ม').first().click();
    }

    // TC_161_whyCustomersBuy
    async TC_161_whyCustomersBuy() {
        await this.page.getByRole('textbox', { name: 'ประหยัดเงินจากของมือ' }).click();
        await this.page.getByRole('textbox', { name: 'ประหยัดเงินจากของมือ' }).fill('ทำไมลูกค้าถึงต้องซื้อ: ประสิทธิภาพสูงสุดในการทำงาน');
    }

    // TC_162_randomWhyCustomersBuy
    async TC_162_randomWhyCustomersBuy() {
        await this.page.getByText('สุ่ม').nth(1).click();
    }

    // TC_163_advSelectTime
    async TC_163_advSelectTime() {
        await this.page.getByRole("button", { name: "~30 วิ" }).click();
    }

    // TC_164_advanceButtonGenerate
    async TC_164_advanceButtonGenerate() {
        await this.page.getByRole('button', { name: 'สร้างข้อความ' }).click();
    }

    // TC_165_CheckResultButton
    async TC_165_CheckResultButton() {
        await this.page.getByRole('button', { name: 'ผลลัพธ์การสร้าง' }).click();
    }

    // TC_166_CheckPersuasiveButton
    async TC_166_CheckPersuasiveButton() {
        await this.page.getByText('ทำให้ดูโน้มน้าวมากกว่านี้').click();
    }

    // TC_167_CheckCopyText
    async TC_167_CheckCopyText() {
        await this.page.locator('.mat-icon.notranslate.toolicon').first().click();
    }

    // TC_168_CheckEditText
    async TC_168_CheckEditText() {
        await this.page.locator('.toolkit > button').click();
    }

    async TC_169_CheckSaveEditButton() {
        
    }

    // TC_170 ตรวจสอบปุ่ม ยกเลิก เมื่อทำการกดปุ่มแก้ไขข้อความในกล่องผลลัพธ์
    async TC_170_CheckCancelEditButton() {
        const resultContainer = this.page.locator('app-prompt-recent-result');
        const editBtn = resultContainer.locator('.toolkit > button').first();
        const textarea = resultContainer.locator('textarea');
        const cancelBtn = this.page.locator('button').filter({ hasText: 'ยกเลิก' }).first();
        if (!(await textarea.isVisible())) {
            await editBtn.waitFor({ state: 'visible' });
            await editBtn.click();
        }
        await cancelBtn.scrollIntoViewIfNeeded();
        await cancelBtn.waitFor({ state: 'visible', timeout: 10000 });
        await cancelBtn.click({ force: true });
        await expect(textarea).toBeHidden({ timeout: 5000 });
    }

    // TC_171_CheckDeleteResult
    async TC_171_CheckDeleteResult() {
        await this.page.locator('.toolkit > mat-icon:nth-child(3)').click();
        await this.page.getByRole('button', { name: 'ตกลง' }).click();
        await this.page.getByText('ใส่ข้อมูลเข้าไปทางซ้ายก็ได้ผลลัพธ์เลย!').click();
    }

    // TC_172_CheckGenerateAudioButton
    async TC_172_CheckGenerateAudioButton() {
        await this.page.getByRole('button', { name: 'สร้างข้อความ' }).click();
        await this.page.getByRole('button', { name: 'สร้างเสียง' }).click();
    }

    // TC_173_CheckChangeVoiceSelection
    async TC_173_CheckChangeVoiceSelection() {
        await this.page.locator('.speaker-text > .mat-icon').click();
        await this.page.getByRole('button', { name: 'ใช้เสียงนี้' }).first().click();
    }

    // TC_174_CheckDownloadButtonInResult
    async TC_174_CheckDownloadButtonInResult() {
        const createAudioBtn = this.page.getByRole('button', { name: 'สร้างเสียง' });
        const downloadBtn = this.page.getByRole('button', { name: 'ดาวน์โหลด' });
        if (await createAudioBtn.isVisible()) {
            await createAudioBtn.click({ force: true });
            await downloadBtn.waitFor({ state: 'visible', timeout: 15000 });
        }
        await downloadBtn.scrollIntoViewIfNeeded();
        await downloadBtn.click({ force: true });
        const pointText = this.page.getByText('พอยท์ที่ต้องจ่ายทั้งหมด:').first();
        await expect(pointText).toBeVisible({ timeout: 5000 });
    }

    // TC_175_CheckConfirmDownloadPopUp
    async TC_175_CheckConfirmDownloadPopUp() {
        const downloadPromise = this.page.waitForEvent('download');
        await this.page.getByRole('button', { name: 'ตกลง' }).click();
        await downloadPromise;
        await expect(this.page.getByText('ดาวน์โหลดไฟล์เสียงสำเร็จ').first()).toBeVisible();
        await this.page.getByRole('button', { name: 'ตกลง' }).click();
    }

    // TC_176_CheckCancelDownloadPopUp
    async TC_176_CheckCancelDownloadPopUp() {
        await this.page.getByRole('button', { name: 'ดาวน์โหลด' }).click();
        await this.page.getByRole('button', { name: 'ยกเลิก' }).click();
    }

    // TC_177_CheckHistoryButton
    async TC_177_CheckHistoryButton() {
        await this.page.getByRole('button', { name: 'ประวัติการสร้าง' }).click();
    }

    // TC_178_CheckHistoryCopyText
    async TC_178_CheckHistoryCopyText() {
        await this.page.locator('.mat-icon.notranslate.mat-mdc-tooltip-trigger').first().click();
    }

    // TC_179_CheckHistoryEditText
    async TC_179_CheckHistoryEditText() {
        await this.page.locator('.toolkit > button').first().click();
        await this.page.locator('app-prompt-studio-result').getByRole('textbox').fill('Samsung Galaxy S23 Ultra คือที่สุดแห่งสมาร์ทโฟน');
    }

    // TC_180_CheckHistorySaveEditButton
    async TC_180_CheckHistorySaveEditButton() {
        await this.page.getByRole('button', { name: 'เสร็จสิ้น' }).click();
    }

    // TC_181_CheckHistoryCancelEditButton
    async TC_181_CheckHistoryCancelEditButton() {
        await this.page.locator('.toolkit > button').first().click();
        await this.page.getByRole('button', { name: 'ยกเลิก' }).click();
    }

    // TC_182_CheckHistoryDeleteResult
    async TC_182_CheckHistoryDeleteResult() {
        await this.page.locator('.toolkit > mat-icon:nth-child(3)').first().click();
    }

    // TC_183_CheckHistoryGenerateAudioButton
    async TC_183_CheckHistoryGenerateAudioButton() {
        await this.page.getByRole('button', { name: 'สร้าง' }).nth(4).click();
    }

    // TC_184_CheckHistoryDownloadButton
    async TC_184_CheckHistoryDownloadButton() {
        await this.page.getByRole('button', { name: 'ดาวน์โหลด' }).first().click();
        await this.page.getByText('พอยท์ที่ต้องจ่ายทั้งหมด:350 PT').click();
    }

    // TC_185_CheckHistoryConfirmDownloadPopUp
    async TC_185_CheckHistoryConfirmDownloadPopUp() {
        const downloadPromise = this.page.waitForEvent('download');
        await this.page.getByRole('button', { name: 'ตกลง' }).click();
        await downloadPromise;
        await expect(this.page.getByText('ดาวน์โหลดไฟล์เสียงสำเร็จ').first()).toBeVisible();
        await this.page.getByRole('button', { name: 'ตกลง' }).click();
    }

    // TC_186_CheckHistoryCancelDownloadPopUp
    async TC_186_CheckHistoryCancelDownloadPopUp() {
        await this.page.getByRole('button', { name: 'ดาวน์โหลด' }).first().click();
        await this.page.getByRole('button', { name: 'ยกเลิก' }).click();
    }
}