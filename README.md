# stylist-svelte-layout

Source module extracted from stylist-svelte (afb6258628fba28b6a9bfec6b959f1ea9dd3e4ea).

Domains: `layout`.

Part of the shared stylist-svelte package. Development, indexing and sandbox integration are managed by the umbrella repository.

## HTML consolidation

All thirty component families were compared with their HTML equivalents
(`html/component/*`: HtmlDiv, HtmlSection, HtmlHr, HtmlMain, HtmlHeader, HtmlFooter…)
and with components of other domains. Layout keeps only what arranges blocks on a page:
layout primitives, surfaces, page templates. Behaviours and widgets moved to their domains.

| Original family                | Decision | Reason / replacement                                                                                                     |
| ------------------------------ | -------- | ------------------------------------------------------------------------------------------------------------------------ |
| AspectRatio                    | Keep     | Frame with `aspect-ratio` and clipped overflow; no HTML equivalent.                                                      |
| Background                     | Keep     | Surface: tone variants, colour, image, gradient, opacity.                                                                |
| GradientBackground             | Merged   | Into Background: `background="gradient" gradient="linear-gradient(…)" animated speed={15}`.                              |
| Border                         | Keep     | Border surface; its state composes ButtonComposed.                                                                       |
| Container                      | Keep     | Page width plus responsive side gutters (`--space-4/6/8`).                                                               |
| WidgetContainer                | Removed  | Dashboard panel (title, collapse, maximize), not layout and had no consumers. Compose Container + Divider or use a card. |
| Divider                        | Keep     | Labelled rule (label, align, dashed); without a label it renders a native `<hr>`.                                        |
| Separator                      | Merged   | Into Divider: `<Divider orientation="vertical" decorative />`. A plain rule without props is HtmlHr with HTML skin.      |
| Grid (SVG pattern)             | Moved    | Canvas background, not layout: `workspace/component/atom/grid-pattern` (GridPattern, RecipeGridPattern).                 |
| GridLayout                     | Removed  | Items array with `{@html}` and `role="grid"` (an interactive widget role on a static grid). Use Grid with children.      |
| Grid (molecule)                | Keep     | CSS grid: cols, responsive columns, gap, alignment.                                                                      |
| HorizontalLayout               | Merged   | Into Stack: `<Stack direction="row" wrap gap="4">`.                                                                      |
| VerticalLayout                 | Merged   | Into Stack: `<Stack gap="4">` (column by default); `fillHeight` → `fill`.                                                |
| Spacer                         | Removed  | Space between blocks is the `gap` of Stack or Grid.                                                                      |
| CenteredLayout                 | Keep     | Centre on one or both axes with an optional max width.                                                                   |
| SplitLayout                    | Keep     | Primary/secondary panes, sizes, responsive collapse (sidebar pattern).                                                   |
| OverlayLayout                  | Keep     | Layers over a base with alignment and pointer-event control.                                                             |
| ContainerQuery                 | Keep     | `container-type`/`container-name` wrapper; no HTML equivalent.                                                           |
| StickyLayout                   | Moved    | Template `component/template/page-shell` (PageShell): header/main/footer, `sticky`, `fillHeight`, `containerSize`.       |
| Clickable                      | Removed  | `div` with mouse handlers, no role or keyboard. Use HtmlButton/Button. State moved to `button/function/state/clickable`. |
| Focusable                      | Removed  | Focus ring classes only. State moved to `button/function/state/focusable`; use `:focus-visible` in CSS.                  |
| Hoverable                      | Removed  | Hover styling is CSS `:hover`.                                                                                           |
| Draggable                      | Merged   | Into DragAndDrop; its custom drag image is `dragPreview`, `showHandle` → `showDragHandle`.                               |
| DragAndDrop                    | Moved    | Behaviour of lists: `list/component/atom/drag-and-drop` (RecipeDragAndDrop, SlotDragAndDrop in `list/interface`).        |
| Popover                        | Moved    | Overlay dialog: `dialog/component/molecule/popover` (RecipePopover in `dialog/interface/recipe/popover`).                |
| AnimatedExpandableTableRow     | Removed  | Table row, no consumers. Use `table/component/molecule/row-expandable`.                                                  |
| SortableGrid                   | Removed  | Sorting is list behaviour, no consumers. Use `list/component/organism/sortable-list` or DragAndDrop.                     |
| NodeDot                        | Removed  | Decorative graph dot with no consumers; graph nodes live in `graph`.                                                     |
| NumberedStep, NumberedStepGrid | Merged   | Into StepList: `steps` takes strings or `{ title, text }`, `columns` makes a grid; with a heading use StepsSection.      |
| Stack (new)                    | Added    | Column of blocks or wrapping row (cluster); `gap` is a `--space-*` step, `as` renders `ul`/`section`/….                  |

