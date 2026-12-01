import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const font = readFileSync(new URL('../node_modules/@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2', import.meta.url)).toString('base64');
const browser = await chromium.launch({channel: 'chrome', headless: true});
try {
  const page = await browser.newPage({viewport: {width: 1200, height: 630}, deviceScaleFactor: 1});
  await page.setContent(`<!doctype html><html lang="en"><head><style>
    @font-face{font-family:Archivo;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:100 900}
    body{margin:0;background:#f4f2eb;color:#252820;font-family:Archivo,Arial,sans-serif;padding:54px 64px;box-sizing:border-box;width:1200px;height:630px;position:relative}
    header{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #d7d8cc;padding-bottom:25px;font-size:14px;letter-spacing:2px}header strong{font-size:40px;letter-spacing:-5px}header strong span{color:#a83d1f}
    h1{font-size:100px;line-height:1.03;letter-spacing:-7px;font-weight:580;margin:45px 0 26px}h1 span{color:#a83d1f}
    p{font-size:19px;line-height:1.6;margin:0;color:#676a60}footer{position:absolute;bottom:38px;left:64px;right:64px;display:flex;justify-content:space-between;font:12px monospace;letter-spacing:1px}
    .signal{position:absolute;right:64px;top:226px;width:370px;height:230px;background:#252c25;border:15px solid #d9ddcb;border-radius:5px;box-shadow:0 0 0 1px #c0c6b1}.signal small{position:absolute;top:15px;left:18px;color:#d0d8ba;font:11px monospace;letter-spacing:1px}.signal svg{margin-top:40px;width:100%;height:160px}
  </style></head><body><header><strong>m<span>d</span>.</strong><span>MANUEL DELOS SANTOS / SUDOCOLD</span></header><h1>Curiosity,<br>put to work<span>.</span></h1><p>Electronics engineering student.<br>Building useful tools. Always learning.</p><div class="signal"><small>THE CURIOSITY LAB / SIGNAL EXPLORER</small><svg viewBox="0 0 370 160" fill="none"><defs><pattern id="grid" width="23" height="20" patternUnits="userSpaceOnUse"><path d="M23 0H0V20" stroke="#45503e" stroke-width=".6"/></pattern></defs><rect width="370" height="160" fill="url(#grid)"/><path d="M0 80H370" stroke="#7d8866" stroke-dasharray="3 5"/><path d="M0 80C30 5 62 5 92.5 80S155 155 185 80S247 5 277.5 80S340 155 370 80" stroke="#d4eaa7" stroke-width="3"/></svg></div><footer><span>ENGINEERING MINDSET. BUILDER’S CURIOSITY.</span><span>STAY CURIOUS. KEEP BUILDING. ↗</span></footer></body></html>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({path: fileURLToPath(new URL('../public/social-card.png', import.meta.url))});
  console.log('Generated public/social-card.png (1200 × 630).');
} finally { await browser.close(); }
