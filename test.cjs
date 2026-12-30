const assert = require("assert");
const { SocialMediaScraperApi: Creds } = require("./dist/credentials/SocialMediaScraperApi.credentials.js");
const { SocialMediaScraper: Node } = require("./dist/nodes/SocialMediaScraper/SocialMediaScraper.node.js");
const c = new Creds();
const n = new Node();
assert.strictEqual(c.name, "socialMediaScraperApi");
assert.strictEqual(n.description.name, "socialMediaScraper");
assert.ok(n.description.properties.length >= 3);
console.log("n8n-nodes-socialmediascraper structure OK");
