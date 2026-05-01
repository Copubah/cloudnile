# cloudnile Cloud Consulting Website

Static multi-page marketing site for an AWS cloud consulting agency serving startups, SMEs, and growing tech companies.

## Folder structure

```text
agency/
├── about.html
├── blog.html
├── contact.html
├── index.html
├── projects.html
├── services.html
├── robots.txt
├── sitemap.xml
├── README.md
└── assets/
    ├── css/
    │   └── styles.css
    ├── icons/
    │   ├── architecture.svg
    │   ├── blog.svg
    │   ├── cost.svg
    │   ├── devops.svg
    │   ├── favicon.svg
    │   ├── security.svg
    │   └── terraform.svg
    └── js/
        └── main.js
```

## Features

- Responsive multi-page layout
- AWS-inspired visual direction with dark blue, white, and light gray palette
- SEO-ready HTML structure and metadata
- Accessible navigation with skip link and mobile menu toggle
- Lightweight JavaScript only for mobile navigation and contact form messaging
- Static-hosting friendly for AWS S3 + CloudFront

## Customize before launch

Replace these placeholders if needed:

- `hello@cloudnile.com` with your real email
- `https://www.example.com/` in meta tags, `robots.txt`, and `sitemap.xml`
- Booking link placeholder in `contact.html`
- Optional Open Graph image URL in `index.html`

## Local preview

Open `index.html` in a browser, or run a simple local server:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Deploy to AWS S3

1. Create an S3 bucket for the website files.
2. Upload all project files, preserving the folder structure.
3. If using S3 static website hosting:
   - Set `index.html` as the index document.
   - Set `index.html` or a custom error page as the error document if you want friendly fallbacks.
4. If using CloudFront in front of S3:
   - Set the S3 bucket as the origin.
   - Configure `index.html` as the default root object.
   - Enable compression.
   - Add HTTPS using ACM and your domain.
5. Update DNS in Route 53 to point your domain to CloudFront.

## Example AWS CLI sync

```bash
aws s3 sync . s3://your-bucket-name --delete \
  --exclude ".codex/*"
```

After syncing, create a CloudFront invalidation when you publish updates:

```bash
aws cloudfront create-invalidation \
  --distribution-id YOUR_DISTRIBUTION_ID \
  --paths "/*"
```

## Optional form backend options

- FastAPI service behind API Gateway or ALB
- AWS Lambda + API Gateway
- Third-party form processor

For a production contact form, wire `contact.html` to a real POST endpoint and add server-side validation plus spam protection.
