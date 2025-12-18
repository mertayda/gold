<script lang="ts">
    import { page } from "$app/stores";

    // Ürün kataloğu
    const allProducts = [
        {
            slug: "luna-crescent-ring",
            name: "Ay Hilali Yüzük",
            category: "Yüzükler",
            price: "₺8.500",
            description:
                "Hilal ayın göksel güzelliğinden ilham alan bu yüzük, el dövme saf gümüşten zarif kavisli bir banda sahiptir. Kalbinde, ethereal bir parlaklıkla ışığı yakalayan doğal bir ay taşı bulunur.",
            material: "925 Ayar Gümüş, Doğal Ay Taşı",
            weight: "8.5 gram",
            sizes: ["5", "6", "7", "8", "9"],
            images: [
                "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80",
            ],
        },
        {
            slug: "serpentine-cuff",
            name: "Yılan Bilezik",
            category: "Bilezikler",
            price: "₺12.500",
            description:
                "Antik yılan motiflerini anımsatan detaylı pul deseni ile cesur bir parça. Oksitlenmiş yüzey derinlik ve dramatizm katarken, ayarlanabilir tasarım mükemmel bir uyum sağlar.",
            material: "925 Ayar Gümüş, Oksitlenmiş Yüzey",
            weight: "45 gram",
            sizes: ["Ayarlanabilir"],
            images: [
                "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=80",
            ],
        },
        {
            slug: "celestial-pendant",
            name: "Yıldız Kolye",
            category: "Kolyeler",
            price: "₺5.850",
            description:
                "Zarif bir zincir, küçük yıldız motifleriyle süslenmiş el yapımı bir pandantif taşır. Katmanlama veya tek başına takmak için mükemmel, bu parça yıldızlı bir gökyüzünün harikasını yakalar.",
            material: "925 Ayar Gümüş",
            weight: "12 gram",
            sizes: ["45cm Zincir", "50cm Zincir", "60cm Zincir"],
            images: [
                "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
            ],
        },
    ];

    $: slug = $page.params.slug;
    $: product = allProducts.find((p) => p.slug === slug);
    $: currentImage = product?.images[0] || "";

    function selectImage(img: string) {
        currentImage = img;
    }

    // İlgili ürünler
    $: relatedProducts = allProducts.filter((p) => p.slug !== slug).slice(0, 2);
</script>

<svelte:head>
    <title>{product?.name || "Ürün"} — UĞUR SILVER</title>
    <meta
        name="description"
        content={product?.description?.slice(0, 160) || "El yapımı gümüş takı"}
    />
</svelte:head>

