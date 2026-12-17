import { createSign } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { basename, resolve } from "node:path";

const SITE_PREFIX = "https://anytasker1998-hue.github.io/free-job-india/";
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const SITE_VERIFICATION_API = "https://www.googleapis.com/siteVerification/v1";
const SCOPE = "https://www.googleapis.com/auth/siteverification";

function b64url(value) {
  return Buffer.from(value).toString("base64url");
}

async function createAccessToken(serviceAccount) {
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = b64url(JSON.stringify({
    iss: serviceAccount.client_email,
    scope: SCOPE,
    aud: TOKEN_URL,
    iat: now,
    exp: now + 3600
  }));
  const unsigned = header + "." + claims;
  const signer = createSign("RSA-SHA256");
  signer.update(unsigned);
  signer.end();
  const assertion = unsigned + "." + signer.sign(serviceAccount.private_key, "base64url");
  const response = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion
    })
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok || !body.access_token) {
    throw new Error("Google OAuth token request failed (HTTP " + response.status + ").");
  }
  return body.access_token;
}

async function googleRequest(url, accessToken, body) {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      authorization: "Bearer " + accessToken,
      "content-type": "application/json"
    },
    body: JSON.stringify(body)
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error("Site Verification API failed (HTTP " + response.status + "): " +
      JSON.stringify(result).slice(0, 800));
  }
  return result;
}

const mode = process.argv[2];
if (mode !== "create-file" && mode !== "verify") {
  throw new Error("Choose exactly one mode: create-file or verify.");
}
const keyPath = process.env.GOOGLE_SERVICE_ACCOUNT_KEY_FILE;
if (!keyPath) {
  throw new Error("Set GOOGLE_SERVICE_ACCOUNT_KEY_FILE to the path of your downloaded service-account JSON file.");
}
const key = JSON.parse(await readFile(resolve(keyPath), "utf8"));
if (!key.client_email || !key.private_key) {
  throw new Error("The service-account JSON must contain client_email and private_key.");
}

const accessToken = await createAccessToken(key);
const site = { identifier: SITE_PREFIX, type: "SITE" };

if (mode === "create-file") {
  const result = await googleRequest(SITE_VERIFICATION_API + "/token", accessToken, {
    site,
    verificationMethod: "FILE"
  });
  if (result.method !== "FILE" || !result.token || basename(result.token) !== result.token || !result.token.endsWith(".html")) {
    throw new Error("Google returned an unexpected FILE verification token; no file was written.");
  }
  await writeFile(resolve(process.cwd(), result.token), "google-site-verification: " + result.token + "\n", { flag: "wx" });
  console.log("Created verification file: " + result.token);
  console.log("Next: commit and deploy this file at the repository root, then wait until it is publicly reachable.");
  console.log("Do not delete the verification file after successful verification.");
} else if (mode === "verify") {
  const tokenFile = process.env.GOOGLE_SITE_VERIFICATION_TOKEN_FILE;
  if (!tokenFile || basename(tokenFile) !== tokenFile || !tokenFile.endsWith(".html")) {
    throw new Error("Set GOOGLE_SITE_VERIFICATION_TOKEN_FILE to the exact filename created by create-file.");
  }
  const tokenFileUrl = new URL(tokenFile, SITE_PREFIX).href;
  const fileResponse = await fetch(tokenFileUrl, { headers: { accept: "text/plain" } });
  if (!fileResponse.ok) {
    throw new Error("Verification file is not publicly reachable (HTTP " + fileResponse.status + "): " + tokenFileUrl);
  }
  const fileText = await fileResponse.text();
  if (!fileText.includes("google-site-verification: " + tokenFile)) {
    throw new Error("The public verification file content does not match the expected token. No verification request was sent.");
  }
  const result = await googleRequest(
    SITE_VERIFICATION_API + "/webResource?verificationMethod=FILE",
    accessToken,
    { site }
  );
  if (result.site?.identifier !== SITE_PREFIX || result.site?.type !== "SITE") {
    throw new Error("Google response did not confirm the expected URL-prefix property; ownership is not confirmed.");
  }
  if (!Array.isArray(result.owners) || !result.owners.includes(key.client_email)) {
    throw new Error("Google did not return the service-account email in the verified owners list; ownership is not confirmed.");
  }
  console.log("Verified site ownership for service account.");
  console.log("Verified site: " + result.site.identifier);
  console.log("Owners: " + result.owners.join(", "));
}
