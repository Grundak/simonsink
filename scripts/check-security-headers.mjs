import assert from "node:assert/strict";

const args = process.argv.slice(2);
const knownFlags = new Set(["--report-only", "--development"]);
const addresses = args.filter((argument) => !argument.startsWith("--"));
assert.ok(addresses.length <= 1, "Provide at most one base URL.");
for (const argument of args.filter((argument) => argument.startsWith("--"))) {
  assert.ok(knownFlags.has(argument), `Unknown option: ${argument}`);
}
const baseUrl = new URL(addresses[0] ?? "http://localhost:3000");
assert.ok(["http:", "https:"].includes(baseUrl.protocol), "Use an HTTP or HTTPS base URL.");
const reportOnly = args.includes("--report-only");
const development = args.includes("--development");
const policyHeader = reportOnly
  ? "content-security-policy-report-only"
  : "content-security-policy";
const otherPolicyHeader = reportOnly
  ? "content-security-policy"
  : "content-security-policy-report-only";
const routes = [
  ["/", 200],
  ["/gallery", 200],
  ["/contact", 200],
  ["/about", 200],
  ["/tattoo-guide", 200],
  ["/fonts/Copperplate.otf", 200],
  ["/security-headers-check-not-found", 404],
];

for (const [pathname, status] of routes) {
  const response = await fetch(new URL(pathname, baseUrl), {
    signal: AbortSignal.timeout(30_000),
  });
  const context = `${pathname} (${response.status})`;
  assert.equal(response.status, status, context);
  assert.equal(response.headers.get("x-content-type-options"), "nosniff", context);
  assert.equal(response.headers.get("x-frame-options"), "DENY", context);
  assert.equal(
    response.headers.get("referrer-policy"),
    "strict-origin-when-cross-origin",
    context
  );
  const permissions = response.headers.get("permissions-policy") ?? "";
  for (const feature of ["camera", "microphone", "geolocation"]) {
    assert.match(permissions, new RegExp(`(?:^|,\\s*)${feature}=\\(\\)`), context);
  }

  const policy = response.headers.get(policyHeader);
  assert.ok(policy, `${context}: missing ${policyHeader}`);
  assert.equal(response.headers.get(otherPolicyHeader), null, context);
  const directives = new Map();
  for (const value of policy.split(";").filter((value) => value.trim())) {
    const [name, ...sources] = value.trim().split(/\s+/);
    assert.ok(!directives.has(name), `${context}: duplicate ${name}`);
    directives.set(name, sources);
  }
  const expectedSources = {
    "default-src": ["'self'"],
    "script-src": ["'self'", "'unsafe-inline'", ...(development ? ["'unsafe-eval'"] : [])],
    "style-src": ["'self'", "'unsafe-inline'", "https://cdnjs.cloudflare.com"],
    "font-src": ["'self'", "https://cdnjs.cloudflare.com"],
    "img-src": ["'self'", "data:", "blob:"],
    "connect-src": ["'self'", ...(development ? ["ws:", "wss:"] : [])],
    "object-src": ["'none'"],
    "frame-src": ["'none'"],
    "frame-ancestors": ["'none'"],
    "base-uri": ["'self'"],
    "form-action": ["'self'", "https://api.web3forms.com", "https://web3forms.com"],
    ...(!development ? { "upgrade-insecure-requests": [] } : {}),
  };
  assert.deepEqual([...directives.keys()].sort(), Object.keys(expectedSources).sort(), `${context}: CSP directives`);
  for (const [directive, sources] of Object.entries(expectedSources)) {
    assert.deepEqual([...directives.get(directive)].sort(), sources.sort(), `${context}: ${directive}`);
  }
  await response.arrayBuffer();
  console.log(`PASS ${context}`);
}

console.log(`Security headers: ${routes.length} responses checked (${reportOnly ? "report-only" : "enforced"}, ${development ? "development" : "production"}).`);
