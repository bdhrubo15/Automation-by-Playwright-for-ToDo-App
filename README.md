# 🎭 Playwright Automation Testing — ToDo App

A practical **UI automation testing project using Playwright and JavaScript**, created to practice automated functional testing of a ToDo application.

The project covers test execution, assertions, test organization, screenshots, videos, traces, and HTML reporting.

---

## 🧪 Project Overview

The purpose of this project is to automate important user workflows in a ToDo application and verify that the application behaves as expected.

### Testing Areas

* ✅ Functional UI Testing
* ✅ Positive Testing
* ❌ Negative Testing
* 🧪 Test Assertions
* 🏷️ Test Tagging
* 📸 Screenshot Capture
* 🎥 Video Recording
* 🔍 Trace Collection
* 🌐 Cross-Browser Testing
* 📊 HTML Test Reporting
* 🔄 Automated Test Execution

---

## 🛠️ Tools & Technologies

<p align="left">

<a href="https://playwright.dev/" target="_blank">
<img src="https://playwright.dev/img/playwright-logo.svg" alt="Playwright" width="50" height="50"/>
</a>

<a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">
<img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg" alt="JavaScript" width="50" height="50"/>
</a>

<a href="https://git-scm.com/" target="_blank">
<img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/git/git-original.svg" alt="Git" width="50" height="50"/>
</a>

<a href="https://github.com/" target="_blank">
<img src="https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png" alt="GitHub" width="50" height="50"/>
</a>

</p>

* Playwright
* JavaScript
* Node.js
* Git
* GitHub

---

## 📋 Test Scenarios

| #  | Test Scenario                               | Type          |
| -- | ------------------------------------------- | ------------- |
| 01 | Verify ToDo application loads successfully  | Functional    |
| 02 | Add a new ToDo item                         | Positive      |
| 03 | Verify newly added ToDo                     | Functional    |
| 04 | Mark ToDo as completed                      | Functional    |
| 05 | Edit an existing ToDo                       | Functional    |
| 06 | Delete a ToDo item                          | Functional    |
| 07 | Validate empty/invalid input                | Negative      |
| 08 | Verify completed ToDo state                 | Functional    |
| 09 | Verify ToDo list after multiple operations  | Regression    |
| 10 | Verify application behavior across browsers | Compatibility |

---

## 🔍 Playwright Features Practiced

### Locators

```javascript
page.getByRole()
page.getByText()
page.getByLabel()
page.locator()
```

### Assertions

```javascript
await expect(page).toHaveTitle();
await expect(page.locator()).toBeVisible();
await expect(page.locator()).toHaveText();
```

### Test Hooks

```javascript
test.beforeEach()
test.afterEach()
```

### Test Organization

Tests are organized using Playwright's test structure and tags.

Example:

```javascript
test('Add new todo @sanity', async ({ page }) => {
    // test steps
});
```

---

## 📸 Screenshots & 🎥 Videos

The project is configured to capture evidence during test execution.

### Screenshots

Screenshots help investigate failed tests and document the application state.

### Videos

Test execution videos can be used to review the sequence of actions performed by the automation.

### Trace

Playwright Trace Viewer is used to investigate failures and understand:

* Actions performed
* Page snapshots
* Network activity
* Console information
* Test timing

---

## 📊 HTML Test Report

After test execution, Playwright generates an HTML report containing:

* Test results
* Passed tests
* Failed tests
* Test duration
* Error details
* Screenshots
* Trace information

---

## ▶️ How to Run

### 1. Clone the repository

```bash
git clone https://github.com/bdhrubo15/YOUR_REPOSITORY_NAME.git
```

### 2. Navigate to the project

```bash
cd YOUR_REPOSITORY_NAME
```

### 3. Install dependencies

```bash
npm install
```

### 4. Install Playwright browsers

```bash
npx playwright install
```

### 5. Run all tests

```bash
npx playwright test
```

### 6. Run tests with browser visible

```bash
npx playwright test --headed
```

### 7. Run a specific test

```bash
npx playwright test tests/your-test.spec.js
```

### 8. Run tests using a tag

```bash
npx playwright test --grep "@sanity"
```

### 9. View the HTML report

```bash
npx playwright show-report
```

---

## 🌐 Browser Testing

The project can be configured to execute tests against multiple browsers:

* 🌐 Chromium
* 🦊 Firefox
* 🧭 WebKit

Example:

```bash
npx playwright test --project=chromium
```

---

## 📁 Project Structure

```text
Playwright-ToDo-Automation/
│
├── tests/
│   └── todo.spec.js
│
├── test-results/
│
├── playwright-report/
│
├── playwright.config.js
├── package.json
├── package-lock.json
└── README.md
```

---

## 🎯 Skills Demonstrated

Through this project, I practiced:

* UI test automation
* Test case automation
* Playwright locators
* Assertions
* Test hooks
* Test tagging
* Cross-browser testing
* Screenshot & video capture
* Trace analysis
* HTML reporting
* Debugging failed tests
* Git & GitHub workflow

---

## 🚀 Future Improvements

* [ ] Add Page Object Model (POM)
* [ ] Add API testing
* [ ] Add test data management
* [ ] Add environment configuration
* [ ] Integrate with GitHub Actions
* [ ] Add CI/CD pipeline
* [ ] Improve test coverage
* [ ] Add more negative test scenarios

---

## 👨‍💻 Author

### Badruddoza Dhrubo

**Software QA Engineer | UI/UX Designer | CSE Graduate**

📧 **Email:** [bdhrubo15@gmail.com](mailto:bdhrubo15@gmail.com)

🔗 **GitHub:** https://github.com/bdhrubo15

🔗 **LinkedIn:** https://linkedin.com/in/badruddoza-dhrubo15

🎨 **Portfolio:** https://badruddoza-dhrubo15.framer.website/

---

<div align="center">

### 🎭 Automate. Test. Analyze. Improve. 🚀

</div>
