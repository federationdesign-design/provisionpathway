# Provision Pathway: Task Brief, Version 2

**Repository** `provisionpathway`
**Branch** work on a feature branch off `main`, never on `main`
**Read first** `provisionpathway_agent_brief.md`, `provisionpathway_task_brief_pages.md` and `provisionpathway_task_brief_contact.md`. Every hard rule, verification gate and git rule in those documents applies here unchanged.

---

## 1. Why this exists

The client has changed its business model. The site was built for parents of young people who are out of education or work. The company now focuses on a narrower group, and on a different buyer.

A local mayor has offered to promote the service and seek funding for constituents to use it. That offer is conditional on the website being brought into line. The client has produced an internal business plan, which is the source for most of the new content.

**The live site is currently factually wrong.** It shows prices, services and a director that no longer exist. Section 3 corrects that, and should be treated as the priority.

## 2. The two shifts

**The audience narrows.** The site previously addressed any family whose young person was out of education or employment. It now focuses on the group described in the business plan as the nearly 3 in 10 NEET young people who are not yet looking for work or study, often because of low confidence, anxiety or difficult experiences of school.

Write about that group in those terms. Do not characterise them as unwilling, unmotivated or not wanting to work. The audience includes those young people and their families, and that framing would read as a judgement.

**The buyer changes.** Income now comes mainly from councils, schools, colleges and EHCP personal budgets, with families paying privately as a secondary route. The site therefore serves two audiences rather than one: families, and commissioners who need to understand process, evidence and funding.

This weakens the original mobile-first assumption. Family traffic is still mostly mobile, but council and college staff read on desktop. Build both properly. Mobile first remains the method; desktop is no longer secondary.

## 3. Corrections, do these first

All of these are live and wrong.

**Services.** The site offers an assessment and a two-session coaching package. The real services are three:

- Pathway Mentoring, one to one, face to face, three-hour sessions
- Pathway Destination Coaching, eight weekly sessions of two to three hours, with accompanied work experience
- Pathway Assessment, an educational pathway assessment producing a written report

Pathway Mentoring does not currently appear on the site at all, and is the lead service.

**Prices.** Remove every price from the site. No figures for any service, anywhere, including the popup, the homepage and the service pages. See section 5.

**Director.** The About page names Farzana Choudhury as founder. The director is Ben Poulter. Rewrite the About page team content from section 6.

**Free call.** Describe the entry point as a free 20-minute call throughout. The Calendly event is being updated by the client to 20 minutes. The booking link stays as it is and the button label stays as "Book Online Meeting". If the client supplies a new Calendly link, it replaces `site.calendlyUrl`; until then, leave it unchanged.

**ICO.** The privacy policy states the company is not required to register with the ICO. The client has since registered. Correct this. The registration number has not been supplied, so use a clearly named placeholder and log it.

**Address.** The legal pages give a registered address in Kenilworth. The business plan gives a contact address in Warwick. These may legitimately differ, a registered office against a trading address, so do not change either. Log the discrepancy in `PLACEHOLDERS.md` for the studio to confirm.

## 4. Site structure

Twelve pages. The three legal routes continue unchanged.

    /                       Home
    /who-we-help            Families
    /our-approach           Families
    /services               Services hub
    /services/mentoring     Pathway Mentoring
    /services/coaching      Pathway Destination Coaching
    /services/assessment    Pathway Assessment
    /our-impact             How progress is measured
    /commissioners          Funding and commissioning
    /employers              Work experience placements
    /about                  About, rewritten
    /contact                Contact, largely unchanged

The navigation needs to carry twelve pages rather than four. Design the primary navigation around the two audiences rather than listing everything flat. The existing pinned bar and mobile menu both need to handle the larger structure.

The services popup currently holds two services. With three services each having a page, the popup is redundant. Remove it and route the Pathway navigation item to `/services`. Remove `AssessmentModal`, `AssessmentModalProvider`, `AssessmentCta` and `ServicesNavButton` once nothing references them.

## 5. Pricing: what replaces the figures

No price appears anywhere on the site. The free 20-minute call is the entry point on every page.

Each service page ends with the call to action rather than a price. Do not write "pricing on request", "affordable", "competitive" or any other substitute for a figure. Say what the service is, who it is for, and how to start.

The commissioners page explains how the work is funded, in words: EHCP personal budgets, council commissioning, schools and colleges, and private payment by families. No figures, no ranges, no comparisons.

## 6. Page content

