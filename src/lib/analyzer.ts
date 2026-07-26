import * as cheerio from "cheerio";

export interface AnalysisResult {
  url: string;
  title: string;
  score: number;
  meta: {
    title: string;
    description: string;
    keywords: string;
    ogTitle: string;
    ogDescription: string;
    ogImage: string;
    canonical: string;
    robots: string;
  };
  headings: {
    h1: string[];
    h2: string[];
    h3: string[];
  };
  content: {
    wordCount: number;
    paragraphs: number;
    images: number;
    imagesWithoutAlt: number;
    links: number;
    internalLinks: number;
    externalLinks: number;
  };
  technical: {
    hasViewport: boolean;
    hasCharset: boolean;
    hasFavicon: boolean;
    hasStructuredData: boolean;
    hasSitemap: boolean;
    hasHttps: boolean;
    loadTime: number;
  };
  performance: {
    totalScripts: number;
    totalStylesheets: number;
    totalImages: number;
    lazyLoadedImages: number;
  };
  social: {
    hasFacebook: boolean;
    hasTwitter: boolean;
    hasLinkedIn: boolean;
    hasInstagram: boolean;
  };
  analysis: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    recommendations: string[];
  };
}

function analyzeMeta($: cheerio.CheerioAPI, url: string) {
  const metaTitle = $("title").text().trim();
  const metaDescription = $('meta[name="description"]').attr("content") || "";
  const metaKeywords = $('meta[name="keywords"]').attr("content") || "";
  const ogTitle = $('meta[property="og:title"]').attr("content") || "";
  const ogDescription = $('meta[property="og:description"]').attr("content") || "";
  const ogImage = $('meta[property="og:image"]').attr("content") || "";
  const canonical = $('link[rel="canonical"]').attr("href") || "";
  const robots = $('meta[name="robots"]').attr("content") || "";

  return {
    title: metaTitle,
    description: metaDescription,
    keywords: metaKeywords,
    ogTitle,
    ogDescription,
    ogImage,
    canonical,
    robots,
  };
}

function analyzeHeadings($: cheerio.CheerioAPI) {
  const h1: string[] = [];
  const h2: string[] = [];
  const h3: string[] = [];

  $("h1").each((_, el) => {
    const text = $(el).text().trim();
    if (text) h1.push(text);
  });
  $("h2").each((_, el) => {
    const text = $(el).text().trim();
    if (text) h2.push(text);
  });
  $("h3").each((_, el) => {
    const text = $(el).text().trim();
    if (text) h3.push(text);
  });

  return { h1, h2, h3 };
}

function analyzeContent($: cheerio.CheerioAPI, url: string) {
  const bodyText = $("body").text();
  const words = bodyText.split(/\s+/).filter((w) => w.length > 0);
  const wordCount = words.length;

  const paragraphs = $("p").length;

  let images = 0;
  let imagesWithoutAlt = 0;
  $("img").each((_, el) => {
    images++;
    if (!$(el).attr("alt") || $(el).attr("alt")?.trim() === "") {
      imagesWithoutAlt++;
    }
  });

  let links = 0;
  let internalLinks = 0;
  let externalLinks = 0;
  const hostname = new URL(url).hostname;

  $("a[href]").each((_, el) => {
    const href = $(el).attr("href");
    if (!href || href === "#" || href.startsWith("javascript:")) return;
    links++;
    try {
      const linkUrl = new URL(href, url);
      if (linkUrl.hostname === hostname) {
        internalLinks++;
      } else {
        externalLinks++;
      }
    } catch {
      internalLinks++;
    }
  });

  return { wordCount, paragraphs, images, imagesWithoutAlt, links, internalLinks, externalLinks };
}

function analyzeTechnical($: cheerio.CheerioAPI, url: string) {
  const hasViewport = $('meta[name="viewport"]').length > 0;
  const hasCharset = $('meta[charset]').length > 0 || $('meta[http-equiv="Content-Type"]').length > 0;
  const hasFavicon = $('link[rel="icon"], link[rel="shortcut icon"]').length > 0;
  const hasStructuredData = $('script[type="application/ld+json"]').length > 0;
  const hasSitemap = $('link[rel="sitemap"]').length > 0;
  const hasHttps = url.startsWith("https://");

  return { hasViewport, hasCharset, hasFavicon, hasStructuredData, hasSitemap, hasHttps, loadTime: 0 };
}

