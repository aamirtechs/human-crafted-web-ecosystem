# Reference conflict resolution

The [synthesis engine](README.md) assigns one primary teacher per dimension and decides divergences on purpose. This framework is for the harder case: references that do not merely differ but contradict, where following one means refusing another on the same dimension, and where the contradiction is about identity, not detail. Three references with three different visual identities cannot all be honored. One position wins, or the project decides the dimension from the brand with no teacher. What the project may not do is blend.

## The six steps

### 1. Identify the conflict precisely

Name the dimension and state each position in one sentence, as a mechanism, citing the intelligence reports. "Reference A is bold, Reference B is elegant" is not a conflict statement; it is two adjectives. A conflict statement looks like this: "On hero composition, Reference A leads with a full-viewport photograph and one line of type; Reference B leads with a dense text index of services; the two cannot both lead." If the positions can coexist on the same page without either being diluted, there is no conflict, only variety, and the normal synthesis rules apply. A real conflict forces a choice because each position, adopted, excludes the other.

List every dimension where a genuine conflict exists. Conflicts usually cluster: a reference's hero, typography, and color positions tend to be one identity expressed three ways. Name the cluster as one identity conflict with several fronts, rather than pretending they are independent votes the project can split.

### 2. Determine which reference is most relevant to this brand

For each conflicting position, ask what business fact made it right for that reference, and whether that fact is true of this brand. A reference's solution is usually the correct answer to its own situation: its market position, its price point, its founder's personality, its audience's habits. Relevance is measured by how many of those underlying facts this project shares. Record the reasoning per position, not just the winner. A position from a reference whose situation matches the brand on the facts that matter starts with the advantage; a position the client loves from a business unlike theirs starts with a burden of proof.

### 3. Weigh the target audience

State who visits this site, what they already expect from the category, and what each conflicting position would cost or earn with that audience. Category expectations are real constraints: visitors arrive with a model of what a site like this looks like, and a position that breaks the model spends trust to do it. Sometimes spending trust is the strategy (the brand is genuinely disruptive and the audience is the segment that resents the category). Sometimes it is vanity. The step is passed when the record can say, in the audience's terms, what each position does for them and to them.

### 4. Evaluate usability and technical feasibility

Each surviving position is checked on two grounds. Usability: does the position make the primary tasks harder, for the audience named in step 3, including on mobile and including visitors using assistive technology? Feasibility: can the chosen platform actually produce this position well, at this project's budget and maintenance level? Run the position through the [feasibility check](../design-feasibility/README.md) if the answer is not obvious. A position that fails feasibility is not killed here; it is priced. The record states what adaptation it would need, so step 5 chooses with the cost visible.

### 5. Select a direction

Choose one position per conflicting dimension, or declare the dimension untaught and decide it from the brand. The choice is made by the tie-breaking order below when steps 2 to 4 do not produce a clear winner. Half-adoptions are not selections: taking Reference A's hero structure with Reference B's typographic voice, when those two were the conflicting identity, is averaging under another name (see the rules).

### 6. Document the rejections

Every rejected position is written into the synthesis brief with the reason it lost, and the decision is entered in the project's decision record (format in [core/design-decisions.md](../../core/design-decisions.md)). The rejection note names the step that decided it: relevance, audience, usability, feasibility, or the tie-break. This is the step teams skip, and skipping it is why settled conflicts reopen in week six when someone rediscovers the losing reference. A documented rejection can be revisited when facts change. An undocumented one is just forgotten, and forgotten decisions get remade badly.

## The rules

