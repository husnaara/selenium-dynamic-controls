
const { Builder, By, until } = require("selenium-webdriver");
const assert = require("assert");

describe("Dynamic Controls Tests", function () {
    this.timeout(30000);

    let driver;

    beforeEach(async function () {
        driver = await new Builder()
            .forBrowser("chrome")
            .build();

        await driver.get(
            "https://the-internet.herokuapp.com/dynamic_controls"
        );
    });

    afterEach(async function () {
        if (driver) {
            await driver.quit();
        }
    });

    it("Test 1: Remove the checkbox", async function () {
        const removeButton = await driver.findElement(
            By.xpath("//button[text()='Remove']")
        );

        await removeButton.click();

        await driver.wait(
            until.elementLocated(By.id("message")),
            10000
        );

        await driver.wait(async function () {
            const message = await driver.findElement(By.id("message"));
            return (await message.getText()) === "It's gone!";
        }, 10000);

        await driver.wait(async function () {
            const checkboxes = await driver.findElements(
                By.css("#checkbox input[type='checkbox']")
            );

            return checkboxes.length === 0;
        }, 10000);

        const message = await driver.findElement(By.id("message"));

        assert.strictEqual(await message.getText(), "It's gone!");

        const checkboxes = await driver.findElements(
            By.css("#checkbox input[type='checkbox']")
        );

        assert.strictEqual(checkboxes.length, 0);

        console.log("Test 1 Passed: Checkbox removed successfully");
    });

    it("Test 2: Enable the text field", async function () {
        const inputField = await driver.findElement(
            By.css("#input-example input")
        );

        // Verify that the field is initially disabled
        assert.strictEqual(await inputField.isEnabled(), false);

        const enableButton = await driver.findElement(
            By.xpath("//button[text()='Enable']")
        );

        await enableButton.click();

        // Explicit wait until the input becomes enabled
        await driver.wait(
            until.elementIsEnabled(inputField),
            10000
        );

        // Wait until success message appears
        await driver.wait(async function () {
            const message = await driver.findElement(By.id("message"));
            return (await message.getText()) === "It's enabled!";
        }, 10000);

        const name = "Husna";

        await inputField.sendKeys(name);

        const enteredName = await inputField.getAttribute("value");

        assert.strictEqual(enteredName, name);

        const message = await driver.findElement(By.id("message"));

        assert.strictEqual(
            await message.getText(),
            "It's enabled!"
        );

        console.log("Test 2 Passed: Text field enabled successfully");
    });
});
