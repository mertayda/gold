<script lang="ts">
	import { onMount } from "svelte";

	// Products
	const products = [
		{
			name: "Ay Işığı Yüzük",
			price: "₺8.500",
			image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80",
		},
		{
			name: "Zarif Kolye",
			price: "₺5.850",
			image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80",
		},
		{
			name: "Sonsuzluk Bilezik",
			price: "₺12.500",
			image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80",
		},
	];

	// Categories
	const categories = [
		{
			name: "Yüzükler",
			image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80",
		},
		{
			name: "Kolyeler",
			image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80",
		},
		{
			name: "Bilezikler",
			image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=600&q=80",
		},
		{
			name: "Küpeler",
			image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80",
		},
	];

	// Testimonials
	const testimonials = [
		{
			text: "İşçilik olağanüstü. Her parça zarafet ve hassasiyet hikayesi anlatıyor.",
			author: "Elif M.",
			title: "Koleksiyoner",
			avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80",
		},
		{
			text: "Bu kadar rafine gümüş işçiliği hiç görmedim. Gerçek bir miras kalitesi.",
			author: "Ahmet H.",
			title: "Sanat Küratörü",
			avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
		},
		{
			text: "Danışmanlıktan teslimata kadar deneyim, takıların kendisi kadar lükstü.",
			author: "Selin R.",
			title: "Moda Tasarımcısı",
			avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80",
		},
	];

	// Stats
	const stats = [
		{ value: "35", label: "Yıllık Deneyim" },
		{ value: "7K+", label: "Üretilen Parça" },
		{ value: "42", label: "Ülkede Müşteri" },
	];

	let email = "";

	const handleNewsletter = () => {
		alert("Bültenimize kaydoldunuz!");
		email = "";
	};

	onMount(() => {
		// Fade in animations
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						entry.target.classList.add("visible");
					}
				});
			},
			{ threshold: 0.1 },
		);

		document
			.querySelectorAll(".fade-in, .slide-up")
			.forEach((el) => observer.observe(el));
	});
</script>

<svelte:head>
	<title>UĞUR SILVER — El Yapımı Gümüş Takı</title>
	<meta
		name="description"
		content="El yapımı gümüş takıların en seçkin örneklerini keşfedin. Her parça usta zanaatkarlar tarafından titizlikle üretilmiştir."
	/>
</svelte:head>

<!-- Hero -->
<section class="hero">
	<div class="hero-bg"></div>
	<div class="hero-content">
		<p class="hero-eyebrow fade-in">1989'dan Beri</p>
		<h1 class="hero-title slide-up">
			Gümüşün Sanata<br />
			Dönüştüğü Yer
		</h1>
		<p class="hero-subtitle slide-up">
			Zaman ötesi zarafeti modern tasarımla harmanlayan, titizlikle el
			yapımı koleksiyonumuzu keşfedin.
		</p>
		<div class="hero-ctas slide-up">
			<a href="#collection" class="btn-primary">Koleksiyonu Keşfet</a>
			<a href="#about" class="btn-secondary">Hikayemiz</a>
		</div>
	</div>
	<div class="hero-scroll">
		<svg
			width="24"
			height="24"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="1.5"
		>
			<path
				d="M12 5v14M5 12l7 7 7-7"
				stroke-linecap="round"
				stroke-linejoin="round"
			/>
		</svg>
	</div>
</section>

