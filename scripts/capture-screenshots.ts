import { chromium } from 'playwright';

const sites = [
  { name: 'giulianacovello', url: 'https://giulianacovello.com.ar' },
  { name: 'tedi', url: 'https://tedi.com.ar/home' },
  { name: 'movethechain', url: 'https://movethechain.com' },
  { name: 'fahse3', url: 'https://www.fahse3.com.ar' },
  { name: 'mindora', url: 'https://www.mindora.com.ar' },
  { name: 'magallanes', url: 'https://www.magallanesestudio.com.ar' },
];

async function capture() {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
  });

  for (const site of sites) {
    console.log(`Capturing ${site.name}...`);
    const page = await context.newPage();
    try {
      await page.goto(site.url, { waitUntil: 'networkidle', timeout: 30000 });
      await page.waitForTimeout(2000); // Let animations settle
      await page.screenshot({
        path: `public/projects/${site.name}.png`,
        type: 'png',
      });
      console.log(`  done: ${site.name}.png saved`);
    } catch (err) {
      console.error(`  failed ${site.name}: ${err}`);
      // Create a fallback screenshot
      const fallbackPage = await context.newPage();
      await fallbackPage.setContent(`
        <div style="width:1280px;height:720px;background:#0a0a1a;display:flex;align-items:center;justify-content:center;font-family:monospace;color:#00e5ff;font-size:32px">
          ${site.name}
        </div>
      `);
      await fallbackPage.screenshot({
        path: `public/projects/${site.name}.png`,
        type: 'png',
      });
      await fallbackPage.close();
    }
    await page.close();
  }

  await browser.close();
  console.log('Done!');
}

capture();
