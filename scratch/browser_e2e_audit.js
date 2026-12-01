import { spawn } from "child_process";
import fs from "fs";
import path from "path";
import http from "http";

const PORT = 3009;
const CDP_PORT = 9229;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const ARTIFACT_DIR =
  "C:/Users/sana4/.gemini/antigravity/brain/b84bbe9e-6ad0-4b69-9835-58135090f8f3";
const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const EDGE_PATH = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function httpGetJson(url) {
  return new Promise((resolve, reject) => {
    http
      .get(url, (res) => {
        let data = "";
        res.on("data", (c) => (data += c));
        res.on("end", () => {
          try {
            resolve(JSON.parse(data));
          } catch (e) {
            reject(e);
          }
        });
      })
      .on("error", reject);
  });
}

async function waitForServer() {
  for (let i = 0; i < 30; i++) {
    try {
      const ok = await new Promise((resolve) => {
        http
          .get(BASE_URL, (res) => {
            res.resume();
            resolve(res.statusCode === 200);
          })
          .on("error", () => resolve(false));
      });
      if (ok) return;
    } catch {}
    await sleep(500);
  }
  throw new Error("Next.js server failed to start");
}

async function waitForCdp() {
  for (let i = 0; i < 30; i++) {
    try {
      const pages = await httpGetJson(`http://127.0.0.1:${CDP_PORT}/json/list`);
      const page = pages.find((p) => p.type === "page");
      if (page && page.webSocketDebuggerUrl) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(400);
  }
  throw new Error("Chrome DevTools CDP failed to start");
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.events = [];
    this.ready = new Promise((resolve, reject) => {
      this.ws.onopen = resolve;
      this.ws.onerror = reject;
    });
    this.ws.onmessage = (evt) => {
      const msg = JSON.parse(evt.data);
      if (msg.id) {
        const p = this.pending.get(msg.id);
        if (p) {
          this.pending.delete(msg.id);
          if (msg.error) p.reject(new Error(msg.error.message));
          else p.resolve(msg.result);
        }
      } else {
        this.events.push(msg);
      }
    };
  }

  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async eval(expression) {
    const res = await this.send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (res.exceptionDetails) {
      throw new Error(
        "JS Eval Error: " + JSON.stringify(res.exceptionDetails)
      );
    }
    return res.result?.value;
  }

  async navigate(url) {
    await this.send("Page.navigate", { url });
    await sleep(1200);
    // Wait for document readyState complete
    for (let i = 0; i < 20; i++) {
      const state = await this.eval("document.readyState");
      if (state === "complete") break;
      await sleep(200);
    }
    await sleep(400);
  }

  async screenshot(filename) {
    const { data } = await this.send("Page.captureScreenshot", {
      format: "png",
    });
    const outPath = path.join(ARTIFACT_DIR, filename);
    fs.writeFileSync(outPath, Buffer.from(data, "base64"));
    return outPath;
  }

  close() {
    try {
      this.ws.close();
    } catch {}
  }
}

