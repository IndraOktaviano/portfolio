<script>
    import Icon from "$lib/components/Icon.svelte";
    import { skills } from "$lib/data/skills.js";
</script>

<section class="section" id="about">
    <div class="container">
        <div class="section-header">
            <h2>Tentang <span class="highlight">Saya</span></h2>
            <p>Kenali lebih dekat perjalanan saya di dunia pemrograman.</p>
        </div>
        <div class="about-content">
            <div class="about-image fade-in">
                <div class="image-box">
                    <img src="/images/profile.png" alt="Indra Oktaviano" />
                </div>
                <div class="experience-badge">
                    <h3>6+</h3>
                    <p>Tahun Pengalaman</p>
                </div>
            </div>
            <div class="about-text fade-in">
                <h3>
                    Full Stack Developer yang fokus membangun solusi digital
                    yang cepat dan scalable
                </h3>
                <p>
                    Halo! Saya Indra Oktaviano, seorang Full Stack Developer
                    dengan pengalaman 6+ tahun dalam membangun aplikasi web yang
                    cepat, efisien, dan siap digunakan di skala nyata.
                </p>
                <p>
                    Saya fokus
                    pada pengembangan solusi yang tidak hanya terlihat baik,
                    tetapi juga stabil, mudah dikembangkan, dan benar-benar
                    menyelesaikan masalah bisnis.
                </p>
                <p>
                    Dengan latar belakang Ilmu Komputer, saya terbiasa membangun
                    sistem dengan pendekatan yang terstruktur, clean, dan mudah
                    dipelihara. Saya percaya bahwa kode yang baik bukan hanya
                    berjalan, tapi juga mudah dipahami dan scalable untuk jangka
                    panjang.
                </p>
                <!-- <div class="about-info">
                    {#each skills as skill}
                        <div class="about-info-item">
                            <span>{skill.name}</span>
                        </div>
                    {/each}
                </div> -->
            </div>
        </div>
    </div>
</section>

<style>
    .section {
        padding: 100px 0;
    }

    .section-header {
        text-align: center;
        margin-bottom: 60px;
    }

    .section-header h2 {
        font-size: 2.8rem;
        font-weight: 700;
        margin-bottom: 15px;
    }

    .section-header h2 .highlight {
        background: var(--gradient-1);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
    }

    .section-header p {
        color: var(--text-secondary);
        font-size: 1.1rem;
        max-width: 600px;
        margin: 0 auto;
    }

    .about-content {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 60px;
        align-items: center;
    }

    .about-image {
        position: relative;
    }

    .about-image .image-box {
        width: 100%;
        height: 450px;
        border-radius: 20px;
        position: relative;
        overflow: hidden;
    }

    .about-image .image-box img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
    }

    .about-image .image-box::before {
        content: "";
        position: absolute;
        top: 20px;
        left: 20px;
        right: 20px;
        bottom: 20px;
        border: 2px solid rgba(255, 255, 255, 0.3);
        border-radius: 15px;
        z-index: 1;
        pointer-events: none;
    }

    .about-image .experience-badge {
        position: absolute;
        bottom: -30px;
        right: -30px;
        background: var(--bg-card);
        padding: 30px;
        border-radius: 20px;
        text-align: center;
        box-shadow: var(--shadow);
        z-index: 10;
    }

    .about-image .experience-badge h3 {
        font-size: 3rem;
        background: var(--gradient-1);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
    }

    .about-image .experience-badge p {
        color: var(--text-secondary);
        font-size: 0.9rem;
    }

    .about-text h3 {
        font-size: 1.8rem;
        margin-bottom: 20px;
    }

    .about-text p {
        color: var(--text-secondary);
        margin-bottom: 20px;
        line-height: 1.8;
    }

    .about-info {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 15px;
        margin-top: 30px;
    }

    .about-info-item {
        display: flex;
        align-items: center;
        gap: 10px;
    }

    @media (max-width: 992px) {
        .about-content {
            grid-template-columns: 1fr;
            gap: 40px;
        }

        .about-image .image-box {
            height: 350px;
        }

        .about-info {
            grid-template-columns: repeat(2, 1fr);
        }
    }

    @media (max-width: 768px) {
        .section-header h2 {
            font-size: 2rem;
        }

        .about-image .experience-badge {
            bottom: -20px;
            right: 0;
            padding: 20px;
        }

        .about-image .experience-badge h3 {
            font-size: 2.2rem;
        }
    }

    @media (max-width: 480px) {
        .about-info {
            grid-template-columns: 1fr;
        }

        .about-text h3 {
            font-size: 1.4rem;
        }

        .about-image .image-box {
            height: 300px;
        }
    }
</style>
