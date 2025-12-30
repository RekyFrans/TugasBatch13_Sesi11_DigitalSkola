import { Builder, By, until } from 'selenium-webdriver';
import assert from 'assert';
import chrome from 'selenium-webdriver/chrome.js';
//const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

import fs from 'fs';
import { PNG } from "pngjs";
import pixelmatch from "pixelmatch";
import page_login from '../Pages/page_login.js';

describe('Google Search Test', function () {
    let driver;
    
    //Tambahkan Hook
    afterEach(async function () {
        console.log('ini dalam afterEach() hook')
    });

    // Visit & Login ke web Saucedemo 
    it.only('Visit & Login SauceDemo', async function () {
        driver = await new Builder().forBrowser('chrome').build();
        await driver.get('https://www.saucedemo.com');
        
        //Input field untuk Login
        let inputUsernamePOM = await driver.findElement(page_login.inputUsername)
        let inputPasswordPOM = await driver.findElement(page_login.inputPassword)
        let buttonLoginPOM = await driver.findElement(page_login.buttonLogin)
        
        //Action untuk Login
        await inputUsernamePOM.sendKeys('standard_user')
        await inputPasswordPOM.sendKeys('secret_sauce')
        await buttonLoginPOM.click()

        //menampilkan elemen 
        let buttonCart = await driver.wait(
            until.elementLocated(By.xpath('//*[@data-test="shopping-cart-link"]')), 
            10000
        );
        await driver.wait(until.elementIsVisible(buttonCart), 500000, 'Berhasil Login Shopping cart tampil');

        // Assert
        await buttonCart.isDisplayed()

        await driver.quit();

    })

    //Sort Z to A
    it('Sort Z-A', async function () {
        //Sort Z-A
        //let Header1 = await driver.findElement(By.xpath('//*[@id="header_container"]/div[2]/div/span'))
        let dropdown1 = await driver.findElement(By.xpath('//*[@id="header_container"]/div[2]/div/span/select')) 
        let dropdownSortZtoA = await driver.findElement(By.xpath('//*[@id="header_container"]/div[2]/div/span/select/option[2]'))
            
        //Action Sort
        //await Header1.click()
        await dropdown1.click()
        await dropdownSortZtoA.click()    
        await delay(1000) // Jeda 1 detik
    })

    //Sort A to Z
    it('Sort A-Z', async function () {
        //let Header1 = await driver.findElement(By.xpath('//*[@id="header_container"]/div[2]/div/span'))
        let dropdown2 = await driver.findElement(By.xpath('//*[@id="header_container"]/div[2]/div/span/select')) 
        let dropdownSortAtoZ = await driver.findElement(By.xpath('//*[@id="header_container"]/div[2]/div/span/select/option[1]'))
            
        //Action Sort
        //await Header1.click()
        await dropdown2.click()
        await dropdownSortAtoZ.click()    
        await delay(1000) // Jeda 1 detik
        await driver.quit();
    })

    //Test Visual Halaman Login
    it('Visual Halaman Login', async function () {
        //Visit Page
        driver = await new Builder().forBrowser('chrome').build();
        await driver.get('https://www.saucedemo.com');
        
        const title = await driver.getTitle();
        assert.strictEqual(title, 'Swag Labs');
        
        //Screenshot Halaman Login saat ini
        let screenshot = await driver.takeScreenshot();
        let imgBuffer = Buffer.from(screenshot, "base64");
        fs.writeFileSync("current.png", imgBuffer);

        //Mengambil Baseline
        if (!fs.existsSync("baseline.png")) {
                fs.copyFileSync("current.png", "baseline.png");
                console.log("Baseline image saved.");
        }

        // Compare baseline.png dan current.png
        let img1 = PNG.sync.read(fs.readFileSync("baseline.png"));
        let img2 = PNG.sync.read(fs.readFileSync("current.png"));
        let { width, height } = img1;
        let diff = new PNG({ width, height });
        
        // Matching 2 Gambar
        let numDiffPixels = pixelmatch(img1.data, img2.data, diff.data, width, height, { threshold: 0.1 });

        //Hasil Komparasi
        fs.writeFileSync("diff.png", PNG.sync.write(diff));

        //Cek ada berapa Pixel perbedaannya
        if (numDiffPixels > 0) {
            console.log(`Visual differences found! Pixels different: ${numDiffPixels}`);
        } else {
            console.log("No visual differences found.");
        }

        driver.quit()      

    })
});