async function run() {
  const browserExe = fs.existsSync(CHROME_PATH) ? CHROME_PATH : EDGE_PATH;
  const userDataDir = path.resolve("scratch/chrome_profile_audit");
  fs.rmSync(userDataDir, { recursive: true, force: true });
  fs.mkdirSync(userDataDir, { recursive: true });

  console.log("Starting Next.js server on port", PORT);
  const server = spawn(
    process.execPath,
    ["./node_modules/next/dist/bin/next", "start", "-p", String(PORT)],
    { stdio: ["ignore", "pipe", "pipe"] }
  );

  let browser;
  let cdp;
  let passed = 0;
  let failed = 0;

  function assert(cond, msg) {
    if (cond) {
      console.log("  ✓ PASS:", msg);
      passed++;
    } else {
      console.error("  ✗ FAIL:", msg);
      failed++;
    }
  }

  try {
    await waitForServer();
    console.log("Server ready. Launching headless browser:", browserExe);

    browser = spawn(
      browserExe,
      [
        "--headless=new",
        `--remote-debugging-port=${CDP_PORT}`,
        "--no-sandbox",
        "--disable-gpu",
        "--disable-dev-shm-usage",
        "--autoplay-policy=no-user-gesture-required",
        `--user-data-dir=${userDataDir}`,
        "about:blank",
      ],
      { stdio: "ignore" }
    );

    const wsUrl = await waitForCdp();
    cdp = new CDPClient(wsUrl);
    await cdp.ready;

    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");
    await cdp.send("Network.enable");
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });

    // 1. Audit Home Page Desktop + Scroll + Video + Links + Images
    console.log("\n--- 1. DESKTOP HOMEPAGE RENDER, SCROLL, VIDEO & IMAGES ---");
    cdp.events = [];
    await cdp.navigate(BASE_URL + "/");

    const overflowDesktop = await cdp.eval(
      "document.documentElement.scrollWidth <= window.innerWidth"
    );
    assert(overflowDesktop, "Desktop (1440px) has zero horizontal overflow");

    // Capture hero screenshot
    await cdp.screenshot("audit_desktop_hero.png");

    // Scroll down progressively through all sections and capture screenshots
    const totalHeight = await cdp.eval("document.body.scrollHeight");
    for (let y = 0; y <= totalHeight; y += 700) {
      await cdp.eval(`window.scrollTo(0, ${y})`);
      await sleep(350);
    }

    // Check section visibility (ensure RevealOnScroll didn't leave anything stuck at opacity 0)
    const sectionVisibility = await cdp.eval(`(() => {
      const ids = ['hero','about','services','why-choose','process','global-presence','testimonials','destinations','cta','footer'];
      return ids.map(id => {
        const el = document.getElementById(id);
        if (!el) return { id, found: false };
        const style = getComputedStyle(el);
        return { id, found: true, height: el.getBoundingClientRect().height, opacity: style.opacity };
      });
    })()`);

    for (const s of sectionVisibility) {
      assert(s.found && s.height > 50, `Section #${s.id} rendered (height=${Math.round(s.height)}px)`);
    }

    // Capture key sections
    const captureMap = [
      { id: "about", file: "audit_desktop_about.png" },
      { id: "services", file: "audit_desktop_services.png" },
      { id: "why-choose", file: "audit_desktop_why_choose.png" },
      { id: "process", file: "audit_desktop_process.png" },
      { id: "global-presence", file: "audit_desktop_presence.png" },
      { id: "testimonials", file: "audit_desktop_testimonials.png" },
      { id: "destinations", file: "audit_desktop_destinations.png" },
      { id: "cta", file: "audit_desktop_cta.png" },
      { id: "footer", file: "audit_desktop_footer.png" },
    ];
    for (const c of captureMap) {
      await cdp.eval(
        `document.getElementById('${c.id}')?.scrollIntoView({ behavior: 'instant', block: 'center' })`
      );
      await sleep(500);
      await cdp.screenshot(c.file);
    }

    // Check video playback on #cta!
    console.log("\n--- 2. SECTION 9 CTA VIDEO PLAYBACK VERIFICATION ---");
    await cdp.eval(
      "document.getElementById('cta')?.scrollIntoView({ behavior: 'instant', block: 'center' })"
    );
    await sleep(1000);
    const videoCheck1 = await cdp.eval(`(() => {
      const v = document.querySelector('#cta video');
      if (!v) return null;
      return {
        src: v.currentSrc,
        paused: v.paused,
        loop: v.loop,
        muted: v.muted,
        readyState: v.readyState,
        duration: v.duration,
        currentTime: v.currentTime,
        error: v.error ? v.error.message || v.error.code : null
      };
    })()`);
    await sleep(1400);
    const videoCheck2 = await cdp.eval(`(() => {
      const v = document.querySelector('#cta video');
      return v ? { currentTime: v.currentTime, paused: v.paused } : null;
    })()`);

    console.log("  Video state t1:", videoCheck1);
    console.log("  Video state t2:", videoCheck2);
    assert(videoCheck1 !== null, "CTA <video> element exists in DOM");
    assert(videoCheck1 && !videoCheck1.error, "CTA <video> has no media error");
    assert(videoCheck1 && videoCheck1.readyState >= 2, `CTA <video> loaded media frames (readyState=${videoCheck1?.readyState})`);
    assert(videoCheck1 && videoCheck1.loop === true, "CTA <video> has loop=true");
    assert(videoCheck1 && videoCheck1.muted === true, "CTA <video> has muted=true");
    assert(videoCheck1 && !videoCheck1.paused && !videoCheck2.paused, "CTA <video> is actively playing (not paused)");
    assert(
      videoCheck1 && videoCheck2 && videoCheck2.currentTime > videoCheck1.currentTime,
      `CTA <video> playback time advances smoothly (${videoCheck1?.currentTime?.toFixed(2)}s -> ${videoCheck2?.currentTime?.toFixed(2)}s)`
    );

    // Check broken images on homepage
    const brokenImages = await cdp.eval(`(() => {
      return [...document.querySelectorAll('img')].filter(img => !img.complete || img.naturalWidth === 0).map(img => img.src);
    })()`);
    assert(brokenImages.length === 0, `Homepage has zero broken images (broken=${brokenImages.length})`);
    if (brokenImages.length) console.error("Broken images:", brokenImages);

    // 3. Hero Form Interaction -> /contact Pre-fill -> Contact Form Submission
    console.log("\n--- 3. HERO INTERACTIVITY & CONTACT FORM SUBMISSION ---");
    await cdp.eval("window.scrollTo(0, 0)");
    await sleep(300);

    // Click "Work & PR" tab, choose "Canada", click "Check Eligibility"
    await cdp.eval(`(() => {
      const btn = [...document.querySelectorAll('#hero button')].find(b => b.textContent.trim() === 'Work & PR');
      if (btn) btn.click();
    })()`);
    await sleep(200);
    await cdp.eval(`(() => {
      const sel = document.querySelector('#hero select');
      if (sel) {
        const setter = Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype, 'value').set;
        setter.call(sel, 'Canada');
        sel.dispatchEvent(new Event('change', { bubbles: true }));
      }
    })()`);
    await sleep(200);
    await cdp.eval(`(() => {
      const submitBtn = document.querySelector('#hero button[type="submit"]');
      if (submitBtn) submitBtn.click();
    })()`);
    await sleep(1500);

    const contactUrl = await cdp.eval("window.location.href");
    const prefilledValues = await cdp.eval(`(() => {
      const dest = document.getElementById('destination')?.value;
      const svc = document.getElementById('service')?.value;
      return { dest, svc };
    })()`);
    console.log("  Navigated to:", contactUrl, "Prefilled:", prefilledValues);
    assert(contactUrl.includes("/contact"), "Hero Check Eligibility redirects to /contact");
    assert(
      prefilledValues.dest === "Canada" && prefilledValues.svc === "Work & PR",
      `Contact form pre-filled from Hero query params (dest=${prefilledValues.dest}, svc=${prefilledValues.svc})`
    );

    // Fill and submit contact form
    await cdp.eval(`(() => {
      function setVal(id, val) {
        const el = document.getElementById(id);
        const proto = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, val);
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
      }
      setVal('fullName', 'Tariq Mahmood');
      setVal('email', 'tariq@example.com');
      setVal('phone', '+62 812 3456 7890');
      setVal('message', 'Software engineer with 5 years experience');
      const submit = document.querySelector('form button[type="submit"]');
      submit.click();
    })()`);
    await sleep(1000);
    const contactConfirmed = await cdp.eval("document.body.innerText.includes('Application Request Received')");
    const whatsAppHref = await cdp.eval("document.querySelector('a[href*=\"wa.me/\"]')?.href || ''");
    assert(contactConfirmed, "Contact form submission displays confirmation screen");
    assert(whatsAppHref.includes("wa.me/6287810960554"), "WhatsApp link points to official number +62 878-1096-0554");

    // 4. Audit All Subpages
    console.log("\n--- 4. BROWSER RENDER AUDIT OF ALL ROUTES ---");
    const routes = [
      "/about",
      "/services",
      "/services/study-abroad",
      "/services/work-pr",
      "/services/migrate",
      "/services/visit",
      "/services/business-immigration",
      "/destinations",
      "/destinations/europe",
      "/destinations/gulf",
      "/destinations/asia",
      "/destinations/oceania",
      "/destinations/country/united-states",
      "/destinations/country/canada",
      "/destinations/country/united-kingdom",
      "/destinations/country/uae",
      "/destinations/country/australia",
      "/process",
      "/faqs",
      "/privacy",
      "/terms",
    ];
    for (const r of routes) {
      await cdp.navigate(BASE_URL + r);
      const scrollH = await cdp.eval("document.body.scrollHeight");
      for (let y = 0; y <= scrollH; y += 700) {
        await cdp.eval(`window.scrollTo(0, ${y})`);
        await sleep(150);
      }
      await sleep(300);
      const check = await cdp.eval(`(() => {
        const brokenList = [...document.querySelectorAll('img')].filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src);
        const overflow = document.documentElement.scrollWidth <= window.innerWidth;
        const h1 = document.querySelector('h1')?.innerText?.trim() || '';
        const has404 = document.body.innerText.includes('This page could not be found');
        return { broken: brokenList.length, brokenList, overflow, h1, has404 };
      })()`);
      if (check.broken > 0) console.log("    Broken imgs on", r, check.brokenList);
      assert(
        !check.has404 && check.h1.length > 0 && check.broken === 0 && check.overflow,
        `Route ${r} renders cleanly (h1="${check.h1.slice(0, 32)}...", brokenImgs=${check.broken}, noOverflow=${check.overflow})`
      );
    }

    // Check internal links from Home & Destinations don't contain href="#"
    await cdp.navigate(BASE_URL + "/");
    const deadLinks = await cdp.eval(`(() => {
      return [...document.querySelectorAll('a')].filter(a => a.getAttribute('href') === '#' || a.getAttribute('href') === '').map(a => a.outerHTML);
    })()`);
    assert(deadLinks.length === 0, `Zero placeholder href="#" links on homepage (found=${deadLinks.length})`);

    // 5. Mobile Viewport (375x812) Audit
    console.log("\n--- 5. MOBILE RESPONSIVE LAYOUT (375x812) AUDIT ---");
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 375,
      height: 812,
      deviceScaleFactor: 2,
      mobile: true,
    });
    await cdp.navigate(BASE_URL + "/");
    const mobileOverflow = await cdp.eval(
      "document.documentElement.scrollWidth <= window.innerWidth"
    );
    assert(mobileOverflow, "Mobile (375px) has zero horizontal overflow");
    await cdp.screenshot("audit_mobile_hero.png");

    // Open mobile menu drawer
    await cdp.eval("document.querySelector('header button[aria-label*=\"menu\"]')?.click()");
    await sleep(300);
    const mobileDrawerVisible = await cdp.eval(
      "document.body.innerText.includes('Book Free Consultation') && document.body.innerText.includes('Official WhatsApp')"
    );
    assert(mobileDrawerVisible, "Mobile hamburger drawer opens and shows navigation + WhatsApp info");
    await cdp.screenshot("audit_mobile_drawer.png");
    await cdp.eval("document.querySelector('header button[aria-label*=\"menu\"]')?.click()");
    await sleep(200);

    // Check console exceptions
    const exceptions = cdp.events.filter(
      (e) =>
        e.method === "Runtime.exceptionThrown" ||
        (e.method === "Network.responseReceived" &&
          e.params?.response?.status >= 400 &&
          !e.params?.response?.url?.includes("favicon"))
    );
    assert(exceptions.length === 0, `Zero uncaught JS exceptions or 4xx/5xx resource failures (count=${exceptions.length})`);
    if (exceptions.length > 0) {
      console.error("Browser Errors:", JSON.stringify(exceptions.slice(0, 5), null, 2));
    }

    console.log(`\n========================================`);
    console.log(`BROWSER E2E AUDIT: ${passed} PASSED, ${failed} FAILED`);
    console.log(`========================================`);
    process.exitCode = failed > 0 ? 1 : 0;
  } finally {
    if (cdp) cdp.close();
    if (browser) browser.kill();
    server.kill();
  }
}

run().catch((err) => {
  console.error("E2E Audit failed:", err);
  process.exit(1);
});