<main class="product-detail-page">
    {#if product}
        <!-- Ürün Bölümü -->
        <section class="product-section">
            <div class="section-container">
                <div class="product-layout">
                    <!-- Görseller -->
                    <div class="product-gallery">
                        <div class="main-image">
                            <img src={currentImage} alt={product.name} />
                        </div>
                        <div class="thumbnail-row">
                            {#each product.images as img}
                                <button
                                    class="thumbnail"
                                    class:active={currentImage === img}
                                    on:click={() => selectImage(img)}
                                >
                                    <img src={img} alt={product.name} />
                                </button>
                            {/each}
                        </div>
                    </div>

                    <!-- Bilgiler -->
                    <div class="product-info">
                        <p class="product-category">{product.category}</p>
                        <h1 class="product-title">{product.name}</h1>
                        <p class="product-price">{product.price}</p>

                        <p class="product-description">{product.description}</p>

                        <div class="product-specs">
                            <div class="spec-row">
                                <span class="spec-label">Malzeme</span>
                                <span class="spec-value"
                                    >{product.material}</span
                                >
                            </div>
                            <div class="spec-row">
                                <span class="spec-label">Ağırlık</span>
                                <span class="spec-value">{product.weight}</span>
                            </div>
                        </div>

                        <div class="size-section">
                            <p class="size-label">Mevcut Bedenler</p>
                            <div class="size-options">
                                {#each product.sizes as size}
                                    <button class="size-btn">{size}</button>
                                {/each}
                            </div>
                        </div>

                        <div class="action-buttons">
                            <a href="/contact" class="btn-primary"
                                >Bu Parça Hakkında Bilgi Al</a
                            >
                            <button class="btn-secondary"
                                >İstek Listesine Ekle</button
                            >
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- İlgili Ürünler -->
        {#if relatedProducts.length > 0}
            <section class="section" style="background: rgba(26,26,31,0.3);">
                <div class="section-container">
                    <div class="section-header">
                        <p class="section-eyebrow">Beğenebileceğiniz</p>
                        <h2 class="section-title">İlgili Parçalar</h2>
                    </div>
                    <div class="related-grid">
                        {#each relatedProducts as related}
                            <a
                                href="/products/{related.slug}"
                                class="related-card"
                            >
                                <div class="related-image">
                                    <img
                                        src={related.images[0]}
                                        alt={related.name}
                                    />
                                </div>
                                <div class="related-info">
                                    <p class="related-category">
                                        {related.category}
                                    </p>
                                    <h3>{related.name}</h3>
                                    <p class="related-price">{related.price}</p>
                                </div>
                            </a>
                        {/each}
                    </div>
                </div>
            </section>
        {/if}
    {:else}
        <section class="not-found">
            <h1>Ürün Bulunamadı</h1>
            <p>Aradığınız ürün mevcut değil.</p>
            <a href="/products" class="btn-primary">Tüm Ürünleri Görüntüle</a>
        </section>
    {/if}
</main>

<style>
    .product-detail-page {
        padding-top: 100px;
    }

    .product-section {
        padding: 2rem 1.5rem 4rem;
    }

    .product-layout {
        display: grid;
        gap: 3rem;
    }

    @media (min-width: 1024px) {
        .product-layout {
            grid-template-columns: 1fr 1fr;
            gap: 4rem;
        }
    }

    .main-image {
        border-radius: 1rem;
        overflow: hidden;
        margin-bottom: 1rem;
    }

    .main-image img {
        width: 100%;
        height: 500px;
        object-fit: cover;
    }

    .thumbnail-row {
        display: flex;
        gap: 0.75rem;
    }

    .thumbnail {
        width: 80px;
        height: 80px;
        border-radius: 0.5rem;
        overflow: hidden;
        border: 2px solid transparent;
        background: none;
        padding: 0;
        cursor: pointer;
        transition: all 0.3s ease;
    }

    .thumbnail.active {
        border-color: #d4af37;
    }

    .thumbnail img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    .product-category {
        font-size: 0.75rem;
        text-transform: uppercase;
        letter-spacing: 0.15em;
        color: #d4af37;
        margin-bottom: 0.5rem;
    }

    .product-title {
        font-family: "Playfair Display", serif;
        font-size: 2.5rem;
        color: #e5e4e2;
        margin-bottom: 1rem;
    }

    .product-price {
        font-size: 1.75rem;
        color: #e5e4e2;
        font-weight: 500;
        margin-bottom: 1.5rem;
    }

    .product-description {
        color: rgba(229, 228, 226, 0.75);
        line-height: 1.8;
        margin-bottom: 2rem;
    }

    .product-specs {
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        padding: 1.5rem 0;
        margin-bottom: 1.5rem;
    }

    .spec-row {
        display: flex;
        justify-content: space-between;
        padding: 0.5rem 0;
    }

    .spec-label {
        color: rgba(229, 228, 226, 0.5);
        font-size: 0.9rem;
    }

    .spec-value {
        color: #e5e4e2;
        font-size: 0.9rem;
    }

    .size-section {
        margin-bottom: 2rem;
    }

    .size-label {
        font-size: 0.85rem;
        color: rgba(229, 228, 226, 0.6);
        margin-bottom: 0.75rem;
    }

    .size-options {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
    }

    .size-btn {
        padding: 0.75rem 1.25rem;
        border-radius: 0.5rem;
        border: 1px solid rgba(255, 255, 255, 0.15);
        background: transparent;
        color: #e5e4e2;
        font-size: 0.85rem;
        cursor: pointer;
        transition: all 0.3s ease;
    }

    .size-btn:hover {
        border-color: #d4af37;
        background: rgba(212, 175, 55, 0.1);
    }

    .action-buttons {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }

    @media (min-width: 640px) {
        .action-buttons {
            flex-direction: row;
        }
    }

    .btn-primary {
        display: inline-block;
        padding: 1rem 2rem;
        border-radius: 9999px;
        background: #d4af37;
        color: #0a0a0c;
        text-decoration: none;
        font-size: 0.85rem;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        font-weight: 500;
        text-align: center;
        border: none;
        cursor: pointer;
        transition: all 0.3s ease;
    }

    .btn-primary:hover {
        background: #e5c44a;
    }

    .btn-secondary {
        padding: 1rem 2rem;
        border-radius: 9999px;
        background: transparent;
        border: 1px solid rgba(255, 255, 255, 0.2);
        color: #e5e4e2;
        font-size: 0.85rem;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        cursor: pointer;
        transition: all 0.3s ease;
    }

    .btn-secondary:hover {
        background: rgba(255, 255, 255, 0.05);
        border-color: rgba(255, 255, 255, 0.4);
    }

    .related-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 2rem;
    }

    .related-card {
        text-decoration: none;
        border-radius: 1rem;
        overflow: hidden;
        background: rgba(255, 255, 255, 0.02);
        border: 1px solid rgba(255, 255, 255, 0.05);
        transition: all 0.3s ease;
    }

    .related-card:hover {
        transform: translateY(-4px);
        border-color: rgba(212, 175, 55, 0.2);
    }

    .related-image img {
        width: 100%;
        height: 250px;
        object-fit: cover;
    }

    .related-info {
        padding: 1.5rem;
    }

    .related-category {
        font-size: 0.7rem;
        text-transform: uppercase;
        letter-spacing: 0.15em;
        color: #d4af37;
        margin-bottom: 0.25rem;
    }

    .related-info h3 {
        font-family: "Playfair Display", serif;
        font-size: 1.25rem;
        color: #e5e4e2;
        margin-bottom: 0.5rem;
    }

    .related-price {
        color: rgba(229, 228, 226, 0.7);
    }

    .not-found {
        min-height: 60vh;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        padding: 2rem;
    }

    .not-found h1 {
        font-family: "Playfair Display", serif;
        font-size: 2rem;
        color: #e5e4e2;
        margin-bottom: 1rem;
    }

    .not-found p {
        color: rgba(229, 228, 226, 0.6);
        margin-bottom: 2rem;
    }
</style>
