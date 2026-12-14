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
 * TikTok videos shown in the carousel on the About page, in order.
 * `views` and `likes` are shown under each video exactly as written
 * (e.g. "12.4K"); TikTok doesn't share live counts with websites, so update
 * them here when you want fresh numbers. Leave one empty to hide it.
 * With an empty list the carousel is hidden.
 */
export const TIKTOK_VIDEOS: { url: string; views: string; likes: string }[] = [
  { url: "https://www.tiktok.com/@thesngshorts/video/7592649509847682324", views: "", likes: "" },
  { url: "https://www.tiktok.com/@thesngshorts/video/7604530399972166933", views: "", likes: "" },
  { url: "https://www.tiktok.com/@thesngshorts/video/7579797795742240021", views: "", likes: "" },
];
