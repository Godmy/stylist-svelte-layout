# stylist-svelte-layout

## Согласование доменов — 2026-12-19

Первичные аудиты всех восьми доменов завершены. [Общий обзор design-system](../README.md) · [Backlog layout](../../../.docs/backlog/layout.md).

| Связь | Совместная проверка при исправлении |
| --- | --- |
| [html](../html/README.md): wrappers | Attrs/events, DOM refs, keyboard/focus и layers; drawer focus LAYOUT-006 не переносится автоматически в wrapper |
| [design-token](../design-token/README.md), [theme](../theme/README.md) | Token types/motion, emitted vars, DSIAP и ThemeModeToggle; Border lookup LAYOUT-010 исправляется локально |
| [typography](../typography/README.md), [svg](../svg/README.md) | Text/icon API и доступные имена landing/navigation |
| [localization](../localization/README.md): useFormat в timeline | Provider locale/timeZone и labels; календарная валидация span остаётся в layout (LAYOUT-004) |

Приоритет — GraphLayout prototype IDs и MatrixLayout NaN (LAYOUT-001/002), затем numeric/date contracts и modal focus. Отдельно согласуется LandingSection type → interface (LAYOUT-005). Image/table compositions остаются зависимостями information. Исторические 124 passed от 2026-12-18 не покрывают все defects. При обновлении README tests/compiler/browser/build/generation не запускались.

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

At the time of consolidation, `wbd/component/template/wbd-landing-page` (weoracle.online) rendered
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
  every block declares the canonical `@layer html, typography, svg, mathml, layout, theme, localization;`. So the skin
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

## Аудит домена — 2026-12-18

