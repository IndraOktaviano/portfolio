<script>
    import Icon from "$lib/components/Icon.svelte";
    import { projects } from "$lib/data/projects.js";
    import Lightbox from "$lib/components/Lightbox.svelte";

    let selectedProject = null;
    let projectGradients = {};
    let lightboxImage = null;

    function openLightbox(image) {
        lightboxImage = image;
    }

    function closeLightbox() {
        lightboxImage = null;
    }

    const gradients = [
        "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
        "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
        "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
        "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
        "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)",
        "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)",
        "linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)",
        "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
    ];

    function getRandomGradient() {
        return gradients[Math.floor(Math.random() * gradients.length)];
    }

    function getProjectGradient(projectId, thumbnailColor) {
        if (!projectGradients[projectId]) {
            projectGradients[projectId] = getRandomGradient();
        }

        if (thumbnailColor != "") {
            projectGradients[projectId] = thumbnailColor;
        }

        return projectGradients[projectId];
    }

    function openProjectDetail(project) {
        selectedProject = {
            ...project,
            randomGradient: projectGradients[project.id],
        };
        document.body.style.overflow = "hidden";
    }

    function closeProjectDetail() {
        selectedProject = null;
        document.body.style.overflow = "";
    }

    function handleKeydown(e) {
        if (e.key === "Escape" && selectedProject) {
            closeProjectDetail();
        }
    }

    function openDemo(url) {
        if (url) {
            window.open(url, "_blank", "noopener,noreferrer");
        } else {
            alert("Demo link belum tersedia");
        }
    }
</script>

<svelte:window on:keydown={handleKeydown} />

