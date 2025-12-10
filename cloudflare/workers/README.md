# Cloudflare Workers

This directory contains Cloudflare Worker code for serverless functions.

## contact-form.js

Handles contact form submissions and sends emails via Resend API.

### Deployment

1. Go to Cloudflare Dashboard → Workers & Pages → Create → Worker
2. Name it: `contact-form-handler`
3. Copy the code from `contact-form.js` and paste into the editor
4. Add environment variable: `RESEND_API_KEY` (in Settings → Variables)
5. Deploy

### Environment Variables Required

| Variable | Description |
|----------|-------------|
| `RESEND_API_KEY` | API key from resend.com |

### Endpoint

After deployment, your Worker URL will be:
```
https://contact-form-handler.<your-account>.workers.dev
```

Use this URL as `VITE_CONTACT_API_URL` in Cloudflare Pages.
