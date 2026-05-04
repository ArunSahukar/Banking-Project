export class BasePage {
  constructor(page, baseURL) {
    this.page = page;
    this.baseURL = baseURL.replace(/\/$/, '');
  }

  async goto(path) {
    const normalizedPath = path.startsWith('/') ? path.slice(1) : path;
    await this.page.goto(`${this.baseURL}/${normalizedPath}`);
  }

  async submitForm(selector = 'input[type="submit"], button[type="submit"]') {
    await Promise.all([
      this.page.waitForNavigation({ waitUntil: 'networkidle', timeout: 10000 }).catch(() => null),
      this.page.click(selector),
    ]);
  }

  async getPageText() {
    return this.page.textContent('body');
  }

  async getElementText(selector) {
    return this.page.locator(selector).textContent();
  }
}
