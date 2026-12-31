# AI Work Guidance

## Static Rule

- Always edit this file in English.
- Always use English for text within the project.
- The README.md file can never be edited.
- Always check `src/components/ui` and the shadcn/ui registry before building UI.
  If shadcn/ui provides the component, reuse the local version or install it with
  `pnpm exec shadcn add <component>`. Never hand-write a replacement. Adapt the
  installed component to the project's design tokens and Iconify conventions.

- Style requirements should prioritize the capabilities provided by Tailwind CSS, and 
  only fall back to alternative implementations if necessary.
- When a call-site `className` exists mainly to cancel a `components/ui` base class
  (e.g. `h-auto` against `h-10`, `p-0` against `px-5`), sink that behavior into a
  component variant or size instead of repeating the override at every usage.

- Before creating or changing UI, read DESIGN.md, treat it as the repository’s visual 
  source of truth, and preserve the existing typography, light/dark mode, spacing 
  rhythm, and Tailwind-first styling approach.

## Changelog

- Keep each changeset summary and `CHANGELOG.md` bullet to one short sentence or phrase.
  Say what changed. Give unrelated changes separate entries.
- Prefix each changeset summary with `added:`, `changed:`, `fixed:`, or `removed:`.
  Unprefixed summaries fall under `### Changed`.
- Generate version entries with `pnpm changeset:version`. Never write releases by hand.
- After generation, manually polish the new `CHANGELOG.md` entries in the site's
  lightly humorous English style. Remove stray prefixes, repetition, and jargon.
  This editorial pass is the exception to the generated-file rule. Preserve version
  numbers, dates, section headings, factual meaning, and all previous releases.

## Temporary Rule

- Do not create any test files.
- From now on, only Iconify is permitted for use.
