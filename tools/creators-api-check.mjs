#!/usr/bin/env node
// Server-side only. Never put credentials in the repository or browser code.
// Read-only connectivity test; no files, product updates, or deployments.
const tokenEndpoints = {
  "3.1": "https://api.amazon.com/auth/o2/token",
  "3.2": "https://api.amazon.co.uk/auth/o2/token",
  "3.3": "https://api.amazon.co.jp/auth/o2/token",
};
async function main() {
  const { AMAZON_CREATOR_ID: id, AMAZON_CREATOR_SECRET: secret,
    AMAZON_CREATOR_VERSION: version, AMAZON_PARTNER_TAG: tag } = process.env;
  if (!id || !secret || !tokenEndpoints[version] || !tag || !/^[a-zA-Z0-9-]+$/.test(tag)) {
    console.error("Missing credentials, supported credential version, or partner tag.");
    process.exitCode = 1;
    return;
  }
  const token = await fetch(tokenEndpoints[version], {
    method: "POST", redirect: "error", signal: AbortSignal.timeout(20000),
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ grant_type: "client_credentials", client_id: id,
      client_secret: secret, scope: "creatorsapi::default" }),
  });
  if (!token.ok) { console.error("Token request HTTP " + token.status); process.exitCode = 1; return; }
  const auth = await token.json();
  if (typeof auth.access_token !== "string" || !auth.access_token) {
    console.error("No access token returned."); process.exitCode = 1; return;
  }
  const response = await fetch("https://creatorsapi.amazon/catalog/v1/getItems", {
    method: "POST", redirect: "error", signal: AbortSignal.timeout(20000),
    headers: { Authorization: "Bearer " + auth.access_token,
      "Content-Type": "application/json", "x-marketplace": "www.amazon.de" },
    body: JSON.stringify({ itemIds: ["B0F9WBFSK7"], itemIdType: "ASIN",
      marketplace: "www.amazon.de", partnerTag: tag, resources: ["itemInfo.title"] }),
  });
  if (!response.ok) { console.error("Catalog request HTTP " + response.status); process.exitCode = 1; return; }
  const body = await response.json();
  const match = body.itemsResult?.items?.find(item => item.asin === "B0F9WBFSK7");
  if (!match) { console.error("Expected ASIN not returned."); process.exitCode = 1; return; }
  console.log("Creators API catalog access: successful for the test ASIN.");
}
main().catch(() => { console.error("Connection test failed. Check network and configuration."); process.exitCode = 1; });
