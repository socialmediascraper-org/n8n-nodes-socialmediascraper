"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SocialMediaScraper = void 0;
const crypto = require("crypto");

class SocialMediaScraper {
  constructor() {
    this.description = {
      displayName: "Social Media Scraper",
      name: "socialMediaScraper",
      icon: "file:socialmediascraper.svg",
      group: ["transform"],
      version: 1,
      subtitle: '={{$parameter["operation"]}}',
      description: "Fetch public social media profiles, posts, comments, transcripts & ad libraries across 25 platforms via socialmediascraper.org",
      defaults: { name: "Social Media Scraper" },
      inputs: ["main"],
      outputs: ["main"],
      credentials: [{ name: "socialMediaScraperApi", required: true }],
      properties: [
        {
          displayName: "Operation",
          name: "operation",
          type: "options",
          noDataExpression: true,
          options: [
            { name: "TikTok Profile", value: "/v1/tiktok/profile" },
            { name: "TikTok Video Transcript", value: "/v1/tiktok/transcript" },
            { name: "TikTok Ad Library Search", value: "/v1/tiktok/ad_library_search" },
            { name: "Instagram Profile", value: "/v1/instagram/profile" },
            { name: "YouTube Video Transcript", value: "/v1/youtube/transcript" },
            { name: "Meta Ad Library Companies", value: "/v1/facebook/adlibrary_search_companies" },
            { name: "Reddit Search", value: "/v1/reddit/search" },
            { name: "Custom API Operation (197 total)", value: "custom" },
          ],
          default: "/v1/tiktok/profile",
        },
        {
          displayName: "Custom Path",
          name: "customPath",
          type: "string",
          default: "/v1/tiktok/profile_videos",
          displayOptions: { show: { operation: ["custom"] } },
        },
        {
          displayName: "Query Parameters (JSON)",
          name: "paramsJson",
          type: "json",
          default: '{"handle": "stoolpresidente", "cache_max_age": "7d"}',
        },
      ],
    };
  }

  async execute() {
    const items = this.getInputData();
    const creds = await this.getCredentials("socialMediaScraperApi");
    const baseUrl = String(creds.baseUrl || "https://socialmediascraper.org").replace(/\/+$/, "");
    const returnData = [];

    for (let i = 0; i < items.length; i++) {
      const op = this.getNodeParameter("operation", i);
      const path = op === "custom" ? this.getNodeParameter("customPath", i) : op;
      const rawParams = this.getNodeParameter("paramsJson", i);
      const qs = typeof rawParams === "string" ? JSON.parse(rawParams) : rawParams;
      const resp = await this.helpers.httpRequestWithAuthentication.call(this, "socialMediaScraperApi", {
        method: "GET",
        url: `${baseUrl}${path.startsWith("/") ? path : "/" + path}`,
        qs,
        headers: { "Idempotency-Key": crypto.randomUUID() },
        json: true,
      });
      returnData.push({ json: resp });
    }
    return [returnData];
  }
}
exports.SocialMediaScraper = SocialMediaScraper;
