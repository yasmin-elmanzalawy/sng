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
  formEndpoint: "",

  /** Public contact email. Shown as a fallback if the form can't send. */
  email: "",
};

export const SOCIAL_LINKS = {
  instagram: "",
  linkedin: "",
  youtube: "",
  discord: "",
};
