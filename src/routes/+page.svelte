<script>
  import '../app.css';
  import Navbar from '$lib/components/Navbar.svelte';
  import Hero from '$lib/components/Hero.svelte';
  import About from '$lib/components/About.svelte';
  import Skills from '$lib/components/Skills.svelte';
  import Projects from '$lib/components/Projects.svelte';
  import Stats from '$lib/components/Stats.svelte';
  import Contact from '$lib/components/Contact.svelte';
  import Footer from '$lib/components/Footer.svelte';
</script>

<svelte:head>
  <title>Indra Oktaviano | Full Stack Developer & Web Developer Indonesia</title>
</svelte:head>

<Navbar />
<main>
  <Hero />
  <About />
  <Skills />
  <Projects />
  <Stats />
  <Contact />
</main>
<Footer />