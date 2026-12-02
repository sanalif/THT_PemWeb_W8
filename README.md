# Portfolio form validation

A static student portfolio with vanilla JavaScript contact-form validation and local success feedback, without message delivery.

## Coursework identity and attribution

- Original repository: `THT_PemWeb_W8`.
- Context: Pemrograman Web THT, Week 8; the original assignment identity is preserved after renaming.
- Attribution: retain Ikhsan Alif, the original source credits, and any existing copyright notices. This documentation does not reassign authorship or grant media rights.
- Repository name: `portfolio-form-validation`.

## Implemented scope

- A static profile, skills list, and project showcase styled with CSS.
- Vanilla JavaScript checks for empty name/message fields and a basic email pattern.
- Per-field error text, border feedback, and a form reset after successful local validation.

## Requirements

A modern browser with JavaScript enabled and the bundled images, style.css, and script.js. No external JavaScript library or backend is present.

## Installation and run status

No installation or run procedure has been verified for this snapshot. Executable setup commands are intentionally withheld from this draft. Review the requirements and known limitations first; an isolated build or preview is needed before publishing a tested procedure.

## File guide

- `index.html`
- `script.js`
- `style.css`

## Limitations and suggested improvements

- The success message currently claims that a message was sent, but script.js only validates and resets the form. No request, backend, or persistence exists.
- Use wording such as “Validation passed; demo only” unless real delivery is implemented and tested.
- Improve email input semantics and associate error feedback with fields; add accessible live announcements.
- Client-side checks are not server-side security validation.
- Showcase project descriptions are not recipe-calculation or audio-processing functionality. Check navigation on small screens.

## Verification status

This README is based on static inspection of the collected default-branch snapshot only. No repository code was executed, dependencies installed, browser preview opened, or automated/runtime tests run. Rendering, accessibility, external resource availability, and deployment are unverified. No Git history was reviewed.

Suggested manual checks after an authorized local preview: verify local images and navigation, inspect narrow and wide layouts, test keyboard access, and inspect browser errors. For the contact form, check empty fields, an invalid email, and valid demo input; a local success message must not be treated as proof of delivery.

## Rights and licensing

No license file was found in the collected snapshot. This draft does not choose or add a license. Confirm permissions with the relevant authors before reuse or redistribution; retain existing attribution and notices.
## Repository identity

Current repository: `sanalif/portfolio-form-validation`. Original repository identifier: `THT_PemWeb_W8`. The original coursework context and contribution history are retained.
