# The intelligence layer

The intelligence layer is where this system does its thinking before anything is designed or built. Each engine takes defined inputs, follows a written procedure, and produces a defined output that the next step consumes. An engine that produces vibes instead of a document has not run.

## The engines

| Engine | What it does | Output |
|---|---|---|
| [Brand analysis](brand-analysis/brand-identity.md) | Establishes the brand's personality from evidence (its space, product, behavior, and materials) and the audience's expectations | Brand identity and audience documents that feed the creative brief |
| [Reference intelligence](reference-intelligence/README.md) | Analyzes multiple real websites across fifteen-plus dimensions: screenshots, typography, color, grid, sections, navigation, imagery, motion. Every observation is classified Observed, Inferred, or Unknown under [evidence tracking](reference-intelligence/evidence-tracking.md) | A design intelligence report per reference |
| [Design synthesis](design-synthesis/README.md) | Decides what to learn from each reference, what to refuse, and how the learned parts combine into something original. Conflicting references are settled by the [conflict resolution framework](design-synthesis/conflict-resolution.md) | A synthesis brief with the mapping table |
| [Creative direction](creative-direction/README.md) | Translates brand analysis and the synthesis brief into one concrete direction: personality, territory, typography, color, composition, photography, interaction, differentiation | An approved creative direction brief. No page design begins without it |
| [Design feasibility](design-feasibility/README.md) | Tests the approved direction against platform limits, performance, accessibility, assets, and maintenance before implementation | A feasibility record with every adaptation agreed in advance |
| [Design originality](design-originality/README.md) | Holds the project's identity record and compares it against project memory to stop the studio repeating itself | A completed, compared identity record |
| [Typography intelligence](typography-intelligence/README.md) | Identifies type on reference sites, evaluates pairings, and sets the project's type system with reasons | A typography decision: pairing, scale, loading plan |
| [Color intelligence](color-intelligence/README.md) | Extracts palettes from references and the brand's physical world, builds the working ramp, validates contrast | A palette with roles, values, and contrast results |
| [Content intelligence](content-intelligence/README.md) | Sets brand voice and governs headlines, microcopy, product copy, CTAs, SEO content, labels, and error text | A voice brief plus copy that passes the [natural-language quality gate](content-intelligence/natural-language-quality-gate.md) |
| [Asset intelligence](asset-intelligence/README.md) | Governs photography and illustration selection, icons, image treatment, formats, licensing, and naming | An asset register and treatment rules |

## The order they run

The engines run in the order the [workflow](../core/workflow.md) reaches them. Skipping ahead produces decisions with no evidence under them.

1. **Brand analysis and reference intelligence** run first, in the analysis phase, as parallel inputs. Brand analysis works from the business itself; reference intelligence observes other sites. Neither recommends yet.
2. **Design synthesis** runs on the finished reports. Its mapping table is the bridge from observation to intent.
3. **Design originality** drafts the identity record from the synthesis brief, then compares it against [project memory](../core/project-memory.md). The record must clear comparison before direction is approved.
4. **Creative direction** consumes the brand analysis, the synthesis brief, and the cleared identity record, and issues the creative direction brief under the process in [`core/creative-direction.md`](../core/creative-direction.md). The brief must be approved before any page design begins.
5. **Design feasibility** tests the approved brief against the chosen platform and the project's real constraints. Adaptations are agreed here, in writing, not discovered mid-build.
6. **Typography intelligence and color intelligence** run inside the design-system phase, turning the direction into the pairing, the scale, and the palette that feed [token generation](../design-system/token-generation/README.md).
7. **Content intelligence** runs from the approved brief onward, in parallel with the build. Voice is set before pages are written, and the quality gate runs on finished copy.
8. **Asset intelligence** runs alongside content: selection and treatment decisions are made before pages are assembled, and the register is completed before launch.

## Rules for every engine

- **Written inputs, written outputs.** If an engine's input document does not exist, the engine does not run. If its output document does not exist, it did not run.
- **Observations and decisions stay separate.** Reference intelligence never recommends. Synthesis never observes. Mixing the two is how copying disguises itself as analysis.
- **Every output names its evidence.** A palette cites the photograph or reference it came from. A pairing cites the contrast it rests on. Untraceable decisions are returned to the engine that made them.
- **Engines feed QA.** The identity record feeds [`qa/originality/`](../qa/originality/README.md). The asset register feeds [`qa/`](../qa/anti-slop-checklist.md) image checks. The voice brief feeds [`qa/content-quality/`](../qa/content-quality/README.md). Intelligence that QA cannot check is decoration.