The business plan is the source. It is attached to the repository at `reference/provisionpathway_business_plan.pdf`. Read it before writing any page.

**Home.** Reframed around the narrower group and the two audiences. The existing hero, pathway artwork, persona carousel and process steps are reusable. The three services replace the current assessment-only block. Add a clear route for commissioners, since they currently have nowhere to go.

**Who we help.** Built from the business plan's description of who the services are for, the common barriers, and the example young person profile. That profile is explicitly not a real person and the page must say so.

**Our approach.** Built from the building-trust material, the going-with-them principle, the flexibility about placements, and the point that the company works with young people who need the most support rather than those who are nearly ready.

**Services hub.** Short introduction, three cards, the free call as the common entry point.

**Three service pages.** Each follows the business plan's own structure for that service: the aim, how it works, what it covers or includes, who it is for. The coaching page also carries the six-step journey and the what-if-it-is-not-working section. The assessment page carries the SENCO support list and the statement that it is an educational pathway assessment, not a diagnostic, psychological or Educational Psychologist assessment. That disclaimer is not optional.

**Our impact.** Built from the measurement framework, the short and long term point, the independent reviewer plan and the six-month impact report. The Learner Hub may be described in words. Do not use the dashboard or learner profile screenshots, and do not present the Hub as live.

**Commissioners.** Funding routes, how referrals work, what commissioners receive, the evidence and reporting offer, and how to start a conversation. This page is the one the mayor's introductions will land on.

**Employers.** Built from the for-employers section: what hosting a placement involves, that a coach stays with the young person throughout, written agreements and risk assessments, and the client's insurance position. Insurance is described in the plan as under review before launch. Do not state cover that is not confirmed.

**About.** Rewritten. Ben Poulter is Director. Describe the team by role and experience as the plan does: the Mentoring Lead and Designated Safeguarding Lead, a qualified SENCO, and an Operations Lead. The plan names the Mentoring Lead; see section 7.

**Contact.** Keep as built. The intro copy references assessment and coaching and should mention mentoring too.

## 7. Do not publish

The business plan is an internal document. The following must not appear on the website in any form.

1. All financial content: funding breakdown, running costs, the first-year cost table, financial outlook, targets and reserves.
2. The risk register.
3. The SWOT weaknesses and threats.
4. The competitor analysis, and in particular the named local providers and the reference to concerns raised in their online reviews. That is a reputational and legal risk on a public page.
5. The pricing comparison table and every figure in it.
6. The Learner Hub screenshots.
7. Any statement that the company is pre-launch, newly formed, or has a small team.

**One judgement to confirm.** The plan names the Mentoring Lead, Jordan Scobbie, while describing every other team member by role alone. Naming one person and not the others is inconsistent either way. Do not decide this: use a placeholder and log it.

## 8. Missing inputs

Log each in `PLACEHOLDERS.md` with a clearly named token. Do not invent, substitute or approximate.

1. ICO registration number.
2. Whether the Mentoring Lead is named on the site, and if so whether the others are too.
3. Whether the Warwick address and the Kenilworth registered address are both correct.
4. Whether the telephone number in the business plan is published on the site. The contact page currently shows no telephone number by instruction.
5. Photography for the new pages. No new images have been supplied.
6. The updated Calendly link, if the slug changes when the client edits the event.
7. Confirmation of the insurance position before the employers page goes live.

## 9. Statistics and sources

The business plan cites NEET figures, costs and research. If any of it appears on the website, carry the citation with it, as the plan does. Do not restate a statistic without its source, and do not update, round or extrapolate any figure.

## 10. Definition of done

1. All three verification gates pass: type check, production build, and the `:global` grep.
2. No price, figure or range appears anywhere on the site.
3. All three services are present, each with its own page, and Pathway Mentoring is treated as the lead service.
4. No reference to Farzana Choudhury remains. Ben Poulter is named as Director.
5. The privacy policy reflects that the company is now ICO registered.
6. Nothing listed in section 7 appears anywhere in the built site.
7. The services popup and its components are removed, and the Pathway navigation item routes to `/services`.
8. Navigation works at every width with twelve pages, including the pinned bar and mobile menu.
9. Every page is correct at 390, 1280 and 2000px, and holds its proportions at 2800px.
10. All copy sits in the content layer, not hard coded in components.
11. The consent gate still passes its checks on every page, including the new routes.
12. `sitemap.ts` covers all twelve routes plus the three legal pages.
13. `PLACEHOLDERS.md` lists every item in section 8.
14. Nothing has been committed to `main`.
