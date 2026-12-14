# Como usar e manter a página de links

## Para o visitante

1. Abra o endereço público de Michel Investidor.
2. Use **Confira este curso na Hotmart!** para abrir a página do curso de consultoria individual.
3. Use **Entrar no grupo do WhatsApp** para abrir o convite da comunidade.
4. Use **Acompanhar no YouTube** para acessar o canal.
5. Use **Seguir no Instagram** para acessar o perfil.

## Para atualizar um link

1. Abra `index.html`.
2. Localize o botão pelo texto visível.
3. Troque apenas o valor do atributo `href`.
4. Teste o botão em navegador antes de publicar.
5. Atualize `DOCUMENTACAO-SISTEMA.md` se o destino ou a finalidade mudar.

## Identidade visual

A página principal apresenta o card da Hotmart com ícone em imagem, WhatsApp em verde, YouTube em vermelho e Instagram em degradê. A tipografia usa fontes sem serifa disponíveis no próprio sistema do visitante, sem carregar uma fonte externa.

O fundo é carvão suavizado, com verde escuro nos botões e dourado em pequenos detalhes.

Os links têm efeitos sutis de interação; dispositivos configurados para reduzir movimento não exibem as animações adicionais.

Ao abrir a página, os elementos aparecem em sequência e a foto e o WhatsApp recebem um brilho breve. Ao tocar em um canal, o botão oferece resposta visual antes de abrir o destino.

## Para comparar e escolher uma variação

1. Inicie o servidor local com `node scripts/serve.mjs`.
2. Abra `http://127.0.0.1:4173/variacoes/`.
3. Compare **Mercado**, **Premium** e **Claro** no celular e no computador.
4. Escolha uma direção antes de substituir a página principal.

As propostas seguem a estrutura das páginas de referência da Avadesk: cartão central, foto, identificação e botões grandes. A relação com a bolsa aparece nas cores, no fundo quadriculado e em textos curtos, sem exibir cotações inventadas.

## Para trocar a foto

1. Gere a nova imagem em WebP e JPG.
2. Substitua `assets/michel-investidor.webp` e `assets/michel-investidor.jpg`.
3. Mantenha a mesma proporção nos dois arquivos.
4. Atualize `width`, `height` e o texto alternativo em `index.html` se a imagem mudar de dimensões ou conteúdo.

O ícone do card da Hotmart fica em `assets/curso-hotmart.jpg`. Para trocá-lo, substitua esse arquivo mantendo o formato JPG e uma imagem quadrada.

## Para publicar no Cloudflare Pages

1. Envie o projeto para um repositório Git.
2. No Cloudflare, abra **Workers & Pages** e crie um projeto Pages conectado ao repositório.
3. Selecione a branch `main`.
4. Use `exit 0` como comando de build.
5. Use `.` como diretório de saída.
6. Publique e teste a URL `*.pages.dev` fornecida.
7. Depois de configurar um domínio definitivo, atualize os metadados de imagem social para usar a URL absoluta desse domínio.

Não há painel administrativo: alterações são feitas diretamente nos arquivos e publicadas novamente.
