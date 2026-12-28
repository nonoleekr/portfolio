import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/seo";

export const dynamic = "force-static";

/**
 * Crawlers that collect content to train AI models, by the names their owners document.
 * AI search and assistants (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User,
 * PerplexityBot, ...) are left out on purpose, so people can still find and ask about the site.
 */
const aiTrainingCrawlers = [
  "GPTBot", // OpenAI
  "ClaudeBot", // Anthropic
  "Google-Extended", // Gemini training; no effect on Google Search
  "Applebot-Extended", // Apple training; no effect on Siri or Spotlight search
  "meta-externalagent", // Meta
  "Amazonbot", // Amazon
  "MistralAI-Training", // Mistral
  "CCBot", // Common Crawl, a public web archive often used for training
  "Bytespider", // ByteDance; reported to ignore these rules at times
  "__usage_ai-training", // Shared "no AI training" signal; Google plans support in early 2027
];

/**
 * Crawlers only read robots.txt at the root of a domain, so on GitHub Pages the copy that
 * counts is the one in the nonoleekr.github.io repository. Keep that copy the same as this.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: aiTrainingCrawlers, disallow: "/" },
      { userAgent: "*", allow: "/" },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
