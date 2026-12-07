# Placeholders and outstanding inputs

Everything below is either stubbed in the build or not rendered because the
input has not been supplied. Nothing here has been invented.

## Version 2: missing inputs

From section 8 of the v2 brief. Unless marked resolved, none of these has
been supplied.

1. **MENTORING_LEAD_NAMING** (resolved) The business plan names the
   Mentoring Lead but describes every other team member by role alone. Decided:
   role only, no name, consistent with the SENCO and Operations Lead. The
   About page (`content/about.ts`) now says "Our Mentoring Lead leads Pathway
   Mentoring".
2. **ADDRESS_WARWICK_VS_KENILWORTH** The privacy policy and terms of use give
   the registered address as Flat 5, Railway Cuttings, Kenilworth, CV8 1LQ.
   The business plan gives a contact address of Flat 7, 1 New Street, Warwick
   CV34 4RX. These may legitimately differ, a registered office against a
   trading address, so neither has been changed. Confirm both. The Warwick
   address does not appear on the site.
3. **TELEPHONE_PUBLISHED** The business plan gives a telephone number. The
   contact page shows none, by earlier instruction. Confirm whether it should
   be published.
4. **V2_PHOTOGRAPHY** No photography has been supplied for the new pages.
5. **CALENDLY_LINK_V2** (resolved) The client replaced the Calendly event
   with a 20-minute one. `site.calendlyUrl` is now
   `https://calendly.com/theprovisionpathway-info/20min`.
6. **EMPLOYER_INSURANCE** The business plan describes insurance as under review
   by a specialist before launch. Confirm the position before the employers
   page goes live.

## Version 2: corrections, decisions to confirm

Made while correcting the live site (v2 brief, section 3). Each follows the
business plan; each is listed so the studio can check it.

1. **SERVICES_INTERIM** (resolved) The services popup has been removed with
   its components. All three services now live on the one `/services` page
   (`content/services.ts`), by instruction one page rather than four, and the
   Pathway navigation item links there. The homepage facts column beside the
   signposts (`details`) still summarises them.
2. **DELIVERY_MODE** The earlier instruction that all meetings and sessions
   are delivered online no longer holds: the business plan describes every
   service as one to one and face to face, and the brief describes Pathway
   Mentoring as face to face. The old online wording has been removed with the
   old assessment copy.
3. **ASSESSMENT_EXTRA_MEETINGS** The plan's "Extra meetings are charged
   separately." is left out of `/services`, because no reference to charges
   may appear on the site.
4. **ABOUT_TEAM_DETAIL** The plan describes the Mentoring Lead and SENCO as
   freelance and the Operations Lead as voluntary. Those details are left off
   the About page, as they speak to the company's size and costs.
5. **ABOUT_THE_ASSESSMENT_LABEL** (resolved) Removed with the popup. The
   homepage's closing row now carries only the booking button.
6. **FREE_CALL_WORDING** The entry point is now called the free 20-minute call
   in the legal pages (which said "consultation"), on the About page (which
   said "free 20 minute call") and in the homepage band's desktop quick links,
   where "Request Consultation" is now "Free 20-Minute Call". That quick link
   still points at `#contact`, the footer.
7. **NOT_YET_REFRAMED** Left for the page content work (section 6) rather than
   corrected now, as they are not factually wrong in the way section 3
   describes: the homepage opening paragraph and the site metadata, which still
   describe an observation-based assessment consultancy; the About page "What
   do we do?" section, which describes assessments only; and the personas,
   written for the earlier parent audience. One persona's son is called Ben,
   the director's name.
8. **SERVICES_PAGE_CHARGES** On `/services`, the coaching "If it's not
   working" note drops the plan's "at no extra cost" and its closing sentence,
   "If they later want to return to Pathway Destination Coaching, standard
   charges apply.", as no reference to charges may appear. The coaching
   "For Employers" panel is left for the deferred employers page.
