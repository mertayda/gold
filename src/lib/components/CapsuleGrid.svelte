<script lang="ts">
	import type { Capsule } from "$lib/data/capsules";

	export let items: Capsule[] = [];
</script>

<div class="capsule-grid">
	{#each items as product}
		<div class="capsule-card group">
			<div class="relative h-64 mb-6 overflow-hidden rounded-2xl">
				<img
					src={product.image}
					alt={product.name}
					class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
				/>
				<div
					class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"
				></div>
				<div class="absolute top-4 left-4">
					<span
						class="px-3 py-1 text-[0.65rem] uppercase tracking-[0.2em] bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-white"
					>
						{product.tag}
					</span>
				</div>
			</div>

			<div class="flex flex-col gap-2 mb-4">
				<span class="text-xs uppercase tracking-[0.2em] text-white/40"
					>{product.family}</span
				>
				<h3
					class="text-2xl font-serif font-light text-white group-hover:text-brand-amber transition-colors duration-300"
				>
					{product.name}
				</h3>
			</div>

			<p class="capsule-copy mb-6">{product.copy}</p>

			<div
				class="mt-auto pt-6 border-t border-white/10 flex items-center justify-between"
			>
				<p class="capsule-price">{product.price}</p>
				<button
					class="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="16"
						height="16"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.5"
						stroke-linecap="round"
						stroke-linejoin="round"
						><line x1="12" y1="5" x2="12" y2="19"></line><line
							x1="5"
							y1="12"
							x2="19"
							y2="12"
						></line></svg
					>
				</button>
			</div>
		</div>
	{/each}
</div>