Consumer scan: `stylist-svelte/modules/**` (`*.svelte`, `*.ts`) and the `src` of every
workspace application (lankatour.ru, sakartvelotea.com apps, myspanish.space, pavarenkin.online,
pbmtherapy, stylist-svelte.online, vibe-manager, weoracle.online, yogamaya.ru,
vibe-code-inspector, stylist-svelte-tools). Applications import layout only through the
generated root entrypoints. Migrated consumers: architecture/workspace (Separator → Divider,
Grid → GridPattern), prototype/presentation (GridPattern), interaction/button ButtonComposed
(clickable/focusable state), sandbox DomainFilePreview story (PageShell story). Sandbox
fixtures that only mention old paths as sample strings were left as data. Generated
root/domain exports and the sandbox manifest need human regeneration. Unseen consumers of a
published package cannot be established by this scan.

This is a public API removal. Migration:

```svelte
<script lang="ts">
	import Stack from '$stylist/layout/component/atom/stack/index.svelte';
	import Divider from '$stylist/layout/component/atom/divider/index.svelte';
	import Background from '$stylist/layout/component/atom/background/index.svelte';
	import PageShell from '$stylist/layout/component/template/page-shell/index.svelte';
	import GridPattern from '$stylist/workspace/component/atom/grid-pattern/index.svelte';
	import DragAndDrop from '$stylist/list/component/atom/drag-and-drop/index.svelte';
	import Popover from '$stylist/dialog/component/molecule/popover/index.svelte';
	import { createClickableState } from '$stylist/button/function/state/clickable';
</script>

<PageShell sticky containerSize="lg">
	{#snippet header()}<Stack direction="row" justify="between">…</Stack>{/snippet}
	<Stack gap="6">
		<Divider label="Section" align="left" />
		<Background background="gradient" gradient="linear-gradient(135deg, #667eea, #764ba2)" animated>
			…
		</Background>
	</Stack>
</PageShell>
```

The `$stylist` imports above are workspace aliases; package consumers use the
corresponding `stylist-svelte/<domain>/...` subpaths.

## Landing blocks (from `customer/landing`)

Dmitrii decided that the landing building blocks are public design-system API, so the private
`customer/landing` domain moved into layout. Every text, link and image is a prop; site palettes
plug in through the `--<block>-*` custom properties.

| Original (`$stylist/landing/…`)   | Now (`$stylist/layout/…`)                   | Change                                                                                   |
| --------------------------------- | ------------------------------------------- | ---------------------------------------------------------------------------------------- |
| molecule/section-heading          | molecule/section-heading                    | Optional `level` (2/3).                                                                  |
| molecule/step-list                | molecule/step-list                          | Steps may be `{ title, text }`; `columns` grid (absorbs NumberedStep*).                  |
| molecule/name-hero-media-items    | molecule/feature-items                      | Renamed; optional `id`; `--name-hero-media-items-name` → `--feature-items-value`.        |
| molecule/nav-bar                  | molecule/nav-bar                            | `sectionLinks` → `links`; sign-in props → `actions` snippet; `menuLabel`, `themeToggle`. |
| molecule/hero-media-section       | organism/hero-section                       | Merged with the old hero: heading, media and lead; navigation left the hero.             |
| organism/hero-section             | template/landing-template                   | Navigation and mobile drawer now belong to the page frame.                               |
| organism/mobile-navigation-drawer | organism/site-navigation-drawer             | `closeLabel` prop; theme colours by default instead of a hard-coded palette.             |
| organism/definition-section       | organism/definition-section                 | Unchanged API.                                                                           |
| organism/workflow-section         | organism/steps-section + comparison-section | Split: steps with optional media; comparison table with `highlight`.                     |
| organism/cases-section            | organism/cards-section                      | `CaseItem` → `LandingCard` (kicker/result optional); `wideCount`.                        |
| organism/result-section           | organism/result-section                     | Optional `id`.                                                                           |
| —                                 | template/landing-template                   | PageShell + NavBar + SiteNavigationDrawer; `stickyNav`, `footer`.                        |
| —                                 | page/landing                                | Renders `sections: LandingSection[]` inside LandingTemplate.                             |

`LandingSection` (`type/object/landing-section`) is a union discriminated by `kind`:
`hero | features | definition | steps | comparison | cards | result | custom`. Each variant
carries the props of its block; `custom` takes `render: Snippet` (plus optional `id`/`class`) for a
site's private block. `LandingNav` describes the header and drawer.

```svelte
<script lang="ts">
	import Landing from '$stylist/layout/component/page/landing/index.svelte';
	import type { LandingSection } from '$stylist/layout/type/object/landing-section';

	const sections: LandingSection[] = [
		{ kind: 'hero', title: 'Title', lead: 'Lead', imageSrc: '/hero.png', imageAlt: '' },
		{
			kind: 'steps',
			id: 'how',
			ariaLabel: 'How it works',
			title: 'Three steps',
			steps: ['A', 'B', 'C']
		},
		{ kind: 'custom', id: 'form', render: form }
	];
</script>

{#snippet form()}…{/snippet}

<Landing nav={{ ariaLabel: 'Main', links: [{ href: '#how', label: 'How it works' }] }} {sections} />
```

The only consumer, `wbd/component/template/wbd-landing-page` (weoracle.online), now renders
`page/landing`; its props are unchanged, private WBD blocks (public polls, application form,
intro) are `custom` sections. Sections are as wide as the theme's `--content-page` (73.75rem)
minus `--content-gutter`.