9. **SERVICES_OMITTED** Also left off `/services`: the Mentoring Lead's name
   in the mentoring subtitle (role only, as MENTORING_LEAD_NAMING), and the
   plan's "Early Demand" paragraph, which speaks of the service before launch.
10. **MENTORING_WHO_ITS_FOR_TWICE** The plan's mentoring "Who It's For" list
   appears both in the mentoring section of `/services`, which follows the
   plan's structure, and on `/who-we-help`. Confirm both are wanted.
11. **ALFIE_PROFILE_FRAMING** The young person profile on `/who-we-help` is
   transcribed as the plan gives it, with its "not a real person" label. It
   says Alfie "isn't interested in work or study", and his goals open "None
   yet: not interested in work or study". Section 2 of the v2 brief asks that
   the audience is not described as not wanting to work. This is client copy,
   so it has not been reworded. Confirm it stands.
12. **NAV_SPACING_SEVEN_ITEMS** The navigation is built to carry seven items.
   The desktop header's item padding is reduced from the comp's 3.85vw to
   1.5vw and labels no longer wrap; the footer's gap is reduced from 7.2vw to
   2.4vw, and below about 1250px the footer row wraps to two lines. Items are
   added to `nav` only as their pages exist, so it currently holds five.

## Assets

**BAND_WATERMARK_TWO_TONE**
The desktop watermark in the green band, on both the homepage and the About
page, is two tone in the comps: white "the" and "Pathway", light grey
"Provision" and flag. No such variant has been supplied. Both bands currently
show `public/assets/logo-footer-white.svg`, all white, from
`components/Band.tsx`.

The light section version, grey and brand green, is used at the foot of the
About page. `public/assets/logo-green.svg` is already grey (`#939598`) and
brand green (`#97a97c`), so the build uses it there. Confirm this is the
intended artwork rather than a separate variant still to come.

**ABOUT_PATH_ARTWORK_CONFIRMATION**
The pathway artwork at the foot of the About page reuses
`public/assets/path-illustration_green.svg`, recoloured from the comp's purple
by being the green asset. The build sizes and places it from the comp's top
flag and right hand edge, but the comp's composition reads slightly
differently, as the pages brief notes. Confirm whether the About page should
use this existing asset or a different composition.

**ABOUT_PHOTO_ALT_TEXT**
The About page photograph, `public/assets/about-page-img.jpg`, has been
supplied, but no alt text came with it. The build uses "A hand holding a pen
over paperwork on a desk, beside a second person", written from the image
(`aboutWhatWeDo.imageAlt` in `content/about.ts`). Replace if the studio has
preferred wording.

**SIGNPOST_PLANT_GRAPHIC**
Both comps show a small plant at the foot of the signpost pole. No artwork has
been supplied, so it is not rendered.

## Consent

**CALENDLY_CONSENT_GATE** (resolved)
Calendly and Google Analytics 4 now both sit behind the one optional cookie
category (`components/CookieConsentProvider.tsx`). Until the visitor accepts,
no request goes to Calendly or Google, and a booking button opens the
scheduling link in a new tab. Verified by network inspection on `/`,
`/about`, `/cookies-policy`, `/privacy-policy`, `/terms-of-use` and `/contact`.

**CONSENT_BANNER_COPY**
No banner wording was supplied. The text in `content/consent.ts` is adapted
from the studio's consent system and describes only what the site does:
remember the choice, Google Analytics, Calendly, and the new tab fallback.
Review it alongside the cookies policy.

**CONSENT_POLICY_LINK** (resolved)
The banner links to `/cookies-policy`, which now exists.

**CALENDLY_THIRD_PARTY_COOKIES**
Used for the cookie table on `/cookies-policy`. With consent, the Calendly popup was seen
to set `__cf_bm`, `_cfuvid` and `OptanonConsent` on `.calendly.com`, and `m` on
`m.stripe.com`, from inside its iframe. Google Analytics set `_ga` and
`_ga_MMW4789DRX` on this site's domain. These belong to Calendly and Stripe,
so withdrawing consent cannot clear them from this site; it clears the GA
cookies and stops GA sending.

