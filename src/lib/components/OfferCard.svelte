<script lang="ts">
  let { name, price, unit, description, items, featured = false }: {
    name: string;
    price: string;
    unit: string;
    description: string;
    items: string[];
    featured?: boolean;
  } = $props();
</script>

<article class:featured>
  <div class="offer-label">
    <h3>{name}</h3>
    <span class="pill" class:subtle={!featured}>{featured ? 'Comece aqui' : 'Serviço recorrente'}</span>
  </div>
  <div class="price"><span>R$</span> {price}<small>/ {unit}</small></div>
  <p class="offer-desc">{description}</p>
  <ul>
    {#each items as item}
      <li><span aria-hidden="true">✓</span>{item}</li>
    {/each}
  </ul>
  <a class="button" class:ghost={!featured} href="#cta">
    {featured ? 'Quero meu diagnóstico gratuito' : 'Conversar sobre continuidade'}
  </a>
</article>