## Remaining entities and data flow

- Primitives: Stack, Grid, CenteredLayout (center), SplitLayout (sidebar), AspectRatio
  (frame), OverlayLayout (layers), ContainerQuery, Container, Divider.
- Surfaces: Background (tones, image, static or animated gradient), Border.
- Templates: PageShell (header/main/footer, `sticky`, `stickyFooter`), LandingTemplate.
- Landing blocks: SectionHeading, StepList, FeatureItems, NavBar, HeroSection, DefinitionSection,
  StepsSection, ComparisonSection, CardsSection, ResultSection, SiteNavigationDrawer.
- Page: Landing (typed `LandingSection[]`).
- Fluid heading sizes keep `clamp(min, …cqw, max)`; min/max use `--font-size-*` steps when the
  nearest step is within 2px, otherwise literals (hero title 2.25rem–4.35rem and mobile 2.35rem,
  section heading max 3.5rem).
- Shadows use the theme elevations (`--elevation-level1`, `--elevation-modal`, `--elevation-card`
  for media); the drawer backdrop uses `--color-backdrop`. Literal values remain only as fallbacks.
- Blocks render through `html` wrappers (HtmlSection, HtmlDiv, HtmlHr…). Their CSS is layout
  only (grid, gaps, section padding, media frames) and sits in `@layer layout` behind `:where()`;
  every block declares `@layer html, layout;`, as does the html skin stylesheet. So the skin
  supplies typography, consumer classes override both, and load order does not matter.
- Text size, line height, font and colour are inherited (skin, theme, `--<block>-*` hooks with
  `inherit` fallbacks); derived sizes (step numbers, feature values, nav links) are in `em`, so
  the preview panel's font size and line height change every block. Checked by
  `test/unit/style-layer`.
- Section padding and grid gaps are `calc(var(--space-N) * var(--density-scale, 1))`
  (compact 0.75, comfortable 1); drawer links pad with `--density-block`/`--density-inline`.
- Spacing in component CSS uses the theme scale `--space-*`, `--font-size-*`, `--radius-*`;
  no `--spacing-*`, `--layout-spacing-*` or `--border-radius-*`. Stack, Grid and SplitLayout take
  `gap` as a `--space-*` step (`'4'`, `'6'`…); Grid and SplitLayout used `sm|md|lg|xl` before
  (`sm` → `'2'`, `md` → `'4'`, `lg` → `'6'`, `xl` → `'8'`).
- `interface/behavior/{clickable,focusable,draggable,…}` stay here: many recipes across
  domains compose them.
- `class/manager/gesture` normalises click contracts for `button/function/state/clickable`.

```mermaid
flowchart LR
  Tokens[design-token --space / --radius / --font-size] --> Theme[theme CSS]
  Theme --> Primitives[Stack / Grid / Center / Split / Frame / Layers]
  Theme --> Surfaces[Background / Border / Divider]
  Primitives --> Template[PageShell]
  Container --> Template
  Blocks[landing sections] --> Page[page/landing]
  Template --> Page
  Html[html sectioning elements] --> Template
```

## Framework layouts

Arrangements of analytical frameworks (marketing, brand, content, education…). Every primitive
takes `LayoutFrameworkBlock[]` (`type/object/framework-block`: id, title, hint, items, value,
tone), renders each block with the `FrameworkBlock` molecule or a `block` snippet, and depends only
on `html`, `theme`, `design-token` and layout itself, so any domain can use them without cycles.

| Family            | Arrangement                                              | Typical frameworks                     |
| ----------------- | -------------------------------------------------------- | -------------------------------------- |
| `matrix-layout`   | N×M grid, row/column captions, axes                      | SWOT, BCG, Ansoff, PESTLE              |
| `radial-layout`   | wheel, polygon or prism around a centre                  | 4P/7P, brand wheel, identity prism     |
| `pyramid-layout`  | tiers widening down (or inverted)                        | Keller pyramid, Bloom, product ladder  |
| `canvas-layout`   | zones on `grid-template-areas`                           | Business Model / Lean / Value canvases |
| `flow-layout`     | sequence with arrows or a narrowing funnel               | AIDA, STP, funnel map                  |
| `graph-layout`    | branching scenario: columns by depth, conditions, delays | warm-up scenarios, chatbot flows       |
| `cards-layout`    | structured cards of labelled fields on `Grid`            | buyer persona, JTBD, media brief       |
| `scale-layout`    | ratings on native `meter` with an average                | force intensity, audits, scores        |
| `timeline-layout` | gantt, calendar by month or kanban by lane               | content calendar, media flowchart      |

Pure computations live in `function/` (`resolve/radial-layout-points`,
`serialize/radial-layout-polygon`, `transform/matrix-layout-rows`,
`serialize/canvas-layout-areas`, `resolve/graph-layout-levels`, `count/scale-layout-summary`,
`resolve/timeline-layout-span`). The formula-driven text editor is not a layout: it is
`input/component/organism/structured-text-editor`.
