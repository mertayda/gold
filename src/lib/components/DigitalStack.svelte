<script lang="ts">
	type DigitalFeature = {
		title: string;
		copy: string;
		tag?: string;
	};

	export let features: DigitalFeature[] = [];
</script>

<div class="digital-stack">
	{#each features as feature}
		<div class="digital-card">
			{#if feature.tag}
				<p class="digital-tag">{feature.tag}</p>
			{/if}
			<h3>{feature.title}</h3>
			<p>{feature.copy}</p>
		</div>
	{/each}
</div>