<!-- Featured Collection -->
<section id="collection" class="section">
	<div class="section-container">
		<div class="section-header">
			<p class="section-eyebrow">Öne Çıkan Parçalar</p>
			<h2 class="section-title">İmza Koleksiyon</h2>
			<p class="section-subtitle">
				Atölyemizden özenle seçilmiş başyapıtlar, her biri gümüş
				zanaatının zirvesini temsil ediyor
			</p>
		</div>
		<div class="product-grid">
			{#each products as product}
				<div class="product-card group">
					<div class="product-image">
						<img
							src={product.image}
							alt={product.name}
							loading="lazy"
						/>
						<div class="product-overlay">
							<span class="product-view">İncele</span>
						</div>
					</div>
					<div class="product-info">
						<h3 class="product-name">{product.name}</h3>
						<p class="product-price">{product.price}</p>
						<div class="product-action">
							<span>Detayları Gör</span>
							<svg
								width="16"
								height="16"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
							>
								<path
									d="M5 12h14M12 5l7 7-7 7"
									stroke-linecap="round"
									stroke-linejoin="round"
								/>
							</svg>
						</div>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Categories -->
<section
	class="section"
	style="background: linear-gradient(to bottom, rgba(26,26,31,0.5), transparent);"
>
	<div class="section-container">
		<div class="section-header">
			<p class="section-eyebrow">Kategoriler</p>
			<h2 class="section-title">Kategoriye Göre Alışveriş</h2>
		</div>
		<div class="category-grid">
			{#each categories as category}
				<div class="category-card group">
					<img
						src={category.image}
						alt={category.name}
						loading="lazy"
					/>
					<div class="category-overlay">
						<h3 class="category-name">{category.name}</h3>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- About -->
<section id="about" class="section about-section">
	<div class="section-container">
		<div class="about-grid">
			<div class="about-image">
				<img
					src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=800&q=80"
					alt="Usta zanaatkar"
				/>
			</div>
			<div class="about-content">
				<p class="section-eyebrow">Mirasımız</p>
				<h2 class="section-title" style="text-align: left;">
					Üç Nesil Gümüş Ustalığı
				</h2>
				<p>
					1989'dan bu yana, dünya çapında seçkin koleksiyonculara
					hitap eden el yapımı gümüş takılar üretiyoruz. Atölyemiz,
					geleneksel teknikleri çağdaş tasarımla harmanlıyor.
				</p>
				<p>
					Her parça, nesiller boyu aktarılan zanatın canlı bir
					kanıtıdır—zaman ötesi güzellik yaratan bir sanat ve
					hassasiyet mirası.
				</p>
				<div class="about-stats">
					{#each stats as stat}
						<div class="stat">
							<span class="stat-value">{stat.value}</span>
							<span class="stat-label">{stat.label}</span>
						</div>
					{/each}
				</div>
			</div>
		</div>
	</div>
</section>

<!-- Testimonials Marquee -->
<section class="testimonials-section">
	<div class="section-container">
		<div class="section-header">
			<p class="section-eyebrow">Referanslar</p>
			<h2 class="section-title">Müşteri Yorumları</h2>
		</div>
	</div>
	<div class="marquee-wrapper">
		<div class="marquee-track">
			{#each [...testimonials, ...testimonials] as testimonial}
				<div class="testimonial-card">
					<p class="testimonial-quote">"</p>
					<p class="testimonial-text">{testimonial.text}</p>
					<div class="testimonial-author">
						<img
							class="testimonial-avatar"
							src={testimonial.avatar}
							alt={testimonial.author}
						/>
						<div>
							<p class="testimonial-name">{testimonial.author}</p>
							<p class="testimonial-title">{testimonial.title}</p>
						</div>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Newsletter -->
<section id="contact" class="newsletter">
	<div class="newsletter-container">
		<p class="section-eyebrow">Bülten</p>
		<h2 class="section-title">Dünyamıza Katılın</h2>
		<p class="section-subtitle">
			Yeni koleksiyonlar, özel teklifler ve zanaatımızın perde arkası
			hikayeleri için abone olun.
		</p>
		<form
			class="newsletter-form"
			on:submit|preventDefault={handleNewsletter}
		>
			<input
				type="email"
				bind:value={email}
				placeholder="E-posta adresiniz"
				class="newsletter-input"
				required
			/>
			<button type="submit" class="btn-primary">Abone Ol</button>
		</form>
	</div>
</section>

<!-- Footer -->
<footer class="footer">
	<div class="footer-container">
		<div class="footer-grid">
			<div>
				<p class="footer-brand">UĞUR SILVER</p>
				<p class="footer-text">
					1989'dan bu yana el yapımı gümüş takılar. Her parça gelenek,
					sanat ve kalıcı zarafetin hikayesini anlatır.
				</p>
			</div>
			<div>
				<p class="footer-title">Koleksiyonlar</p>
				<nav class="footer-links">
					<a href="#collection">Yüzükler</a>
					<a href="#collection">Kolyeler</a>
					<a href="#collection">Bilezikler</a>
					<a href="#collection">Küpeler</a>
				</nav>
			</div>
			<div>
				<p class="footer-title">Şirket</p>
				<nav class="footer-links">
					<a href="#about">Hikayemiz</a>
					<a href="#contact">İletişim</a>
					<a href="#collection">Atölye Ziyareti</a>
					<a href="#contact">Kariyer</a>
				</nav>
			</div>
			<div>
				<p class="footer-title">İletişim</p>
				<nav class="footer-links">
					<a href="mailto:info@ugursilver.com">info@ugursilver.com</a>
					<a href="tel:+902125550189">+90 (212) 555 01 89</a>
					<a href="#contact">İstanbul, Türkiye</a>
				</nav>
			</div>
		</div>
		<div class="footer-bottom">
			<p class="footer-copyright">
				© 2024 UĞUR SILVER. Tüm hakları saklıdır.
			</p>
			<div class="footer-social">
				<a
					href="https://instagram.com"
					aria-label="Instagram"
					target="_blank"
					rel="noopener"
				>
					<svg
						width="18"
						height="18"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.5"
					>
						<rect x="2" y="2" width="20" height="20" rx="5" />
						<circle cx="12" cy="12" r="4" />
						<circle cx="18" cy="6" r="1" fill="currentColor" />
					</svg>
				</a>
				<a
					href="https://pinterest.com"
					aria-label="Pinterest"
					target="_blank"
					rel="noopener"
				>
					<svg
						width="18"
						height="18"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.5"
					>
						<circle cx="12" cy="12" r="10" />
						<path
							d="M8 12c0-2.5 2-4 4-4s4 1.5 4 4-2 6-4 6c-1 0-2-.5-2-1l1-4"
						/>
					</svg>
				</a>
				<a
					href="https://facebook.com"
					aria-label="Facebook"
					target="_blank"
					rel="noopener"
				>
					<svg
						width="18"
						height="18"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.5"
					>
						<path
							d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"
						/>
					</svg>
				</a>
			</div>
		</div>
	</div>
</footer>
