<script>
  import Icon from '$lib/components/Icon.svelte';
</script>

<footer>
  <div class="container">
    <p>
      &copy; 2026 Indra Oktaviano. Built with <span class="heart" style="color: #ff6b6b;"><Icon icon="ph:heart-fill" width="16" /></span> and
      <a href="https://svelte.dev" target="_blank" rel="noopener noreferrer" aria-label="Svelte">
        <Icon icon="logos:svelte-icon" width="16" />
      </a>
    </p>
  </div>
</footer>

<style>
  footer {
    background: var(--bg-card);
    padding: 40px 0;
    text-align: center;
  }

  footer p {
    color: var(--text-secondary);
  }

  footer a {
    color: var(--primary);
    text-decoration: none;
  }
</style>
