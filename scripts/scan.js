const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { chromium } = require('playwright');

(async () => {
  const root = process.cwd();
  const outDir = path.join(root, 'scans');
  const shotsDir = path.join(outDir, 'screenshots');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir);
  if (!fs.existsSync(shotsDir)) fs.mkdirSync(shotsDir);

  const pageNames = [
    'index.html',
    'shop.html',
    'product.html',
    'categories.html',
    'cart.html',
    'wishlist.html',
    'login.html',
    'signup.html',
    'contact.html',
    'careers.html',
    'help-center.html',
    'privacy-policy.html',
    'terms.html',
    'shipping.html',
    'returns-refunds.html',
    'press.html'
  ];

  const widths = [320,375,390,414,768,820,1024,1280,1440,1920];

  const results = [];

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1280, height: 1200 } });
  const page = await context.newPage();

  async function fileUrlFor(p) {
    const fp = path.join(root, p);
    if (fs.existsSync(fp)) return pathToFileURL(fp).href;
    return null;
  }

  async function findLinkContaining(startUrl, keywords) {
    try {
      await page.goto(startUrl, { waitUntil: 'load', timeout: 10000 });
      const href = await page.evaluate((kw) => {
        const anchors = Array.from(document.querySelectorAll('a'));
        for (const a of anchors) {
          if (!a.href) continue;
          const href = a.getAttribute('href') || a.href;
          for (const k of kw) {
            if (href.toLowerCase().includes(k)) return href;
          }
        }
        return null;
      }, keywords);
      if (!href) return null;
      try { return new URL(href, startUrl).href; } catch { return href; }
    } catch (e) {
      return null;
    }
  }

  for (const pname of pageNames) {
    let targetUrl = await fileUrlFor(pname);

    // Special handling for product, cart, wishlist when missing
    if (!targetUrl && pname === 'product.html') {
      const shopUrl = await fileUrlFor('shop.html') || await fileUrlFor('index.html');
      if (shopUrl) {
        const found = await findLinkContaining(shopUrl, ['product', 'item', 'details', 'product-page', 'p=']);
        if (found) targetUrl = found;
        else targetUrl = shopUrl; // fallback to shop
      }
    }

    if (!targetUrl && (pname === 'cart.html' || pname === 'wishlist.html')) {
      const start = await fileUrlFor('index.html') || await fileUrlFor('shop.html');
      if (start) {
        const keyword = pname === 'cart.html' ? ['cart', 'basket', 'checkout'] : ['wishlist', 'wish-list', 'favorites'];
        const found = await findLinkContaining(start, keyword);
        if (found) targetUrl = found;
      }
    }

    for (const w of widths) {
      const entry = { page: pname, viewport: w, title: null, readyState: null, horizontalScroll: null, overflowCount: 0, screenshotFile: null };
      try {
        if (!targetUrl) {
          // mark as not found
          entry.title = null;
          entry.readyState = 'not-found';
          entry.horizontalScroll = false;
          entry.overflowCount = 0;
          entry.screenshotFile = null;
          results.push(entry);
          continue;
        }

        await page.setViewportSize({ width: w, height: 1200 });
        const response = await page.goto(targetUrl, { waitUntil: 'load', timeout: 10000 });
        // Allow some idle time for scripts to layout
        await page.waitForTimeout(250);

        const metrics = await page.evaluate(() => {
          const title = document.title || null;
          const readyState = document.readyState || null;
          const horizontalScroll = (document.body && document.body.scrollWidth) ? document.body.scrollWidth > window.innerWidth : false;

          function isVisible(el) {
            if (!el) return false;
            const style = window.getComputedStyle(el);
            if (style && (style.display === 'none' || style.visibility === 'hidden' || parseFloat(style.opacity) === 0)) return false;
            if (el.offsetWidth <= 0 && el.offsetHeight <= 0) return false;
            return true;
          }

          const els = Array.from(document.querySelectorAll('*'));
          let overflowCount = 0;
          for (const el of els) {
            try {
              if (!isVisible(el)) continue;
              const r = el.getBoundingClientRect();
              if (r.right > window.innerWidth || r.left < 0) overflowCount++;
            } catch(e) { }
          }

          return { title, readyState, horizontalScroll, overflowCount };
        });

        entry.title = metrics.title;
        entry.readyState = metrics.readyState;
        entry.horizontalScroll = !!metrics.horizontalScroll;
        entry.overflowCount = metrics.overflowCount || 0;

        // screenshot
        const safeName = pname.replace(/[^a-z0-9.-]/gi, '_');
        const shotPath = path.join(shotsDir, `${safeName}_${w}.png`);
        await page.screenshot({ path: shotPath, fullPage: true });
        entry.screenshotFile = shotPath;

      } catch (err) {
        entry.title = null;
        entry.readyState = 'error';
        entry.horizontalScroll = false;
        entry.overflowCount = 0;
        entry.screenshotFile = null;
      }
      results.push(entry);
    }

    // small pause between pages
    await page.waitForTimeout(100);
  }

  await browser.close();

  const outJson = path.join(outDir, 'results.json');
  fs.writeFileSync(outJson, JSON.stringify(results, null, 2));
  console.log(JSON.stringify(results));
  process.exit(0);
});
