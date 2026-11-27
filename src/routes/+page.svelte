<script lang="ts">
  import { base } from '$app/paths';
  import Nav from '$lib/components/Nav.svelte';
  import DiagnosticForm from '$lib/components/DiagnosticForm.svelte';
  import OfferCard from '$lib/components/OfferCard.svelte';
  import SeoHead from '$lib/components/SeoHead.svelte';
  import PulseLine from '$lib/components/PulseLine.svelte';
  import { site } from '$lib/config/site';
  import { stages, foundation, ongoing } from '$lib/content';

  let ready = $state(false);
  $effect(() => { ready = true; });
</script>

<SeoHead />
<a class="skip" href="#conteudo">Pular para o conteúdo</a>
<Nav />

<main id="conteudo" tabindex="-1">
  <section class="hero wrap" id="inicio" aria-labelledby="hero-title">
    <div>
      <p class="eyebrow">Captação para autônomos</p>
      <h1 id="hero-title">Crie um caminho para captar clientes além das indicações.</h1>
      <p class="lead">A Pulso ajuda quem já vive da própria profissão a organizar o posicionamento, o conteúdo e as conversas no Instagram.</p>
      <a class="button" href="#cta">Quero meu diagnóstico gratuito</a>
      <p class="note">20 minutos com Gustavo, sem compromisso.</p>
    </div>
    <figure class="hero-figure" aria-label="Do ruído ao sinal. Do sinal ao ritmo.">
      <PulseLine />
      <figcaption aria-hidden="true"><span>Ruído</span><span>Sinal</span><span>Ritmo</span></figcaption>
    </figure>
  </section>

  <section class="wrap section audience" aria-labelledby="audience-title">
    <p class="eyebrow">Para quem é</p>
    <h2 id="audience-title">Você atende bem. Como chega o próximo cliente?</h2>
    <div>
      <p>Quando quase todo cliente vem por indicação, fica difícil planejar a agenda. E postar com frequência, por si só, não explica por que alguém deveria contratar você.</p>
      <p>O método foi pensado para autônomos de serviço, como psicólogos, terapeutas, mentores, professores particulares e personal trainers.</p>
    </div>
  </section>

  <section class="wrap section method" id="metodo" tabindex="-1" aria-labelledby="method-title">
    <div>
      <p class="eyebrow">Método</p>
      <h2 id="method-title">Sistema de Captação Estruturada</h2>
      <p class="lead">Quatro fases para organizar o perfil e criar um processo de conversa com potenciais clientes.</p>
      <p class="note">Ciclo completo: 31 a 35 dias.</p>
    </div>
    <ol>
      {#each stages as stage, index}
        <li>
          <span class="stage-number" aria-hidden="true">0{index + 1}</span>
          <div><h3>{stage.name}</h3><p>{stage.text}</p></div>
          <span class="stage-time">{stage.time}</span>
        </li>
      {/each}
    </ol>
  </section>

  <section class="wrap section" id="oferta" tabindex="-1" aria-labelledby="offer-title">
    <p class="eyebrow">Oferta</p>
    <h2 id="offer-title">Comece pela Fundação.</h2>
    <p class="lead offer-intro">Organize a base do perfil e avalie o trabalho antes de decidir pela execução mensal.</p>
    <div class="offers">
      <OfferCard name="Fundação" price="400" unit="pagamento único"
        description="Inclui posicionamento, mensagem e o planejamento dos primeiros conteúdos."
        items={foundation} featured />
      <OfferCard name="Execução Contínua" price="500" unit="mês"
        description="Para quem quer manter a produção e os ajustes de comunicação em andamento."
        items={ongoing} />
    </div>
    <p class="note">Valores da fase de prova, para os primeiros clientes.</p>
    <details class="samples">
      <summary>Ver exemplos dos entregáveis</summary>
      <p class="note">Exemplos ilustrativos para um perfil fictício de professora de inglês.</p>
      <div class="sample-grid">
        <div><h3>Trecho de bio</h3><p>Inglês para profissionais que precisam falar em reuniões. Aulas individuais com prática de situações do seu trabalho.</p></div>
        <div><h3>Trecho de script de DM</h3><p>“Você quer ganhar confiança para falar em reuniões ou se preparar para uma entrevista? Assim consigo te explicar qual formato de aula faz mais sentido.”</p></div>
      </div>
    </details>
  </section>

  <section class="wrap section about" id="quem-somos" tabindex="-1" aria-labelledby="about-title">
    <div><p class="eyebrow">Quem somos</p><h2 id="about-title">Quem faz a Pulso</h2></div>
    <div class="team">
      <article><h3>Gustavo Soares</h3><p>Estratégia, copy e programação. Conduz o diagnóstico inicial.</p></article>
      <article><h3>Davi</h3><p>Design, edição de vídeo e identidade visual.</p></article>
    </div>
  </section>

  <section class="contact" id="cta" tabindex="-1" aria-labelledby="cta-title">
    <div class="wrap">
      <p class="eyebrow">Diagnóstico gratuito</p>
      <h2 id="cta-title">Vamos olhar seu perfil juntos?</h2>
      <p class="lead">Em 20 minutos, você conversa com Gustavo sobre o que pode melhorar na sua captação e avalia se a Fundação faz sentido.</p>
      <a class="button" href={site.whatsapp} target="_blank" rel="noopener noreferrer">Falar no WhatsApp<span class="sr-only"> (abre em nova aba)</span></a>
      {#if ready}<DiagnosticForm />{/if}
    </div>
  </section>
</main>

<footer class="wrap">
  <a class="logo" href="#inicio" aria-label="Pulso, início"><img src={base + '/pulso-logo.svg'} width="126" height="47" alt="" /></a>
  <p>Rio de Janeiro · 2026</p>
  <div class="footer-links">
    <a href="https://instagram.com/osoares.gustavo">Instagram</a>
    <a href="https://github.com/Ghosoares">GitHub</a>
  </div>
</footer>
