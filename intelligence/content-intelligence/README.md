# Content intelligence

A website's words are half its design. Visitors forgive a plain layout with honest, specific copy. They do not forgive a beautiful layout filled with brochure language, because brochure language tells them the business has nothing particular to say. This module defines how copy is produced for every project in this repository: voice first, then the working systems for each kind of text, then a workflow that keeps the standard from slipping between draft and publication.

Content intelligence works alongside two sibling modules. [Typography intelligence](../typography-intelligence/README.md) decides how words look. [Asset intelligence](../asset-intelligence/README.md) decides what the pictures say. This module decides what the words say, and the [natural-language quality gate](natural-language-quality-gate.md) checks them before anything ships.

## Step 1: define the brand voice from the business

Voice is not a mood board. It is a set of decisions derived from facts about the business: who runs it, who buys from it, what the transaction feels like, and what the business would never say. Before writing a single headline, fill in a voice chart.

### The voice chart

Rate the business on each dimension, then write one sentence explaining the rating with evidence from the business itself. A rating without evidence is a guess.

| Dimension | Left pole | Right pole | Question that decides it |
| --- | --- | --- | --- |
| Formality | Formal | Casual | How does the owner greet a regular customer? |
| Plainness | Plain | Expressive | Does the business describe its work in trade words or in imagery? |
| Warmth | Reserved | Warm | Is the relationship transactional or personal? |
| Confidence | Understated | Bold | Does the business compete on reputation or on noise? |
| Humor | Serious | Playful | Would a joke on the receipt feel right or wrong? |
| Detail | Minimal | Detailed | Do customers ask technical questions before buying? |

### Filled example: a neighborhood bakery

Business: a family bakery, two ovens, wholesale accounts with six cafes, retail counter open Wednesday to Sunday. The owner knows most retail customers by name. Bread is the serious product; cakes are celebration orders.

| Dimension | Rating | Evidence |
| --- | --- | --- |
| Formality | Casual, 2 of 5 toward formal | The owner greets people by name and writes the daily bake list by hand on a board. |
| Plainness | Plain, with expressive moments | Bread is described by flour, fermentation time, and bake. Cake descriptions allow one sensory line. |
| Warmth | Warm | Regulars get the end loaf saved for them. The site should sound like the counter, not a brochure. |
| Confidence | Understated | The bakery has never advertised. Its claim is the queue at 8 in the morning, stated plainly. |
| Humor | Light, rare | One dry line per page at most. Never in error messages or order confirmations. |
| Detail | Detailed on bread, minimal elsewhere | Customers ask about sourdough starter age and flour origin. Nobody asks about the till system. |

From the chart, write three voice rules the copy must obey. For this bakery:

1. Name the bread, the flour, and the day. Never write "fresh baked goods".
2. Sentences are short. One idea each. The counter is busy and so is the reader.
3. Warmth comes from specifics (names, times, saved loaves), never from adjectives like "beloved" or "cherished".

### Voice tests

- **The counter test.** Read the sentence aloud. Would the owner say it to a customer standing in the shop? If not, rewrite it in the words they would use.
- **The competitor test.** Paste the sentence onto a competitor's site. If it fits without change, it carries no voice. Add a fact only this business can claim, or cut the sentence.
- **The regular test.** A returning customer should recognize the business in the copy. If the words could belong to a chain that opened last month, the voice chart was filled in wrong.

## Step 2: the copy systems

Each kind of text on a site has its own job and its own failure modes. Write each kind against its rules, not against a general feeling of "good copy".

### Headlines

A headline must contain at least one of: a fact, a number, a name, a promise with a boundary, or a point of view. A headline that contains none of these is decoration.

Rules:

- The homepage headline answers "what is this and why this one" in under twelve words.
- Section headlines describe the section's content, not its importance. "How ordering works" beats "A simple process" because the reader learns something from it.
- One headline style per site: either sentence case statements or short fragments, not a mixture chosen at random per section.
- Never repeat the same headline structure down a page. Three headlines in a row shaped "Verb, noun, outcome" reads as machine output.

