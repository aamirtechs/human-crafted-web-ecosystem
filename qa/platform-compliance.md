# Platform compliance standard

A design that ignores its platform's rules ships broken, however good it looks in a mockup. This document is the QA standard for platform compliance. The procedures live in [../platforms/validation/README.md](../platforms/validation/README.md); the capability facts live in [../platforms/compatibility-matrix/README.md](../platforms/compatibility-matrix/README.md) and in each platform module under `platforms/`.

## What compliance means

### Mandatory files and structure

- Every file the platform requires is present, correctly named, and in the correct location for the platform's current structure: theme files for theme platforms, template and section files for Shopify, configuration for frameworks, the full static set for vanilla.
- Missing or malformed mandatory files are Critical. The project does not ship.
- Project structure matches the platform module's stated structure, so a developer who knows the platform can take over without archaeology.

### Platform rules respected

- The build uses the platform's current, supported mechanisms. Deprecated APIs, retired endpoints, and superseded template systems found by the detection method in [../platforms/validation/README.md](../platforms/validation/README.md) are findings: Major when a supported replacement exists and works, Critical when the deprecated mechanism is already failing.
- Editor safety: a non-developer can edit the content the project promised they could edit (text, images, prices, posts) without breaking the layout. Tested on the real platform with a real editor account, not assumed.
- Platform constraints discovered during the build were fed back through the feasibility record ([../intelligence/design-feasibility/README.md](../intelligence/design-feasibility/README.md)) as adaptations, not silently designed around.

### Build and deployment validation

- The production build completes clean, and the deployed site is the build that was tested: same commit, same configuration.
- Post-deployment checks run on the live URL: primary journey, forms, checkout where applicable, and the responsive spot widths from [responsive-testing/](responsive-testing/README.md).
- Rollback or restore is possible and its method is recorded before launch, not invented during an incident.

## Recording

Compliance results are recorded per platform in the project QA record: the file completeness check, the deprecated API scan, the editor test, and the deployment verification, each with a date and the platform version facts relied on (see [../platforms/version-tracking/README.md](../platforms/version-tracking/README.md)).
