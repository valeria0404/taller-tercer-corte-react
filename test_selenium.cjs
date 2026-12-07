const { Builder, By, until } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

const APP_URL = process.env.APP_URL || "http://localhost:5173";

(async function runSeleniumTest() {
  const options = new chrome.Options();
  const driver = await new Builder().forBrowser("chrome").setChromeOptions(options).build();

  try {
    await driver.get(APP_URL);

    await driver.findElement(By.css('input[type="email"]')).sendKeys("correo@ejemplo.com");
    await driver.findElement(By.css('input[type="password"]')).sendKeys("123456");
    await driver.findElement(By.css('button[type="submit"]')).click();

    await driver.wait(until.elementLocated(By.xpath("//h1[contains(., 'Panel Principal')]")), 8000);

    const inputs = await driver.findElements(By.css('input[type="text"]'));
    await inputs[0].sendKeys("Producto de prueba");
    await inputs[1].sendKeys("$50.000");
    await driver.findElement(By.xpath("//button[normalize-space()='Agregar']")).click();

    await driver.wait(until.elementLocated(By.xpath("//*[contains(., 'Producto de prueba')]")), 8000);

    console.log("Prueba E2E en Selenium finalizada sin errores.");
  } finally {
    await driver.quit();
  }
})();