| Weak | Why it fails | Stronger |
| --- | --- | --- |
| Welcome to Sunrise Bakery | Says nothing, names nothing the logo does not | Baked at 5, sold by noon |
| Our Products | A label, not a headline | Nine breads, baked in two batches |
| The finest baked goods in the city | An unprovable claim, with "finest" doing all the work | The starter is eleven years old |
| Discover the difference | Difference from what, stated nowhere | Milled on stone, never bleached |

### Microcopy

Microcopy is the small text that carries the interface: button labels, field labels, helper text, empty states, loading messages, confirmation lines. It is where visitors decide whether the site was made by people who used it.

Rules:

- Buttons say what happens next, in the verb of the action: "Reserve a loaf", not "Submit" or "Click here".
- A button and the heading of the page it leads to use the same words. If the button says "See the bake list", the page is titled "Bake list".
- Empty states explain why the space is empty and offer the next action. Silence in an empty state reads as a bug.
- Confirmation text states what was done, what happens next, and when. All three, every time.

| Weak | Stronger |
| --- | --- |
| Submit | Send the order |
| No items found. | Nothing is baking for Monday. We are closed Mondays. See Wednesday's list. |
| Success! | Order received. We will confirm by text before 6 pm today. |
| Loading... | Fetching today's bake list |
| Are you sure? | Remove the rye loaf from your order? You can add it again before 4 pm. |

### Product descriptions

A product description has three jobs: identify the product precisely, give the buyer the facts they compare, and say the one thing that is true of this product and not its neighbor on the shelf.

Structure, in this order:

1. The identifying sentence: what it is, in plain trade words.
2. The facts: ingredients or materials, weight or size, quantities, shelf life, lead time, allergens or constraints.
3. The distinguishing sentence: the one detail a regular would mention.

Rules:

- Facts before adjectives. An adjective that replaces a fact is a failure: "hearty loaf" fails, "800 g loaf, 30 percent whole grain rye" works.
- Write descriptions to different lengths only because the products differ, never padded to a uniform length. Uniform length is a template smell.
- If two products genuinely share facts, share the sentences. Invented variety is worse than honest repetition.

Weak:

> Our delicious artisan sourdough is lovingly crafted using only the finest ingredients for a truly unforgettable taste experience.

Stronger:

> Country sourdough, 800 g. Stone-milled wheat with 15 percent rye, fermented 18 hours, baked on the stone at 6 in the morning. Keeps three days in a cloth bag. Contains gluten; baked in a room that also handles nuts.

### Calls to action

A call to action is a small contract: the visitor gives time, data, or money, and the text states what they get and what it costs them.

Rules:

- One primary action per page section. Two equal-weight buttons side by side is an undecided page.
- The label states the outcome, and nearby text states the terms: price, time, or commitment. "Book a table" beside "No card required" is a complete contract. "Get started" beside nothing is not.
- Urgency must be real. A deadline that resets is a lie the visitor will catch once and remember.
- The final call to action on a page repeats the primary action in the same words as the first. Consistency beats variety at the point of decision.

| Weak | Why it fails | Stronger |
| --- | --- | --- |
| Get started today | Started on what, at what cost | Order for Saturday pickup |
| Learn more | More of what | See how the starter is fed |
| Don't miss out | Manufactured pressure, no fact | Saturday loaves sell out by 10 most weeks |
| Contact us | Hides the actual channel | Call the shop: (215) 555-0147 |

### SEO content

Search text is written for the reader first and structured so a search engine can verify what the page is about. These are not in conflict. They conflict only when the writer stuffs phrases instead of answering questions.

Rules:

- The page title states the page's subject in the words a customer would type, then the business name. "Sourdough bread in South Philadelphia | Forno Vivo". Not "Home | Forno Vivo" on the page that sells the bread.
- The meta description is a summary a human would choose to click: the offer, one fact, the location or terms. It is a sentence, not a list of keywords separated by commas.
- One H1 per page, matching the page's actual subject. H2s are the questions the page answers, in the order a visitor asks them.
- A page earns its search ranking by containing the facts: prices, hours, ingredients, service areas, names of real things. A page about a service the business offers in a town it serves says both, in prose, once each, where they belong.
- Never write a paragraph whose only purpose is to hold a keyword phrase. If deleting the paragraph loses no information, it was written for the crawler, and it goes.

