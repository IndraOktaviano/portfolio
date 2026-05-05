<script>
  export let src;
  export let alt;
  export let onClose;
</script>

<div role="button" tabindex="0" class="lightbox-backdrop" onclick={onClose} onkeydown={onClose}>
  <div class="lightbox-content">
    <img {src} {alt} />
  </div>
</div>

<style>
  .lightbox-backdrop {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.8);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 9999;
  }

  .lightbox-content {
    background: white;
    padding: 20px;
    border-radius: 5px;
    text-align: center;
  }

  .lightbox-content img {
    max-width: 80vw;
    max-height: 80vh;
  }
</style>
