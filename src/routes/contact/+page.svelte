<script lang="ts">
    let formData = {
        name: "",
        email: "",
        subject: "",
        message: "",
    };

    const handleSubmit = () => {
        alert(
            "Mesajınız için teşekkürler! En kısa sürede size dönüş yapacağız.",
        );
        formData = { name: "", email: "", subject: "", message: "" };
    };

    const contactInfo = [
        {
            icon: "📍",
            label: "Adres",
            value: "Karaköy, Kemankeş Cd. No:42\nBeyoğlu, İstanbul 34425",
        },
        { icon: "📞", label: "Telefon", value: "+90 212 555 01 89" },
        { icon: "✉️", label: "E-posta", value: "info@ugursilver.com" },
    ];

    const hours = [
        { day: "Pazartesi - Cuma", time: "10:00 - 19:00" },
        { day: "Cumartesi", time: "11:00 - 18:00" },
        { day: "Pazar", time: "Kapalı" },
    ];
</script>

<svelte:head>
    <title>İletişim — UĞUR SILVER</title>
    <meta
        name="description"
        content="UĞUR SILVER ile iletişime geçin. İstanbul'daki atölyemizi ziyaret edin veya özel sipariş ve danışmanlık için bize mesaj gönderin."
    />
</svelte:head>

