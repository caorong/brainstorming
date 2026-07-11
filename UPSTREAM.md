# Upstream provenance

This repository is a standalone derivative of the `brainstorming` skill from:

- Upstream repository: `https://github.com/obra/superpowers`
- Upstream path: `skills/brainstorming/`
- Source commit: `d884ae04edebef577e82ff7c4e143debd0bbec99`
- Upstream release at extraction: `v6.1.1`
- Extraction date: `2026-07-11`
- Upstream license: MIT
- Original copyright: Copyright (c) 2025 Jesse Vincent

## Files carried forward

The following upstream files were used as the basis of this repository:

- `SKILL.md`
- `visual-companion.md`
- `spec-document-reviewer-prompt.md`
- `scripts/frame-template.html`
- `scripts/helper.js`
- `scripts/server.cjs`
- `scripts/start-server.sh`
- `scripts/stop-server.sh`

## Standalone changes

The extraction intentionally changes repository-specific integration points while preserving the brainstorming workflow and visual companion behavior:

1. The skill lives at the repository root instead of `skills/brainstorming/`.
2. The default specification path is `docs/specs/` instead of `docs/superpowers/specs/`.
3. The workflow ends at an approved written design. It no longer requires or invokes the upstream `writing-plans` skill.
4. References to optional upstream skills and Superpowers task tooling are replaced with host-neutral behavior.
5. Visual companion state is stored under `.brainstorming/` instead of `.superpowers/brainstorm/`.
6. The visual server reads its version from this repository's `package.json`.
7. Upstream branding, the remote brand image, and telemetry-related environment handling are removed. The standalone server performs no branding or telemetry network request.
8. The repository URL in the local companion header points to `caorong/brainstorming`.
9. Repository documentation, package metadata, validation tests, and a smoke test are added.

## Updating from upstream

To sync a future upstream version:

1. Compare the upstream `skills/brainstorming/` directory against the source commit recorded above.
2. Port substantive workflow, security, compatibility, and visual companion changes.
3. Reapply every standalone change listed in this document.
4. Confirm no required references to `superpowers`, `writing-plans`, `docs/superpowers`, `.superpowers`, remote branding, or telemetry have returned.
5. Run `npm test`.
6. Update the source commit, release, extraction date, and change notes in this file.
