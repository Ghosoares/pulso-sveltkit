<script lang="ts">
  import { base } from '$app/paths';
  import { tick } from 'svelte';

  let ready = $state(false);
  $effect(() => { ready = true; });
  let firstLink = $state<HTMLAnchorElement>();
  let open = $state(false);
  let toggle = $state<HTMLButtonElement>();
  const links = [
    { href: '#metodo', label: 'Método' },
    { href: '#oferta', label: 'Oferta' },
    { href: '#quem-somos', label: 'Quem somos' }
  ];

  async function toggleMenu() {
    open = !open;
    if (open) {
      await tick();
      firstLink?.focus();
    }
  }

  function handleEscape(event: KeyboardEvent) {
    if (event.key === 'Escape' && open) {
      open = false;
      toggle?.focus();
    }
  }
</script>

<svelte:window onkeydown={handleEscape} />
<header>
  <nav class="nav wrap" aria-label="Navegação principal">
    <a class="logo" href="#inicio" aria-label="Pulso, início"><img src={base + "/pulso-logo.svg"} alt="" width="126" height="47" /></a>
    <div class="links" class:open id="section-nav">
      {#each links as link, index}
        {#if index === 0}
          <a bind:this={firstLink} href={link.href} onclick={() => { open = false; }}>{link.label}</a>
        {:else}
          <a href={link.href} onclick={() => { open = false; }}>{link.label}</a>
        {/if}
      {/each}
    </div>
    <div class="nav-right">
      <a class="button ghost small" href="#cta" onclick={() => { open = false; }}>Diagnóstico gratuito</a>
      {#if ready}<button bind:this={toggle} type="button" aria-controls="section-nav" aria-expanded={open}
        onclick={toggleMenu}>Menu</button>{/if}
    </div>
  </nav>
</header>

<style>
  .links { display: flex; align-items: center; gap: 24px; }
  .links a { display: flex; align-items: center; min-height: 44px; color: var(--silver); }
  .links a:hover { color: var(--signal); }
  button { display: none; }
  @media (max-width: 767px) {
    .nav { gap: 8px; }
    .nav-right { gap: 8px; }
    button {
      display: block;
      min-height: 44px;
      padding: 0 9px;
      background: transparent;
      border: 1px solid var(--silver-noise);
      border-radius: 8px;
      color: var(--text);
      font: inherit;
      font-size: .75rem;
      cursor: pointer;
    }
    .links {
      display: none;
      position: absolute;
      inset: 100% 0 auto;
      background: var(--surface);
      padding: 12px 20px;
      border-bottom: 1px solid var(--line);
    }
    .links.open { display: grid; gap: 0; }
  }
</style>