<main class="contact-page">
    <!-- Hero -->
    <section class="contact-hero">
        <div class="section-container">
            <p class="section-eyebrow">İletişime Geçin</p>
            <h1 class="section-title">
                Sizden Haber Almaktan Mutluluk Duyarız
            </h1>
            <p class="section-subtitle">
                Özel bir parça ile ilgileniyor, koleksiyonumuz hakkında
                sorularınız var veya sadece atölyemizi ziyaret etmek
                istiyorsanız—yardımcı olmak için buradayız.
            </p>
        </div>
    </section>

    <!-- İletişim Grid -->
    <section class="section">
        <div class="section-container">
            <div class="contact-grid">
                <!-- Form -->
                <div class="contact-form-wrapper">
                    <h2>Mesaj Gönderin</h2>
                    <form
                        class="contact-form"
                        on:submit|preventDefault={handleSubmit}
                    >
                        <div class="form-group">
                            <label for="name">Adınız</label>
                            <input
                                type="text"
                                id="name"
                                bind:value={formData.name}
                                placeholder="Ahmet Yılmaz"
                                required
                            />
                        </div>
                        <div class="form-group">
                            <label for="email">E-posta Adresi</label>
                            <input
                                type="email"
                                id="email"
                                bind:value={formData.email}
                                placeholder="ahmet@ornek.com"
                                required
                            />
                        </div>
                        <div class="form-group">
                            <label for="subject">Konu</label>
                            <input
                                type="text"
                                id="subject"
                                bind:value={formData.subject}
                                placeholder="Özel sipariş talebi"
                            />
                        </div>
                        <div class="form-group">
                            <label for="message">Mesajınız</label>
                            <textarea
                                id="message"
                                bind:value={formData.message}
                                placeholder="Aradığınız şey hakkında bize anlatın..."
                                rows="5"
                                required
                            ></textarea>
                        </div>
                        <button type="submit" class="submit-btn"
                            >Mesaj Gönder</button
                        >
                    </form>
                </div>

                <!-- Bilgiler -->
                <div class="contact-info-wrapper">
                    <div class="info-section">
                        <h3>İletişim Bilgileri</h3>
                        {#each contactInfo as info}
                            <div class="info-item">
                                <span class="info-icon">{info.icon}</span>
                                <div>
                                    <p class="info-label">{info.label}</p>
                                    <p class="info-value">
                                        {@html info.value.replace(
                                            "\n",
                                            "<br/>",
                                        )}
                                    </p>
                                </div>
                            </div>
                        {/each}
                    </div>

                    <div class="info-section">
                        <h3>Çalışma Saatleri</h3>
                        {#each hours as h}
                            <div class="hours-row">
                                <span>{h.day}</span>
                                <span>{h.time}</span>
                            </div>
                        {/each}
                    </div>

                    <div class="info-section">
                        <h3>Bizi Takip Edin</h3>
                        <div class="social-links">
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener"
                                aria-label="Instagram"
                            >
                                <svg
                                    width="24"
                                    height="24"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="1.5"
                                >
                                    <rect
                                        x="2"
                                        y="2"
                                        width="20"
                                        height="20"
                                        rx="5"
                                    />
                                    <circle cx="12" cy="12" r="4" />
                                    <circle
                                        cx="18"
                                        cy="6"
                                        r="1"
                                        fill="currentColor"
                                    />
                                </svg>
                            </a>
                            <a
                                href="https://pinterest.com"
                                target="_blank"
                                rel="noopener"
                                aria-label="Pinterest"
                            >
                                <svg
                                    width="24"
                                    height="24"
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
                                target="_blank"
                                rel="noopener"
                                aria-label="Facebook"
                            >
                                <svg
                                    width="24"
                                    height="24"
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
            </div>
        </div>
    </section>

    <!-- Harita -->
    <section class="map-section">
        <div class="map-placeholder">
            <div class="map-overlay">
                <p>📍 Karaköy, İstanbul</p>
                <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener"
                    class="map-link"
                >
                    Google Haritalar'da Aç →
                </a>
            </div>
        </div>
    </section>
</main>

<style>
    .contact-page {
        padding-top: 80px;
    }

    .contact-hero {
        text-align: center;
        padding: 4rem 1.5rem;
        background: linear-gradient(
            to bottom,
            rgba(26, 26, 31, 0.5),
            transparent
        );
    }

    .contact-grid {
        display: grid;
        gap: 4rem;
    }

    @media (min-width: 1024px) {
        .contact-grid {
            grid-template-columns: 1.2fr 0.8fr;
        }
    }

    .contact-form-wrapper h2 {
        font-family: "Playfair Display", serif;
        font-size: 1.75rem;
        margin-bottom: 2rem;
        color: #e5e4e2;
    }

    .contact-form {
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
    }

    .form-group label {
        display: block;
        font-size: 0.85rem;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: rgba(229, 228, 226, 0.6);
        margin-bottom: 0.5rem;
    }

    .form-group input,
    .form-group textarea {
        width: 100%;
        padding: 1rem 1.25rem;
        border-radius: 0.75rem;
        border: 1px solid rgba(255, 255, 255, 0.1);
        background: rgba(255, 255, 255, 0.03);
        color: #e5e4e2;
        font-size: 1rem;
        transition: all 0.3s ease;
    }

    .form-group input::placeholder,
    .form-group textarea::placeholder {
        color: rgba(229, 228, 226, 0.3);
    }

    .form-group input:focus,
    .form-group textarea:focus {
        outline: none;
        border-color: #d4af37;
        background: rgba(255, 255, 255, 0.05);
    }

    .submit-btn {
        padding: 1rem 2rem;
        border-radius: 9999px;
        border: none;
        background: #d4af37;
        color: #0a0a0c;
        font-size: 0.85rem;
        text-transform: uppercase;
        letter-spacing: 0.15em;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.3s ease;
    }

    .submit-btn:hover {
        background: #e5c44a;
        transform: translateY(-2px);
    }

    .contact-info-wrapper {
        display: flex;
        flex-direction: column;
        gap: 2.5rem;
    }

    .info-section h3 {
        font-family: "Playfair Display", serif;
        font-size: 1.25rem;
        margin-bottom: 1.5rem;
        color: #e5e4e2;
    }

    .info-item {
        display: flex;
        gap: 1rem;
        margin-bottom: 1.25rem;
    }

    .info-icon {
        font-size: 1.25rem;
    }

    .info-label {
        font-size: 0.75rem;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: #d4af37;
        margin-bottom: 0.25rem;
    }

    .info-value {
        color: rgba(229, 228, 226, 0.8);
        line-height: 1.6;
    }

    .hours-row {
        display: flex;
        justify-content: space-between;
        padding: 0.75rem 0;
        border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        font-size: 0.95rem;
    }

    .hours-row span:first-child {
        color: rgba(229, 228, 226, 0.6);
    }

    .hours-row span:last-child {
        color: #e5e4e2;
    }

    .social-links {
        display: flex;
        gap: 1rem;
    }

    .social-links a {
        width: 48px;
        height: 48px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.1);
        color: #e5e4e2;
        transition: all 0.3s ease;
    }

    .social-links a:hover {
        background: #d4af37;
        border-color: #d4af37;
        color: #0a0a0c;
    }

    .map-section {
        padding: 0 1.5rem 4rem;
    }

    .map-placeholder {
        max-width: 1280px;
        margin: 0 auto;
        height: 400px;
        border-radius: 1rem;
        background: linear-gradient(135deg, #1a1a1f 0%, #0a0a0c 100%);
        background-image: url("https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1600&q=80");
        background-size: cover;
        background-position: center;
        position: relative;
        overflow: hidden;
    }

    .map-overlay {
        position: absolute;
        inset: 0;
        background: rgba(10, 10, 12, 0.7);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 1rem;
    }

    .map-overlay p {
        font-size: 1.5rem;
        color: #e5e4e2;
    }

    .map-link {
        color: #d4af37;
        text-decoration: none;
        font-size: 0.9rem;
        transition: opacity 0.3s;
    }

    .map-link:hover {
        opacity: 0.8;
    }
</style>
