import { test } from '@playwright/test';
import { TextBoxPage } from '../pages/TextBoxPage';
import { user } from '../data/userData';

test('Submit TextBox', async ({ page }) => {

    const textbox = new TextBoxPage(page);

    await textbox.goto();

    await textbox.fillForm(user);

    await textbox.submit();

    await textbox.verifyResult(user);

});