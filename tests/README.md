# Selenium Dynamic Controls Assignment

## Project Overview

This project automates two test cases on the Dynamic Controls page using Selenium WebDriver and JavaScript.

Website: https://the-internet.herokuapp.com/dynamic_controls

## Technologies Used

- JavaScript
- Node.js
- Selenium WebDriver
- Mocha
- Google Chrome

## Test Cases

### Test 1: Remove Checkbox
- Click the Remove button.
- Verify that the message "It's gone!" appears.
- Verify that the checkbox is no longer present on the page.

### Test 2: Enable Text Field
- Verify that the text field is initially disabled.
- Click the Enable button.
- Wait until the field becomes enabled.
- Enter a name.
- Verify the entered name.
- Verify that the message "It's enabled!" appears.

## Features

- Explicit waits
- No driver.sleep()
- Fresh browser session for each test
- Assertions for verification

## Installation

```bash
npm install
```

## Run Tests

```bash
npm test
```

## Test Execution Screenshot

![Selenium Test Results](screenshots/tests-passed.png)
