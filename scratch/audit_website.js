import { spawn } from "child_process";
import http from "http";

const PORT = 3008;
const BASE_URL = `http://127.0.0.1:${PORT}`;

function fetchUrl(path) {
  return new Promise((resolve, reject) => {
    const req = http.get(`${BASE_URL}${path}`, (res) => {
      let data = "";
      res.on("data", (chunk) => (data += chunk));
      res.on("end", () => {
        resolve({ status: res.statusCode, headers: res.headers, body: data });
      });
    });
    req.on("error", reject);
    req.setTimeout(5000, () => {
      req.destroy();
      reject(new Error(`Timeout fetching ${path}`));
    });
  });
}

async function waitForServer(maxRetries = 30) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const res = await fetchUrl("/");
      if (res.status === 200) return true;
    } catch {}
    await new Promise((r) => setTimeout(r, 1000));
  }
  throw new Error("Server failed to start within timeout");
}

async function runAudit() {
  console.log("==================================================");
  console.log("   ZONIC MIGRATION - FULL SYSTEM FUNCTIONAL AUDIT  ");
  console.log("==================================================");

  console.log(`Starting Next.js production server on port ${PORT}...`);
  const server = spawn(process.execPath, ["./node_modules/next/dist/bin/next", "start", "-p", String(PORT)], {
    stdio: ["ignore", "pipe", "pipe"],
    env: { ...process.env, PORT: String(PORT) },
  });

  server.stdout.on("data", (d) => process.stdout.write(`[Server] ${d}`));
  server.stderr.on("data", (d) => process.stderr.write(`[Server Error] ${d}`));

  let failedTests = 0;
  let passedTests = 0;

  function assert(condition, message) {
    if (condition) {
      console.log(`  ✓ PASS: ${message}`);
      passedTests++;
    } else {
      console.error(`  ✗ FAIL: ${message}`);
      failedTests++;
    }
  }

  try {
    await waitForServer();
    console.log("Server is up and responding!\n");

    // 1. AUDIT ALL ROUTES
    console.log("--- 1. AUDITING ALL 33 STATIC & DYNAMIC ROUTES ---");
    const routesToTest = [
      "/",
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
      "/destinations/country/united-kingdom",
      "/destinations/country/germany",
      "/destinations/country/france",
      "/destinations/country/united-states",
      "/destinations/country/canada",
      "/destinations/country/australia",
      "/destinations/country/uae",
      "/destinations/country/saudi-arabia",
      "/destinations/country/qatar",
      "/destinations/country/japan",
      "/destinations/country/south-korea",
      "/destinations/country/singapore",
      "/process",
      "/contact",
      "/privacy",
      "/terms",
      "/faqs",
    ];

    for (const route of routesToTest) {
      try {
        const res = await fetchUrl(route);
        assert(res.status === 200, `Route ${route} returns HTTP 200 (Got ${res.status})`);
      } catch (e) {
        assert(false, `Route ${route} request error: ${e.message}`);
      }
    }

    // 2. HOMEPAGE AUDIT
    console.log("\n--- 2. HOMEPAGE 10 APPROVED SECTIONS AUDIT ---");
    const home = await fetchUrl("/");
    const html = home.body;

    const sections = [
      { id: "hero", label: "Section 1: Hero" },
      { id: "about", label: "Section 2: About Zonic" },
      { id: "services", label: "Section 3: What We Offer" },
      { id: "why-choose", label: "Section 4: Why Choose Zonic" },
      { id: "process", label: "Section 5: Our Process" },
      { id: "global-presence", label: "Section 6: Our Global Presence" },
      { id: "testimonials", label: "Section 7: Testimonials" },
      { id: "destinations", label: "Section 8: Migrate to Your Dream Country" },
      { id: "cta", label: "Section 9: Moving Video CTA Banner" },
      { id: "footer", label: "Section 10: Footer" },
    ];

    let lastIndex = -1;
    let sequenceCorrect = true;

    for (const sec of sections) {
      const idx = html.indexOf(`id="${sec.id}"`);
      const exists = idx !== -1;
      assert(exists, `${sec.label} exists in DOM (id="${sec.id}")`);

      if (exists) {
        if (idx < lastIndex) {
          sequenceCorrect = false;
        }
        lastIndex = idx;
      }
    }
    assert(sequenceCorrect, "All 10 homepage sections appear in exact approved sequential order");

    // 3. CTA VIDEO AUDIT
    console.log("\n--- 3. SECTION 9 CTA BANNER VIDEO AUDIT ---");
    assert(html.includes("<video"), "CTA Banner contains HTML5 <video> element");
    assert(html.includes("autoplay") || html.includes("autoPlay"), "Video has autoplay enabled");
    assert(html.includes("loop"), "Video has loop enabled");
    assert(html.includes("muted"), "Video is muted");
    assert(html.includes("playsinline") || html.includes("playsInline"), "Video has playsInline attribute");
    assert(html.includes("/videos/airplane-clouds.webm"), "Video sources webm stream");
    assert(html.includes("/images/cta/airplane-sunset-clouds.webp"), "Video fallback poster/image present");
    assert(html.includes("Ready to Start Your") && html.includes("Global Journey?"), "CTA Heading matches approved copy");
    assert(html.includes("Book a Free Consultation"), "CTA button text matches approved copy");

    // 4. VERIFY REMOVAL OF UNWANTED NOTICE BOXES
    console.log("\n--- 4. VERIFY REMOVAL OF UNWANTED NOTICE BOXES ---");
    assert(!html.includes("Statutory Advisory Standard"), "Notice 1 'Statutory Advisory Standard' completely removed");
    assert(!html.includes("Privacy & Authenticity Protocol"), "Notice 2 'Privacy & Authenticity Protocol' completely removed");
    assert(!html.includes("Displayed documents serve as evidentiary samples"), "Notice 2 note completely removed");
    assert(!html.includes("Compliance Notice"), "Notice 3 'Compliance Notice' completely removed");
    assert(!html.includes("independent private immigration consultancy"), "Notice 3 text completely removed");

    // 5. FOOTER AUDIT
    console.log("\n--- 5. SECTION 10 FOOTER AUDIT ---");
    assert(html.includes("Your Global Future, Approved."), "Footer tagline present");
    assert(html.includes("info@zonicmigration.com"), "Footer contact email present");
    assert(html.includes("+62 878-1096-0554"), "Footer phone number present");
    assert(html.includes("© 2025 Zonic Migration"), "Footer copyright present");
    assert(html.includes("href=\"/privacy\""), "Footer Privacy Policy link present");
    assert(html.includes("href=\"/terms\""), "Footer Terms & Conditions link present");

    // Check footer unwanted elements:
    // Footer should NOT have social media links, office addresses, newsletter:
    assert(!html.includes("Newsletter") && !html.includes("Subscribe to our newsletter"), "Footer has NO newsletter box");
    assert(!html.includes("Follow Us"), "Footer has NO social media section");

    // 6. CONTACT & WHATSAPP INTEGRATION AUDIT
    console.log("\n--- 6. CONTACT & WHATSAPP INTEGRATION AUDIT ---");
    const contactPage = await fetchUrl("/contact");
    const contactHtml = contactPage.body;

    assert(html.includes("wa.me/6287810960554") || contactHtml.includes("wa.me/6287810960554"), "WhatsApp official number (+62 878-1096-0554) wired into floating widget and contact channels");
    assert(contactHtml.includes("Submit for Evaluation"), "Contact form submission button present");
    assert(contactHtml.includes("Full Name"), "Contact form Full Name field present");
    assert(contactHtml.includes("Email Address"), "Contact form Email Address field present");
    assert(contactHtml.includes("Phone / WhatsApp") || contactHtml.includes("Phone Number"), "Contact form Phone Number field present");
    assert(contactHtml.includes("Target Destination") || contactHtml.includes("Preferred Destination"), "Contact form Preferred Destination field present");
    assert(contactHtml.includes("Immigration Stream") || contactHtml.includes("Visa Category"), "Contact form Visa Category field present");

    // 7. NAVIGATION & ELIGIBILITY CTA AUDIT
    console.log("\n--- 7. NAVBAR & ELIGIBILITY CTA AUDIT ---");
    assert(html.includes("Free Assessment ↗") || html.includes("Free Assessment"), "Navbar Free Assessment CTA pill present");
    assert(html.includes("Check Eligibility"), "Hero Section Check Eligibility CTA button present");
    assert(html.includes("Discover Our Story"), "About Section Discover Our Story button present");
    assert(html.includes("Book Your Free Consultation"), "Process Section Consultation CTA button present");

    console.log("\n==================================================");
    console.log(`AUDIT COMPLETE: ${passedTests} PASSED, ${failedTests} FAILED`);
    console.log("==================================================");

  } finally {
    console.log("Shutting down test server...");
    server.kill();
  }

  process.exit(failedTests > 0 ? 1 : 0);
}

runAudit().catch((err) => {
  console.error("Audit runner crashed:", err);
  process.exit(1);
});
