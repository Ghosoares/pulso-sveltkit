<script lang="ts">
  import { site } from '$lib/config/site';
  import { buildWhatsappUrl } from '$lib/utils/whatsapp';

  let messageUrl = $state('');
  let error = $state('');
  let continueLink = $state<HTMLAnchorElement>();

  function prepareMessage(event: SubmitEvent) {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const profession = String(data.get('profession') ?? '').trim();
    const profile = String(data.get('profile') ?? '').trim().replace(/^@/, '');

    if (!name || !profession) {
      error = 'Preencha seu nome e sua profissão.';
      form.querySelector<HTMLInputElement>(name ? '#diagnostic-profession' : '#diagnostic-name')?.focus();
      return;
    }

    const message = [
      'Olá, quero o diagnóstico gratuito do meu perfil.',
      `Nome: ${name}`,
      `Profissão: ${profession}`,
      ...(profile ? [`Instagram: @${profile}`] : [])
    ].join('\n');

    error = '';
    messageUrl = buildWhatsappUrl(site.whatsappPhone, message);
    requestAnimationFrame(() => continueLink?.focus());
  }
</script>

<details>
  <summary>Preencher pré-diagnóstico</summary>
  <form onsubmit={prepareMessage} oninput={() => { messageUrl = ''; error = ''; }}>
    <p>Usamos os dados para montar sua mensagem. Você confirma o envio no WhatsApp.</p>
    <label for="diagnostic-name">Seu nome</label>
    <input id="diagnostic-name" name="name" autocomplete="name" required maxlength="80" />
    <label for="diagnostic-profession">Sua profissão</label>
    <input id="diagnostic-profession" name="profession" autocomplete="organization-title" required maxlength="80" />
    <label for="diagnostic-profile">Instagram <span>(opcional)</span></label>
    <input id="diagnostic-profile" name="profile" placeholder="@seuperfil" autocomplete="off"
      autocapitalize="none" spellcheck="false" maxlength="31" pattern={'@?[A-Za-z0-9_.]{1,30}'}
      title="Informe só o nome de usuário do Instagram, com ou sem @" />
    <div aria-live="polite">{#if error}<p class="error">{error}</p>{/if}</div>
    {#if messageUrl}
      <a bind:this={continueLink} class="button" href={messageUrl} target="_blank" rel="noopener noreferrer">
        Revisar no WhatsApp<span class="sr-only"> (abre em nova aba)</span>
      </a>
    {:else}
      <button class="button ghost" type="submit">Preparar mensagem</button>
    {/if}
  </form>
</details>

<style>
  details { max-width: 510px; margin: 24px auto 0; text-align: left; }
  summary { padding: 12px 14px; min-height: 44px; cursor: pointer; text-align: center; color: var(--signal); }
  details[open] { background: var(--bg); border: 1px solid var(--line); border-radius: 16px; }
  form { padding: 0 20px 20px; }
  form p { font-size: .9rem; margin-bottom: 12px; }
  label { display: block; margin: 12px 0 4px; }
  label span { color: var(--silver); }
  input {
    width: 100%;
    min-height: 44px;
    border: 1px solid var(--silver-noise);
    border-radius: 8px;
    padding: 8px 12px;
    background: var(--surface);
    color: var(--text);
    font: inherit;
  }
  details .button { width: 100%; cursor: pointer; margin-top: 17px; }
  form .error { margin-top: 12px; color: var(--signal-light); }
</style>
