import { Locator, Page, expect } from '@playwright/test';

export class TextBoxPage {

    constructor(private page: Page){}

    // Input
    txtFullName = this.page.locator('#userName');
    txtEmail = this.page.locator('#userEmail');
    txtCurrentAddress = this.page.locator('#currentAddress');
    txtPermanentAddress = this.page.locator('#permanentAddress');

    btnSubmit = this.page.locator('#submit');

    // Output
    lblName = this.page.locator('#name');
    lblEmail = this.page.locator('#email');
    lblCurrentAddress = this.page.locator('#currentAddress.mb-1');
    lblPermanentAddress = this.page.locator('#permanentAddress.mb-1');

    async goto(){
        await this.page.goto('https://demoqa.com/text-box');
    }

    async fillForm(data:any){

        await this.txtFullName.fill(data.name);

        await this.txtEmail.fill(data.email);

        await this.txtCurrentAddress.fill(data.currentAddress);

        await this.txtPermanentAddress.fill(data.permanentAddress);
    }

    async submit(){

        await this.btnSubmit.scrollIntoViewIfNeeded();

        await this.btnSubmit.click();
    }

    async verifyResult(data:any){

        await expect(this.lblName)
            .toContainText(data.name);

        await expect(this.lblEmail)
            .toContainText(data.email);

        await expect(this.lblCurrentAddress)
            .toContainText(data.currentAddress);

        await expect(this.lblPermanentAddress)
            .toContainText(data.permanentAddress);
    }
}