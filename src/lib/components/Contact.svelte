<script>
  import Icon from '$lib/components/Icon.svelte';
  import emailjs from '@emailjs/browser';
  import {
    PUBLIC_EMAILJS_SERVICE_ID,
    PUBLIC_EMAILJS_TEMPLATE_ID,
    PUBLIC_EMAILJS_PUBLIC_KEY
  } from '$env/static/public';

  let name = $state('');
  let email = $state('');
  let subject = $state('');
  let message = $state('');

  let isSending = $state(false);
  let status = $state(null); // 'success' | 'error' | null
  let statusMessage = $state('');

  async function handleSubmit(e) {
    e.preventDefault();

    // Validasi sederhana
    if (!name || !email || !subject || !message) {
      status = 'error';
      statusMessage = 'Mohon lengkapi semua field.';
      return;
    }

    isSending = true;
    status = null;

    const templateParams = {
      title: subject,
      name: name,
      message: message,
      email: email
    };

    try {
      await emailjs.send(
        PUBLIC_EMAILJS_SERVICE_ID,
        PUBLIC_EMAILJS_TEMPLATE_ID,
        templateParams,
        PUBLIC_EMAILJS_PUBLIC_KEY
      );

      status = 'success';
      statusMessage = 'Pesan berhasil dikirim! Saya akan segera menghubungi kamu.';

      // Reset form
      name = '';
      email = '';
      subject = '';
      message = '';
    } catch (error) {
      console.error('FAILED...', error);
      status = 'error';
      statusMessage = 'Maaf, terjadi kesalahan. Silakan coba lagi nanti atau hubungi melalui WhatsApp.';
    } finally {
      isSending = false;
    }
  }
</script>

