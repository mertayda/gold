<script lang="ts">
    const process = [
        {
            step: "01",
            title: "Tasarım",
            description:
                "Her parça bir eskizle başlar. Doğadan, mimariden ve geleneksel Türk motiflerinden ilham alıyoruz.",
            image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80",
        },
        {
            step: "02",
            title: "Malzeme Seçimi",
            description:
                "Saflık, dayanıklılık ve o ayırt edici parlaklığı sağlamak için sadece en kaliteli 925 ayar gümüşü kullanıyoruz.",
            image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=600&q=80",
        },
        {
            step: "03",
            title: "El İşçiliği",
            description:
                "Dövme, lehimleme, törpüleme gibi geleneksel tekniklerle her parça saatlerce titiz çalışmayla şekillenir.",
            image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=600&q=80",
        },
        {
            step: "04",
            title: "Son Rötuşlar",
            description:
                "Parlatma, oksidasyon veya fırçalama—final işlemleri gümüşün karakterini ve parlaklığını ortaya çıkarır.",
            image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=600&q=80",
        },
    ];

    const materials = [
        {
            name: "925 Ayar Gümüş",
            description: "Dayanıklılık için bakır ile alaşımlı %92.5 saf gümüş",
        },
        {
            name: "Ay Taşı",
            description: "Doğal ışıltısıyla etik kaynaklı değerli taşlar",
        },
        {
            name: "Obsidyen",
            description: "Dramatik kontrast parçalar için volkanik cam",
        },
        {
            name: "Tatlı Su İncisi",
            description: "Benzersiz organik güzelliği için el seçimi",
        },
    ];

    const standards = [
        "Her parça 925 saflık damgası ile işaretlenir",
        "Nikel içermeyen ve hipoalerjenik malzemeler",
        "Kargolama öncesi bireysel kalite kontrolü",
        "Orijinallik sertifikası dahildir",
        "Ömür boyu işçilik garantisi",
    ];
</script>

<svelte:head>
    <title>Ustalık — UĞUR SILVER</title>
    <meta
        name="description"
        content="UĞUR SILVER'ın arkasındaki sanatı keşfedin. Tasarımdan son rötuşlara, titiz el işçiliği sürecimizi keşfedin."
    />
</svelte:head>

