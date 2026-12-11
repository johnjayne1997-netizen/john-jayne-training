# John Jayne Training

Static MVP site for **John Jayne Training** — online strength coaching for judo, wrestling, grappling, and MMA.

## Pages

- Home
- About
- Programs (Beginning Strength for sale; Competition Strength coming soon)
- Coaching (£100/month apply)
- FAQ

## Stack

Plain HTML/CSS/JS. Hosted on **GitHub Pages** (free). Checkout URLs and the coaching form endpoint live in `js/config.js`.

## Receiving coaching applications

The apply form on `coaching.html` asks for name, email, WhatsApp number (with country code), sport, and goals. GitHub Pages can't run a server, so submissions go through **Formspree** (free: 50 submissions/month), which emails each application to you.

1. Go to [formspree.io](https://formspree.io), sign up free with the inbox you want applications in, and verify that email.
2. **+ New form** → name it `Coaching applications` → send to that email → **Create**.
3. Copy the form endpoint (`https://formspree.io/f/xxxxxxxx`).
4. In `js/config.js` set `apply.formEndpoint` to that URL and `apply.email` to your inbox (shown to applicants only if sending fails). Commit and push to `main`.
5. Submit a test application on the live site. Formspree may ask you to confirm the first submission — click the link in its email.

Applicants' email is set as reply-to, so you can reply straight from your inbox. Submissions are also listed in the Formspree dashboard.

If `apply.formEndpoint` is empty but `apply.email` is set, the form opens the applicant's email app addressed to you instead (less reliable). With both empty, the form is disabled and says "Applications aren't connected yet."

## Selling Beginning Strength (£40)

This repo is public, so the program PDF must **never** be committed here or linked from the site — anyone could download it free. `*.pdf` is gitignored. The payment provider delivers the file.

**Option A — Stripe Payment Link (recommended)**

1. Upload the PDF to Google Drive (or Dropbox), set sharing to "Anyone with the link", copy the link. Don't post that link anywhere public.
2. Stripe Dashboard → Product catalogue → **Add product**: name `Beginning Strength for Grappling`, **One-off**, **£40.00 GBP**.
3. On the product → **Create payment link**. Under **After payment** choose **Show confirmation page** and add a custom message, e.g. `Thanks! Download your program here: <Drive link>. Save it — this link is also in your receipt email from John.`
4. Settings → Customer emails → turn on **Successful payments** receipts. Stripe also emails you on each sale; reply to the buyer with the Drive link as a backup.
5. Copy the payment link (`https://buy.stripe.com/...`) into `js/config.js` → `checkout.beginningStrength`, commit, push to `main`.

**Option B — Lemon Squeezy (fully automatic file delivery)**

Create a product (£40 GBP, single payment), attach the PDF under **Files**, publish, then paste the product's checkout/share URL into `js/config.js` the same way. Lemon Squeezy emails the buyer a download link automatically.

Until a URL is set, the buy button shows "Checkout opening soon" and is disabled.

## Preview gate

The live site uses a simple client-side passphrase gate (casual privacy only — not real security). Passphrase is **case-sensitive**: `Mocha`. Unlock is stored in `sessionStorage` for the tab.

## Local preview

```bash
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `http://127.0.0.1:8080`.

## Deploy

Push to `main` on `johnjayne1997-netizen/john-jayne-training`. Enable GitHub Pages: Settings → Pages → Deploy from branch `main` / `/ (root)`.

Live URL (once Pages is on):

`https://johnjayne1997-netizen.github.io/john-jayne-training/`
