const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const required = [
  "index.html",
  "thank-you.html",
  "styles.css",
  "script.js",
  "company-data.js",
  "Logo.jpeg",
  "Logo-footer.jpeg",
  "Images/pexels-rdne-7648050.jpg",
  "Images/pexels-yankrukov-7794078.jpg",
  "Images/pexels-mart-production-7162936.jpg",
  "Images/pexels-filirovska-8250344.jpg",
  "Images/pexels-anna-nekrashevich-6801639.jpg",
  "Images/pexels-mart-production-7162906.jpg"
];

const missing = required.filter((file) => !fs.existsSync(path.join(root, file)));
if (missing.length) {
  console.error(`Missing required files:\n${missing.join("\n")}`);
  process.exit(1);
}

const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const js = fs.readFileSync(path.join(root, "company-data.js"), "utf8");

const checks = [
  ["Company number", html.includes("12952846") && js.includes("12952846")],
  ["Registered address", html.includes("177 Kilburn Lane") && !html.includes("Oldfield Lane")],
  ["Email", html.includes("info@recreateconsultancy.com")],
  ["Netlify enquiry form", html.includes('name="enquiry"') && html.includes("data-netlify") && html.includes('name="form-name"')],
  ["Enquiry field", html.includes('textarea name="enquiry"')],
  ["No phone numbers", !/\+90|905354734461|\+44 7770 256571|7770 256571|tel:/i.test(html + js)],
  ["No WhatsApp hooks", !/whatsapp|data-whatsapp-link|wa\.me/i.test(html + js)],
  ["No lorem ipsum", !/lorem ipsum/i.test(html)],
  ["Viewport metadata", html.includes('name="viewport"')],
  ["Structured data", html.includes("application/ld+json")]
];

const failed = checks.filter(([, ok]) => !ok).map(([label]) => label);
if (failed.length) {
  console.error(`Validation failed:\n${failed.join("\n")}`);
  process.exit(1);
}

console.log("Static site validation passed.");
