<script>
  import Icon from '$lib/components/Icon.svelte';
</script>

<section class="stats-section">
  <div class="container">
    <div class="stats-grid">
      <div class="stat-item fade-in">
        <Icon icon="ph:folder-simple-fill" width="40" />
        <h3>50+</h3>
        <p>Proyek Selesai</p>
      </div>
      <div class="stat-item fade-in">
        <Icon icon="ph:airplane-takeoff-fill" width="40" />
        <h3>6+</h3>
        <p>Tahun Pengalaman</p>
      </div>
      <div class="stat-item fade-in">
        <Icon icon="ph:brackets-angle-fill" width="40" />
        <h3>10+</h3>
        <p>Teknologi Digunakan</p>
      </div>
      <div class="stat-item fade-in">
        <Icon icon="ph:code-branch-fill" width="40" />
        <h5>100%</h5>
        <p>Klien Puas & Terbantu</p>
      </div>
    </div>
  </div>
</section>

<style>
  .stats-section {
    background: var(--bg-card);
    padding: 60px 0;
  }

  .stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 30px;
    text-align: center;
  }

  .stat-item {
    padding: 30px;
  }

  .stat-item :global(svg) {
    width: 40px;
    height: 40px;
    margin-bottom: 15px;
    color: var(--primary);
  }

  .stat-item h5 {
    font-size: 3rem;
  }

  .stat-item p {
    color: var(--text-secondary);
  }

  @media (max-width: 992px) {
    .stats-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 576px) {
    .stat-item h3, .stat-item h5 {
      font-size: 2.2rem;
    }
    
    .stat-item {
        padding: 20px 10px;
    }
  }

  @media (max-width: 400px) {
    .stats-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