## Legal pages

**LEGAL_PAGES_REVIEW**
`/cookies-policy`, `/privacy-policy` and `/terms-of-use` (copy in
`content/legal.ts`) are adapted from the studio's policies for another
project. They were rewritten for this business, but they have not been
reviewed. They need review by the client, and ideally by someone qualified,
before they can be relied on. Each page opens with a highlighted draft notice
saying so, to be removed on approval.

Every unconfirmed value on these pages is written as a
`[PLACEHOLDER: ...]` token, which the pages render highlighted in yellow
(`--placeholder-bg`). Before launch, search the site for `PLACEHOLDER`: none may
remain.

**Gaps in the legal pages.** None of these were supplied, and each is a
highlighted token on the page:

1. **LEGAL_LAST_UPDATED** The "Last updated" date on all three pages.
2. **SPECIAL_CATEGORY_CONDITION** Enquiries about a young person may include
   health information, which is special category data. The privacy policy
   needs the condition relied on to process it. This is the point most in need
   of qualified advice.

**Resolved gaps in the legal pages.**

1. **INTERNATIONAL_TRANSFERS** (resolved) The privacy policy now says Calendly,
   Google, Resend and Vercel process some data in the United States, and that
   each relies on the safeguards in its own data processing terms, such as the
   UK Extension to the EU-US Data Privacy Framework or the UK International
   Data Transfer Addendum. By instruction, no specific mechanism is claimed for
   any individual provider. It also says Calendly receives only the name and
   email address entered when booking.
2. **SERVICE_TERMS** (resolved) The terms of use now say they cover the website
   only and that no separate terms apply to the mentoring, coaching or
   assessment services.