Срез: HEAD **cefbf7cf3482**, embedded Git repository [Godmy/stylist-svelte-layout](https://github.com/Godmy/stylist-svelte-layout). Это домен общей компоновки, поверхностей, landing-композиций и аналитических framework layouts; также он предоставляет общие behavior/slot-контракты другим доменам. Исторические разделы выше описывают консолидацию, а не текущий полный список потребителей. [Таблица замечаний](../../../.docs/backlog/layout.md).

### Состав и адреса

291 файл, включая README, LICENSE и Git-указатель. Из них **180 production TS/Svelte**, **41 story**, **4 тестовых файла**, **63 generated aggregators**. Агрегаторы в этом аудите не редактировались. Собственных data-сущностей нет.

| Кластер / joint | Состав                                                                                                                                  |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| const           | 22 token-массива в array, 2 map, 1 value                                                                                                |
| type            | 25 alias, 10 object, 1 preset, 3 record: оси/ориентация/размеры, framework blocks, links, timeline items, scale items, landing sections |
| interface       | 11 behavior, 5 slot, 36 recipe; recipes используют ComputeIntersectAll из theme                                                         |
| function        | 7 чистых алгоритмов: radial points/polygon, matrix rows, canvas areas, graph levels, scale summary, timeline span                       |
| class/manager   | ObjectManagerBackground, ClassNamesManager, ObjectManagerGesture, GridManager                                                           |
| component       | 36 компонентов, 17 соседних state.svelte.ts; 36 story-контрактов и 5 custom story renders                                               |
| test/unit       | framework-layout, style-layer; последний читает компоненты как raw source и требует переноса в render                                   |
| test/render     | framework-layout, hero-banner                                                                                                           |

| Joint компонентов | Семейства                                                                                                                                                                                                                                                                    |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| atom (6)          | aspect-ratio, background, border, container, divider, stack                                                                                                                                                                                                                  |
| molecule (10)     | centered-layout, container-query, feature-items, framework-block, grid, nav-bar, overlay-layout, section-heading, split-layout, step-list                                                                                                                                    |
| organism (17)     | canvas-layout, cards-layout, cards-section, comparison-section, definition-section, flow-layout, graph-layout, hero-banner, hero-section, matrix-layout, pyramid-layout, radial-layout, result-section, scale-layout, site-navigation-drawer, steps-section, timeline-layout |
| template (2)      | landing-template, page-shell                                                                                                                                                                                                                                                 |
| page (1)          | landing                                                                                                                                                                                                                                                                      |

Основные состояния отвечают за сборку DOM rest props и CSS, размеры/позиции, graph transitions, timeline lanes, раскрытие landing-навигации и прокрутку HeroBanner. Чистые функции отделены от состояния. Story-контракты присутствуют у всех 36 компонентов; custom renders показывают snippet/interactive-сценарии.

### Межрепозиторные зависимости

Git-границы определяются .gitmodules владельца, а не именем домена. html, design-token и localization принадлежат **stylist-svelte-design-system**; theme, typography и svg — отдельные embedded repositories; image и table принадлежат **stylist-svelte-information**.

| Репозиторий / домен                         | Production-зависимость                                                                     | Что перепроверять при изменении                     |
| ------------------------------------------- | ------------------------------------------------------------------------------------------ | --------------------------------------------------- |
| stylist-svelte-design-system / html         | Native wrappers; в stories ContractStory, в tests HTML_LAYER_ORDER                         | DOM attributes, snippets, canonical CSS layer order |
| stylist-svelte-design-system / design-token | Размеры, spacing, color-tone, duration/easing; controls в stories                          | Типы ключей, CSS variables, значения шкал           |
| stylist-svelte-design-system / localization | useFormat в timeline-layout state                                                          | Date labels и locale-контекст                       |
| stylist-svelte-theme / theme                | ComputeIntersectAll для 36 recipes, slots children/theme/border; ThemeModeToggle в nav-bar | DSIAP, тема, глобальные CSS variables               |
| stylist-svelte-typography / typography      | Link, Heading, Text, Paragraph; SlotTypography                                             | Текстовые контракты, CSS cascade и наследование     |
| stylist-svelte-svg / svg                    | Icon                                                                                       | Иконки и доступные имена                            |
| stylist-svelte-information / image, table   | Image, Card, DividerHeadingImageText, ComparisonTable и comparison-типы                    | Медиа и landing/comparison-композиции               |
| Внешние пакеты / инфраструктура             | svelte, svelte/elements; Vitest, Testing Library в tests; aliases и runner umbrella        | Разрешение адресов, runes compiler, DOM environment |

Обратные зависимости: **384 production-файла в 13 Git-репозиториях** внутри modules и src. Подсчёт по AST import declarations, включая package alias stylist-svelte/layout; свои файлы, tests и stories исключены. Колонки type/value считают объявления import; это не число импортированных имён. Строковые упоминания, generated re-exports и приложения вне этого checkout не входят.

| Git-владелец (путь)            | Файлов | Type imports | Value imports |
| ------------------------------ | -----: | -----------: | ------------: |
| modules/science                |    110 |           38 |            82 |
| modules/interaction            |     83 |          123 |            40 |
| modules/information            |     65 |           35 |            38 |
| modules/sandbox                |     27 |            7 |            38 |
| modules/architecture           |     25 |           19 |             9 |
| modules/customer               |     23 |           20 |            14 |
| modules/global                 |     16 |           18 |             3 |
| modules/management             |     13 |           12 |             2 |
| modules/business/cool-air      |      8 |            6 |             7 |
| modules/global/geo             |      7 |            5 |             2 |
| modules/prototype/presentation |      3 |            2 |             1 |
| modules/business/wbd           |      3 |            2 |             3 |
| modules/sandbox/tools          |      1 |            0 |             1 |

Самые частые адреса: ClassNamesManager — 109 declarations, BehaviorSizable и BehaviorFocusable — по 35, SlotDimensionable — 33, BehaviorClickable — 27, MatrixLayout — 21. Таким образом, рефакторинг общих контрактов влияет на существенно большее число доменов, чем изменение landing-page. Исходящие связи в information/typography и обратные импорты из них сами по себе не доказывают cycle модулей; полный cycle analysis не выполнялся.

### Потоки данных

```mermaid
flowchart LR
  Tokens[design-token] --> Contracts[layout types and contracts]
  Theme[theme DSIAP and slots] --> Recipes[layout recipes]
  Contracts --> Recipes
  Recipes --> State[state and managers]
  Inputs[blocks / links / items / dates] --> Algorithms[pure layout algorithms]
  Algorithms --> State
  State --> Components[layout components]
  HTML[html wrappers] --> Components
  Other[typography / svg / image / table] --> Components
  Components --> Pages[Landing / framework consumers]
  Components --> Tests[stories and render tests]
```

На диаграмме показан нормальный поток. Обратная связь LandingSection type → семь interface/recipe перечислена отдельно как нарушение ADR-005 в LAYOUT-005.

### Чек-лист проверки

- [x] Установлены Git-граница, состав по кластерам/joints и публичные семейства.
- [x] Прочитаны implementation, state, story и тестовые сценарии; проверены направления зависимостей.
- [x] Учтены исходящие production/story/test связи и обратные потребители с Git-владельцами.
- [x] Проверены разрешения статических $stylist imports: совместно с typography 728 адресов, отсутствующих целей нет.
- [x] Выполнен yarn test:unit modules/design-system/layout/test: **4 файла, 124 теста passed**.
- [x] В памяти скомпилированы 41 Svelte-файл и 17 state-файлов в client/server режиме: предупреждений нет. Это не полный type-check.
- [x] Точечные probes: graph prototype IDs, NaN matrix/scale, несуществующая календарная дата, Border prototype keys. Ошибки записаны в backlog.
- [ ] Исправить подтверждённые замечания и добавить regression-сценарии; сейчас исходники не менялись.
- [ ] Согласовать числовые/календарные контракты, canvas validation и responsive cols.
- [ ] Проверить drawer клавиатурой/скринридером и responsive layout в настоящем браузере; compiler/jsdom не проверяют визуальную геометрию и фокус браузера полностью.
- [ ] После исправлений выполнить общий type-check/build и проверки затронутых потребителей. В этом аудите они не запускались; публикация и regenerated exports не выполнялись.