| Weak | Stronger |
| --- | --- |
| Title: Home, Welcome | Title: Wedding cakes in Multan, ordered two weeks ahead |
| Description: bakery, cakes, bread, pastry, best bakery, order cakes online | Description: Celebration cakes baked to order in Multan. Two weeks notice, serves 12 to 200. See flavours and prices. |
| H2: Our commitment to excellence | H2: How much notice does a wedding cake need |

### Navigation labels

Navigation is a promise about what is behind the click. Labels are nouns from the customer's vocabulary, not the business's org chart.

Rules:

- Use the words customers use when they ask in person. If customers ask "do you do wedding cakes", the label is "Wedding cakes", not "Celebration solutions" or "Events".
- Labels are two words or fewer where possible, never a sentence, never a slogan.
- "About" is acceptable only when the page is genuinely about the business's history and people. A page of claims and photos of the shop belongs under a concrete label or on the homepage.
- Test: show the label list alone to someone who knows the business. They should be able to say what each page holds. Any label they guess wrong gets renamed.

| Weak | Stronger |
| --- | --- |
| Solutions | Bread, Cakes, Wholesale (the actual three things) |
| Discover | Bake list |
| Connect | Visit and hours |
| Resources | Allergens and storage |

### Error messages

An error message has three parts: what happened, in plain words; why, if the visitor can act on it; and what to do next. It never blames the visitor, never uses a code as the message, and never apologizes in a pile.

Rules:

- Name the field and the problem at the field, not only in a summary at the top. Both, when the form is long.
- State the constraint the input broke: "Phone numbers here need 10 digits" teaches; "Invalid input" does not.
- Preserve the visitor's work. An error that clears the form is a defect, not a message problem.
- System failures say what the business will do: "Our ordering is down. Call the shop and we will take the order by phone." Dead ends are not allowed.

| Weak | Stronger |
| --- | --- |
| Error 422 | The pickup date is in the past. Pick a date from tomorrow onward. |
| Invalid email | That email is missing its ending, like .com. Check it and try again. |
| Something went wrong | Your card was not charged. The payment service is not responding. Try again in a few minutes, or call us to order by phone. |
| Password incorrect | That password does not match this account. Try again, or reset it by email. |

### Form instructions

Instructions exist to prevent errors, so they appear before the field, not after a failed submission.

Rules:

- Say the format where the format is not obvious: dates, phone numbers, quantities with units.
- Say why the information is needed when the reason is not obvious. "Phone number, so we can text you when the order is ready" gets honest numbers. A bare required phone field gets a fake one.
- Mark optional fields as optional. Marking everything required and hoping is how forms collect junk data.
- Keep instructions to one line. A paragraph above a form means the form is asking the wrong questions; fix the form.

| Weak | Stronger |
| --- | --- |
| Phone (required) | Phone, for your ready-by-text message |
| Address | Delivery address, street and house number |
| Notes | Anything we should know: allergies, candles, a message on the cake |
| DOB | Date of birth, day month year |

## Step 3: the pre-publication content workflow

Copy passes through four hands before it ships. One person can hold several roles, but the passes happen in order and each has its own question.

1. **Draft against the voice chart.** The writer works from the filled voice chart and the page's purpose. Every claim in the draft is either a fact of the business or marked for verification.
2. **Fact pass.** Someone checks every number, date, price, name, and claim against its source: the price list, the owner's statement, the record. Unverifiable claims are cut or proven. This pass asks: is it true?
3. **Voice pass.** Read the copy aloud, whole pages, not fragments. Apply the counter test and the competitor test. This pass asks: does it sound like this business?
4. **Gate pass.** Run the [natural-language quality gate](natural-language-quality-gate.md). Fix every failure it reports. The gate's scoring table decides whether the page ships or returns to draft. This pass asks: is it clean?

Finished checklists are stored with the project, alongside the QA records described in [the content quality QA module](../../qa/content-quality/README.md). Copy that ships without the four passes is treated as a defect when it is found later, and the page goes through the workflow properly at the next edit.

## What this module does not do

- It does not write copy by formula. The systems above constrain decisions; they do not generate text. Two bakeries using this module should end with noticeably different websites, because their voice charts differ.
- It does not set visual style. Type, color, and layout live in the design system and the intelligence modules beside this one.
- It does not chase search rankings with volume. One accurate page per subject, kept current, is the whole strategy.
