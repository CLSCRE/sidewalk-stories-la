/**
 * Sidewalk Stories LA - giving links
 * Paste a hosted payment link (Stripe Payment Link or Link) between the quotes.
 * A button with a link opens it. A blank one offers a prefilled email instead.
 * Only https:// links are used. Never put secret keys here: this file is public.
 */
window.SSLA_DONATE_CONFIG = {
  links: {
    "$25": "https://donate.stripe.com/28EdR2gSVd7wd4j4sh3Nm00?__prefilled_amount=2500",
    "$100": "https://donate.stripe.com/28EdR2gSVd7wd4j4sh3Nm00?__prefilled_amount=10000",
    "$500": "https://donate.stripe.com/28EdR2gSVd7wd4j4sh3Nm00?__prefilled_amount=50000",
    "$1,750": "https://donate.stripe.com/28EdR2gSVd7wd4j4sh3Nm00?__prefilled_amount=175000",
    "$3,500": "https://donate.stripe.com/28EdR2gSVd7wd4j4sh3Nm00?__prefilled_amount=350000",
    "other": "https://donate.stripe.com/28EdR2gSVd7wd4j4sh3Nm00"
  },
  email: "trevor@sidewalkstoriesla.org"
};
