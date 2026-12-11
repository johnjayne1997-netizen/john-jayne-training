/* Site config — the only place payment URLs and form endpoints live.

   checkout: paste the full Stripe Payment Link (https://buy.stripe.com/...)
   or Lemon Squeezy checkout URL between the quotes. Leave "" to keep the
   buy button disabled with a "Checkout opening soon" label.
   Never link the program PDF from this public site: deliver it through
   the payment provider (see README → Selling Beginning Strength).

   apply: where coaching applications go (see README → Receiving coaching
   applications).
   - formEndpoint: Formspree form URL, e.g. "https://formspree.io/f/abcdwxyz".
     Applications are emailed to the address on the Formspree account.
   - email: John's inbox. Used only as a fallback: if formEndpoint is "",
     submitting opens the applicant's email app addressed to this inbox.
   Leave both "" and the form shows "Applications aren't connected yet". */
window.JJT_CONFIG = {
  checkout: {
    beginningStrength: "",
  },
  apply: {
    formEndpoint: "https://formspree.io/f/mbgyggjz",
    email: "johnjaynejudo@gmail.com",
  },
};
