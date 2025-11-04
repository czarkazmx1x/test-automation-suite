# Contributing to Test Automation Suite

Thank you for your interest in contributing to this project! This document provides guidelines and best practices for contributing.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Coding Standards](#coding-standards)
- [Testing Guidelines](#testing-guidelines)
- [Pull Request Process](#pull-request-process)
- [Reporting Issues](#reporting-issues)

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers and help them learn
- Focus on constructive feedback
- Maintain professional communication

## Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/test-automation-suite.git
   cd test-automation-suite
   ```
3. **Install dependencies**:
   ```bash
   npm install
   npx playwright install
   ```
4. **Create a branch** for your changes:
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Workflow

### Before Starting

1. Check existing issues and PRs to avoid duplicates
2. Create or comment on an issue describing what you plan to work on
3. Wait for feedback before starting major changes

### Making Changes

1. **Write clean, readable code**
2. **Follow existing patterns** in the codebase
3. **Add tests** for new features
4. **Update documentation** as needed
5. **Commit frequently** with clear messages

### Commit Messages

Follow conventional commit format:

```
type(scope): subject

body

footer
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `test`: Adding or updating tests
- `refactor`: Code refactoring
- `style`: Code style changes (formatting, etc.)
- `chore`: Maintenance tasks

**Examples:**
```bash
feat(playwright): add new login test for 2FA
fix(cypress): resolve cart count display issue
docs(readme): update installation instructions
test(selenium): add edge case for empty cart
```

## Coding Standards

### TypeScript/JavaScript

- Use **TypeScript** for Playwright tests
- Use **meaningful variable names**
- Use **const** by default, **let** when reassignment needed
- Avoid **var**
- Use **async/await** instead of promises
- Add **JSDoc comments** for public methods

### Page Object Model

```typescript
// Good Example
export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('[data-testid="username"]');
    this.passwordInput = page.locator('[data-testid="password"]');
  }

  async login(username: string, password: string): Promise<void> {
    await this.fillInput(this.usernameInput, username);
    await this.fillInput(this.passwordInput, password);
    await this.clickElement(this.loginButton);
  }
}
```

### Test Structure

```typescript
test.describe('Feature Name', () => {
  test.beforeEach(async ({ page }) => {
    // Setup before each test
  });

  test('should do something specific', async ({ loginPage }) => {
    // Arrange
    await loginPage.navigateToLoginPage();

    // Act
    await loginPage.login(username, password);

    // Assert
    expect(await loginPage.isLoggedIn()).toBeTruthy();
  });
});
```

### Naming Conventions

- **Files**: Use kebab-case (e.g., `login-page.spec.ts`)
- **Classes**: Use PascalCase (e.g., `LoginPage`)
- **Functions/Methods**: Use camelCase (e.g., `getUserData()`)
- **Constants**: Use UPPER_SNAKE_CASE (e.g., `MAX_RETRY_COUNT`)
- **Test descriptions**: Use clear, descriptive names

## Testing Guidelines

### Writing Tests

1. **One assertion per test** (when possible)
2. **Use descriptive test names** that explain what is being tested
3. **Keep tests independent** - no dependencies between tests
4. **Use test data from fixtures** - don't hardcode values
5. **Clean up after tests** - reset state when needed
6. **Handle async properly** - always await async operations

### Test Organization

```typescript
// ✅ Good
test.describe('Login Functionality', () => {
  test.describe('Valid Credentials', () => {
    test('should login with email and password', async ({ loginPage }) => {
      // Test implementation
    });
  });

  test.describe('Invalid Credentials', () => {
    test('should show error with wrong password', async ({ loginPage }) => {
      // Test implementation
    });
  });
});

// ❌ Bad
test('login test', async ({ page }) => {
  // Multiple unrelated assertions in one test
});
```

### Selectors

**Priority order:**
1. `data-testid` attributes (preferred)
2. Semantic locators (role, label, text)
3. CSS selectors
4. XPath (last resort)

```typescript
// ✅ Good
const loginButton = page.locator('[data-testid="login-button"]');
const heading = page.getByRole('heading', { name: 'Login' });

// ❌ Avoid
const button = page.locator('body > div > div > button:nth-child(3)');
```

### Waits and Timeouts

```typescript
// ✅ Good - Explicit wait
await page.waitForSelector('[data-testid="success-message"]');

// ✅ Good - Built-in auto-waiting
await page.click('[data-testid="submit"]');

// ❌ Bad - Hard wait
await page.waitForTimeout(5000);
```

## Pull Request Process

### Before Submitting

1. **Run all tests** locally:
   ```bash
   npm run test:all
   ```

2. **Format code**:
   ```bash
   npm run format  # if available
   ```

3. **Check for linting errors**:
   ```bash
   npm run lint  # if available
   ```

4. **Update documentation** if needed

5. **Rebase on latest main**:
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

### PR Description

Include:
- **What** changes were made
- **Why** the changes were necessary
- **How** to test the changes
- **Screenshots** (if UI changes)
- **Related issues** (e.g., "Fixes #123")

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] All existing tests pass
- [ ] New tests added for new features
- [ ] Manual testing completed

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-reviewed code
- [ ] Commented complex code
- [ ] Updated documentation
- [ ] No new warnings
```

### Review Process

1. Automated tests will run on your PR
2. Maintainers will review your code
3. Address feedback and update PR
4. Once approved, maintainer will merge

## Reporting Issues

### Bug Reports

Include:
- **Description** of the bug
- **Steps to reproduce**
- **Expected behavior**
- **Actual behavior**
- **Screenshots** (if applicable)
- **Environment** (OS, browser, Node version)
- **Error messages** and logs

### Feature Requests

Include:
- **Problem** you're trying to solve
- **Proposed solution**
- **Alternative solutions** considered
- **Additional context**

### Issue Template

```markdown
**Describe the bug**
A clear description of what the bug is.

**To Reproduce**
Steps to reproduce:
1. Go to '...'
2. Click on '...'
3. See error

**Expected behavior**
What you expected to happen.

**Screenshots**
If applicable, add screenshots.

**Environment:**
- OS: [e.g. Windows 11]
- Browser: [e.g. Chrome 120]
- Node version: [e.g. 20.10.0]

**Additional context**
Any other context about the problem.
```

## Questions?

If you have questions:
- Check existing documentation
- Search closed issues
- Open a new issue with the "question" label
- Reach out to maintainers

## Thank You!

Your contributions make this project better for everyone. We appreciate your time and effort! 🙏
