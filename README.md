# John Jayne Training

Static MVP site for **John Jayne Training** — online strength coaching for judo, wrestling, grappling, and MMA.

## Pages

- Home
- About
- Programs (Beginning Strength for sale; Competition Strength coming soon)
- Coaching (£100/month apply)
- FAQ

## Stack

Plain HTML/CSS/JS. Hosted on **GitHub Pages** (free). Payment (Stripe / Lemon Squeezy) and the coaching apply form are placeholders until John wires live links.

## Preview gate

The live site uses a simple client-side passphrase gate (casual privacy only — not real security). Passphrase is **case-sensitive**: `Mocha`. Unlock is stored in `sessionStorage` for the tab.

## Local preview

```bash
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `http://127.0.0.1:8080`.

## Deploy

Push to `main` on `johnjayne1997-netizen/johnjayne-training`. Enable GitHub Pages: Settings → Pages → Deploy from branch `main` / `/ (root)`.

Live URL (once Pages is on):

`https://johnjayne1997-netizen.github.io/johnjayne-training/`
