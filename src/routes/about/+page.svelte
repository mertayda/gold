<script lang="ts">
    const timeline = [
        {
            year: "1989",
            title: "Başlangıç",
            description:
                "Uğur, İstanbul'un tarihi Kapalıçarşı'sında ilk gümüş atölyesini açar.",
        },
        {
            year: "1995",
            title: "Usta Sertifikası",
            description:
                "Türkiye Gümüşçüler Loncası'ndan usta zanaatkar sertifikası alır.",
        },
        {
            year: "2005",
            title: "Uluslararası Tanınırlık",
            description:
                "Milano Tasarım Haftası'ndaki ilk uluslararası sergi ile Avrupa müşteri portföyü oluşturur.",
        },
        {
            year: "2015",
            title: "Modern Atölye",
            description:
                "Karaköy'de gelenekselliği çağdaş tasarımla buluşturan yeni atölyeyi açar.",
        },
        {
            year: "2024",
            title: "Dijital Genişleme",
            description:
                "Zanaatımızı dünyayla paylaşmak için online platformu başlatır.",
        },
    ];

    const team = [
        {
            name: "Uğur Kaya",
            role: "Usta Gümüşçü & Kurucu",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
            bio: "35 yıllık gümüşçülük deneyimi",
        },
        {
            name: "Elif Demir",
            role: "Baş Tasarımcı",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
            bio: "Çağdaş tasarım gelenek ile buluşuyor",
        },
        {
            name: "Ahmet Yılmaz",
            role: "Kıdemli Zanaatkar",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
            bio: "Detaylı telkari işçiliğinde uzman",
        },
    ];

    const values = [
        {
            icon: "✦",
            title: "Zanaatçılık",
            description: "Her parça titiz özenle el yapımıdır.",
        },
        {
            icon: "◇",
            title: "Kalite",
            description:
                "Sadece en iyi 925 ayar gümüş ve etik kaynaklı malzemeler.",
        },
        {
            icon: "○",
            title: "Miras",
            description: "Nesiller boyu aktarılan teknikler.",
        },
        {
            icon: "△",
            title: "Yenilik",
            description:
                "Zamansız gelenekleri çağdaş tasarım anlayışıyla harmanlama.",
        },
    ];
</script>

<svelte:head>
    <title>Hakkımızda — UĞUR SILVER</title>
    <meta
        name="description"
        content="UĞUR SILVER'ın hikayesini keşfedin. Otuz yıllık usta gümüşçülük, Türk mirasını çağdaş zarafetle buluşturuyor."
    />
</svelte:head>