<main class="craft-page">
    <!-- Hero -->
    <section class="craft-hero">
        <div class="craft-hero-bg"></div>
        <div class="craft-hero-content">
            <p class="section-eyebrow">Gümüş Sanatı</p>
            <h1 class="craft-hero-title">Ustalık Bizim Dilimiz</h1>
            <p class="craft-hero-subtitle">
                Ham gümüşten giyilebilir sanata—her kıvrım, her doku, her
                parıltı on yıllarca ustalıklarını geliştirmiş eller tarafından
                şekilleniyor.
            </p>
        </div>
    </section>

    <!-- Süreç -->
    <section class="section">
        <div class="section-container">
            <div class="section-header">
                <p class="section-eyebrow">Sürecimiz</p>
                <h2 class="section-title">Vizyondan Gerçeğe</h2>
            </div>
            <div class="process-grid">
                {#each process as step}
                    <div class="process-card">
                        <div class="process-image">
                            <img src={step.image} alt={step.title} />
                            <span class="process-number">{step.step}</span>
                        </div>
                        <div class="process-content">
                            <h3>{step.title}</h3>
                            <p>{step.description}</p>
                        </div>
                    </div>
                {/each}
            </div>
        </div>
    </section>

    <!-- Malzemeler -->
    <section class="section" style="background: rgba(26,26,31,0.3);">
        <div class="section-container">
            <div class="materials-layout">
                <div class="materials-text">
                    <p class="section-eyebrow">Premium Malzemeler</p>
                    <h2 class="section-title" style="text-align: left;">
                        Sadece En İyisi
                    </h2>
                    <p class="materials-intro">
                        Olağanüstü takıların olağanüstü malzemelerle başladığına
                        inanıyoruz. Her bileşen kalitesi, güzelliği ve etik
                        tedarik için özenle seçilir.
                    </p>
                    <div class="materials-list">
                        {#each materials as material}
                            <div class="material-item">
                                <h4>{material.name}</h4>
                                <p>{material.description}</p>
                            </div>
                        {/each}
                    </div>
                </div>
                <div class="materials-image">
                    <img
                        src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80"
                        alt="Gümüş malzemeler"
                    />
                </div>
            </div>
        </div>
    </section>

    <!-- Kalite -->
    <section class="section">
        <div class="section-container">
            <div class="quality-layout">
                <div class="quality-image">
                    <img
                        src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&q=80"
                        alt="Kalite kontrolü"
                    />
                </div>
                <div class="quality-text">
                    <p class="section-eyebrow">Taahhüdümüz</p>
                    <h2 class="section-title" style="text-align: left;">
                        Kalite Standartları
                    </h2>
                    <ul class="standards-list">
                        {#each standards as standard}
                            <li>
                                <span class="check-icon">✓</span>
                                {standard}
                            </li>
                        {/each}
                    </ul>
                </div>
            </div>
        </div>
    </section>

    <!-- Özel Sipariş CTA -->
    <section class="custom-cta">
        <div class="section-container">
            <div class="cta-box">
                <h2>Aklınızda Özel Bir Tasarım mı Var?</h2>
                <p>
                    Vizyonunuzu hayata geçirmek için usta zanaatkarlarımızla
                    birlikte çalışın.
                </p>
                <a href="/contact" class="cta-button">Özel Siparişe Başla</a>
            </div>
        </div>
    </section>
</main>

<style>
    .craft-page {
        padding-top: 80px;
    }

    .craft-hero {
        position: relative;
        min-height: 60vh;
        display: flex;
        align-items: center;
        justify-content: center;
        text-align: center;
        padding: 4rem 1.5rem;
    }

    .craft-hero-bg {
        position: absolute;
        inset: 0;
        background: linear-gradient(
            135deg,
            #0a0a0c 0%,
            #1a1a1f 50%,
            #0a0a0c 100%
        );
    }

    .craft-hero-bg::before {
        content: "";
        position: absolute;
        inset: 0;
        background: url("https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=2000&q=80");
        background-size: cover;
        background-position: center;
        opacity: 0.2;
    }

    .craft-hero-content {
        position: relative;
        z-index: 1;
        max-width: 800px;
    }

    .craft-hero-title {
        font-family: "Playfair Display", serif;
        font-size: clamp(2.5rem, 6vw, 4.5rem);
        font-weight: 500;
        margin-bottom: 1.5rem;
        color: #e5e4e2;
    }

    .craft-hero-subtitle {
        font-size: 1.125rem;
        color: rgba(229, 228, 226, 0.7);
        line-height: 1.8;
        max-width: 600px;
        margin: 0 auto;
    }

    .process-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 2rem;
    }

    .process-card {
        border-radius: 1rem;
        overflow: hidden;
        background: rgba(255, 255, 255, 0.02);
        border: 1px solid rgba(255, 255, 255, 0.05);
        transition: all 0.3s ease;
    }

    .process-card:hover {
        transform: translateY(-4px);
        border-color: rgba(212, 175, 55, 0.2);
    }

    .process-image {
        position: relative;
        height: 200px;
    }

    .process-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    .process-number {
        position: absolute;
        top: 1rem;
        left: 1rem;
        font-family: "Playfair Display", serif;
        font-size: 2rem;
        color: #d4af37;
        font-weight: 600;
    }

    .process-content {
        padding: 1.5rem;
    }

    .process-content h3 {
        font-family: "Playfair Display", serif;
        font-size: 1.25rem;
        color: #e5e4e2;
        margin-bottom: 0.5rem;
    }

    .process-content p {
        color: rgba(229, 228, 226, 0.6);
        font-size: 0.9rem;
        line-height: 1.6;
    }

    .materials-layout {
        display: grid;
        gap: 3rem;
        align-items: center;
    }

    @media (min-width: 1024px) {
        .materials-layout {
            grid-template-columns: 1fr 1fr;
        }
    }

    .materials-intro {
        color: rgba(229, 228, 226, 0.7);
        line-height: 1.8;
        margin-bottom: 2rem;
    }

    .materials-list {
        display: grid;
        gap: 1.5rem;
    }

    .material-item {
        padding: 1.25rem;
        background: rgba(255, 255, 255, 0.03);
        border-radius: 0.75rem;
        border-left: 3px solid #d4af37;
    }

    .material-item h4 {
        color: #e5e4e2;
        font-weight: 500;
        margin-bottom: 0.25rem;
    }

    .material-item p {
        color: rgba(229, 228, 226, 0.6);
        font-size: 0.9rem;
    }

    .materials-image img {
        width: 100%;
        height: 500px;
        object-fit: cover;
        border-radius: 1rem;
    }

    .quality-layout {
        display: grid;
        gap: 3rem;
        align-items: center;
    }

    @media (min-width: 1024px) {
        .quality-layout {
            grid-template-columns: 1fr 1fr;
        }
    }

    .quality-image img {
        width: 100%;
        height: 400px;
        object-fit: cover;
        border-radius: 1rem;
    }

    .standards-list {
        list-style: none;
        padding: 0;
        margin: 0;
    }

    .standards-list li {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 1rem 0;
        border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        color: rgba(229, 228, 226, 0.8);
    }

    .check-icon {
        color: #d4af37;
        font-weight: bold;
    }

    .custom-cta {
        padding: 4rem 1.5rem;
    }

    .cta-box {
        text-align: center;
        padding: 4rem 2rem;
        border-radius: 1.5rem;
        background: linear-gradient(
            135deg,
            rgba(212, 175, 55, 0.1) 0%,
            rgba(212, 175, 55, 0.02) 100%
        );
        border: 1px solid rgba(212, 175, 55, 0.2);
    }

    .cta-box h2 {
        font-family: "Playfair Display", serif;
        font-size: 2rem;
        color: #e5e4e2;
        margin-bottom: 1rem;
    }

    .cta-box p {
        color: rgba(229, 228, 226, 0.7);
        margin-bottom: 2rem;
    }

    .cta-button {
        display: inline-block;
        padding: 1rem 2.5rem;
        border-radius: 9999px;
        background: #d4af37;
        color: #0a0a0c;
        text-decoration: none;
        font-size: 0.85rem;
        text-transform: uppercase;
        letter-spacing: 0.15em;
        font-weight: 500;
        transition: all 0.3s ease;
    }

    .cta-button:hover {
        background: #e5c44a;
        transform: translateY(-2px);
    }
</style>
