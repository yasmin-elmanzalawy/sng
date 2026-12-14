/**
 * Site-wide contact details. Fill these in once and every page picks them up.
 *
 * Anything left as an empty string is hidden on the site instead of showing
 * a placeholder link.
 */

export const CONTACT = {
  /**
   * Where the contact form sends messages. The site is a static export on
   * GitHub Pages, so it needs a hosted form service. Create a free form at
   * https://formspree.io and paste its endpoint here, e.g.
   * "https://formspree.io/f/abcdwxyz".
   */
  formEndpoint: "https://formspree.io/f/mkjbjapk",

  /**
   * Public contact email. With no formEndpoint, the form opens the visitor's
   * email app addressed here; with one, it's shown if sending fails.
   */
  email: "info@supernova-gaming.com",
};

export const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/share/1BZewf8Wva/",
  youtube: "https://www.youtube.com/@thesupernovagamingg",
  tiktok: "https://www.tiktok.com/@thesngshorts",
  discord: "https://discord.gg/supernova-gaming-602874473007546388",
  instagram: "https://www.instagram.com/thesngshorts/",
  linkedin: "",
};

/**
 * Instagram reels shown in the carousel on the About page, in order.
 * Paste each reel's link (e.g. "https://www.instagram.com/reel/ABC123xyz/").
 * With an empty list the carousel is hidden.
 */
export const INSTAGRAM_REELS: string[] = [];
