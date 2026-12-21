# Conecta Benefícios — nova landing page

Preview da nova landing page do Cartão Conecta Benefícios (cartão de benefícios em saúde).

**Stack:** HTML + CSS + JavaScript puros, sem framework e sem dependências em tempo de execução (melhor Core Web Vitals). Fontes: Manrope e Inter (manual da marca).

## Estrutura
```
index.html            página completa (SEO, dados estruturados, FAQ)
assets/css/style.css  estilos (tokens da marca no :root)
assets/js/main.js     hero com vídeo que expande no scroll, WhatsApp, menu
assets/img/           logo, pôsteres dos vídeos, fotos
robots.txt            bloqueia indexação do preview
sitemap.xml, llms.txt arquivos de SEO e GEO para o domínio oficial
```

## Antes de ir para o domínio oficial
1. `assets/js/main.js`: WhatsApp configurado como 5531990135638 (campanha). Trocar aqui se mudar.
2. `index.html`: remover `<meta name="robots" content="noindex, nofollow">`.
3. `robots.txt`: liberar indexação (instruções no próprio arquivo).
4. Substituir depoimento, nº de beneficiários e CNPJ (marcados com colchetes).
5. Baixar os vídeos do Pexels e hospedar no próprio domínio (hoje são carregados direto do Pexels).

Vídeos: Pexels (licença gratuita). Fotos: Unsplash.