function analyzePerformance($: cheerio.CheerioAPI) {
  const totalScripts = $("script[src]").length;
  const totalStylesheets = $('link[rel="stylesheet"]').length;
  const totalImages = $("img").length;
  let lazyLoadedImages = 0;
  $('img[loading="lazy"]').each(() => { lazyLoadedImages++; });

  return { totalScripts, totalStylesheets, totalImages, lazyLoadedImages };
}

function analyzeSocial($: cheerio.CheerioAPI) {
  const html = $.html();
  return {
    hasFacebook: html.includes("facebook.com") || html.includes("fb.com"),
    hasTwitter: html.includes("twitter.com") || html.includes("x.com"),
    hasLinkedIn: html.includes("linkedin.com"),
    hasInstagram: html.includes("instagram.com"),
  };
}

function generateAnalysis(result: Omit<AnalysisResult, "analysis">) {
  const strengths: string[] = [];
  const weaknesses: string[] = [];
  const opportunities: string[] = [];
  const recommendations: string[] = [];

  // Meta Analysis
  if (result.meta.title) {
    strengths.push("Meta title is present");
    if (result.meta.title.length >= 30 && result.meta.title.length <= 60) {
      strengths.push("Meta title length is optimal (30-60 chars)");
    } else {
      weaknesses.push(`Meta title length is ${result.meta.title.length} chars (ideal: 30-60)`);
      recommendations.push("Optimize meta title to be between 30-60 characters");
    }
  } else {
    weaknesses.push("Missing meta title");
    recommendations.push("Add a descriptive meta title");
  }

  if (result.meta.description) {
    strengths.push("Meta description is present");
    if (result.meta.description.length >= 120 && result.meta.description.length <= 160) {
      strengths.push("Meta description length is optimal");
    } else {
      weaknesses.push(`Meta description is ${result.meta.description.length} chars (ideal: 120-160)`);
    }
  } else {
    weaknesses.push("Missing meta description");
    recommendations.push("Add a compelling meta description (120-160 chars)");
  }

  if (result.meta.ogTitle) strengths.push("Open Graph tags are configured");
  else {
    weaknesses.push("Missing Open Graph tags");
    recommendations.push("Add OG tags for better social media sharing");
  }

  if (result.meta.canonical) strengths.push("Canonical URL is set");
  else opportunities.push("Add canonical URL to prevent duplicate content issues");

  // Headings
  if (result.headings.h1.length === 0) {
    weaknesses.push("No H1 tag found");
    recommendations.push("Add exactly one H1 tag per page");
  } else if (result.headings.h1.length === 1) {
    strengths.push("Exactly one H1 tag (SEO best practice)");
  } else {
    weaknesses.push(`Multiple H1 tags found (${result.headings.h1.length})`);
    recommendations.push("Use only one H1 tag per page");
  }

  if (result.headings.h2.length > 0) strengths.push("H2 tags are well-structured");
  else opportunities.push("Add H2 headings for better content structure");

  // Content
  if (result.content.wordCount >= 300) {
    strengths.push(`Good content length (${result.content.wordCount} words)`);
  } else if (result.content.wordCount >= 100) {
    opportunities.push(`Content is thin (${result.content.wordCount} words) — aim for 300+`);
  } else {
    weaknesses.push(`Very thin content (${result.content.wordCount} words)`);
    recommendations.push("Add more valuable content (aim for 300+ words)");
  }

  if (result.content.imagesWithoutAlt > 0) {
    weaknesses.push(`${result.content.imagesWithoutAlt} images missing alt text`);
    recommendations.push("Add descriptive alt text to all images for accessibility and SEO");
  } else if (result.content.images > 0) {
    strengths.push("All images have alt text");
  }

  if (result.content.images === 0) {
    opportunities.push("No images found — add relevant images for engagement");
  }

  if (result.content.externalLinks > 0) {
    strengths.push("External links present (good for SEO)");
  } else {
    opportunities.push("Add authoritative external links to boost credibility");
  }

  // Technical
  if (!result.technical.hasViewport) {
    weaknesses.push("Missing viewport meta tag");
    recommendations.push("Add viewport meta tag for mobile responsiveness");
  } else {
    strengths.push("Viewport meta tag is present (mobile-friendly)");
  }

  if (!result.technical.hasFavicon) {
    opportunities.push("Add a favicon for brand recognition");
  } else {
    strengths.push("Favicon is present");
  }

  if (!result.technical.hasStructuredData) {
    opportunities.push("Add structured data (JSON-LD) for rich snippets");
  } else {
    strengths.push("Structured data is present");
  }

  if (!result.technical.hasHttps) {
    weaknesses.push("Website is not using HTTPS");
    recommendations.push("Migrate to HTTPS for security and SEO");
  } else {
    strengths.push("HTTPS is enabled");
  }

  // Performance
  if (result.performance.totalScripts > 10) {
    weaknesses.push(`High script count (${result.performance.totalScripts}) — may slow page load`);
    recommendations.push("Reduce number of external scripts");
  }

  if (result.performance.totalImages > 0 && result.performance.lazyLoadedImages === 0) {
    opportunities.push("Implement lazy loading for images to improve load time");
  }

  // Social
  if (!result.social.hasFacebook && !result.social.hasTwitter && !result.social.hasLinkedIn) {
    opportunities.push("Add social media profile links");
  }

  return { strengths, weaknesses, opportunities, recommendations };
}

