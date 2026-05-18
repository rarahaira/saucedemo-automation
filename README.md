# SauceDemo Automation

E2E test automation for [saucedemo.com](https://www.saucedemo.com) using Playwright + TypeScript.

## Framework & Tools

| Tool | Version |
|------|---------|
| Playwright | ^1.58.1 |
| TypeScript | ^5.9.3 |
| Node.js | ≥ 18 |

## Project Structure

```
├── pages/
│   ├── BasePage.ts         # Shared helper methods (click, fill, getText)
│   ├── LoginPage.ts        # Login form interactions
│   ├── InventoryPage.ts    # Product listing, add to cart
│   ├── CartPage.ts         # Cart view, checkout entry
│   └── CheckoutPage.ts     # Checkout steps and confirmation
├── tests/
│   ├── test-01-login-scenarios.spec.ts       # Login for all 6 users + negative case
│   ├── test-02-add-product-to-cart.spec.ts   # Add product and verify cart
│   └── test-03-checkout-flow.spec.ts         # Full checkout flow
├── utils/
│   └── testData.ts         # Users, URLs, messages, random data helpers
├── pomFixtures.ts          # Playwright fixtures (page objects + testData)
└── playwright.config.ts    # Browser config, timeouts, reporters
```

## Setup

```bash
npm install
npx playwright install chromium
```

## Running Tests

```bash
# Run all tests
npm test

# Run with browser visible
npm run test:headed

# Run specific test file
npx playwright test tests/test-01-login-scenarios.spec.ts

# Open HTML report
npm run test:report
```
