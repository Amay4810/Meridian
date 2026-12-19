/**
 * Server-safe environment accessors.
 * Unverified contact details and domains must stay empty until confirmed.
 * Empty values are intentionally omitted from the rendered UI.
 */
export function getPublicSiteConfig() {
  const siteUrl = process.env.SITE_URL?.trim() || "";
  const contactEmail = process.env.CONTACT_EMAIL?.trim() || "";
  const contactPhone = process.env.CONTACT_PHONE?.trim() || "";

  return {
    siteUrl: siteUrl ? siteUrl.replace(/\/+$/, "") : "",
    contactEmail,
    contactPhone,
    enableSampleMarketData:
      process.env.NEXT_PUBLIC_ENABLE_SAMPLE_MARKET_DATA === "true",
    enableEnquiryAttachments:
      process.env.NEXT_PUBLIC_ENABLE_ENQUIRY_ATTACHMENTS === "true",
    enableWeeklyBriefSignup:
      process.env.NEXT_PUBLIC_ENABLE_WEEKLY_BRIEF_SIGNUP === "true",
  };
}
