
# JGF Management Website

This is the official website for **JGF Management**.

Built with **Next.js 13**, **React**, and **TailwindCSS**.

---

## Running Locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Contact Form Setup

This site is pre-configured to use **Formspree**.

1. Go to [Formspree.io](https://formspree.io) and create a free account.
2. Create a new form – you'll get a form endpoint like `https://formspree.io/f/abcd1234`.
3. In `app/page.tsx`, replace `YOUR_FORM_ID` in the form `action` URL with your actual Formspree ID.
4. Update the `_redirect` hidden field with your domain (e.g., `https://jgfmanagement.com/thank-you`).

Now submissions will go directly to your email inbox and users will be redirected to the Thank You page.

---

## Custom Domain Setup

- **Vercel:** Add domain in project settings, update DNS with `CNAME` (www) and `A` record (root).  
- **Netlify:** Add domain in settings, update your registrar to use Netlify nameservers.  

SSL (https) is automatic.

---
