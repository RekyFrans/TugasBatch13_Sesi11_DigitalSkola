import { By } from "selenium-webdriver";

class PageSort {
    static dropdown1 = By.xpath('//*[@id="header_container"]/div[2]/div/span/select');
    static dropdownSortZtoA = By.xpath('//*[@id="header_container"]/div[2]/div/span/select/option[2]');
}

// pakai ini buat ESM support
export default PageSort;