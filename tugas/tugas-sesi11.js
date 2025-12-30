import { Builder, By, until } from 'selenium-webdriver';
import assert from 'assert';
import chrome from 'selenium-webdriver/chrome.js';
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

import fs from 'fs';
import { PNG } from "pngjs";
import pixelmatch from "pixelmatch";
import PageLogin from '../Pages/page_login.js';
import PageSort from '../Pages/page_sort.js';

describe('Google Search Test', function () {
    let driver;
    
    //Tambahkan Hook
    afterEach(async function () {
        console.log('ini dalam afterEach() hook')
    });

    // Visit & Login ke web Saucedemo 
    it('Visit & Login SauceDemo', async function () {
        driver = await new Builder().forBrowser('chrome').build();
        await driver.get('https://www.saucedemo.com');
        
        //Input field untuk Login
        let inputUsernamePOM = await driver.findElement(PageLogin.inputUsername)
        let inputPasswordPOM = await driver.findElement(PageLogin.inputPassword)
        let buttonLoginPOM = await driver.findElement(PageLogin.buttonLogin)
        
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
    })

    //Sort Z to A
    it('Sort Z-A', async function () {
        //Sort Z-A
        let dropdown1POM = await driver.findElement(PageSort.dropdown1) 
        let dropdownSortZtoAPOM = await driver.findElement(PageSort.dropdownSortZtoA)   
        //Action Sort
        await dropdown1POM.click()
        await dropdownSortZtoAPOM.click()  
        await delay(1000)
        driver.quit()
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
        fs.writeFileSync("current-login.png", imgBuffer);

        //Mengambil Baseline
        if (!fs.existsSync("baseline-login.png")) {
                fs.copyFileSync("current-login.png", "baseline-login.png");
                console.log("Baseline Page Login image saved.");
        }

        // Compare baseline.png dan current.png
        let img1 = PNG.sync.read(fs.readFileSync("baseline-login.png"));
        let img2 = PNG.sync.read(fs.readFileSync("current-login.png"));
        let { width, height } = img1;
        let diff = new PNG({ width, height });
        
        // Matching 2 Gambar
        let numDiffPixels = pixelmatch(img1.data, img2.data, diff.data, width, height, { threshold: 0.1 });

        //Hasil Komparasi
        fs.writeFileSync("diff-login.png", PNG.sync.write(diff));

        //Cek ada berapa Pixel perbedaannya
        if (numDiffPixels > 0) {
            console.log(`Visual differences found! Pixels different: ${numDiffPixels}`);
        } else {
            console.log("No visual differences found.");
        }
        driver.quit()      
    })

    //Test Visual Halaman After Sort Z-A
    it('Visual Halaman After Sort Z-A', async function () {
        //Visit Page
        driver = await new Builder().forBrowser('chrome').build();
        await driver.get('https://www.saucedemo.com');
        
        const title = await driver.getTitle();
        assert.strictEqual(title, 'Swag Labs');

        //Input Login
        let inputUsernamePOM = await driver.findElement(PageLogin.inputUsername)
        let inputPasswordPOM = await driver.findElement(PageLogin.inputPassword)
        let buttonLoginPOM = await driver.findElement(PageLogin.buttonLogin)
        
        //Action untuk Login
        await inputUsernamePOM.sendKeys('standard_user')
        await inputPasswordPOM.sendKeys('secret_sauce')
        await buttonLoginPOM.click()

        //Pilih Sort Z-A
        let dropdown1POM = await driver.findElement(PageSort.dropdown1) 
        let dropdownSortZtoAPOM = await driver.findElement(PageSort.dropdownSortZtoA)   
        //Action Sort
        await dropdown1POM.click()
        await dropdownSortZtoAPOM.click()
        
        //Screenshot Halaman Login saat ini
        let screenshot = await driver.takeScreenshot();
        let imgBuffer = Buffer.from(screenshot, "base64");
        fs.writeFileSync("current-sort.png", imgBuffer);

        //Mengambil Baseline
        if (!fs.existsSync("basline-sort.png")) {
                fs.copyFileSync("current-sort.png", "basline-sort.png");
                console.log("Baseline Page Sort image saved.");
        }

        // Compare baseline.png dan current.png
        let img1 = PNG.sync.read(fs.readFileSync("basline-sort.png"));
        let img2 = PNG.sync.read(fs.readFileSync("current-sort.png"));
        let { width, height } = img1;
        let diff = new PNG({ width, height });
        
        // Matching 2 Gambar
        let numDiffPixels = pixelmatch(img1.data, img2.data, diff.data, width, height, { threshold: 0.1 });

        //Hasil Komparasi
        fs.writeFileSync("diff-sort.png", PNG.sync.write(diff));

        //Cek ada berapa Pixel perbedaannya
        if (numDiffPixels > 0) {
            console.log(`Visual differences found! Pixels different: ${numDiffPixels}`);
        } else {
            console.log("No visual differences found.");
        }
        driver.quit()      
    })
});