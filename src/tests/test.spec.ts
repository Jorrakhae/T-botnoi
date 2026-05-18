import { test } from "@playwright/test";

// import pages objects
import { LoginButton } from "../page/login.page";
import { MaradsPage } from "../page/studio/marads.page";
import { GenScriptPage } from "../page/studio/genscript.page";
import { GenSubPage } from "../page/studio/gensub.page";


test('Botnoi Voice MarAds and Gen Skript and Gen Sub Test', async ({ page }) => {

    test.setTimeout(420000);
    // Login Button
    const loginButton = new LoginButton(page);
    await loginButton.gotoLogin();
    await loginButton.Login();

    const maradsPage = new MaradsPage(page);
    await maradsPage.TC_129_navigateToMarads();
    await maradsPage.TC_130_basicProductInput();
    await maradsPage.TC_132_basicBrandInput();
    await maradsPage.TC_133_basicPriceInput();
    await maradsPage.TC_134_basicStyleSelect();
    await maradsPage.TC_136_basicSelectTime();
    await maradsPage.TC_137_basicAdditionalInfo();
    await maradsPage.TC_138_basicButtonGenerateCount();
    await maradsPage.TC_139_basicButtonGenerate();

    const genScriptPage = new GenScriptPage(page);
    await genScriptPage.navigateToGenSkript();
    await genScriptPage.TC_188_uploadImageAndGenerateScript();

    const genSubPage = new GenSubPage(page);
    await genSubPage.TC_003_navigateToGenSub();
    await genSubPage.TC_005_uploadAudioTranscribeAndConfirm();

});
