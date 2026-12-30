"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SocialMediaScraperApi = void 0;

class SocialMediaScraperApi {
  constructor() {
    this.name = "socialMediaScraperApi";
    this.displayName = "Social Media Scraper API";
    this.documentationUrl = "https://socialmediascraper.org/apis/";
    this.properties = [
      {
        displayName: "API Key",
        name: "apiKey",
        type: "string",
        typeOptions: { password: true },
        default: "",
        required: true,
        description: "x-api-key from https://socialmediascraper.org/ (200 free starter credits)",
      },
      {
        displayName: "Base URL",
        name: "baseUrl",
        type: "string",
        default: "https://socialmediascraper.org",
      },
    ];
    this.authenticate = {
      type: "generic",
      properties: {
        headers: {
          "x-api-key": "={{$credentials.apiKey}}",
        },
      },
    };
  }
}
exports.SocialMediaScraperApi = SocialMediaScraperApi;
