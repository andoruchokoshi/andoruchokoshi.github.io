---
description: Follow the author's project-specific version scheme when naming commits.
applyTo: '**/*'
---

# Commit versioning

- For minor site changes, preserve the current major and minor components and use a three-digit final component (`X.Y.ZZZ`), keeping the repository's existing prefix and zero-padding (for example, `v.0.4.005`).
- Change the major or minor components only when the scope warrants it. Do not infer or increment them mechanically; ask the user when the intended scale or next version is unclear.
- Do not assign a site version to repository-maintenance changes, such as instruction-file edits, unless the user explicitly treats them as a site release.
