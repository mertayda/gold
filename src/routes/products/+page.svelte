<script lang="ts">
    // Ürün kataloğu
    const products = [
        {
            slug: "luna-crescent-ring",
            name: "Ay Hilali Yüzük",
            category: "Yüzükler",
            price: "₺8.500",
            image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80",
            description: "Ay taşı aksan ile el yapımı saf gümüş",
        },
        {
            slug: "serpentine-cuff",
            name: "Yılan Bilezik",
            category: "Bilezikler",
            price: "₺12.500",
            image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80",
            description: "Detaylı pul deseniyle oksitlenmiş gümüş",
        },
        {
            slug: "celestial-pendant",
            name: "Yıldız Kolye",
            category: "Kolyeler",
            price: "₺5.850",
            image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80",
            description: "Yıldız süslemeli zarif zincir kolye",
        },
        {
            slug: "moonlit-band",
            name: "Ay Işığı Bant",
            category: "Yüzükler",
            price: "₺5.250",
            image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80",
            description: "Fırçalanmış yüzeyli minimalist gümüş bant",
        },
        {
            slug: "cascade-earrings",
            name: "Şelale Küpeler",
            category: "Küpeler",
            price: "₺4.350",
            image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
            description: "Dövme dokulu sarkık damla küpeler",
        },
        {
            slug: "eternal-twist-ring",
            name: "Sonsuz Burgu Yüzük",
            category: "Yüzükler",
            price: "₺6.300",
            image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&q=80",
            description: "Birliği simgeleyen iç içe geçmiş gümüş bantlar",
        },
        {
            slug: "aurora-chain",
            name: "Şafak Zinciri",
            category: "Kolyeler",
            price: "₺9.600",
            image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
            description: "Pandantifli katmanlı zincir kolye",
        },
        {
            slug: "whisper-bangle",
            name: "Fısıltı Bilezik",
            category: "Bilezikler",
            price: "₺7.950",
            image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=80",
            description: "Ultra ince saf gümüş bilezik",
        },
        {
            slug: "stardust-studs",
            name: "Yıldız Tozu Küpeler",
            category: "Küpeler",
            price: "₺2.850",
            image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80",
            description: "Kristal aksan lı şirin küpeler",
        },
    ];

    const categories = [
        "Tümü",
        "Yüzükler",
        "Kolyeler",
        "Bilezikler",
        "Küpeler",
    ];
    let activeCategory = "Tümü";

    $: filteredProducts =
        activeCategory === "Tümü"
            ? products
            : products.filter((p) => p.category === activeCategory);
</script>

<svelte:head>
    <title>Ürünler — UĞUR SILVER</title>
    <meta
        name="description"
        content="El yapımı gümüş takı koleksiyonumuzu keşfedin. Usta zanaatkarlarımız tarafından üretilen yüzükler, kolyeler, bilezikler ve küpeler."
    />
</svelte:head>

<main class="products-page">
    <!-- Sayfa Başlığı -->
    <section class="page-header">
        <div class="section-container">
            <p class="section-eyebrow">Tümünü Görüntüle</p>
            <h1 class="section-title">Koleksiyonumuz</h1>
            <p class="section-subtitle">
                Her biri zanaatkar ustalığının bir göstergesi olan el yapımı
                gümüş takı koleksiyonumuzu keşfedin
            </p>
        </div>
    </section>

    <!-- Filtre Çubuğu -->
    <section class="filter-section">
        <div class="section-container">
            <div class="filter-bar">
                {#each categories as category}
                    <button
                        class="filter-btn"
                        class:active={activeCategory === category}
                        on:click={() => (activeCategory = category)}
                    >
                        {category}
                    </button>
                {/each}
            </div>
        </div>
    </section>

    <!-- Ürün Izgarası -->
    <section class="section">
        <div class="section-container">
            <div class="product-grid">
                {#each filteredProducts as product}
                    <a
                        href="/products/{product.slug}"
                        class="product-card group"
                    >
                        <div class="product-image">
                            <img
                                src={product.image}
                                alt={product.name}
                                loading="lazy"
                            />
                        </div>
                        <div class="product-info">
                            <p class="product-category">{product.category}</p>
                            <h3 class="product-name">{product.name}</h3>
                            <p class="product-description">
                                {product.description}
                            </p>
                            <p class="product-price">{product.price}</p>
                            <div class="product-action">
                                <span>Detayları Görüntüle</span>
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
                    </a>
                {/each}
            </div>
        </div>
    </section>
</main>

<style>
    .products-page {
        padding-top: 100px;
        min-height: 100vh;
    }

    .page-header {
        padding: 4rem 1.5rem;
        text-align: center;
        background: linear-gradient(
            to bottom,
            rgba(26, 26, 31, 0.5),
            transparent
        );
    }

    .filter-section {
        padding: 0 1.5rem 2rem;
    }

    .filter-bar {
        display: flex;
        flex-wrap: wrap;
        gap: 0.75rem;
        justify-content: center;
    }

    .filter-btn {
        padding: 0.75rem 1.5rem;
        border-radius: 9999px;
        font-size: 0.75rem;
        text-transform: uppercase;
        letter-spacing: 0.15em;
        background: transparent;
        border: 1px solid rgba(229, 228, 226, 0.2);
        color: rgba(229, 228, 226, 0.7);
        cursor: pointer;
        transition: all 0.3s ease;
    }

    .filter-btn:hover {
        border-color: rgba(229, 228, 226, 0.5);
        color: #e5e4e2;
    }

    .filter-btn.active {
        background: #d4af37;
        border-color: #d4af37;
        color: #0a0a0c;
    }

    .product-description {
        font-size: 0.875rem;
        color: rgba(229, 228, 226, 0.6);
        margin-bottom: 0.5rem;
        line-height: 1.5;
    }
</style>