function calculateScore(result: Omit<AnalysisResult, "analysis" | "score">): number {
  let score = 0;

  // Meta (25 points)
  if (result.meta.title) score += 5;
  if (result.meta.title && result.meta.title.length >= 30 && result.meta.title.length <= 60) score += 5;
  if (result.meta.description) score += 5;
  if (result.meta.ogTitle) score += 5;
  if (result.meta.canonical) score += 5;

  // Headings (15 points)
  if (result.headings.h1.length === 1) score += 10;
  if (result.headings.h2.length > 0) score += 5;

  // Content (25 points)
  if (result.content.wordCount >= 300) score += 10;
  else if (result.content.wordCount >= 100) score += 5;
  if (result.content.imagesWithoutAlt === 0 && result.content.images > 0) score += 5;
  if (result.content.externalLinks > 0) score += 5;
  if (result.content.internalLinks > 0) score += 5;

  // Technical (25 points)
  if (result.technical.hasViewport) score += 5;
  if (result.technical.hasCharset) score += 5;
  if (result.technical.hasFavicon) score += 5;
  if (result.technical.hasStructuredData) score += 5;
  if (result.technical.hasHttps) score += 5;

  // Performance (10 points)
  if (result.performance.totalScripts <= 10) score += 5;
  if (result.performance.lazyLoadedImages > 0) score += 5;

  return Math.min(100, score);
}

export async function analyzeWebsite(url: string): Promise<AnalysisResult> {
  const startTime = Date.now();

  let normalizedUrl = url.trim();
  if (!normalizedUrl.startsWith("http://") && !normalizedUrl.startsWith("https://")) {
    normalizedUrl = "https://" + normalizedUrl;
  }

  const response = await fetch(normalizedUrl, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      "Accept-Language": "en-US,en;q=0.5",
    },
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch website: ${response.status} ${response.statusText}`);
  }

  const html = await response.text();
  const $ = cheerio.load(html);

  const loadTime = Date.now() - startTime;

  const meta = analyzeMeta($, normalizedUrl);
  const headings = analyzeHeadings($);
  const content = analyzeContent($, normalizedUrl);
  const technical = { ...analyzeTechnical($, normalizedUrl), loadTime };
  const performance = analyzePerformance($);
  const social = analyzeSocial($);

  const partial = {
    url: normalizedUrl,
    title: meta.title || new URL(normalizedUrl).hostname,
    meta,
    headings,
    content,
    technical,
    performance,
    social,
  };

  const score = calculateScore(partial);
  const analysis = generateAnalysis({ ...partial, score });

  return { ...partial, score, analysis };
}
