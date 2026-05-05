<script>
  import '../app.css';
  import { onMount } from 'svelte';
  import { page } from '$app/stores';

  export const prerender = true;

  onMount(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.fade-in').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  });

  $: seo = {
    title: $page.data.title || 'Indra Oktaviano | Full Stack Developer & Web Developer Indonesia',
    description: $page.data.description || 'Portfolio Indra Oktaviano - Full Stack Developer dengan pengalaman 3+ tahun. Spesialisasi dalam React, Node.js, Python, dan solusi digital inovatif.',
    ogImage: $page.data.ogImage || 'https://indra.netlify.app/og-image.png',
    url: $page.data.url || 'https://indra.netlify.app/'
  };
</script>

<svelte:head>
  <title>{seo.title}</title>
  <meta name="description" content={seo.description} />
  
  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="website" />
  <meta property="og:url" content={seo.url} />
  <meta property="og:title" content={seo.title} />
  <meta property="og:description" content={seo.description} />
  <meta property="og:image" content={seo.ogImage} />

  <!-- Twitter -->
  <meta property="twitter:card" content="summary_large_image" />
  <meta property="twitter:url" content={seo.url} />
  <meta property="twitter:title" content={seo.title} />
  <meta property="twitter:description" content={seo.description} />
  <meta property="twitter:image" content={seo.ogImage} />
</svelte:head>

<slot />