<main class="about-page">
    <!-- Hero -->
    <section class="about-hero">
        <div class="about-hero-bg"></div>
        <div class="about-hero-content">
            <p class="section-eyebrow">Hikayemiz</p>
            <h1 class="about-hero-title">Otuz Yıllık Gümüş Ustalığı</h1>
            <p class="about-hero-subtitle">
                Kapalıçarşı'daki küçük bir atölyeden uluslararası tanınırlığa—
                yolculuğumuz tutku, hassasiyet ve zamansız sanatçılığın
                hikayesidir.
            </p>
        </div>
    </section>

    <!-- Hikaye Bölümü -->
    <section class="section">
        <div class="section-container">
            <div class="about-grid">
                <div class="about-image">
                    <img
                        src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=800&q=80"
                        alt="Usta zanaatkar"
                    />
                </div>
                <div class="about-content">
                    <p class="section-eyebrow">Yolculuk</p>
                    <h2 class="section-title" style="text-align: left;">
                        Her Şeyin Başladığı Yer
                    </h2>
                    <p>
                        1989 yılında Uğur Kaya, İstanbul'un Kapalıçarşı'sının
                        labirent koridorlarına gizlenmiş mütevazı bir atölyenin
                        kapılarını açtı. Babası ve dedesinden öğrendiği
                        tekniklerle donanmış, kısa sürede dünya çapındaki
                        koleksiyonerlerin dikkatini çekecek gümüş parçalar
                        üretmeye başladı.
                    </p>
                    <p>
                        Bugün UĞUR SILVER, el işçiliğinin kalıcı gücünün bir
                        kanıtı olarak duruyor. Atölyemizden çıkan her parça,
                        yüzyıllık geleneklerin ruhunu taşıyor—modern dünya için
                        yeniden tasarlanmış.
                    </p>
                    <p>
                        Gerçek lüksün seri üretimde değil, zanaatkar ve malzeme
                        arasındaki samimi bağda yattığına inanıyoruz—ham gümüşü
                        giyilebilir sanata dönüştüren bir ilişki.
                    </p>
                </div>
            </div>
        </div>
    </section>

    <!-- Zaman Çizelgesi -->
    <section class="section" style="background: rgba(26,26,31,0.3);">
        <div class="section-container">
            <div class="section-header">
                <p class="section-eyebrow">Kilometre Taşları</p>
                <h2 class="section-title">Zaman İçinde Yolculuğumuz</h2>
            </div>
            <div class="timeline">
                {#each timeline as milestone}
                    <div class="timeline-item">
                        <div class="timeline-year">{milestone.year}</div>
                        <div class="timeline-content">
                            <h3>{milestone.title}</h3>
                            <p>{milestone.description}</p>
                        </div>
                    </div>
                {/each}
            </div>
        </div>
    </section>

    <!-- Değerler -->
    <section class="section">
        <div class="section-container">
            <div class="section-header">
                <p class="section-eyebrow">Felsefemiz</p>
                <h2 class="section-title">Değerlerimiz</h2>
            </div>
            <div class="values-grid">
                {#each values as value}
                    <div class="value-card">
                        <span class="value-icon">{value.icon}</span>
                        <h3>{value.title}</h3>
                        <p>{value.description}</p>
                    </div>
                {/each}
            </div>
        </div>
    </section>

    <!-- Ekip -->
    <section class="section" style="background: rgba(26,26,31,0.3);">
        <div class="section-container">
            <div class="section-header">
                <p class="section-eyebrow">Zanaatkarlar</p>
                <h2 class="section-title">Ekibimizle Tanışın</h2>
            </div>
            <div class="team-grid">
                {#each team as member}
                    <div class="team-card">
                        <div class="team-image">
                            <img src={member.image} alt={member.name} />
                        </div>
                        <div class="team-info">
                            <h3>{member.name}</h3>
                            <p class="team-role">{member.role}</p>
                            <p class="team-bio">{member.bio}</p>
                        </div>
                    </div>
                {/each}
            </div>
        </div>
    </section>
</main>

<style>
    .about-page {
        padding-top: 80px;
    }

    .about-hero {
        position: relative;
        min-height: 60vh;
        display: flex;
        align-items: center;
        justify-content: center;
        text-align: center;
        padding: 4rem 1.5rem;
    }

    .about-hero-bg {
        position: absolute;
        inset: 0;
        background: linear-gradient(
            135deg,
            #0a0a0c 0%,
            #1a1a1f 50%,
            #0a0a0c 100%
        );
    }

    .about-hero-bg::before {
        content: "";
        position: absolute;
        inset: 0;
        background: url("https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=2000&q=80");
        background-size: cover;
        background-position: center;
        opacity: 0.15;
    }

    .about-hero-content {
        position: relative;
        z-index: 1;
        max-width: 800px;
    }

    .about-hero-title {
        font-family: "Playfair Display", serif;
        font-size: clamp(2.5rem, 6vw, 4.5rem);
        font-weight: 500;
        margin-bottom: 1.5rem;
        color: #e5e4e2;
    }

    .about-hero-subtitle {
        font-size: 1.125rem;
        color: rgba(229, 228, 226, 0.7);
        line-height: 1.8;
        max-width: 600px;
        margin: 0 auto;
    }

    .about-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 3rem;
        align-items: center;
    }

    @media (min-width: 768px) {
        .about-grid {
            grid-template-columns: 1fr 1fr;
        }
    }

    .about-image img {
        width: 100%;
        height: 500px;
        object-fit: cover;
        border-radius: 1rem;
    }

    .about-content p {
        color: rgba(229, 228, 226, 0.75);
        line-height: 1.8;
        margin-bottom: 1.5rem;
    }

    .timeline {
        display: flex;
        flex-direction: column;
        gap: 2rem;
        max-width: 800px;
        margin: 0 auto;
    }

    .timeline-item {
        display: grid;
        grid-template-columns: 100px 1fr;
        gap: 2rem;
        align-items: start;
    }

    .timeline-year {
        font-family: "Playfair Display", serif;
        font-size: 1.5rem;
        color: #d4af37;
        font-weight: 500;
    }

    .timeline-content h3 {
        font-family: "Playfair Display", serif;
        font-size: 1.25rem;
        margin-bottom: 0.5rem;
        color: #e5e4e2;
    }

    .timeline-content p {
        color: rgba(229, 228, 226, 0.6);
        font-size: 0.95rem;
    }

    .values-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 2rem;
    }

    .value-card {
        text-align: center;
        padding: 2rem;
        border-radius: 1rem;
        background: rgba(255, 255, 255, 0.02);
        border: 1px solid rgba(255, 255, 255, 0.05);
        transition: all 0.3s ease;
    }

    .value-card:hover {
        background: rgba(255, 255, 255, 0.04);
        border-color: rgba(212, 175, 55, 0.2);
    }

    .value-icon {
        display: block;
        font-size: 2rem;
        color: #d4af37;
        margin-bottom: 1rem;
    }

    .value-card h3 {
        font-family: "Playfair Display", serif;
        font-size: 1.25rem;
        margin-bottom: 0.75rem;
        color: #e5e4e2;
    }

    .value-card p {
        color: rgba(229, 228, 226, 0.6);
        font-size: 0.9rem;
        line-height: 1.6;
    }

    .team-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 2rem;
    }

    .team-card {
        border-radius: 1rem;
        overflow: hidden;
        background: rgba(255, 255, 255, 0.02);
        border: 1px solid rgba(255, 255, 255, 0.05);
        transition: all 0.3s ease;
    }

    .team-card:hover {
        transform: translateY(-4px);
        border-color: rgba(212, 175, 55, 0.2);
    }

    .team-image img {
        width: 100%;
        height: 300px;
        object-fit: cover;
    }

    .team-info {
        padding: 1.5rem;
    }

    .team-info h3 {
        font-family: "Playfair Display", serif;
        font-size: 1.25rem;
        color: #e5e4e2;
        margin-bottom: 0.25rem;
    }

    .team-role {
        color: #d4af37;
        font-size: 0.85rem;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        margin-bottom: 0.75rem;
    }

    .team-bio {
        color: rgba(229, 228, 226, 0.6);
        font-size: 0.9rem;
    }
</style>
