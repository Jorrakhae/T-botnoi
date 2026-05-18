import { Page } from "playwright-core";
import { expect } from "playwright/test";

export class VoiceStudioPage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigateToVoiceStudio() {
        await this.page.getByRole('button', { name: 'Voice Studio' }).click();
    }

    // --- close pop up ---
    async ClosePopUp() {
        // กำหนด timeout สั้นๆ (เช่น 2-3 วินาที) เพื่อไม่ให้เสียเวลารอนานถ้าไม่มี popup
        const shortTimeout = { timeout: 3000 };

        try {
            // เช็คปุ่ม "อธิบายต่อ"
            const btnExplain = this.page.getByRole('button', { name: 'อธิบายต่อ' });
            if (await btnExplain.isVisible()) {
                await btnExplain.click();
            }

            // เช็คปุ่ม "เข้าใจแล้ว"
            const btnUnderstand = this.page.getByRole('button', { name: 'เข้าใจแล้ว' });
            if (await btnUnderstand.isVisible()) {
                await btnUnderstand.click();
            }
        } catch (error) {
            console.log("No popup appeared, moving on...");
        }
    }

    // --- Project Management ---

    async TC_001_CheckProjectDropdown() {
        // ตรวจสอบปุ่ม Dropdown เลือกโปรเจค
        await this.page.locator('#mat-select-5 > .mat-mdc-select-trigger > .mat-mdc-select-arrow-wrapper > .mat-mdc-select-arrow > svg').click();
    }

    async TC_002_CheckViewAllProjectsButton() {
        // ตรวจสอบปุ่มดูโปรเจคทั้งหมด
        await this.page.getByText('ดูโปรเจคทั้งหมด').click();
    }

    async TC_003_CheckViewAllProjectsUnsaved() {
        await this.page.getByRole('button', { name: 'ดูโปรเจคทั้งหมด' }).click();

        // ระบุ Locator ของแจ้งเตือนการยืนยัน
        const confirmDialog = this.page.getByText(/คุณต้องการบันทึกข้อมูลก่อนหรือไม่|กรุณายืนยัน/);

        // ตรวจสอบว่ามีแจ้งเตือนขึ้นมาหรือไม่ ภายใน 3 วินาที
        if (await confirmDialog.isVisible({ timeout: 3000 })) {
            // ถ้าแจ้งเตือนขึ้นมา ให้ทำการยืนยัน (เช่น กดบันทึก หรือ ยกเลิก ตามต้องการ)
            // ในที่นี้เลือกกด 'บันทึก'
            await this.page.getByRole('button', { name: 'บันทึก' }).click();
        }

        // ตรวจสอบว่าระบบนำทางไปยังหน้า Workspace (โปรเจคของฉัน) สำเร็จ
        await expect(this.page).toHaveURL(/workspace|project-list/);
    }

    async TC_004_CheckCreateNewProjectButton() {
        // ตรวจสอบปุ่มสร้างโปรเจคใหม่
        await this.page.locator('#mat-select-17 > .mat-mdc-select-trigger > .mat-mdc-select-arrow-wrapper > .mat-mdc-select-arrow > svg').click();
        await this.page.getByRole('option', { name: 'สร้างโปรเจคใหม่' }).click();
    }

    async TC_005_CheckCancelCreateProjectPopup() {
        // ตรวจสอบปุ่มยกเลิกใน pop up สร้างโปรเจคใหม่
        await this.page.getByRole('button', { name: 'ยกเลิก' }).click();
    }

    async TC_006_CheckSaveCreateProjectPopup() {
        // ตรวจสอบปุ่มบักทึกใน pop up สร้างโปรเจคใหม่
        await this.page.locator('#mat-select-17 > .mat-mdc-select-trigger > .mat-mdc-select-arrow-wrapper > .mat-mdc-select-arrow > svg').click();
        await this.page.getByText('สร้างโปรเจคใหม่').click();
        await this.page.getByRole('textbox').fill('Test1');
        await this.page.getByRole('button', { name: 'บันทึก' }).click();
    }

    async TC_007_CheckSaveProjectWithoutName() {
        // 1. เปิด Popup สร้างโปรเจคใหม่
        // ใช้ getByRole เพื่อความแม่นยำว่าเป็นปุ่มจริงๆ
        await this.page.getByRole('button', { name: 'สร้างโปรเจคใหม่' }).click();
        await expect(this.page.getByText('สร้างโปรเจคใหม่')).toBeVisible();
        // 3. ระบุปุ่มบันทึก
        const saveButton = this.page.getByRole('button', { name: 'บันทึก' });
        await expect(saveButton).toBeDisabled();
        // 5. Cleanup: กดปุ่มยกเลิกเพื่อปิด Popup ออกไป
        await this.page.getByRole('button', { name: 'ยกเลิก' }).click();
    }

    async TC_008_CheckSelectProjectFromDropdown(projectName: string) {
        const projectDropdown = this.page.locator('mat-select').filter({ hasText: /เลือกโปรเจค|โปรเจค/ });
        await projectDropdown.click();

        const option = this.page.getByRole('option', { name: projectName });
        await expect(option).toBeVisible();
        await option.click();

        await expect(projectDropdown).toContainText(projectName);
    }

    async TC_009_CheckCreateProjectInWorkspace() {
        // ตรวจสอบปุ่มสร้างโปรเจคใหม่ ในหน้าโปรเจคของฉัน (workspace)
        await this.page.getByRole('button', { name: 'new project สร้างโปรเจคใหม่' }).click();
    }

    async TC_010_CheckEditProjectNameInWorkspace() {
        // ตรวจสอบแก้ไขชื่อ ในหน้าโปรเจคของฉัน (workspace)
        await this.page.getByRole('button', { name: 'edit' }).nth(2).click();
        await this.page.getByRole('button', { name: 'แก้ไขชื่อ' }).click();
        await this.page.getByRole('textbox').click();
        await this.page.getByRole('textbox').fill('Test2');
        await this.page.getByRole('button', { name: 'บันทึก' }).click();
    }

    async TC_011_CheckDeleteProjectInWorkspace() {
        // ตรวจสอบการลบโปรเจค ในหน้าโปรเจคของฉัน (workspace)
        await this.page.getByRole('button', { name: 'ลบโปรเจค' }).click();
        await this.page.locator('div').filter({ hasText: 'ลบโปรเจกต์ คุณจะไม่สามารถกลับใช้งานโปรเจ็กต์นี้ได้อีก คุณยืนยันที่จะลบโปรเจ็กต์น' }).nth(5).click();
    }

    async TC_012_CheckCancelDeletePopup() {
        // ตรวจสอบปุ่มยกเลิกใน Pop up เมื่อทำการลบโปรเจค ในหน้าโปรเจคของฉัน (workspace)
        await this.page.getByRole('button', { name: 'ลบโปรเจค' }).click();
        await this.page.locator('div').filter({ hasText: 'ลบโปรเจกต์ คุณจะไม่สามารถกลับใช้งานโปรเจ็กต์นี้ได้อีก คุณยืนยันที่จะลบโปรเจ็กต์น' }).nth(5).click();
        await this.page.getByRole('button', { name: 'ยกเลิก' }).click();
    }

    async TC_013_CheckConfirmDeletePopup() {
        // ตรวจสอบปุ่มยืนยันใน Pop up เมื่อทำการลบโปรเจค ในหน้าโปรเจคของฉัน (workspace)
        await this.page.getByRole('button', { name: 'edit' }).first().click();
        await this.page.getByRole('button', { name: 'ลบโปรเจค' }).click();
        await this.page.getByRole('button', { name: 'ยืนยัน' }).click();
    }

    async TC_014_CheckSelectProjectInWorkspace() {
        // ตรวจสอบเลือกโปรเจคในหน้าโปรเจคของฉัน (workspace)
        await this.page.getByRole('button', { name: 'new project สร้างโปรเจคใหม่' }).click();
        await this.page.getByRole('paragraph').nth(1).click();
    }

    async TC_015_CheckSaveProjectButton() {
        // ตรวจสอบปุ่มบันทึกโปรเจค
        await this.page.locator('#textarea_inputbox_0').click();
        await this.page.locator('#textarea_inputbox_0').fill('วันนี้อากาศดีมาก');
        await this.page.getByRole('button', { name: 'บันทึกโปรเจค' }).click();
    }

    // --- Notifications & UI Elements ---

    async TC_016_CheckNotificationTab() {
        // ตรวจสอบ Tab แจ้งเตือน
        await this.page.locator('div').filter({ hasText: 'ประกาศ: ระบบจะมีการอัปเดตการสร้างเสียงในวันที่ 8 ส.ค. 2025 เวลา 13:00–13:30' }).nth(3).click();

    }

    async TC_017_CheckCloseNotificationTab() {
        // ตรวจสอบปุ่ม X ใน Tab แจ้งเตือน
        await this.page.locator('.mat-icon.notranslate.close').click();
    }

    async TC_018_CheckAddSentenceButton() {
        // ตรวจสอบปุ่มเพิ่มประโยค
        await this.page.locator('#cdk-drop-list-3').getByRole('button', { name: 'เพิ่มประโยค' }).click();
    }

    async TC_019_CheckDragAndDropReorder() {
        // 1. เก็บลำดับเดิมของเจนเสียงทั้งหมด
        const getChannelOrder = async () => {
            return await this.page.locator('[data-testid="audio-channel"]')
                .allTextContents();
        };

        const initialOrder = await getChannelOrder();
        console.log('ลำดับเริ่มต้น:', initialOrder);

        // 2. ทดสอบลากจากตำแหน่งที่ 3 (index 2) ไปวางที่ตำแหน่งที่ 1 (index 0)
        const sourceHandle = this.page.getByRole('img', { name: 'grab-dots' }).nth(2);
        const targetPosition = this.page.getByRole('img', { name: 'grab-dots' }).nth(0);

        await sourceHandle.dragTo(targetPosition);
        await this.page.waitForTimeout(500); // รอ animation

        // 3. ตรวจสอบว่าลำดับเปลี่ยนแปลง
        const newOrder = await getChannelOrder();
        console.log('ลำดับหลังลาก:', newOrder);

        expect(newOrder).not.toEqual(initialOrder);
        expect(newOrder[0]).toBe(initialOrder[2]); // ตำแหน่งที่ 3 ย้ายมาที่ตำแหน่งที่ 1
    }

    // --- Voice Selection (Select Voice Popup) ---

    async TC_020_CheckSelectVoiceButton() {
        // ตรวจสอบปุ่มเลือกเสียง (เลือกเสียงพากย์)
        await this.page.locator('.no-speaker-text').first().click();
        await this.page.getByRole('button', { name: 'All voice' }).click();
        await this.page.getByRole('button', { name: 'เสียงพรีเมี่ยม' }).click();
        await this.page.getByRole('button', { name: 'เสียงฟรี' }).click();
        await this.page.getByRole('button', { name: 'รายการโปรด' }).click();
        await this.page.getByRole('button', { name: 'All voice' }).click();
        await this.page.getByRole('button', { name: 'ใช้เสียงนี้' }).first().click();
    }

    async TC_021_CheckNextPageButton() {
        // ตรวจสอบปุ่ม > ถัดไป
        await this.page.locator('.next').click();
    }

    async TC_022_CheckPreviousPageButton() {
        // ตรวจสอบปุ่ม < ก่อนหน้า
        await this.page.locator('.back').click();
    }

    async TC_023_CheckPageNumberPagination() {
        // ตรวจสอบปุ่ม เลขหน้าPop up Select Voice
        await this.page.getByRole('button', { name: '2', exact: true }).click();
        await this.page.getByRole('button', { name: '1', exact: true }).click();
    }

    async TC_024_CheckSearchVoiceInput() {
        const voiceNames = ['โอมาร์', 'ไซเรน', 'คุณงาม'];

        for (const voiceName of voiceNames) {
            console.log(`\nทดสอบค้นหาเสียง: "${voiceName}"`);

            // เปิด search
            await this.page.locator('.mat-icon.notranslate.search-icon').click();

            // กรอกชื่อเสียงพากย์
            const searchInput = this.page.getByRole('textbox', {
                name: 'ค้นหาชื่อเสียงพากย์ที่ต้องการ เช่น เอวา'
            });
            await searchInput.click();
            await searchInput.clear(); // ล้างค่าเก่าก่อน
            await searchInput.fill(voiceName);

            // รอผลการค้นหา
            await this.page.waitForTimeout(500);

            // ตรวจสอบว่ามีผลลัพธ์แสดง
            const resultText = this.page.getByText(/ผลลัพธ์การค้นหา : ทั้งหมด \d+/);
            await expect(resultText).toBeVisible();

            // ดึงจำนวนผลลัพธ์
            const resultCount = await resultText.textContent();
            console.log(`พบผลลัพธ์: ${resultCount}`);

            // ตรวจสอบว่าพบอย่างน้อย 1 ผล
            expect(resultCount).toMatch(/ทั้งหมด [1-9]\d*/);
        }
    }

    async TC_025_CheckClearSearchButton() {
        // ตรวจสอบปุ่ม X ที่ช่องค้นหา
        await this.page.getByRole('textbox', { name: 'ค้นหาชื่อเสียงพากย์ที่ต้องการ เช่น เอวา' }).click();
        await this.page.getByRole('textbox', { name: 'ค้นหาชื่อเสียงพากย์ที่ต้องการ เช่น เอวา' }).fill('โอมาร์');
        await this.page.locator('.mat-icon.notranslate.search-icon').click();
    }

    async TC_026_CheckVoiceTypeCheckbox() {
        // ตรวจสอบ Check box ประเภทเสียง (ฟรี/พรีเมียม)
        await this.page.locator('.mat-mdc-tooltip-trigger.speaker-display').click();
        await this.page.getByRole('button', { name: 'เสียงพรีเมี่ยม' }).click();
        await this.page.getByRole('button', { name: 'เสียงฟรี' }).click();
    }

    async TC_027_CheckPremiumVoiceQuota() {
        // ตรวจสอบการใช้เสียง premium โควต้าฟรี 3 ครั้งต่อวัน (กรณีไม่มี subscription)
    }

    async TC_028_CheckPremiumVoiceOverLimit() {
        // ตรวจสอบการใช้เสียง premium เมื่อสร้างเสียงครบ 3 ครั้งแล้ว (กรณีไม่มี subscription)
    }

    async TC_029_CheckLanguageFilter() {
        // ตรวจสอบ Filter ภาษา ใน popup เลือกเสียงพากย์
        await this.page.locator('.mat-icon.notranslate.premium-circle').click();
        await this.page.getByRole('button', { name: 'ภาษา' }).click();
    }

    async TC_030_CheckStyleFilter() {
        // ตรวจสอบ Filter สไตล์ ใน popup เลือกเสียงพากย์
        await this.page.getByRole('button', { name: 'สไตล์' }).click();
    }

    async TC_031_CheckCategoryFilter() {
        // ตรวจสอบ Filter หมวดหมู่ ใน popup เลือกเสียงพากย์
        await this.page.getByRole('button', { name: 'หมวดหมู่' }).click();
    }

    async TC_032_CheckGenderAgeFilter() {
        // ตรวจสอบ Filter เพศ/วัย ใน popup เลือกเสียงพากย์
        await this.page.getByRole('button', { name: 'เพศ/วัย' }).click();
    }

    async TC_033_CheckFreeVoiceCheckbox() {
        // ตรวจสอบ checkboxเสียงฟรี
        await this.page.getByRole('button', { name: 'เสียงฟรี' }).click();
    }

    async TC_034_CheckFavoriteStar() {
        // ตรวจสอบการแสดงรายการโปรดเมื่อกดติดดาว
        await this.page.getByRole('button', { name: 'All voice' }).click();
        await this.page.locator('div:nth-child(2) > app-speaker-card > .speaker-card > .details > .mat-icon.notranslate.favorite').first().click();
    }

    async TC_035_CheckSupportedLanguagesInFilter() {
        // การแสดงภาษาที่พูดได้ใน pop up filter
        await this.page.locator('div:nth-child(2) > app-speaker-card > .speaker-card > .details > .mat-icon.notranslate.favorite').first().click();
        await this.page.locator('.scrollable-content-grid > .animated-border-blue > app-speaker-card > .speaker-card > .details > .main-row-2 > .flag-list > .flag').click();
    }

    // --- Voice Generation & Controls ---

    async TC_036_CheckTextEditorInput() {
        // ตรวจสอบช่องพิมพ์ข้อความในช่อง Gen เสียง
    
    }

    async TC_037_CheckLanguageDropdown() {
        // ตรวจสอบ Dropdown เลือกภาษา
    }

    async TC_038_CheckLanguageDropdownWhenVoiceSelected() {
        // ตรวจสอบ Dropdown เลือกภาษา กรณียังเลือกเสียงพากย์
    }

    async TC_039_CheckSpeedDropdown() {
        // ตรวจสอบ Dropdown เลือกความเร็วเสียง
    }

    async TC_040_CheckVolumeDropdown() {
        // ตรวจสอบ Dropdown เลือกความดังเสียงGenerate Voice
    }

    async TC_041_CheckGenerateVoiceProcess() {
        // ตรวจสอบการสร้างเสียงพากย์
    }

    async TC_042_CheckTextLimitExceeded() {
        // ตรวจสอบการสร้างเสียงพากย์ เมื่อเกิน limit text
    }

    async TC_043_CheckTextLimitPopup() {
        // ตรวจสอบ Pop up เมื่อเกิน limit text (กรณียังไม่สมัคร more text)
    }

    async TC_044_CheckGenWithoutVoiceSelected() {
        // ตรวจสอบการสร้างเสียงพากย์กรณียังไม่ได้เลือกเสียงพากย์
    }

    async TC_045_CheckTextLanguageMismatch() {
        // ตรวจสอบการสร้างเสียงพากย์กรณีเขียนข้อความไม่ตรงกับภาษาที่เลือก
    }

    async TC_046_CheckTextAreaAfterGen() {
        // ตรวจสอบช่องพิมพ์ข้อความกรณีกดสร้างเสียงแล้ว
    }

    async TC_047_CheckGenerateButton() {
        // ตรวจสอบปุ่มสร้างเสียง
    }

    async TC_048_CheckDelayButton() {
        // ตรวจสอบปุ่มหน่วงเวลา
    }

    async TC_049_CheckIncreaseDelay() {
        // ตรวจสอบปุ่ม " + " ที่ปุ่มหน่วงเวลา
    }

    async TC_050_CheckDecreaseDelay() {
        // ตรวจสอบปุ่ม " - " ที่ปุ่มหน่วงเวลา
    }

    async TC_051_CheckSplitTextButton() {
        // ตรวจสอบปุ่มแบ่งข้อความ
    }

    async TC_052_CheckDeleteTextBox() {
        // ตรวจสอบปุ่มลบกล่องข้อความ
    }

    // --- AI Tools ---

    async TC_053_CheckAIToolsButton() {
        // ตรวจสอบปุ่ม "แปลภาษา / ให้ AI เขียน" (AI Tool)
    }

    async TC_054_CheckTranslationFunction() {
        // ตรวจสอบการแปลภาษา
    }

    async TC_055_CheckTranslateWithoutText() {
        // ตรวจสอบปุ่มแปลภาษากรณียังไม่ได้พิมพ์ข้อความ
    }

    async TC_056_CheckMarAdsFunction() {
        // ตรวจสอบการใช้ฟังก์ชััน MarAds (AI Tool)
    }

    async TC_057_CheckStoryFunction() {
        // ตรวจสอบการใช้ฟังก์ชััน Story (AI Tool)
    }

    // --- Playback & Downloads ---

    async TC_058_CheckPlayVoiceButton() {
        // ตรวจสอบปุ่ม Play เล่นเสียง
    }

    async TC_059_CheckEditDownloadFunctionality() {
        // ตรวจสอบปุ่มแก้ไขDownloand Functionality (Text box)
    }

    async TC_060_CheckDownloadSingleBox() {
        // ตรวจสอบปุ่มดาวน์โหลดเสียงในช่อง Gen เสียง
    }

    async TC_061_CheckDownloadPopupDisplay() {
        // ตรวจสอบการแสดง Pop up เมื่อกดดาวน์โหลดในช่อง Gen เสียง
    }

    async TC_062_CheckFileFormatDropdown() {
        // ตรวจสอบ Dropdown listเลือก นามสกุลไฟล์เสียงใน Pop up ดาวน์โหลด
    }

    async TC_063_CheckCancelDownloadPopup() {
        // ตรวจสอบปุ่ม ยกเลิก ใน Pop up ดาวน์โหลด
    }

    async TC_064_CheckCloseDownloadPopup() {
        // ตรวจสอบปุ่ม x ใน Pop up ดาวน์โหลด
    }

    async TC_065_CheckVoiceDownloadProcess() {
        // ตรวจสอบการดาวน์โหลดเสียง
    }

    async TC_066_CheckCloseAfterDownloadPopup() {
        // ตรวจสอบปุ่มปิด Pop up หลังดาวน์โหลด
    }

    async TC_067_CheckDownloadInsufficientPoints() {
        // ตรวจสอบปุ่มดาวน์โหลดในช่อง Gen เสียง กรณีมี Point ไม่เพียงพอ
    }

    async TC_068_CheckCloseInsufficientPointsPopup() {
        // ตรวจสอบ ปุ่ม x ใน Pop up แจ้งเตือน พอยท์ไม่เพียงพอ
    }

    async TC_069_CheckHotDealPromotion() {
        // ตรวจสอบการซื้อโปรโมชั่น Hot deal ใน Pop up แจ้งเตือน พอยท์ไม่เพียงพอ
    }

    async TC_070_CheckClickInInsufficientPointsPopup() {
        // ตรวจสอบปุ่ม คลิก ในPop up แจ้งเตือน พอยท์ไม่เพียงพอ
    }

    async TC_071_CheckCollapseDownloadSection() {
        // ตรวจสอบปุ่มหุบตรงหมวดดาวน์โหลดเสียงทั้งหมด
    }

    async TC_072_CheckCollapseEditMisreadingSection() {
        // ตรวจสอบปุ่มหุบตรงหมวดแก้ไขคำอ่านผิด
    }

    // --- Download All Functions ---

    async TC_073_CheckDownloadAllZip() {
        // ตรวจสอบการกดปุ่ม ดาวน์โหลดทั้งหมด (ดาวน์โหลดไฟล์ Zip)
    }

    async TC_074_CheckDownloadAllSingleFile() {
        // ตรวจสอบการกดปุ่ม ดาวน์โหลดทั้งหมด (รวมเป็นไฟล์เดียว)
    }

    async TC_075_CheckCancelDownloadZip() {
        // ตรวจสอบการกดปุ่ม ยกเลิก (ดาวน์โหลดไฟล์ Zip)
    }

    async TC_076_CheckCancelDownloadSingleFile() {
        // ตรวจสอบการกดปุ่ม ยกเลิก (รวมเป็นไฟล์เดียว)
    }

    // --- Auto Generate Functions ---

    async TC_077_CheckAutoGenerateButton() {
        // ตรวจสอบการกดปุ่ม สร้างอัตโนมัติ
    }

    async TC_078_CheckCancelAutoGeneratePopup() {
        // ตรวจสอบการกดปุ่ม ยกเลิก (ใน Pop up สร้างอัตโนมัติ)
    }

    async TC_079_CheckPauseGeneration() {
        // ตรวจสอบการกดปุ่ม หยุด ⏸️
    }

    async TC_080_CheckResumeGeneration() {
        // ตรวจสอบการกดปุ่ม สร้างต่อ ▶️
    }

    async TC_081_CheckStopGeneration() {
        // ตรวจสอบการกดปุ่ม เลิกสร้าง
    }

    async TC_082_CheckContinueAfterStopPopup() {
        // ตรวจสอบการกดปุ่ม สร้างต่อ (ใน Pop up หยุดการสร้างอัตโนมัติ)
    }

    // --- Import / Export Functions ---

    async TC_083_CheckCollapseImportExportSection() {
        // ตรวจสอบปุ่มหุบตรงหมวดนำไฟล์เข้า/นำไฟล์ออก
    }

    async TC_084_CheckInfoIconImportExport() {
        // ตรวจสอบปุ่ม i ข้างๆ ปุ่มหุบตรงหมวดนำไฟล์เข้า/นำไฟล์ออก
    }

    async TC_085_CheckUploadDocFile() {
        // ตรวจสอบการอัปโหลดไฟล์ .doc สร้างโปรเจค
    }

    async TC_086_CheckGenAndDownloadMp3Wav() {
        // ตรวจสอบการสร้างและดาวน์โหลด ไฟล์ mp3 & wav
    }

    async TC_087_CheckSplitByQuotes() {
        // ตรวจสอบการสร้างโดยแบ่งกล่องด้วยเครื่องหมายคำพูด (“)
    }

    async TC_088_CheckSplitByCharacterLimit() {
        // ตรวจสอบการตัดข้อความตามตัวอักษร
    }

    async TC_089_CheckImportInsufficientPoints() {
        // ตรวจสอบการสร้างและดาวน์โหลด (กรณี Point ไม่พอ)
    }

    async TC_090_CheckLanguageDocMismatch() {
        // ตรวจสอบการสร้าง (กรณี เลือกภาษาไม่ตรงกับไฟล์ Doc)
    }

    async TC_091_CheckUploadCsvFile() {
        // ตรวจสอบการอัปโหลดไฟล์ .csv
    }

    async TC_092_CheckConfirmXlsxUpload() {
        // ตรวจสอบการกดปุ่มยืนยันในกรณีอัปโหลดไฟล์ .xlsx ใน pop up นำไฟล์เข้า
    }

    async TC_093_CheckDownloadCsv() {
        // ตรวจสอบ ดาวน์โหลด .csv
    }

    async TC_094_CheckCloseExportPopup() {
        // ตรวจสอบปิด pop up นำไฟล์ออก
    }

    // --- Edit Misreading Functions ---

    async TC_095_CheckEditWrittenWord() {
        // ตรวจสอบการพิมพ์แก้ไขคำอ่านผิด ในกล่องคำเขียน
    }

    async TC_096_CheckEditReadingWord() {
        // ตรวจสอบการพิมพ์แก้ไขคำอ่านผิด ในกล่องคำอ่าน
    }

    async TC_097_CheckListenWrittenWord() {
        // ตรวจสอบฟังเสียง 🔈 ในช่อง"คำเขียน"ในหมวดแก้ไขคำอ่านผิด
    }

    async TC_098_CheckListenReadingWord() {
        // ตรวจสอบฟังเสียง 🔈 ในช่อง"คำอ่าน"ในหมวดแก้ไขคำอ่านผิด
    }

    async TC_099_CheckAddMoreMisreadingWords() {
        // ตรวจสอบปุ่ม เพิ่มคำอื่นๆ ในรายการแก้ไขคำอ่านผิด
    }

    async TC_100_CheckSaveMisreadingList() {
        // ตรวจสอบปุ่ม บันทึก ในรายการแก้ไขคำอ่านผิด
    }

    async TC_101_CheckViewAllMisreadings() {
        // ตรวจสอบปุ่ม ดูทั้งหมด ในรายการแก้ไขคำอ่านผิด
    }

    async TC_102_CheckPreviousPageMisreading() {
        // ตรวจสอบ ปุ่ม < ในหน้ารายการคำอ่านผิด
    }

    async TC_103_CheckNextPageMisreading() {
        // ตรวจสอบ ปุ่ม > ในหน้ารายการคำอ่านผิด
    }

    async TC_104_CheckPaginationNumbersMisreading() {
        // ตรวจสอบ ปุ่ม 1,2, 3, 4,..., ∞ ในหน้ารายการคำอ่านผิด
    }

    async TC_105_CheckEditMisreadingInList() {
        // ตรวจสอบปุ่มแก้ไขคำอ่านผิดในรายการคำอ่านผิด
    }

    async TC_106_CheckConfirmEditMisreading() {
        // ตรวจสอบปุ่มตกลง ✔️ เมื่อแก้ไขคำอ่านผิด
    }

    async TC_107_CheckCancelEditMisreading() {
        // ตรวจสอบปุ่มยกเลิก ❌ เมื่อแก้ไขคำอ่านผิด
    }

    async TC_108_CheckDeleteMisreading() {
        // ตรวจสอบปุ่มลบ 🗑️ แก้ไขคำอ่านผิด
    }

    async TC_109_CheckCancelDeleteMisreadingPopup() {
        // ตรวจสอบปุ่มไม่ต้องการใน pop up ลบแก้ไขคำอ่านผิด
    }

    async TC_110_CheckConfirmDeleteMisreadingPopup() {
        // ตรวจสอบปุ่มนำออกใน pop up ลบแก้ไขคำอ่านผิด
    }

    // --- Advertisements ---

    async TC_111_CheckBannerClick() {
        // ตรวจสอบเมื่อกด ป้ายโฆษณา
    }

    async TC_112_CheckInterstitialAds() {
        // ตรวจสอบการแสดงโฆษณาขั้นช่วง
    }

    async TC_113_CheckCloseInterstitialAd() {
        // ตรวจสอบการกดปุ่มปิดโฆษณาขั้นช่วง
    }

    // --- Avatar Functions ---

    async TC_114_CheckCreateAvatarButton() {
        // ตรวจสอบการใช้งานปุ่ม สร้าง avatar
    }

    async TC_115_CheckUploadMenu() {
        // ตรวจสอบการใช้งานเมนู อัปโหลด
    }

    async TC_116_CheckYourLibraryMenu() {
        // ตรวจสอบการใช้งานเมนู คลังของคุณเมนู อัปโหลด
    }

    async TC_117_CheckUploadButton() {
        // ตรวจสอบการใช้งาน ปุ่ม Upload
    }

    async TC_118_CheckPromptInputBox() {
        // ตรวจสอบการใช้งานกล่องกรอก prompt
    }

    async TC_119_CheckGenAndDownloadAvatar() {
        // ตรวจสอบการใช้งานปุ่ม สร้างและดาวน์โหลด
    }
}