- **Never average conflicting positions.** A compromise between two identities has the strengths of neither. Half of a dense text index and half of a full-bleed photograph is a medium photograph under a medium headline, which is the default hero the [anti-slop standard](../../core/anti-ai-slop.md) exists to prevent. When two positions conflict, one wins or the brand decides fresh. There is no third outcome.
- **Never combine every reference indiscriminately.** A set of references is a panel of witnesses, not a parts bin. Each reference teaches its assigned dimensions and is refused elsewhere, per the synthesis selection rules. A design that visibly contains all three references contains no position of its own.
- **Ties break in a fixed order: brand, then audience, then feasibility.** If relevance to the brand (step 2) separates the positions, that decides it; do not shop further for a more comfortable answer. If the brand is neutral, the audience's expectations decide (step 3). If the audience is also neutral, feasibility and cost decide (step 4). The order exists so that a tie is never broken by whoever argues loudest or by the client's passing mood on the day.
- **The client breaks no ties by taste alone.** A client's preference is evidence about the brand (step 2) and is weighed there. It is not a fourth tie-breaker applied after the framework, or the framework is decoration.

## Worked example: a law firm with three conflicting references

The project: a fourteen-lawyer regional firm, strong in litigation, tired of looking interchangeable with the two larger firms in its city. The client supplied three references, each admired for a different reason. The conflict is one identity conflict with fronts on hero composition, typography, and color.

**The positions.**

- **Reference A, brutalist.** A creative agency's site the managing partner admires. Hero: raw oversized grotesque type, no photograph, hard black on white, rules and exposed grid. Position: authority through refusal of decoration.
- **Reference B, warm traditional.** A peer firm's site in another state. Hero: partner portrait photography in warm light, a serif with soft contrast, cream and deep green. Position: trust through familiarity and personal warmth.
- **Reference C, Swiss typographic.** A boutique firm's site from a design award list. Hero: a strict modular grid, small precise type, red accent used sparingly, generous white. Position: competence through visible order and precision.

**Step 2, relevance.** Reference B's underlying facts match most closely on business model (same practice mix, same client size) but its position serves a firm competing on relationships in a small market; this firm wins work through courtroom reputation in a larger one, and its stated problem is interchangeability, which B's position would deepen rather than solve. Reference A's facts match least: an agency can spend client trust on provocation because its clients are buying provocation. Reference C's facts match on the point that matters: a firm whose real asset is analytical rigor, selling to clients who read documents for a living.

**Step 3, audience.** The audience is general counsel and business owners comparing shortlists. Their category model expects B almost exactly, which cuts both ways: B is instantly legible and instantly forgettable, and the brief's central complaint is being forgotten. C breaks the model mildly, in a direction this audience is equipped to respect: precision reads as care with their money and their case. A breaks the model completely, and for this audience the break reads as risk, not confidence. A litigator's client is buying the reduction of risk.

**Step 4, usability and feasibility.** All three positions are buildable on the shortlisted platforms. On usability, A's oversized type pushes the primary action below the fold at mobile widths in the reference itself, a cost the firm would inherit. C's grid discipline is the most demanding to maintain in a CMS edited by the firm's own staff, which is priced as a maintenance note, not a disqualification.

**Step 5, selection.** Brand relevance and audience both point the same way, so no tie-break is needed: the Swiss typographic position (Reference C) is selected as the primary teacher for hero composition, typography, and layout. Color is declared untaught: C's red accent belongs to that firm's identity, and the palette will be derived from this firm's own world under the synthesis rule that values are re-derived, never copied.

**Step 6, documented rejections.** Reference B is rejected at step 3: its position is the category default, and adopting it would reproduce the interchangeability the project exists to fix; recorded in the brief so the suggestion "more like B, it feels safer" has a written answer. Reference A is rejected at steps 2 and 3 jointly: its provocation is correct for a business selling creativity and wrong for a business selling risk reduction, and its mobile cost is real. One mechanism is salvaged from A under the normal synthesis rules, not as a compromise on the conflict: A's habit of stating fees and outcomes as plain text statements, which is a content mechanism, not an identity position, and it survives the brand test on its own merits.

The result is a site whose identity comes from one teacher, whose color comes from the brand, and whose file explains why the other two admired sites were refused. That explanation is what makes the direction defensible when it is challenged, and it is the difference between a synthesis and a mood board.
