<script lang="ts">
	import "../app.css";

	const links = [
		{ href: "/", label: "Ana Sayfa" },
		{ href: "/products", label: "Ürünler" },
		{ href: "/about", label: "Hakkımızda" },
		{ href: "/craftsmanship", label: "Ustalık" },
		{ href: "/contact", label: "İletişim" },
	];

	let menuOpen = false;

	const closeMenu = () => {
		menuOpen = false;
	};
</script>

<header class="site-nav">
	<div class="nav-inner">
		<a class="nav-logo" href="/" on:click={closeMenu}> UĞUR SILVER </a>
		<button
			class="nav-toggle"
			type="button"
			aria-label="Toggle menu"
			aria-expanded={menuOpen}
			on:click={() => (menuOpen = !menuOpen)}
		>
			<svg
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="1.5"
			>
				{#if menuOpen}
					<path
						d="M6 6L18 18M18 6L6 18"
						stroke-linecap="round"
						stroke-linejoin="round"
					/>
				{:else}
					<path
						d="M4 7h16M4 12h16M4 17h16"
						stroke-linecap="round"
						stroke-linejoin="round"
					/>
				{/if}
			</svg>
		</button>
		<nav class="nav-links">
			{#each links as link}
				<a class="nav-link" href={link.href}>{link.label}</a>
			{/each}
			<a class="nav-cta" href="#contact">Randevu Al</a>
		</nav>
	</div>
	{#if menuOpen}
		<div class="mobile-nav">
			<nav>
				{#each links as link}
					<a href={link.href} on:click={closeMenu}>{link.label}</a>
				{/each}
				<a class="mobile-cta" href="#contact" on:click={closeMenu}
					>Randevu Al</a
				>
			</nav>
		</div>
	{/if}
</header>

<slot />
