<script>
  import { skills } from '$lib/data/skills.js';
  import Icon from '$lib/components/Icon.svelte';
</script>

<section class="section" id="skills" style="background: var(--bg-card);">
  <div class="container">
    <div class="section-header">
      <h2>Teknologi <span class="highlight">Andalan</span></h2>
      <p>Teknologi dan perangkat yang saya gunakan untuk membangun solusi digital.</p>
    </div>
    <div class="skills-grid">
      {#each skills as skill, i}
        <div class="skill-card fade-in" style="animation-delay: {i * 0.1}s;">
          <div class="icon" style="background: {skill.color}33; color: {skill.color};">
            <Icon icon={skill.icon} width="40" />
          </div>
          <h4>{skill.name}</h4>
          <p>{skill.description}</p>
          <div class="skill-bar">
            <div class="fill" style="width: {skill.level}%;"></div>
          </div>
        </div>
      {/each}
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

  .skills-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 30px;
  }

  .skill-card {
    background: var(--bg-card);
    padding: 40px 30px;
    border-radius: 20px;
    text-align: center;
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
  }

  .skill-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 3px;
    background: var(--gradient-1);
    transform: scaleX(0);
    transition: transform 0.3s ease;
  }

  .skill-card:hover::before {
    transform: scaleX(1);
  }

  .skill-card:hover {
    transform: translateY(-10px);
    box-shadow: var(--shadow);
    background: var(--bg-card-hover);
  }

  .skill-card .icon {
    width: 80px;
    height: 80px;
    margin: 0 auto 20px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2rem;
  }

  .skill-card h4 {
    font-size: 1.2rem;
    margin-bottom: 10px;
  }

  .skill-card p {
    color: var(--text-secondary);
    font-size: 0.9rem;
  }

  .skill-bar {
    margin-top: 15px;
    height: 6px;
    background: rgba(0, 0, 0, 0.1);
    border-radius: 3px;
    overflow: hidden;
  }

  :global([data-theme='dark']) .skill-bar {
    background: rgba(255, 255, 255, 0.1);
  }

  .skill-bar .fill {
    height: 100%;
    border-radius: 3px;
    background: var(--gradient-1);
    transition: width 1s ease;
  }

  .fade-in {
    opacity: 0;
    animation: fadeIn 0.6s ease forwards;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @media (max-width: 992px) {
    .skills-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 768px) {
    .section-header h2 {
      font-size: 2rem;
    }
  }

  @media (max-width: 480px) {
    .skills-grid {
      grid-template-columns: 1fr;
    }

    .skill-card {
      padding: 30px 20px;
    }
  }
</style>
