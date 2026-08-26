import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const blogUrls = [
    "professional-email-writing-students",
    "mba-case-analysis-presentation",
    "recover-when-mind-goes-blank-speaking",
    "communication-readiness-beyond-grammar",
    "btech-project-explanation-framework",
    "college-communication-baseline-guide",
    "group-discussion-tips-college-students",
    "presentation-skills-for-college-students",
    "communication-skills-training-colleges",
    "why-confidence-matters-more-than-grammar",
    "speak-english-confidently-beginner",
    "top-25-hr-interview-questions",
    "7-daily-habits-improve-english",
    "self-introduction-interview-guide",
  ];

  const resourceUrls = [
    "unmute-pro-student-level-check-pamphlet.pdf",
    "unmute-pro-college-programme-overview.pdf",
    "unmute-pro-30-day-speaking-confidence-challenge.pdf",
    "unmute-pro-placement-interview-answer-workbook.pdf",
    "unmute-pro-campus-communication-readiness-checklist.pdf",
  ];

  return [
    {
      url: "https://www.unmutepro.com",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://www.unmutepro.com/resources",
      lastModified: new Date("2026-08-04"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.unmutepro.com/assessment",
      lastModified: new Date("2026-08-02"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://www.unmutepro.com/institutions",
      lastModified: new Date("2026-08-04"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://www.unmutepro.com/programs/individual",
      lastModified: new Date("2026-08-09"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: "https://www.unmutepro.com/blog",
      lastModified: new Date("2026-08-04"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...blogUrls.map((slug) => ({
      url: `https://www.unmutepro.com/blog/${slug}`,
      lastModified: new Date(slug === "professional-email-writing-students" || slug === "mba-case-analysis-presentation" || slug === "recover-when-mind-goes-blank-speaking" ? "2026-08-27" : slug === "communication-readiness-beyond-grammar" || slug === "btech-project-explanation-framework" || slug === "college-communication-baseline-guide" ? "2026-08-26" : slug === "group-discussion-tips-college-students" || slug === "presentation-skills-for-college-students" || slug === "communication-skills-training-colleges" ? "2026-08-04" : "2026-08-01"),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...resourceUrls.map((slug) => ({
      url: `https://www.unmutepro.com/resources/${slug}`,
      lastModified: new Date(slug === "unmute-pro-student-level-check-pamphlet.pdf" || slug === "unmute-pro-college-programme-overview.pdf" ? "2026-08-26" : "2026-08-04"),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}

