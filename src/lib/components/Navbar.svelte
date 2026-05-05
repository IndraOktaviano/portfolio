<script>
  import { onMount } from 'svelte';
  import { theme } from '$lib/stores/theme.js';
  import Icon from '$lib/components/Icon.svelte';

  let scrolled = false;
  let menuOpen = false;

  onMount(() => {
    theme.init();
    const handleScroll = () => {
      scrolled = window.scrollY > 50;
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  });

  function toggleTheme() {
    theme.toggle();
  }

  function toggleMenu() {
    menuOpen = !menuOpen;
  }

  function closeMenu() {
    menuOpen = false;
  }
</script>

<nav class:scrolled>
  <div class="nav-content">
    <a href="#home" class="logo">&lt;IO /&gt;</a>
    <div class="nav-right">
      <ul class="nav-links" class:open={menuOpen}>
        <li><a href="#home" onclick={closeMenu}>Home</a></li>
        <li><a href="#about" onclick={closeMenu}>About</a></li>
        <li><a href="#skills" onclick={closeMenu}>Skills</a></li>
        <li><a href="#projects" onclick={closeMenu}>Projects</a></li>
        <li><a href="#contact" onclick={closeMenu}>Contact</a></li>
      </ul>
      <button class="theme-toggle" onclick={toggleTheme} aria-label="Toggle theme">
        <span class="sun"><Icon icon="ph:sun-fill" width="12" /></span>
        <span class="moon"><Icon icon="ph:moon-fill" width="12" /></span>
      </button>
      <button class="hamburger" class:open={menuOpen} onclick={toggleMenu} aria-label="Toggle menu">
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
  </div>
</nav>

<style>
  nav {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    padding: 20px 0;
    z-index: 1000;
    transition: all 0.3s ease;
    background: var(--nav-bg);
    backdrop-filter: blur(20px);
  }

  nav.scrolled {
    padding: 15px 0;
    box-shadow: 0 5px 30px rgba(0, 0, 0, 0.15);
  }

  .nav-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
  }

  .logo {
    font-size: 1.8rem;
    font-weight: 800;
    background: var(--gradient-1);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    text-decoration: none;
  }

  .nav-right {
    display: flex;
    align-items: center;
    gap: 30px;
  }

  .nav-links {
    display: flex;
    gap: 40px;
    list-style: none;
  }

  .nav-links a {
    color: var(--text-secondary);
    text-decoration: none;
    font-weight: 500;
    transition: all 0.3s ease;
    position: relative;
  }

  .nav-links a::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 0;
    height: 2px;
    background: var(--gradient-1);
    transition: width 0.3s ease;
  }

  .nav-links a:hover {
    color: var(--text-primary);
  }

  .nav-links a:hover::after {
    width: 100%;
  }

  .theme-toggle {
    width: 50px;
    height: 26px;
    background: var(--bg-card);
    border-radius: 50px;
    position: relative;
    cursor: pointer;
    transition: all 0.3s ease;
    border: 2px solid var(--primary);
  }

  .theme-toggle::before {
    content: '';
    position: absolute;
    width: 20px;
    height: 20px;
    background: var(--gradient-1);
    border-radius: 50%;
    top: 1px;
    left: 2px;
    transition: all 0.3s ease;
  }

  :global([data-theme='dark']) .theme-toggle::before {
    left: calc(100% - 22px);
  }

  .theme-toggle .sun {
    position: absolute;
    top: 50%;
    left: 5px;
    transform: translateY(-50%);
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fbbf24;
    z-index: 1;
  }

  .theme-toggle .moon {
    position: absolute;
    top: 50%;
    right: 5px;
    transform: translateY(-50%);
    display: flex;
    align-items: center;
    justify-content: center;
    color: #818cf8;
    z-index: 1;
  }

  :global([data-theme='light']) .theme-toggle .sun {
    opacity: 0.4;
  }

  :global([data-theme='dark']) .theme-toggle .moon {
    opacity: 0.4;
  }

  .hamburger {
    display: none;
    flex-direction: column;
    gap: 5px;
    cursor: pointer;
    background: none;
    border: none;
    padding: 0;
  }

  .hamburger span {
    width: 25px;
    height: 3px;
    background: var(--text-primary);
    border-radius: 3px;
    transition: all 0.3s ease;
  }

  @media (max-width: 768px) {
    nav {
        padding: 15px 0;
    }

    .nav-links {
      display: none;
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      flex-direction: column;
      background: var(--nav-bg);
      padding: 40px 20px;
      gap: 25px;
      text-align: center;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
      border-top: 1px solid rgba(108, 99, 255, 0.1);
    }

    .nav-links.open {
      display: flex;
    }

    .nav-links a {
        font-size: 1.2rem;
    }

    .hamburger {
      display: flex;
    }

    .hamburger.open span:nth-child(1) {
        transform: translateY(8px) rotate(45deg);
    }

    .hamburger.open span:nth-child(2) {
        opacity: 0;
    }

    .hamburger.open span:nth-child(3) {
        transform: translateY(-8px) rotate(-45deg);
    }
  }
</style>
