<script lang="ts">
	import Icon from '$stylist/svg/component/atom/icon/index.svelte';
	import type { RecipeHeroBanner } from '$stylist/layout/interface/recipe/hero-banner';
	import createHeroBannerState from '$stylist/layout/component/organism/hero-banner/state.svelte';
	let props: RecipeHeroBanner = $props();
	const state = createHeroBannerState(() => props);
</script>

<section
	class="layout-hero-banner"
	style:height={state.height}
	aria-label={state.label}
	data-nav-section={state.navigationSection}
>
	{#if state.heading}
		<h1 class="layout-hero-banner__hidden">{state.heading}</h1>
	{/if}
	{#if state.description}<p class="layout-hero-banner__hidden">{state.description}</p>{/if}
	<!-- svelte-ignore a11y_no_noninteractive_tabindex (Scrollable region needs keyboard access.) -->
	<div
		bind:this={state.pan}
		class="layout-hero-banner__pan"
		role="region"
		aria-label={state.panLabel}
		tabindex="0"
		onscroll={state.updateDirections}
	>
		<div
			class="layout-hero-banner__canvas"
			style:aspect-ratio={`${state.image.width} / ${state.image.height}`}
		>
			<img
				class="layout-hero-banner__image"
				src={state.image.src}
				alt={state.image.alt}
				width={state.image.width}
				height={state.image.height}
				draggable={false}
				fetchpriority={state.priority ? 'high' : 'auto'}
				loading={state.priority ? 'eager' : 'lazy'}
				onload={state.updateDirections}
			/>
			{#if state.overlay}<div class="layout-hero-banner__overlay">
					{@render state.overlay()}
				</div>{/if}
		</div>
	</div>
	<div class="layout-hero-banner__directions">
		{#if state.canPanLeft}
			<button
				class="layout-hero-banner__direction layout-hero-banner__direction--horizontal layout-hero-banner__direction--left"
				type="button"
				aria-label={state.leftLabel}
				onclick={() => state.shift(-1)}
			>
				<Icon
					name="chevron-left"
					size={24}
					color="var(--color-secondary-400, #e9b54a)"
					aria-hidden="true"
				/>
			</button>
		{/if}
		{#if state.canPanRight}
			<button
				class="layout-hero-banner__direction layout-hero-banner__direction--horizontal layout-hero-banner__direction--right"
				type="button"
				aria-label={state.rightLabel}
				onclick={() => state.shift(1)}
			>
				<Icon
					name="chevron-right"
					size={24}
					color="var(--color-secondary-400, #e9b54a)"
					aria-hidden="true"
				/>
			</button>
		{/if}
	</div>
	{#if state.showDown}
		<a
			class="layout-hero-banner__direction layout-hero-banner__direction--down layout-hero-banner__next"
			href={state.nextHref}
			aria-label={state.nextLabel}
		>
			<Icon
				name="chevron-down"
				size={24}
				color="var(--color-secondary-400, #e9b54a)"
				aria-hidden="true"
			/>
		</a>
	{/if}
</section>

<style>
	@layer html, typography, svg, mathml, layout, theme, localization;
	@layer layout {
		:global {
			:where(.layout-hero-banner) {
				position: relative;
				min-width: 0;
			}
			:where(.layout-hero-banner__pan) {
				container-type: inline-size;
				width: 100%;
				min-width: 0;
				height: 100%;
				overflow-x: auto;
				overflow-y: hidden;
				scrollbar-width: none;
				overscroll-behavior-x: none;
			}
			:where(.layout-hero-banner__pan)::-webkit-scrollbar {
				display: none;
			}
			:where(.layout-hero-banner__pan:focus-visible) {
				outline: 2px solid var(--color-secondary-400, #e9b54a);
				outline-offset: -2px;
			}
			/* The photo can pan while its overlay stays within the visible banner width. */
			:where(.layout-hero-banner__canvas) {
				position: relative;
				height: 100%;
				margin-inline: auto;
			}
			:where(.layout-hero-banner__image) {
				position: absolute;
				inset: 0;
				display: block;
				width: 100%;
				max-width: none;
				height: 100%;
			}
			:where(.layout-hero-banner__overlay) {
				position: sticky;
				left: 0;
				width: min(100%, 100cqw);
				height: 100%;
				container-type: inline-size;
				pointer-events: none;
			}

			:where(.layout-hero-banner__hidden) {
				position: absolute;
				width: 1px;
				height: 1px;
				padding: 0;
				margin: -1px;
				overflow: hidden;
				clip-path: inset(50%);
				white-space: nowrap;
				border: 0;
			}

			:where(.layout-hero-banner__directions) {
				position: absolute;
				right: 1rem;
				bottom: 1rem;
				display: grid;
				/* Fixed slots keep the remaining controls still when an edge arrow disappears. */
				grid-template-columns: repeat(3, 2.75rem);
				gap: 0.5rem;
				pointer-events: none;
			}
			:where(.layout-hero-banner__direction) {
				display: grid;
				place-items: center;
				width: 2.75rem;
				height: 2.75rem;
				padding: 0;
				border: 1px solid color-mix(in srgb, var(--color-secondary-400, #e9b54a) 35%, transparent);
				border-radius: 50%;
				background: color-mix(in srgb, var(--color-background-primary, #000b20) 85%, transparent);
				color: var(--color-secondary-400, #e9b54a);
				cursor: pointer;
				pointer-events: auto;
			}
			:where(.layout-hero-banner__direction:hover) {
				background: var(--color-background-secondary, #051630);
				border-color: var(--color-secondary-400, #e9b54a);
			}
			:where(.layout-hero-banner__direction--horizontal) {
				display: grid;
			}
			:where(.layout-hero-banner__next) {
				position: absolute;
				z-index: 1;
				left: 50%;
				bottom: -1.375rem;
				transform: translateX(-50%);
			}
			:where(.layout-hero-banner__direction--left) {
				grid-column: 1;
				grid-row: 1;
			}
			:where(.layout-hero-banner__direction--down) {
				grid-column: 2;
				grid-row: 1;
			}
			:where(.layout-hero-banner__direction--right) {
				grid-column: 3;
				grid-row: 1;
			}
			:where(.layout-hero-banner__direction--down svg) {
				animation: layout-hero-banner-nudge-down 1.8s ease-in-out infinite;
			}
			:where(.layout-hero-banner__direction--left svg) {
				animation: layout-hero-banner-nudge-left 1.8s ease-in-out infinite;
			}
			:where(.layout-hero-banner__direction--right svg) {
				animation: layout-hero-banner-nudge-right 1.8s ease-in-out infinite;
			}
			@keyframes layout-hero-banner-nudge-down {
				0%,
				100% {
					transform: translateY(-2px);
				}
				50% {
					transform: translateY(3px);
				}
			}
			@keyframes layout-hero-banner-nudge-left {
				0%,
				100% {
					transform: translateX(2px);
				}
				50% {
					transform: translateX(-3px);
				}
			}
			@keyframes layout-hero-banner-nudge-right {
				0%,
				100% {
					transform: translateX(-2px);
				}
				50% {
					transform: translateX(3px);
				}
			}
			@media (prefers-reduced-motion: reduce) {
				:where(.layout-hero-banner__direction svg) {
					animation: none;
				}
			}
		}
	}
</style>
