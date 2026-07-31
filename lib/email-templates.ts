const SHELL_OPEN = `<div style="font-family:Arial,Helvetica,sans-serif;background:#16110f;padding:32px;color:#f5ece3;border-radius:16px;max-width:520px;margin:0 auto;">`
const SHELL_CLOSE = `<p style="color:#9a8d80;font-size:12px;margin-top:28px;">BamSip · Manchester nights, sorted.</p></div>`
const BTN = (href: string, label: string) =>
  `<a href="${href}" style="display:inline-block;background:#ff6b54;color:#fff;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:999px;margin:18px 0;">${label}</a>`

export function bammerConfirmEmail(
  name: string,
  confirmUrl: string,
  referralCode: string,
) {
  return `${SHELL_OPEN}
    <h1 style="font-size:22px;margin:0 0 12px;">one tap and you're in, ${escapeHtml(name)} 🎉</h1>
    <p style="line-height:1.6;color:#d9ccc0;">Confirm your spot on the BamSip waitlist. First event lands in Manchester this July, with more all summer into Christmas.</p>
    ${BTN(confirmUrl, "Confirm my spot")}
    <p style="line-height:1.6;color:#d9ccc0;">Want £5? Refer 50 mates who sign up and we'll pay you - for every 50. Your code:</p>
    <p style="font-size:20px;font-weight:bold;letter-spacing:2px;color:#ff6b54;">${referralCode}</p>
    ${SHELL_CLOSE}`
}

export function bammerWelcomeEmail(name: string, shareUrl: string, referralCode: string) {
  return `${SHELL_OPEN}
    <h1 style="font-size:22px;margin:0 0 12px;">you're on the list, ${escapeHtml(name)} 🙌</h1>
    <p style="line-height:1.6;color:#d9ccc0;">We'll let you know the moment tickets for the first Manchester night go live in July.</p>
    <p style="line-height:1.6;color:#d9ccc0;">Share your link - 50 mates who sign up earns you £5 (every 50, repeatable):</p>
    <p style="font-size:16px;font-weight:bold;color:#ff6b54;word-break:break-all;">${shareUrl}</p>
    <p style="color:#9a8d80;font-size:13px;">Your code: <strong>${referralCode}</strong></p>
    ${SHELL_CLOSE}`
}

export function venueConfirmEmail(
  contactName: string,
  venueName: string,
  confirmUrl: string,
) {
  return `${SHELL_OPEN}
    <h1 style="font-size:22px;margin:0 0 12px;">thanks, ${escapeHtml(contactName)}</h1>
    <p style="line-height:1.6;color:#d9ccc0;">We're excited to talk about bringing ${escapeHtml(venueName)} onto BamSip for our Manchester launch this July and the summer run of events.</p>
    <p style="line-height:1.6;color:#d9ccc0;">Confirm your details and our team will reach out within 48 hours.</p>
    ${BTN(confirmUrl, "Confirm interest")}
    ${SHELL_CLOSE}`
}

/* --------------------- Venue outreach / launch emails -------------------- */

/**
 * Default hero used in venue outreach emails. Points at the live site asset.
 * If a custom hero is created later, upload it to
 * /public/images/email-venue-launch-hero.jpg and set the composer's hero field
 * to: https://www.bamsip.com/images/email-venue-launch-hero.jpg
 */
export const VENUE_LAUNCH_HERO =
  "https://www.bamsip.com/images/hero-night.png"

/** Personalisation tokens supported in venue email subjects and bodies. */
export type VenueEmailVars = {
  venueName: string
  contactName: string
  /** Per-venue humorous opener. When empty, its line is removed entirely. */
  hook?: string
}

/**
 * Replaces {{venueName}}, {{contactName}}, {{firstName}} and {{hook}} tokens.
 * Substituted values are HTML-escaped so a venue/contact name can never break
 * the markup. The {{hook}} token is special: when no hook is provided, the whole
 * paragraph (or line) holding it is removed so there's never an empty gap.
 */
