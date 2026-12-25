# ERA Product & Project — Website Improvement & QA Register

**Site:** https://era-product-and-project.vercel.app  
**Repository:** EzekielPM/era-product-and-project  
**Baseline:** Source review and Vercel production deployment review, 25 December 2026  
**Purpose:** Improve conversion, credibility, reliability and discoverability without redesigning the existing site.

## Prioritised work register

| ID | Priority | Workstream | Finding / risk | Required action | Acceptance criteria | Status |
|---|---|---|---|---|---|---|
| ERA-WEB-001 | P0 | Enquiry capture | Main discussion form uses a `mailto:` hand-off, which depends on the visitor's email client and does not confirm server-side receipt. | Implement dependable server-side enquiry submission with validation, spam protection, acknowledgement and internal notification. | A visitor can submit without an email app; valid submissions are persisted; the visitor receives a clear confirmation; failures are visible and recoverable; secrets remain server-side. | Open |
| ERA-WEB-002 | P0 | Service-request workflow | Request page calls a Supabase Edge Function; production configuration, storage, notification and error paths need end-to-end verification. | Verify the deployed function, required environment variables, attachment limits, persistence, notifications and duplicate-submit handling. | A real test request is stored once, attachments follow policy, notifications reach the intended inbox, and errors do not falsely report success. | Open |
| ERA-WEB-003 | P1 | Project proof | Project summaries describe contribution and status but provide limited visual evidence and outcome measures. | Build three evidence-led case studies with context, role, decisions, delivery, outcomes and approved visuals. | Each case study distinguishes shipped work from work in progress and contains only verifiable claims. | Open |
| ERA-WEB-004 | P1 | Booking | Booking requests use Web3Forms and locally calculated slots; no live calendar availability or collision prevention is evident in the inspected component. | Verify provider behaviour and either integrate calendar availability or clearly label slots as requested preferences pending confirmation. | Time zone is clear, requests are delivered, confirmation language is accurate, and duplicate bookings are not presented as confirmed appointments. | Open |
| ERA-WEB-005 | P1 | Mobile and theme QA | Responsive layouts, navigation, marquees and modals require device-level checks. | Test key routes at mobile, tablet and desktop widths across all five themes; check keyboard and reduced-motion behaviour. | No clipped content or horizontal overflow; navigation and dialogs are usable; text contrast remains readable; reduced-motion preferences are respected. | Open |
| ERA-WEB-006 | P2 | SEO and sharing | Root metadata exists, but the complete search and sharing setup has not been established. | Review page metadata, canonical URLs, social image, sitemap, robots and structured data. | Each public page has accurate metadata; canonical URLs are correct; sitemap and robots responses are valid; social previews render as intended. | Open |
| ERA-WEB-007 | P2 | Construction proof | Construction is a differentiator but is less developed on the main site than digital product work. | Improve the construction portfolio pathway with selected project evidence, responsibilities and outputs. | The visitor can understand the construction offer and see substantiated experience without confusing consultancy with regulated sign-off or specialist services. | Open |
| ERA-WEB-008 | P2 | External dependencies and resilience | Fonts, icons and video rely on third-party services. | Check loading behaviour and fallbacks when external resources are slow or blocked. | Core content remains readable and navigation usable when non-essential external assets fail. | Open |

## Delivery sequence

1. **P0 — Capture and verify enquiries:** ERA-WEB-001 and ERA-WEB-002.
2. **P1 — Strengthen proof and conversion:** ERA-WEB-003 and ERA-WEB-004.
3. **P1 — Cross-device quality assurance:** ERA-WEB-005.
4. **P2 — Search visibility and portfolio depth:** ERA-WEB-006 and ERA-WEB-007.
5. **P2 — Resilience checks:** ERA-WEB-008.

## Change-control rules

- Preserve the current visual identity and page structure unless a specific defect requires a change.
- Do not remove, rewrite or exaggerate project claims without checking their factual basis.
- Do not expose API keys, access tokens or other secrets in client-side code.
- Do not report a feature as complete until its acceptance criteria have been tested.
- Verify the Vercel deployment is **READY** and confirm the production domain points to it before calling a change live.
- Keep changes targeted and document material implementation decisions here.

## Baseline limitations

This register was created from source-code and deployment-metadata review. It is not a substitute for live browser testing, real form submissions, device testing, accessibility measurement or a Lighthouse performance audit. Those checks must be completed before their corresponding items are closed.