<section class="section" id="projects">
    <div class="container">
        <div class="section-header">
            <h2>Proyek <span class="highlight">Pilihan</span></h2>
            <p>Beberapa proyek terbaik yang pernah saya kerjakan.</p>
        </div>
        <div class="projects-grid">
            {#each projects as project}
                <button
                    class="project-card fade-in"
                    onclick={() => openProjectDetail(project)}
                    type="button"
                >
                    <div
                        class="project-image"
                        style="background: {getProjectGradient(project.id, project.thumbnailColor)};"
                    >
                        {#if project.thumbnail}
                            <img src={project.thumbnail} alt={project.title} />
                        {:else}
                            <Icon
                                icon={project.icon ||
                                    "solar:laptop-bold-duotone"}
                                width="96"
                            />
                        {/if}
                    </div>
                    <div class="project-info">
                        <h4>{project.title}</h4>
                        <p>{project.description}</p>
                        <div class="project-tags">
                            {#each project.tags.slice(0, 3) as tag}
                                <span>{tag}</span>
                            {/each}
                            {#if project.tags.length > 3}
                                <span>+{project.tags.length - 3}</span>
                            {/if}
                        </div>
                    </div>
                </button>
            {/each}
        </div>
    </div>
</section>

{#if selectedProject}
    <div
        class="modal-overlay"
        onclick={closeProjectDetail}
        onkeydown={handleKeydown}
        tabindex="-1"
        role="presentation"
    >
        <div
            class="modal-content"
            onclick={(e) => e.stopPropagation()}
            onkeydown={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            tabindex="-1"
        >
            <button
                class="modal-close"
                onclick={closeProjectDetail}
                aria-label="Close modal"
            >
                <Icon icon="ph:x-fill" width="24" />
            </button>

            <div
                class="modal-header"
                style="background: {selectedProject.randomGradient};"
            >
                {#if selectedProject.thumbnail}
                    <img
                        src={selectedProject.thumbnail}
                        alt={selectedProject.title}
                    />
                {:else}
                    <Icon
                        icon={selectedProject.icon ||
                            "solar:laptop-bold-duotone"}
                        width="80"
                    />
                {/if}
            </div>

            <div class="modal-body">
                <h3>{selectedProject.title}</h3>
                <p class="modal-description">{selectedProject.description}</p>

                <div class="modal-tags">
                    {#each selectedProject.tags as tag}
                        <span>{tag}</span>
                    {/each}
                </div>

                {#if selectedProject.screenshots && selectedProject.screenshots.length > 0}
                    <div class="screenshots-section">
                        <h4>Screenshots</h4>
                        <div class="screenshots-grid">
                            {#each selectedProject.screenshots as screenshot}
                                <button onclick={() => openLightbox(screenshot)}>
                                    <img
                                        src="/screenshots/{screenshot}"
                                        alt="{selectedProject.title} screenshot"
                                    />
                                </button>
                            {/each}
                        </div>
                    </div>
                {:else}
                    <div class="screenshots-placeholder">
                        <div
                            class="placeholder-image"
                            style="background: {selectedProject.randomGradient};"
                        >
                            <Icon icon={selectedProject.icon} width="64" />
                            <p>Screenshot belum tersedia</p>
                        </div>
                    </div>
                {/if}

                <div class="modal-links">
                    <button
                        class="btn-github"
                        onclick={() => openDemo(selectedProject.githubUrl)}
                        disabled={!selectedProject.githubUrl}
                    >
                        <Icon icon="ph:github-logo" width="20" />
                        {selectedProject.githubUrl
                            ? "View on GitHub"
                            : "GitHub Private"}
                    </button>
                    <button
                        class="btn-demo"
                        onclick={() => openDemo(selectedProject.demoUrl)}
                        disabled={!selectedProject.demoUrl}
                    >
                        <Icon icon="ph:arrow-square-out-fill" width="20" />
                        {selectedProject.demoUrl
                            ? "View Live Demo"
                            : "Demo Tidak Tersedia"}
                    </button>
                </div>
            </div>
        </div>
    </div>
{/if}

{#if lightboxImage}
    <Lightbox
        src="/screenshots/{lightboxImage}"
        alt="Screenshot"
        onClose={closeLightbox}
    />
{/if}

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

    .projects-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 30px;
    }

    .project-card {
        background: var(--bg-card);
        border-radius: 20px;
        overflow: hidden;
        transition: all 0.3s ease;
        position: relative;
        border: none;
        cursor: pointer;
        text-align: left;
        width: 100%;
        padding: 0;
    }

    .project-card:hover {
        transform: translateY(-10px);
        box-shadow: var(--shadow);
    }

    .project-card .project-image {
        height: 200px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .project-card .project-image img {
        width: 80%;
        object-fit: fill;
    }

    .project-card .project-image :global(svg) {
        width: 96px;
        height: 96px;
        color: white;
        opacity: 0.9;
    }

    .project-card .project-info {
        padding: 25px;
    }

    .project-card .project-info h4 {
        font-size: 1.3rem;
        margin-bottom: 10px;
        color: var(--text-primary);
    }

    .project-card .project-info p {
        color: var(--text-secondary);
        font-size: 0.95rem;
        margin-bottom: 15px;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
    }

    .project-tags {
        display: flex;
        gap: 10px;
        flex-wrap: wrap;
    }

    .project-tags span {
        padding: 5px 15px;
        background: rgba(108, 99, 255, 0.1);
        color: var(--primary);
        border-radius: 20px;
        font-size: 0.8rem;
        font-weight: 500;
    }

    .modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
        padding: 20px;
        animation: fadeIn 0.3s ease;
    }

    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }

    .modal-content {
        background: var(--bg-card);
        border-radius: 20px;
        max-width: 600px;
        width: 100%;
        max-height: 90vh;
        overflow-y: auto;
        position: relative;
        animation: slideUp 0.3s ease;
    }

    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    .modal-close {
        position: absolute;
        top: 15px;
        right: 15px;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.2);
        border: none;
        color: white;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10;
        transition: all 0.3s ease;
    }

    .modal-close:hover {
        background: rgba(255, 255, 255, 0.3);
        transform: scale(1.1);
    }

    .modal-header {
        height: 180px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 20px 20px 0 0;
        overflow: hidden;
    }

    .modal-header img {
        width: 80%;
        object-fit: fill;
    }

    .modal-header :global(svg) {
        width: 80px;
        height: 80px;
        color: white;
        opacity: 0.9;
    }

    .modal-body {
        padding: 30px;
    }

    .modal-body h3 {
        font-size: 1.8rem;
        margin-bottom: 15px;
    }

    .modal-description {
        color: var(--text-secondary);
        line-height: 1.7;
        margin-bottom: 20px;
    }

    .modal-tags {
        display: flex;
        gap: 10px;
        flex-wrap: wrap;
        margin-bottom: 25px;
    }

    .modal-tags span {
        padding: 5px 15px;
        background: rgba(108, 99, 255, 0.1);
        color: var(--primary);
        border-radius: 20px;
        font-size: 0.85rem;
        font-weight: 500;
    }

    .screenshots-section {
        margin-bottom: 25px;
    }

    .screenshots-section h4 {
        margin-bottom: 15px;
        font-size: 1.1rem;
    }

    .screenshots-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 15px;
    }

    .screenshots-grid img {
        width: 100%;
        border-radius: 10px;
        object-fit: cover;
    }

    .screenshots-placeholder {
        margin-bottom: 25px;
    }

    .placeholder-image {
        height: 200px;
        border-radius: 10px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 10px;
    }

    .placeholder-image :global(svg) {
        width: 64px;
        height: 64px;
        color: white;
        opacity: 0.7;
    }

    .placeholder-image p {
        color: white;
        opacity: 0.8;
        font-size: 0.9rem;
    }

    .modal-links {
        display: flex;
        gap: 15px;
        flex-wrap: wrap;
    }

    .modal-links button {
        flex: 1;
        min-width: 150px;
        padding: 12px 20px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        font-weight: 500;
        text-decoration: none;
        transition: all 0.3s ease;
        font-size: 0.95rem;
    }

    .btn-github {
        background: #54b435;
        color: white;
        border: none;
        cursor: pointer;
    }

    .btn-github:hover {
        background: #379237;
        transform: translateY(-2px);
    }

    .btn-github:disabled {
        background: #666;
        cursor: not-allowed;
        opacity: 0.7;
    }

    .btn-demo {
        background: var(--primary);
        color: white;
        border: none;
        cursor: pointer;
    }

    .btn-demo:hover:not(:disabled) {
        background: #5a52e0;
        transform: translateY(-2px);
    }

    .btn-demo:disabled {
        background: #666;
        cursor: not-allowed;
        opacity: 0.7;
    }

    @media (max-width: 992px) {
        .projects-grid {
            grid-template-columns: repeat(2, 1fr);
        }
    }

    @media (max-width: 768px) {
        .projects-grid {
            grid-template-columns: 1fr;
        }

        .section-header h2 {
            font-size: 2rem;
        }

        .modal-content {
            max-height: 90vh;
            width: 95%;
        }

        .modal-header {
            height: 140px;
        }

        .modal-body {
            padding: 20px;
        }

        .modal-body h3 {
            font-size: 1.5rem;
        }

        .screenshots-grid {
            grid-template-columns: 1fr;
        }

        .modal-links {
            flex-direction: column;
        }

        .modal-links button {
            width: 100%;
        }
    }

    @media (max-width: 480px) {
        .project-card .project-image {
            height: 160px;
        }
        
        .project-card .project-info {
            padding: 15px;
        }

        .modal-overlay {
            padding: 10px;
        }
    }
</style>
