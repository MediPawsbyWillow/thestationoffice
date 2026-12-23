# The Station Office — AWS Amplify website

This is a responsive, static multi-page website starter for The Station Office.

## Files
- `index.html` — Home
- `about.html` — About Us
- `services.html` — Our Services
- `industries.html` — Who We Work With
- `approach.html` — Our Approach
- `contact.html` — Contact
- `styles.css` and `script.js` — shared styling and behaviour

## Before publishing
1. The contact form email destination is configured as `tyla@thestationoffice.com.au` and the public contact details are set to `0477 206 317`.
2. Confirm the business email, phone number and any public contact details.
3. Confirm the registered business name and whether a legal entity suffix is required.
4. Replace or approve the external Unsplash photography. Images currently load from Unsplash URLs and therefore require internet access.
5. Add a proper privacy policy and website terms reviewed for your business and data practices. The footer currently has placeholder labels only.
6. The contact form currently opens a pre-filled email draft; it does not securely submit/store enquiries. For production, connect it to an AWS-backed endpoint (for example API Gateway + Lambda + SES) and add spam protection.

## Deploy to AWS Amplify
1. Create a ZIP of the contents of this folder, or push the files to a Git repository.
2. In AWS Amplify, choose **Host web app**.
3. Connect your Git provider/repository, or use the manual deployment option if available in your console.
4. For a plain static site with no build step, set the build settings to publish the repository root. If using `amplify.yml`, use:

```yaml
version: 1
frontend:
  phases:
    build:
      commands: []
  artifacts:
    baseDirectory: /
    files:
      - '**/*'
  cache:
    paths: []
```

5. Deploy, then configure your custom domain in Amplify's domain management. Follow the DNS instructions Amplify provides; do not change nameservers or records until you have confirmed where your domain's DNS is hosted.

## Important
This is a front-end website starter, not a completed production integration. Do not publish until the email placeholder, privacy/terms, contact workflow, business details and image licensing/approval have been checked.