**Legal bases chosen for review.** The privacy policy states consent for
replying to enquiries (the form's checkbox) and for analytics, steps before a
contract for consultation bookings, and legitimate interests for hosting and
security. These were chosen to match how the site works, not supplied.

**LIVE_SITE_COOKIES_UNVERIFIED** The cookies policy says the website sets no
cookies of its own. That was verified against a local production build, which
sets none. It was not checked against the live Vercel deployment.

**Band watermark.** The legal pages use the About page's green title band
without the desktop watermark logo, because a band holding only a title is too
short to contain it. Homepage and About are unchanged.

## Copy

**COOKIES_AND_PRIVACY_POLICY** (resolved)
The footer links to `/cookies-policy`, `/privacy-policy` and the new
`/terms-of-use`. The content is logged under Legal pages above.

**CONTACT_FOOTER_IMAGE**
The ANT Training contact page the brief uses as a model carries a photograph
above its footer. None was supplied, so it is omitted.

**CONTACT_FORM_WORDING**
None of the form's wording was supplied. The section headings ("Email", "Send a
message"), field hints, error messages, consent sentence, failure message and
confirmation ("Thank you. Your message has been sent.") in `content/contact.ts`
were written to describe only what the form does, and make no claim about
response times. Review them.

## Copy conflicts to raise

**HOMEPAGE_ASSESSMENT_DETAIL_VS_POPUP** (superseded)
The old assessment copy in the homepage block and the popup has been replaced
from the business plan, and the popup has since been removed. See
SERVICES_INTERIM above.

**ONLINE_DELIVERY_WORDING** (superseded)
The online wording was removed with the old assessment copy. See DELIVERY_MODE
above.

## Contact form decisions to confirm

1. **TELEPHONE_CONDITIONAL** Telephone is required when Phone call, Mobile
   call or SMS or WhatsApp is chosen, and optional when Email is chosen. Its
   label switches between "(required)" and "(optional)" and a hint beneath says
   why. A number that is given is checked either way: 10 to 15 digits, with
   spaces, brackets, dots, hyphens and a leading plus allowed. The same check
   runs in the browser and in the route handler (`components/contactValidation.ts`).
2. **Contact method required.** The brief lists the method field without
   saying whether it is required. It is required here, because the telephone
   rule depends on it and the client needs the preference to act on.
3. **Field order.** The brief lists Name, Email, Telephone, Message, method.
   The method is asked before Telephone, so the visitor sees whether a number is
   needed before reaching that field. Otherwise the order follows the brief.
4. **CONTACT_RATE_LIMIT** At most 5 submissions per connection in 10 minutes,
   counted in memory. On Vercel that count is per server instance and resets
   when an instance is recycled, so it slows a script but is not a hard cap. A
   shared store (for example Vercel KV or Upstash) would make it exact, at the
   cost of another service.
5. **No autoresponder.** Only the notification to the client is sent. The
   enquirer gets the confirmation on the page, not an email, because no wording
   was supplied for one.
6. **Resend without the SDK.** The route handler calls Resend's REST API with
   `fetch`, so no new dependency was added.
7. **Free 20-Minute Call quick link.** The homepage band's desktop quick links
   still point "Free 20-Minute Call" (formerly "Request Consultation") at
   `#contact`, the footer. It may belong on
   `/contact` or on the booking popup. "Contact us" now points at `/contact`.

**CONTACT_LIVE_SEND_UNVERIFIED**
The full send path was tested locally against a stand in for Resend that
recorded each request: recipient and sender from the environment, Reply-To set
to the enquirer, the method and telephone in the body, HTML escaped, honeypot
and rate limit working, and the failure path keeping what was typed. No real
email was sent. Before launch, send one test enquiry on a Vercel preview to
confirm that the key works, that the `CONTACT_FROM_EMAIL` domain is verified in
Resend, and that replying from the inbox reaches the enquirer.

## About page decisions to confirm

**Header clearance.** At desktop the header wordmark's flag pole hangs below
the navigation row. On the homepage the opening section's top padding clears
it. A band that meets the header directly, as on the About page, now takes a
top margin equal to that overhang, rounded up to a whole pixel, so the header
no longer sits over the band. The homepage is unchanged.

1. **Header booking button.** Settled by the studio: at mobile the button
   appears under the logo row on both pages, as on the homepage, although the
   About comp shows none. At desktop it stays on the homepage only, since the
   About comp's grey band starts where the homepage hero's button sits.
2. **Active navigation item.** The About comp colours ABOUT as the current
   page, now in brand green. The homepage comp shows HOME uncoloured, and the
   homepage must stay unchanged, so the colour applies to every route except
   Home. Every current link carries `aria-current="page"`, Home included.
3. **Grey divider bands.** The About comp samples its grey bands lighter, around
   `#bfbfc1`, than the homepage's. The build uses the same `--brand-secondary`
   bands as the homepage.
4. **Heading sizes.** The About band headline and "What do we do?" measure about
   52px on the comp. Both use the existing `--t-h1` step (55px at 2000px), shared
   with the homepage band headline. The closing headline measures about 59px and
   has a new `--t-display` step.
5. **Body line height.** As on the homepage, body copy keeps the house 1.3
   against the comp's roughly 1.17, so the About page runs taller than the comp.

## Desktop comp differences awaiting a decision

These were found while building Task 2. The build follows the rule noted in
each case and has not been changed to match the comp.

1. **Subline copy.** The desktop comp reads "Run independently from any school
   or provision." The copy file, which matches the mobile comp, reads "Run
   independently from any school". Copy has not been reworded.
2. **Body line height.** The desktop comp sets body copy at roughly 1.17. The
   build keeps the house 1.3, so the desktop page runs about 3.5% taller than
   the comp.
3. **Signpost colour.** The comp draws the active signpost chips in a dark
   green, around `#2c481f`. The build uses `--brand`, shared with mobile.
4. **Closing buttons.** The comp has no buttons under the quote. The
   assessment lightbox trigger and its booking button stay in their holding
   position at the foot of the left column until the studio places the second
   call to action.
5. **Brand green.** Unchanged at `#97a97c`. The comp samples the bands darker,
   around `#7b8965`.
