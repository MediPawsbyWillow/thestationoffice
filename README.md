# The Station Office — Website update

This is a static multi-page website for AWS Amplify.

## Files
- `index.html` — Home
- `about.html` — About Us
- `services.html` — Our Services (five service sections)
- `industries.html` — Who We Work With
- `approach.html` — Our Approach
- `contact.html` — Contact (Web3Forms direct enquiry submission)
- `privacy.html` — Privacy Policy
- `terms.html` — Website Terms of Use
- `styles.css`, `script.js` — shared styling and behaviour
- `amplify.yml` — static Amplify build configuration

## Deploy
Push the contents of this folder to the root of the connected GitHub repository, replacing the existing website files. AWS Amplify should deploy from the repository root.

## Before publishing
1. Have the Privacy Policy, Website Terms and Client Services Agreement reviewed by an appropriately qualified Australian lawyer.
2. Confirm Microsoft 365 tenant data location, AWS hosting region, and Xero account/subprocessor arrangements. The Privacy Policy intentionally avoids promising that all data is held in Australia.
3. Google Analytics wording is conditional. Update the policy and implement any required consent/cookie controls when analytics is actually installed.
4. In the Web3Forms dashboard, verify the recipient address, enable hCaptcha server-side, and configure a short submission retention period (e.g. 7 days). Test a non-sensitive enquiry after deploying and confirm receipt in the target mailbox. The site uses the supplied public form identifier; never put SMTP credentials or other secret keys in this repository.
5. Confirm domain, business email, phone, business registration and public details.
6. Confirm permission to publish the three supplied photographs.
7. Keep the separate Client Services Agreement template private. Complete the Engagement Schedule for each client and obtain legal review before use.
8. Confirm all service descriptions remain within the business's qualifications, registrations and insurance cover.

## AWS Amplify
The site is static and has no build step. `amplify.yml` publishes the repository root.

## Photography and brand casing
The three supplied original WebP images reside in `assets/images/`. The homepage hero uses a generated golden wheat-field image, the sunset grain-handling photo is the supporting homepage image, and the portrait harvest photograph is on Who We Work With. The header wordmark remains THE STATION OFFICE. Other copy, footer and legal pages use The Station Office. Deploy the entire assets directory with the HTML files.

## Logo and About Us
The supplied official logo is used in the header on all pages. The About Us page includes the founder profile, qualifications and experience, and omits the company registration sentence from the main content. Company details remain in the legal pages and footer.

## Website design
Website Design & Digital Presence is the fifth specialty and is included in the homepage, services, contact form and About Us. The enquiry button preselects the service. Website work is quoted individually, with external hosting and domain costs agreed separately.

## Final publication
The Client Services Agreement is not part of this website package. If you previously uploaded client-services-agreement.html to the public GitHub repository, delete it from the repository before deploying this update; uploading replacement files alone will not delete it. Historical Git commits may still expose previously published copies. Keep the separate private agreement outside the public repository.

## Launch additions
- FAQ page: `faq.html` (linked in the navigation and footer).
- Monthly packages are shown on the Services page using the previously agreed indicative amounts. Verify final pricing and tax treatment before publishing. The package enquiry buttons preselect the relevant package in the existing contact form.
- Capability statement PDF: `assets/documents/the-station-office-capability-statement.pdf`, linked from the homepage, FAQ and footer.
- Favicon: `favicon.ico` and `assets/icons/favicon.png`.
- Deploy all files at the same relative paths. The existing Web3Forms access identifier and anti-spam setup are retained; test another non-sensitive enquiry after deployment.

## Footer brand update
The footer uses the existing logo with a transparent white-and-harvest-gold display treatment on all nine pages. Upload the updated HTML and styles.css; the original logo asset is unchanged.
