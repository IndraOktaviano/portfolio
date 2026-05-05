<script>
    import { onMount } from "svelte";
    import Icon from "$lib/components/Icon.svelte";
    import { skills } from "$lib/data/skills.js";

    let mounted = $state(false);
    let selectedSkills = $state([]);
    const maxBadges = 7;

    onMount(() => {
        mounted = true;
        const sorted = skills
            .filter((s) => s.selected)
            .sort((a, b) => b.level - a.level);
        selectedSkills = sorted.slice(0, maxBadges);
    });

    // Compute angle for each badge to spread them evenly around a circle
    function angleFor(index) {
        const total = Math.max(selectedSkills.length, 1);
        const angle = (360 / total) * index - 90;
        return angle;
    }
</script>

<section class="hero" id="home">
    <div class="hero-bg">
        <div class="circle circle-1"></div>
        <div class="circle circle-2"></div>
        <div class="circle circle-3"></div>
    </div>
    <div class="container">
        <div class="hero-content">
            <div class="hero-text">
                <h1>
                    Halo, saya <span class="gradient-text">Indra Oktaviano</span
                    >
                </h1>
                <p class="tagline">
                    <span class="typewriter">Full Stack Developer</span>
                </p>
                <p class="subtitle">
                    Saya membantu mengubah ide menjadi aplikasi web yang cepat,
                    stabil, dan siap digunakan di dunia nyata. Fokus saya bukan
                    hanya membuat fitur berjalan, tapi memastikan sistem mudah
                    dikembangkan dan tahan skala.
                </p>
                <div class="btn-group">
                    <a href="#contact" class="btn btn-primary">
                        <Icon icon="ph:paper-plane-right-fill" /> Hubungi Saya
                    </a>
                    <a href="#projects" class="btn btn-secondary">
                        <Icon icon="ph:folder-notch-open-fill" /> Lihat Proyek
                    </a>
                </div>
            </div>
            <div class="hero-image">
                <div class="avatar-wrapper">
                    {#each selectedSkills as skill, i}
                        <div
                            class="floating-badge"
                            style="
                                top: {50 +
                                45 * Math.sin((angleFor(i) * Math.PI) / 180)}%;
                                left: {50 +
                                45 * Math.cos((angleFor(i) * Math.PI) / 180)}%;
                                animation-delay: -{i * 0.5}s;
                                color: {skill.color};
                            "
                        >
                            <Icon icon={skill.icon} width="24" />
                            <span>{skill.name}</span>
                        </div>
                    {/each}
                    <div class="avatar">
                        <Icon icon="ph:code-fill" width="80" />
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<style>
    .hero {
        min-height: 100vh;
        display: flex;
        align-items: center;
        position: relative;
        overflow: hidden;
    }

    .hero-bg {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 0;
    }

    .hero-bg .circle {
        position: absolute;
        border-radius: 50%;
        filter: blur(80px);
        opacity: 0.5;
        animation: float 8s ease-in-out infinite;
    }

    .hero-bg .circle-1 {
        width: 400px;
        height: 400px;
        background: var(--primary);
        top: 10%;
        right: 10%;
    }

    .hero-bg .circle-2 {
        width: 300px;
        height: 300px;
        background: var(--secondary);
        bottom: 20%;
        left: 5%;
        animation-delay: -4s;
    }

    .hero-bg .circle-3 {
        width: 200px;
        height: 200px;
        background: #ff6b6b;
        top: 50%;
        left: 50%;
        animation-delay: -2s;
    }

    @keyframes float {
        0%,
        100% {
            transform: translateY(0) scale(1);
        }
        50% {
            transform: translateY(-30px) scale(1.05);
        }
    }

    .hero-content {
        position: relative;
        z-index: 1;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 60px;
        align-items: center;
    }

    .hero-text h1 {
        font-size: 3.5rem;
        font-weight: 800;
        line-height: 1.2;
        margin-bottom: 20px;
    }

    .tagline {
        font-size: 1.3rem;
        color: var(--text-secondary);
        margin-bottom: 30px;
        font-weight: 300;
    }

    .typewriter {
        display: inline-block;
        overflow: hidden;
        border-right: 3px solid var(--primary);
        white-space: nowrap;
        animation:
            typing 3s steps(30) 1s forwards,
            blink 0.75s step-end infinite;
        width: 0;
    }

    @keyframes typing {
        to {
            width: 100%;
        }
    }

    @keyframes blink {
        50% {
            border-color: transparent;
        }
    }

    .subtitle {
        color: var(--text-secondary);
        margin-top: 15px;
    }

    .btn-group {
        display: flex;
        gap: 20px;
        margin-top: 40px;
    }

    .btn {
        padding: 15px 35px;
        border-radius: 50px;
        font-size: 1rem;
        font-weight: 600;
        text-decoration: none;
        transition: all 0.3s ease;
        display: inline-flex;
        align-items: center;
        gap: 10px;
    }

    .btn-primary {
        background: var(--gradient-1);
        color: white;
        box-shadow: 0 10px 30px rgba(108, 99, 255, 0.4);
    }

    .btn-primary:hover {
        transform: translateY(-3px);
        box-shadow: 0 15px 40px rgba(108, 99, 255, 0.5);
    }

    .btn-secondary {
        background: transparent;
        color: var(--text-primary);
        border: 2px solid var(--primary);
    }

    .btn-secondary:hover {
        background: var(--primary);
        transform: translateY(-3px);
    }

    .hero-image {
        position: relative;
    }

    .hero-image .avatar-wrapper {
        width: 400px;
        height: 400px;
        margin: 0 auto;
        position: relative;
    }

    .hero-image .avatar {
        width: 100%;
        height: 100%;
        border-radius: 30% 70% 70% 30%/30% 30% 70% 70%;
        background: var(--gradient-1);
        display: flex;
        align-items: center;
        justify-content: center;
        animation: morph 8s ease-in-out infinite;
        box-shadow: var(--shadow);
        overflow: hidden;
    }

    .hero-image .avatar :global(svg) {
        width: 80px;
        height: 80px;
        color: white;
        opacity: 0.9;
    }

    @keyframes morph {
        0%,
        100% {
            border-radius: 30% 70% 70% 30%/30% 30% 70% 70%;
        }
        25% {
            border-radius: 58% 42% 75% 25%/76% 46% 54% 24%;
        }
        50% {
            border-radius: 50% 50% 33% 67%/55% 27% 73% 45%;
        }
        75% {
            border-radius: 33% 67% 58% 42%/63% 68% 32% 37%;
        }
    }

    .floating-badge {
        position: absolute;
        background: var(--bg-card);
        padding: 15px 20px;
        border-radius: 15px;
        box-shadow: var(--shadow);
        display: flex;
        align-items: center;
        gap: 10px;
        animation: floatBadge 3s ease-in-out infinite;
        transform: translate(-50%, -50%);
        white-space: nowrap;
        z-index: 2;
    }

    .floating-badge :global(svg) {
        width: 24px;
        height: 24px;
    }

    .floating-badge span {
        font-weight: 600;
        font-size: 0.9rem;
    }

    @keyframes floatBadge {
        0%,
        100% {
            transform: translate(-50%, -50%) translateY(0);
        }
        50% {
            transform: translate(-50%, -50%) translateY(-10px);
        }
    }

    @media (max-width: 992px) {
        .hero-content {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 40px;
        }

        .hero-text h1 {
            font-size: 2.8rem;
        }

        .hero-image {
            order: -1;
            margin-top: 6rem;
        }

        .hero-image .avatar-wrapper {
            width: 280px;
            height: 280px;
        }

        .btn-group {
            justify-content: center;
        }
    }

    @media (max-width: 768px) {
        .hero-text h1 {
            font-size: 2.2rem;
        }

        .hero-bg .circle-1 {
            width: 250px;
            height: 250px;
        }

        .hero-bg .circle-2 {
            width: 200px;
            height: 200px;
        }
    }

    @media (max-width: 576px) {
        .hero-text h1 {
            font-size: 1.8rem;
        }

        .tagline {
            font-size: 1.1rem;
        }

        .btn-group {
            flex-direction: column;
            width: 100%;
        }

        .btn {
            width: 100%;
            justify-content: center;
        }

        .hero-image .avatar-wrapper {
            width: 220px;
            height: 220px;
        }

        .floating-badge {
            padding: 8px 12px;
        }

        .floating-badge span {
            display: none;
        }

        .floating-badge :global(svg) {
            width: 20px;
            height: 20px;
        }
    }
    </style>