export function applyVenueTokens(input: string, vars: VenueEmailVars) {
  const venue = escapeHtml(vars.venueName || "your venue")
  const contact = escapeHtml(vars.contactName || "there")
  const first = escapeHtml((vars.contactName || "there").split(/\s+/)[0])
  const hook = vars.hook ? escapeHtml(vars.hook) : ""

  let out = input
  if (hook) {
    out = out.replace(/\{\{\s*hook\s*\}\}/gi, hook)
  } else {
    // Drop a paragraph that holds only the hook token (HTML), then strip any
    // bare token left over (e.g. in plain-text bodies/subjects).
    out = out
      .replace(/<p[^>]*>\s*\{\{\s*hook\s*\}\}\s*<\/p>\s*/gi, "")
      .replace(/\{\{\s*hook\s*\}\}/gi, "")
  }

  return out
    .replace(/\{\{\s*venueName\s*\}\}/gi, venue)
    .replace(/\{\{\s*contactName\s*\}\}/gi, contact)
    .replace(/\{\{\s*firstName\s*\}\}/gi, first)
}

/**
 * Content for a venue outreach email. Either the BamSip branded template
 * (structured, on-brand fields) or a raw HTML payload pasted by an admin.
 * Token strings like {{venueName}} are preserved here and substituted per
 * recipient at send time via applyVenueTokens().
 */
export type VenueEmailContent =
  | {
      mode: "template"
      heroUrl?: string
      headline: string
      body: string // plain text; blank lines split paragraphs
      ctaLabel?: string
      ctaUrl?: string
    }
  | {
      mode: "html"
      rawHtml: string
    }

/** Renders the email body to HTML, leaving personalisation tokens intact. */
export function buildVenueEmailHtml(content: VenueEmailContent) {
  if (content.mode === "html") return content.rawHtml

  const hero = content.heroUrl?.trim()
    ? `<img src="${content.heroUrl.trim()}" alt="BamSip - Manchester nights, sorted" align="center" style="display:block;width:100%;max-width:520px;height:auto;border-radius:12px;margin:0 auto 20px;" />`
    : ""
  const headline = content.headline.trim()
    ? `<h1 style="font-size:22px;margin:0 0 12px;">${escapeHtml(content.headline.trim())}</h1>`
    : ""
  const paragraphs = content.body
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map(
      (p) =>
        `<p style="line-height:1.6;color:#d9ccc0;">${escapeHtml(p).replace(/\n/g, "<br/>")}</p>`,
    )
    .join("\n    ")
  const cta =
    content.ctaUrl?.trim() && content.ctaLabel?.trim()
      ? BTN(content.ctaUrl.trim(), escapeHtml(content.ctaLabel.trim()))
      : ""

  return `${SHELL_OPEN}
    ${hero}
    ${headline}
    ${paragraphs}
    ${cta}
    ${SHELL_CLOSE}`
}

/**
 * Subject lines we're A/B testing for the venue launch campaign. Each supports
 * the {{venueName}} token. The first is the default. Keep these in one place so
 * the composer can offer them as one-click presets.
 */
export const VENUE_LAUNCH_SUBJECTS = [
  "We'll buy 100 drinks at {{venueName}} on a quiet night",
  "100 drinks at {{venueName}}, first round's on us",
  "We'll fill {{venueName}} on your quietest night",
] as const

/** Sensible default subject for the venue launch campaign (with token). */
export const VENUE_LAUNCH_SUBJECT = VENUE_LAUNCH_SUBJECTS[0]

/** Default branded template content for the venue launch campaign. */
export function defaultVenueLaunchContent(ctaUrl: string): VenueEmailContent {
  return {
    mode: "template",
    heroUrl: VENUE_LAUNCH_HERO,
    headline: "we'll buy 100 drinks on your quietest night",
    body: `Hi {{venueName}},

I emailed last week about BamSip and I know how these things go, so here's the short version.

We're buying 100 drinks on one of your quiet nights. Not a voucher, not exposure, not a discount we're asking you to fund. Real money into your till, settled like any other tap payment.

That's about £600 of ours going over your bar on a night that would otherwise be slow. All we ask back is a discount for a couple of hours after the free round, so the room doesn't empty the second it's gone. You set the discount and you pick the night.

Four venues in Manchester. Reply "interested" and I'll send dates.

Cheers,
Natan Turner · BamSip`,
    ctaLabel: "register your interest",
    ctaUrl: "https://www.bamsip.com/venues#interest",
  }
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string,
  )
}
