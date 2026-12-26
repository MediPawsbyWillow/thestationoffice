# The Station Office — Website update

This is a static multi-page website for AWS Amplify.

## Files
- `index.html` — Home
- `about.html` — About Us
- `services.html` — Our Services (five service sections)
- `industries.html` — Who We Work With
- `approach.html` — Our Approach
- `contact.html` — Contact (currently opens an email draft)
- `privacy.html` — Privacy Policy
- `terms.html` — Website Terms of Use
- `client-services-agreement.html` — Client Services Agreement template
- `styles.css`, `script.js` — shared styling and behaviour
- `amplify.yml` — static Amplify build configuration

## Deploy
Push the contents of this folder to the root of the connected GitHub repository, replacing the existing website files. AWS Amplify should deploy from the repository root.

## Before publishing
1. Have the Privacy Policy, Website Terms and Client Services Agreement reviewed by an appropriately qualified Australian lawyer.
2. Confirm Microsoft 365 tenant data location, AWS hosting region, and Xero account/subprocessor arrangements. The Privacy Policy intentionally avoids promising that all data is held in Australia.
3. Google Analytics wording is conditional. Update the policy and implement any required consent/cookie controls when analytics is actually installed.
4. The enquiry form is still a `mailto:` workflow. It does not securely submit data to a form service. Select and configure a provider before describing it as an active online submission form.
5. Confirm domain, business email, phone, business registration and public details.
6. Confirm permission to publish the three supplied photographs.
7. The Client Services Agreement is a general template. Complete the Engagement Schedule for each client and obtain legal review before use.
8. Confirm all service descriptions remain within the business's qualifications, registrations and insurance cover.

## AWS Amplify
The site is static and has no build step. `amplify.yml` publishes the repository root.

## Photography and brand casing
The three supplied original WebP images reside in `assets/images/`. The brighter truck photo is the homepage hero; the sunset grain-handling photo is the supporting homepage image; the portrait harvest photograph is on Who We Work With. The header wordmark remains THE STATION OFFICE. Other copy, footer and legal pages use The Station Office. Deploy the entire assets directory with the HTML files.

## Logo and About Us
The supplied official logo is used in the header on all pages. The About Us page includes the founder profile, qualifications and experience, and omits the company registration sentence from the main content. Company details remain in the legal pages and footer.

## Website design
Website Design & Digital Presence is the fifth specialty and is included in the homepage, services, contact form, About Us and service-scope list in the Client Services Agreement. The enquiry button preselects the service. Website work is quoted individually, with external hosting and domain costs agreed separately.
