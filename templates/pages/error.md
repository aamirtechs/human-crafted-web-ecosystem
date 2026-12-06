# Error pages

This template covers two pages with different jobs: the 404 page, shown when an address does not exist, and the 500 page, shown when the server itself has failed. They are documented together because teams usually build them in one pass, but they must never share the same copy.

## The job

An error page tells the visitor what went wrong in plain terms and gives them a working next step, before frustration turns into leaving.

Visitor question: "What happened, is it my fault, and what can I do now?"

## Structure

### 1. The status, stated plainly

Purpose: Name the situation without jargon, blame, or a joke standing in for information.

Belongs: A clear heading that includes the words "not found" for a 404 or "something went wrong on our side" for a 500. The numeric code can appear, smaller, for people who report errors.

Cut or merge: Never lead with a pun, a mascot, or an illustration. Humor is allowed only after the status and the next step are clear, and only if the brand uses humor elsewhere.

### 2. A short explanation of likely causes

Purpose: Help the visitor self-diagnose. On a 404 this is usually a mistyped address, an old bookmark, or a page that moved.

Belongs: Two or three short lines, specific to this page type. The 404 version may suggest checking the address. The 500 version must say the fault is on the server side and that the team has been notified, if that is actually true.

Cut or merge: One honest line beats three vague ones. Do not list causes the visitor cannot act on.

### 3. Recovery actions

Purpose: Give working routes out: search, the most visited pages, and a way to report the problem.

Belongs: On a 404: a search field, three to five links to the pages people most often want, and a contact link for reporting a broken link. On a 500: a retry button, a link to the homepage, and a status page link if one exists. Follow `../../patterns/empty-states.md` for the tone: state the situation, then the action.

Cut or merge: On a small site, three good links replace the search field. Never show a full sitemap or the main navigation repeated as a link farm.

### 4. What to preserve from the normal site

Purpose: Keep the visitor oriented. An error page that looks like a different website reads as a phishing page or a hacked site.

Belongs: The standard header, footer, type, and colors. Nothing else from a normal page template: no promotions, no newsletter signup, no product carousel.

Cut or merge: Cut everything promotional without exception. The only job of this page is recovery.

### 5. The technical requirements behind the page

Purpose: Make sure the page works as infrastructure, not just as copy.

Belongs: A real HTTP status code (404 or 500, not a 200 with error copy), a small page weight so the 500 page loads when the site is struggling, no dependency on the database or personalization for the 500 page, and error logging that records the requested URL and the referrer.

Cut or merge: The 500 page should be a static file served by the web server or CDN, independent of the application that failed. If the application renders its own 500 page, a database failure will take the error page down with it.

## Example content

Business: Marlow Woodworks, a furniture maker in Grand Rapids, Michigan, selling made-to-order tables and shelving from its own workshop.

### 404 page

> ## This page is not here
>
> Error 404. The address you followed does not match a page on our site. The page may have moved when we reorganized the site in 2026, or the link you followed may have a typo in it.
>
> **Try one of these instead:**
>
> - Search the site: [Search products, guides, and care instructions]
> - [Dining tables] Our made-to-order tables, from $1,450
> - [Shelving and storage]
> - [Wood and finish options]
> - [Delivery and installation]
>
> Followed a link from our own site or an email we sent? Tell us where at hello@marlowwoodworks.example and we will fix the link. It helps more than you would think.

### 500 page

> ## Something broke on our side
>
> Error 500. Our server could not finish loading this page. This is our fault, not yours, and nothing you entered has been charged or saved incorrectly.
>
> Our system has logged the error and notified the person who maintains the site.
>
> **What you can do:**
>
> - [Try this page again] Most of these clear within a few minutes.
> - [Go to the homepage]
> - Ordering by phone is unaffected: call (616) 555-0119, Monday to Saturday, 9 a.m. to 5 p.m. Eastern.
>
> If you were in the middle of placing an order and you are not sure whether it went through, call us before ordering again. We will check rather than risk a duplicate table order.

Note the difference in posture: the 404 stays neutral about fault and points at likely causes; the 500 takes responsibility, addresses the visitor's real worry (was I charged, did my order go through), and gives a phone route that does not depend on the broken system.

### Other codes worth a decision

- **410 Gone:** Use for pages removed on purpose and permanently, such as a discontinued product line. It tells search engines to drop the URL faster than a 404 does. Do not use it for pages that might return.
- **403 Forbidden:** The visitor is not allowed here, for example an admin or trade-only area. Say so plainly and give the route for people who believe they should have access.
- **Maintenance page:** Not an error, but built the same way: what is happening, when service is expected back, and which channels still work, usually phone and email.
- **Soft 404:** A page that returns a 200 status while saying "not found." Search engines treat it as a real page, the index fills with dead ends, and analytics stop showing the problem. Check status codes, not appearances.

### Redirects before error pages

