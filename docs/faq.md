# Frequently asked questions

Direct answers to the questions practitioners actually ask when they start using this system. If your question is about a broken build or a blocked project rather than a rule, try `docs/troubleshooting.md` first.

## Process

**What if the client has no reference sites?**

Then you supply the candidates. Pick three to five sites from the client's category and adjacent categories, chosen for range (one restrained, one bold, one close competitor), and walk the client through them with the analysis worksheet's questions. Record their reactions as the likes and dislikes the intake needs. What you may not do is skip analysis and design from your own habits; that is how generic work happens. The anti-reference still applies: one site they dislike teaches as much as one they admire.

**What if the client cannot articulate what they like about a reference?**

Ask about specifics, not taste. Would they trade places with this business? Does the site feel expensive or affordable? Can they find the phone number fast? Show two references side by side and ask which one their best customer would trust. Record the answers in their words. The worksheet turns reactions into design evidence; your job is to collect reactions worth analyzing.

**Can I skip phases on a small project?**

You can compress every phase; you cannot skip any. A one-page site gets a one-page intake, a shorter analysis, and the same QA gate. `core/workflow.md` states this explicitly, and the reason is practical: the phases you skip are the ones whose cost reappears in Phase 13, multiplied. The one genuine exception is a repeat project for a client whose intake, references, and tokens already exist in their project folder. Then Phases 1 to 5 are a review, not a redo.

**The client is in a hurry. Which corners does this system allow cutting?**

Fewer pages, not fewer standards. Cut scope: launch with the pages that answer the visitor's main questions and add the rest later. Do not cut the analysis, the tokens, or QA. A small site with an identity beats a large site without one, and it is the large rushed site that gets rebuilt within a year.

## Platforms and scope

**What if the project needs a platform that is not one of the ten modules?**

Two honest options. First, check whether the client's real constraint (hosting they already pay for, a CMS their staff knows) can be met by one of the ten; often the platform was chosen by habit, not need, and Phase 6 exists to surface that. Second, if the platform is genuinely fixed, build the project using `core/`, the design system, and QA as normal, and derive the platform requirements from that platform's official documentation yourself, written up in the module format and kept in the project folder. Consider contributing it back as a new module; `docs/architecture.md` describes what a module must contain. What you may not do is guess a platform's requirements from memory and build on the guess.

**The platform fights the design (a site builder limits fonts, layouts, or custom code). What wins?**

The platform's mandatory requirements win on facts; the design adapts on form. A layout signature that cannot be built on the chosen platform gets redesigned within the platform's real capabilities, and the change goes in the decision log. If the limitation guts the direction itself, that is a Phase 6 problem discovered late: reopen the platform decision with the client, showing the specific limitation and what it costs the design. Never ship a design that only works in the mockup.

**Can I use this system for a redesign of an existing site?**

Yes, and `core/workflow.md` covers it: Phase 1 adds an audit of the current site using the same fifteen dimensions as the reference worksheet. The current site becomes one of the analyzed references, usually the anti-reference, and the avoid list tends to write itself. Keep the audit factual (what the site does) rather than mocking it; the client may have built it themselves.

## Rules and how strict they are

**How strict is the em dash rule, really?**

Strict in repository prose and in delivered copy: em dashes are banned, and `scripts/check_all.py` scans for them. The single exception is a brand whose voice, recorded in the intake, explicitly calls for em dashes (some editorial and literary brands write that way). The exception is recorded in the decision log and applies to that project's copy, not to your other writing. "The client will not notice" is not the exception.

**Can tokens be skipped for a tiny page?**

No, but they can be tiny. A landing page still gets a token file: palette, type pairing and scale, spacing scale, radius scale. It takes twenty minutes once you know the design system, and it is what stops the page's third revision from drifting into a different site. Skipping tokens does not save the twenty minutes; it spends them later, one inconsistency at a time.

**What if QA fails a design the client already approved?**

The QA result stands, and the client conversation changes, not the result. Show the client the specific failed test in concrete terms: do the swap test live with a competitor's logo, or read the headline aloud and ask if they would say it to a customer. Clients approve designs in the abstract and reject slop the moment they see it demonstrated. If the client insists on shipping the failing element after seeing the demonstration, that is their right on their site: deliver with the QA record stating Not passed, the failed items listed, and the client's instruction noted in the record. Your record stays honest; their site is their decision. What you may not do is mark it Passed.

**A trend would genuinely suit this brand. Is it allowed?**

Yes, with evidence. Trends are banned as defaults, not as decisions. If the reference analysis supports it and the decision log records why this brand earns it, a bento grid or a brutalist treatment is a legitimate direction. The source test asks for the reason, not for an apology.

**Stock photography: completely banned?**

No. Unthinking stock is banned: the glass-office team, the handshake, the perfectly lit strangers. Stock chosen for specific, real detail (an actual workshop texture, a real street in the right city), treated consistently across the site, passes the imagery checks. The client's own photography, even imperfect, usually beats polished stock for identity. Budget a short photo session before buying a large stock library.

## Working with the repository

**I am a team of one. Who reviews my QA?**

You do, under two disciplines: do the human checklists on a different day than the build, and do the read-aloud test literally aloud. Self-review done immediately reads your intentions instead of the page. If you have any peer, even outside the project, trade swap tests with them; it is the highest-value thirty minutes in the system.

**How long does QA actually take once I know the system?**

Two to four hours for a small site: the script in minutes, the visual and content checklists in an hour or two, the technical checklist largely done in Phase 11. The fixes in Phase 13 are the variable cost, and they shrink as your builds internalize the standards. If QA regularly finds identity failures, the problem is upstream: your Phase 3 analysis or Phase 4 direction is thin, and that is where the time should go.

**The platform documentation contradicts what the module says. Who is right?**

The official documentation, always. Modules are verified against official sources on the schedule in `docs/maintenance.md`, but platforms change between checks. Follow the official documentation, note the discrepancy in the project record, and report it so the module gets corrected. A module that is wrong and unreported stays wrong for the next project.

**Can I contribute a template, playbook, or module back?**

Yes. `CONTRIBUTING.md` sets the bar: the addition must be something a senior practitioner would use, platform facts must cite official sources, and the contribution must pass the same anti-slop standard it teaches, including the banned phrase scan. `docs/architecture.md` describes where each kind of addition lives and what it must contain.
