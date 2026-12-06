# Platform Version Tracking

Platforms change under a project. APIs retire, requirements tighten, editors rename the thing you documented. This module describes how the ten platform modules in this repository keep their version facts current, so a module can be trusted at the start of a project instead of merely having been right once.

## Where each module records its verified version facts

Every platform module ends with the same two lines of record:

- A **Last verified** line carrying the date the module's facts were last checked against official documentation.
- A **Sources used** line naming the official documents the module's claims rest on.

Inside the module, version-sensitive facts live where they are used: host and runtime requirements in the requirements section, structural conventions in the project structure section, and changed behavior between major versions in the restrictions and gotchas section. When a module covers a specific major version, it says so at the top and notes where the previous major version differs in a way that matters for existing projects. That is the pattern the Next.js and Nuxt modules already follow.

The rule for writers: a version fact stated without a source is a draft note, not module content. If a fact cannot be confirmed in official documentation, it does not go in, or it goes in as a conservative instruction to verify, in the style the modules already use for limits and quotas.

## Verification cadence

Version facts are verified at two moments:

1. **At project start.** Before Phase 7 generates a project structure, the builder re-checks the chosen platform's module against the official documentation for anything that affects the build: runtime and host requirements, required files, submission or review requirements, and any deprecation notice touching the features the project plans to use. Project start is the moment stale facts do damage, so this check is not optional and is not delegated to memory. The [workflow](../../core/workflow.md) treats the module as the starting point and the official docs as the authority.
2. **On the maintenance cycle.** Each live project carries a maintenance rhythm agreed with its owner (the delivery handover records it). On that cycle, the platform's current state is reviewed against what the site was built on: new major versions, announced deprecations with dates, and changed platform requirements. The output is either a note that nothing affects the site, or a scoped piece of upgrade work with its own estimate. Modules are re-verified on the same pass whenever a maintenance review turns up a fact the module states differently.

There is no calendar promise in this repository about how often a vendor releases. Vendors set their own schedules and change them. The cadence above is tied to events in the project's life, which is the part this repository controls.

## What counts as a breaking change worth flagging

Flag a change, in the module and in any affected live project's maintenance notes, when it does any of these:

- **Removes or renames something the build uses.** A retired API endpoint, a removed Liquid object or filter, a dropped WordPress function, a renamed framework file convention, a deleted editor feature. If existing code or content references it, the change is breaking for that project even if the vendor calls it minor.
- **Changes a default in a way that alters output or behavior.** Caching defaults, rendering defaults, image handling, editor behavior. Frameworks in particular have changed defaults between major versions in ways that silently change what a site ships.
- **Raises a floor.** A higher minimum runtime, browser, plan tier, or host requirement that the current setup no longer meets.
- **Changes a rule the deliverable is judged by.** Theme Store requirements, Theme Directory review requirements, marketplace rules, accessibility or performance thresholds.
- **Announces an end of life with a date.** A deprecation with a removal date is flagged the day it is announced, not the day it lands, because the date is what planning needs.

Not flagged: new features nothing in the project uses, cosmetic admin changes, and additions that leave existing behavior untouched. They are noted in the maintenance review and set aside.

## Deprecation watch procedure

1. **Know the official channel per platform.** Deprecations are announced in the platform's developer changelog, deprecation notices, upgrade guides, or release notes. The snapshot table below names the official source to watch for each platform. Blog posts, forums, and social posts are leads, never the record; confirm in the official source before acting.
2. **Review on a rhythm.** The watch is read on the maintenance cycle for live projects, and in full at each new project start for the platform in question. High-churn surfaces (framework major versions, commerce APIs) deserve a look at every project start even when the last check was recent.
3. **Triage each notice into three buckets.** Affects a live site now (act or schedule), affects the module's stated facts (update the module), affects neither (record and drop). A notice can land in the first two buckets at once.
4. **Write the date down.** Every deprecation note records the announced removal or enforcement date next to the item, in the project notes and, when the module changes, in the commit that changes it. A deprecation without its date is only half recorded.

Finished builds are checked for retired patterns with the method in [platform validation](../validation/README.md), and capability claims affected by a change are corrected in the [compatibility matrix](../compatibility-matrix/README.md) in the same pass.

## How a version finding updates a module

1. Confirm the finding in the official documentation, not in a summary of it. Read the exact page the module will cite.
2. Edit the module where the fact lives: the requirement, the structure description, the gotcha. Keep the module's existing voice and its Mandatory, Recommended, Optional split where the module uses one.
3. If the change alters a capability claim, update the [compatibility matrix](../compatibility-matrix/README.md) cell and its qualifying note in the same commit.
4. Update the module's Last verified line to the date of the check, and extend the Sources used line if a new document carried the finding.
5. If the finding breaks live projects, it also becomes a maintenance note on those projects. Updating the module alone does not fix a running site, and the two actions are recorded separately.

## Snapshot: what to verify, and where

| Platform | What to verify | Official source |
|---|---|---|
| WordPress | Current recommended PHP and database versions, theme requirements, Theme Directory review requirements, WooCommerce theme guidance when commerce is in scope | WordPress developer resources (the Theme Handbook and code reference), the wordpress.org requirements page, the Theme Directory review handbook, WooCommerce developer documentation |
| Shopify | Theme architecture and required files, Theme Store requirements, Liquid reference changes, API version deprecations, Shopify CLI behavior | Shopify.dev (theme documentation, Liquid reference, developer changelog and deprecation notices) |
| Webflow | Designer and CMS behavior, Ecommerce scope, custom code limits, Data API changes, export limits | Webflow developer documentation, the Webflow Help Center and University, Webflow product updates |
| Framer | Code component and override APIs, CMS behavior, publishing and hosting behavior, localization scope | Framer developer documentation, the Framer Help Center, Framer Academy |
| Wix | Velo API changes, editor behavior for Wix Studio and the classic Editor, business solution scope (Stores, Bookings), CLI and Git integration structure | Wix developer documentation at dev.wix.com, the Wix Help Center |
| Squarespace | Which version a site runs (7.1 versus 7.0), Developer Platform availability and template structure, code injection and Custom CSS limits, commerce scope | Squarespace Developer Platform documentation, the Squarespace Help Center |
| Next.js | Current major version, Node.js and TypeScript minimums, router conventions, upgrade guide breaking changes, caching behavior | Next.js documentation at nextjs.org, especially the installation page and the version upgrade guides |
| Astro | Current version, integration behavior, content collection conventions, adapter and deploy guidance | Astro documentation at docs.astro.build, including its changelog and upgrade guidance |
| Nuxt | Current major version and its directory conventions, module behavior, Nitro deployment targets, upgrade guidance | Nuxt documentation at nuxt.com, read for the version the project ships |
| Vanilla | Browser support targets for the features used, spec status of any not-yet-baseline web feature, WCAG version in force | MDN Web Docs including its browser compatibility data, the W3C and WAI standards documents |

Compiled 2026-12-06. Verify against official documentation at project start.
