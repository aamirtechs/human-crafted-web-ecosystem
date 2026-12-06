# Design identity record template

One record per project, written at direction sign-off and stored in project memory as described in [core/project-memory.md](../../core/project-memory.md). The procedure that uses this record is in the [design originality engine](README.md).

Write field values as specific decisions, not mood words. Every value should be concrete enough that another designer could score it against a different project's record without asking you a single question. If a value could describe ten unrelated websites, rewrite it until it could not.

## The record, Markdown form

Copy this block into the project folder as `design-identity.md` and replace every line in brackets.

```markdown
# Design identity record

- **Project:** [Client name, project name]
- **Record date:** [YYYY-MM-DD]
- **Direction status:** [Draft / Signed off / Amended]
- **Related projects:** [None, or project names with the reason: same client, commissioned resemblance, shared sector]
- **Identity sentence:** [One sentence that says what this business is and how the site treats it. If the sentence fits another business, rewrite it.]

## Visual direction
[The named direction or blend, and the one sentence that says what it means for this project.]

## Typography personality
[Display and text faces by name, the contrast between them, weights used, tracking and alignment habits, and what the mono face does if there is one.]

## Color philosophy
[Where the palette comes from, the named palette roles and their values, and the rationing rule: where color is allowed to appear and where it is not.]

## Layout personality
[Grid behavior, column habits, density, alignment defaults, and the layout signature a visitor could describe afterward.]

## Hero composition
[Hero structure by name, the dominant element, headline placement, and what appears above the fold and what deliberately does not.]

## Image treatment
[Image source, who makes the images, crop and color treatment, caption habits, and what imagery is refused.]

## Component style
[Corner radius system, border and rule treatment, shadow policy, button treatment, card treatment, and form styling.]

## Motion philosophy
[What animates and why, durations and easing character, what never animates, and the reduced-motion behavior.]

## Brand personality
[The voice the design carries, sentence and headline habits, and the stance on prices, claims, and proof.]

## Rejected directions
[Directions seriously considered and refused, each with its reason. A record with no rejected directions was not a decision; it was a default.]

## Distinctive interactions
[The interactions this project owns: the ones a visitor could describe afterward. "None, deliberately" is a valid entry when the direction refuses novelty in behavior.]

## Originality check
- **Compared against:** [Project names scored, or "full archive, last 24 months"]
- **Closest match:** [Project name and total score out of 27]
- **Override check:** [No field scored 3 more than twice / fields scoring 3 listed]
- **Outcome:** [Distinct / Family resemblance, fields noted / Corrected, changes listed / Near-duplicate, direction rebuilt]

## Amendments
- [YYYY-MM-DD: what changed and why. One line per amendment, newest last.]
```

## The record, JSON form

The same record as structured data, stored as `design-identity.json` beside the Markdown form. Comparison tooling reads this version. Keep both in sync; when they disagree, the JSON is wrong until proven otherwise, because the Markdown is what was reviewed at sign-off.

```json
{
  "project": "",
  "client": "",
  "record_date": "YYYY-MM-DD",
  "direction_status": "draft",
  "identity_sentence": "",
  "related_projects": [
    {
      "project": "",
      "reason": ""
    }
  ],
  "identity": {
    "visual_direction": "",
    "typography_personality": "",
    "color_philosophy": "",
    "layout_personality": "",
    "hero_composition": "",
    "image_treatment": "",
    "component_style": "",
    "motion_philosophy": "",
    "brand_personality": ""
  },
  "rejected_directions": [
    {
      "direction": "",
      "reason_rejected": ""
    }
  ],
  "distinctive_interactions": [],
  "originality_check": {
    "compared_against": [],
    "closest_match": {
      "project": "",
      "total_score": 0,
      "field_scores": {
        "visual_direction": 0,
        "typography_personality": 0,
        "color_philosophy": 0,
        "layout_personality": 0,
        "hero_composition": 0,
        "image_treatment": 0,
        "component_style": 0,
        "motion_philosophy": 0,
        "brand_personality": 0
      }
    },
    "outcome": ""
  },
  "amendments": [
    {
      "date": "YYYY-MM-DD",
      "change": ""
    }
  ]
}
```

Field notes for the JSON form:

- `direction_status` takes one of `draft`, `signed_off`, or `amended`. A record that was corrected after an originality check is `amended`, and the correction appears in `amendments`.
- `field_scores` uses the 0 to 3 scale from the engine: 0 unrelated, 1 same neighborhood, 2 close relative, 3 same decision. Scores are recorded against the closest match only. If a second project also scores 15 or above, it gets its own comparison note in the Markdown form.
- `total_score` is the sum of the nine field scores, maximum 27. Thresholds: 0 to 8 distinct, 9 to 14 family resemblance, 15 to 19 corrective procedure required, 20 to 27 near-duplicate.
- Empty strings in the template mark values the designer must write. A record submitted with empty fields is not a record, and the comparison cannot run against it.