A 404 is the last resort, not the first response. When a page moves, redirect the old address. When a product is discontinued, redirect to its replacement or its category, not to the homepage. Keep a short list of the most common mistyped or outdated URLs from the server log and write redirects for the top entries. Every redirect you add is a visitor who never sees this template at all.

### Logging and review

- Log the requested URL, the referrer, and the date for every 404. Review monthly.
- Sort by frequency. The top entries are almost always one broken internal link or one old page still linked from another site.
- Fix the link at its source where you control it, add a redirect where you do not, and leave genuinely mistyped one-off URLs alone.
- For 500 errors, the log entry must reach a person. An error page that says the team has been notified while the log goes to an unread mailbox is a false statement on a public page.

## Responsive behavior

- Layout: Error pages are single-column at every width. On desktop, resist filling the empty space beside the message with imagery; the emptiness is part of the clarity.
- Search field: Full width on mobile, with a submit button large enough to tap without zooming. The field must work with the platform's normal search, not a decorative copy of it.
- Recovery links: Stack vertically on mobile with at least 44 px of height each. A row of three links that wraps awkwardly at 360 px will be mis-tapped.
- Header: Keep the full header on the 404 so navigation stays available. On the static 500 page, a reduced header with only the logo and phone number is acceptable and often more reliable.
- Long URLs: If the page echoes the requested address, let it wrap. A long unbroken URL must not force horizontal scrolling.
- Reduced motion and contrast: Error pages carry no animation beyond standard link states, and body text meets the same contrast standard as the rest of the site. Stress is the worst time to test a visitor's eyesight.

## Platform notes

- WordPress: Most themes ship a 404 template; check what it actually shows before assuming it is usable. Serve a static 500 page at the server level, outside WordPress. See `../../platforms/wordpress/`.
- Shopify: Shopify provides a 404 template you can edit, but the 500 page is Shopify's own and cannot be customized. Spend the effort on the 404. See `../../platforms/shopify/`.
- Webflow and Framer: Both let you designate a 404 page in site settings. Framer serves its own error page for server failures. Keep the designated page on the standard site styles. See `../../platforms/webflow/` and `../../platforms/framer/`.
- Next.js, Nuxt, Astro: Use the framework's error conventions (`not-found`, error boundaries, `404.astro` and equivalents) and verify the returned status code with a request tool, not by looking at the page. Framework defaults often render error copy with a 200 during development misconfigurations. See `../../platforms/nextjs/`, `../../platforms/nuxt/`, and `../../platforms/astro/`.
- Wix and Squarespace: Both provide editable 404 pages in site settings and handle 500s themselves. See `../../platforms/wix/` and `../../platforms/squarespace/`.
- Plain HTML sites: Configure the web server (Apache `.htaccess`, nginx `error_page`, or the host's control panel) to point at the error files. Uploading a file named 404.html does nothing until the server is told to use it. See `../../platforms/vanilla/`.

### Testing checklist

Run through this list before launch and after any redesign or platform migration:

1. Request a URL that has never existed. Confirm the 404 page appears and the server returns a 404 status, checked with a header tool, not by eye.
2. Request an old URL that was redirected in a previous redesign. Confirm it still redirects to a live page, not to the new 404.
3. Follow every recovery link on the 404 page. A broken link on the error page is the single most damaging link on a site.
4. Submit the search on the 404 page with a real product name and with a nonsense string. Both states must work.
5. View both pages at 360 px wide with the browser zoomed to 200 percent. Check for horizontal scrolling and clipped buttons.
6. Turn off the application's database connection in a staging environment, or use the host's static error file directly, and confirm the 500 page still loads, with its phone number visible.
7. Check the error log after steps 1 and 6. If no entries appear, the logging claimed in the copy is not working.
8. Print the 500 page. Support staff will do this when a customer calls; it should contain the phone number and nothing that depends on color.

### Accessibility notes

- The heading must be a real heading, and the page title should carry the status, for example "Page not found, Marlow Woodworks," so a screen reader or a browser tab announces the situation immediately.
- Focus order starts at the main message, not at the top of a full navigation the visitor must tab through to reach the recovery links.
- Do not convey the error by color or icon alone. The words carry it.
- If the site offers a "back to previous page" action, implement it as a normal link to a known destination where possible. History-based back buttons fail for visitors who arrived from email or search, which is most error traffic.

## Failure mode

The generic version is a cute illustration, a pun about being lost, and a single button home. It gives no search, no likely destinations, and no report route, so a visitor who arrived from a broken link on your own site leaves and the link stays broken. The 500 version is usually worse: the framework default, in a developer's words, sometimes with a stack trace in production.

The fix: write the copy for a stressed visitor, test both pages by actually requesting a missing URL and by checking the status code returned, and review the 404 log monthly. Recurring missing URLs are a list of links to fix or redirect, not a mystery.