<section class="section" id="contact">
  <div class="container">
    <div class="section-header">
      <h2>Let’s Build Something Great Together</h2>
      <p>Punya ide? Saya bantu wujudkan jadi produk nyata.</p>
    </div>
    <div class="contact-content">
      <div class="contact-info fade-in">
        <h3>Siap bantu kamu membangun solusi digital yang impactful</h3>
        <p>
            Saya membantu mengubah ide menjadi produk digital yang cepat, scalable, dan tepat guna.
            Baik itu website, sistem internal, atau aplikasi—saya siap jadi partner teknis yang bisa diandalkan dari awal hingga deploy.
        </p>
        <div class="contact-item">
          <div class="icon-box">
            <Icon icon="ph:envelope-fill" width="24" />
          </div>
          <div>
            <h5>Email</h5>
            <p><a href="mailto:indra.oktaviano@gmail.com">indra.oktaviano@gmail.com</a></p>
          </div>
        </div>
        <div class="contact-item">
          <div class="icon-box">
            <Icon icon="ph:whatsapp-logo" width="24" />
          </div>
          <div>
            <h5>WhatsApp</h5>
            <p><a href="https://wa.me/6285760222235" aria-label="WhatsApp">+62 857 60 2222 35</a></p>
          </div>
        </div>
        <div class="contact-item">
          <div class="icon-box">
            <Icon icon="ph:map-pin-fill" width="24" />
          </div>
          <div>
            <h5>Location</h5>
            <p>Tangerang Selatan, Indonesia (Available Remote)</p>
          </div>
        </div>
        <div class="social-links">
          <a href="https://github.com/indraoktaviano" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <Icon icon="ph:github-logo" width="24" />
          </a>
          <a href="https://linkedin.com/in/indra-oktaviano-ab0952161" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <Icon icon="ph:linkedin-logo" width="24" />
          </a>
          <a href="https://instagram.com/i.oktaviano" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <Icon icon="ph:instagram-logo" width="24" />
          </a>
        </div>
      </div>
      <div class="contact-form fade-in">
        <form onsubmit={handleSubmit}>
          {#if status}
            <div class="status-message {status}">
              <Icon icon={status === 'success' ? 'ph:check-circle-fill' : 'ph:warning-circle-fill'} />
              <span>{statusMessage}</span>
            </div>
          {/if}

          <div class="form-group">
            <label for="name">Nama Lengkap</label>
            <input type="text" id="name" bind:value={name} placeholder="Masukkan nama kamu" required />
          </div>
          <div class="form-group">
            <label for="email">Email</label>
            <input type="email" id="email" bind:value={email} placeholder="email@example.com" required />
          </div>
          <div class="form-group">
            <label for="subject">Subject</label>
            <input type="text" id="subject" bind:value={subject} placeholder="Subject pesan" required />
          </div>
          <div class="form-group">
            <label for="message">Pesan</label>
            <textarea id="message" bind:value={message} placeholder="Tulis pesan kamu di sini..." required></textarea>
          </div>
          <button type="submit" class="btn btn-primary" disabled={isSending}>
            {#if isSending}
              <Icon icon="ph:spinner-gap-bold" class="animate-spin" /> Mengirim...
            {:else}
              <Icon icon="ph:paper-plane-right-fill" /> Kirim Pesan
            {/if}
          </button>
        </form>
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

  .section-header p {
    color: var(--text-secondary);
    font-size: 1.1rem;
    max-width: 600px;
    margin: 0 auto;
  }

  .contact-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 60px;
  }

  .contact-info h3 {
    font-size: 2rem;
    margin-bottom: 20px;
  }

  .contact-info > p {
    color: var(--text-secondary);
    margin-bottom: 40px;
    line-height: 1.8;
  }

  .contact-item {
    display: flex;
    align-items: center;
    gap: 20px;
    margin-bottom: 25px;
  }

  .contact-item .icon-box {
    width: 60px;
    height: 60px;
    border-radius: 15px;
    background: rgba(108, 99, 255, 0.1);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .contact-item .icon-box :global(svg) {
    width: 24px;
    height: 24px;
    color: var(--primary);
  }

  .contact-item h5 {
    font-size: 0.9rem;
    color: var(--text-secondary);
    margin-bottom: 5px;
  }

  .contact-item p {
    font-weight: 500;
  }

  .contact-item p a {
    color: inherit;
    text-decoration: none;
    transition: color 0.3s ease;
  }

  .contact-item p a:hover {
    color: var(--primary);
  }

  .social-links {
    display: flex;
    gap: 15px;
    margin-top: 40px;
  }

  .social-links a {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: var(--bg-card);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--text-secondary);
    font-size: 1.2rem;
    transition: all 0.3s ease;
    text-decoration: none;
  }

  .social-links a:hover {
    background: var(--primary);
    color: white;
    transform: translateY(-5px);
  }

  .contact-form {
    background: var(--bg-card);
    padding: 40px;
    border-radius: 20px;
  }

  .status-message {
    padding: 15px 20px;
    border-radius: 10px;
    margin-bottom: 25px;
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 0.9rem;
    line-height: 1.4;
  }

  .status-message.success {
    background: rgba(16, 185, 129, 0.1);
    color: #10b981;
    border: 1px solid rgba(16, 185, 129, 0.2);
  }

  .status-message.error {
    background: rgba(239, 68, 68, 0.1);
    color: #ef4444;
    border: 1px solid rgba(239, 68, 68, 0.2);
  }

  .form-group {
    margin-bottom: 25px;
  }

  .form-group label {
    display: block;
    margin-bottom: 10px;
    font-weight: 500;
  }

  .form-group input,
  .form-group textarea {
    width: 100%;
    padding: 15px 20px;
    background: var(--bg-dark);
    border: 2px solid transparent;
    border-radius: 10px;
    color: var(--text-primary);
    font-family: 'Poppins', sans-serif;
    font-size: 1rem;
    transition: all 0.3s ease;
  }

  .form-group input:focus,
  .form-group textarea:focus {
    outline: none;
    border-color: var(--primary);
  }

  .form-group textarea {
    min-height: 150px;
    resize: vertical;
  }

  .contact-form .btn {
    width: 100%;
    justify-content: center;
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
    border: none;
    cursor: pointer;
  }

  .btn:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }

  .btn-primary {
    background: var(--gradient-1);
    color: white;
    box-shadow: 0 10px 30px rgba(108, 99, 255, 0.4);
  }

  .btn-primary:hover:not(:disabled) {
    transform: translateY(-3px);
    box-shadow: 0 15px 40px rgba(108, 99, 255, 0.5);
  }

  :global(.animate-spin) {
    animation: spin 1s linear infinite;
  }

  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  @media (max-width: 992px) {
    .contact-content {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 768px) {
    .section-header h2 {
      font-size: 2rem;
    }

    .contact-info h3 {
        font-size: 1.6rem;
    }

    .contact-form {
        padding: 25px;
    }
  }

  @media (max-width: 480px) {
    .section {
        padding: 60px 0;
    }

    .contact-item {
        gap: 15px;
    }

    .contact-item .icon-box {
        width: 50px;
        height: 50px;
    }
  }
</style>
