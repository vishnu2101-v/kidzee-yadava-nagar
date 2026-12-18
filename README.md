# Kidzee Yadava Nagar – School Website

A responsive, static preschool website built with HTML, CSS, JavaScript and locally stored SVG illustrations.

## Run locally
1. Extract the ZIP file.
2. Open the `kidzee-yadava-nagar` folder.
3. Double-click `index.html` or open it in Chrome.
4. Internet is needed for Google Fonts and Google Maps. The local page and SVG artwork work offline.

## Before publishing – required edits
This is a website concept for the Yadava Nagar branch. The branch's official contact details, exact campus pin, approved photographs, facilities, age criteria and timings have not been independently verified. Do not publish placeholder details as facts.

1. Open `script.js` and replace `91XXXXXXXXXX` with the school's verified WhatsApp number, digits only (example format: `919876543210`).
2. In `index.html`, update the phone and email placeholders with verified school details.
3. Confirm the exact campus location and update both Google Maps links if necessary.
4. Replace the SVG illustration files in `assets/` with school-approved campus and activity photos if available. Update image alt text accordingly.
5. Confirm which programs are offered, admission age criteria, daycare availability and school timings.
6. Confirm the school is authorised to use the Kidzee name and logo. This package uses a text-based temporary wordmark and is not an official Kidzee brand asset.

## Enquiry form
The enquiry form validates the fields in the browser and opens WhatsApp with a pre-filled message. It does not store or transmit data to a server. It only works after setting `SCHOOL_WHATSAPP` in `script.js`.

## Files
- `index.html` – page structure and content
- `styles.css` – responsive styling
- `script.js` – mobile navigation and WhatsApp enquiry behaviour
- `assets/` – original SVG illustrations used by the website
