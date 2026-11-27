# Pulso

Site institucional da Pulso, agência de marketing digital focada em estruturar a captação de clientes para profissionais autônomos. Projeto de portfólio desenvolvido com SvelteKit, Svelte 5, TypeScript e CSS.

## Recursos

- Layout responsivo e navegação móvel acessível.
- Apresentação de serviços e processo comercial.
- Diagnóstico de perfil que gera uma mensagem para o WhatsApp; os dados não são armazenados.
- SEO técnico, metadados e pré-renderização estática.
- Fontes locais e suporte à preferência por movimento reduzido.

## Executar localmente

Requer Node.js 22 ou superior.

```sh
npm ci
npm run dev
```

Checagens e build:

```sh
npm run check
npm run build
```

## GitHub Pages

O workflow em .github/workflows/deploy.yml compila o projeto para o repositório . Para publicar, habilite **Settings → Pages → Build and deployment → GitHub Actions**. A URL esperada é https://ghosoares.github.io/pulso-sveltkit/.

## Observação

O formulário monta uma mensagem e abre o WhatsApp para o visitante revisar e enviar. O site não armazena os dados. Os exemplos de resultados são ilustrativos e não representam garantias de desempenho.
