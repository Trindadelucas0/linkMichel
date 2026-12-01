# Michel Investidor — página de links

Página estática com os canais oficiais de Michel Investidor, preparada para publicação no Cloudflare Pages.

## Variações visuais

A página atual continua em `/`. As propostas alternativas ficam separadas para comparação:

| Direção | Rota | Conceito |
|---|---|---|
| Galeria | `/variacoes/` | Visão comparativa das três propostas |
| Mercado | `/variacoes/mercado.html` | Cartão escuro em preto e verde, direto e profissional |
| Premium | `/variacoes/premium.html` | Cartão sóbrio em preto e dourado |
| Claro | `/variacoes/claro.html` | Cartão leve em marfim e verde |

As alternativas usam os mesmos links oficiais e estão marcadas como `noindex` enquanto servem para escolha visual.

## Visualização local

Por usar caminhos absolutos a partir da raiz, visualize o projeto por um servidor HTTP local. Exemplos:

```powershell
node scripts/serve.mjs
```

Abra `http://127.0.0.1:4173`. O servidor usa apenas recursos nativos do Node.js e não instala pacotes.

## Verificação

```powershell
node scripts/check.mjs
```

O comando confere arquivos obrigatórios, links públicos, proteções externas, preferência de movimento reduzido, manifest e tamanho das imagens.

## Publicação no Cloudflare Pages

Configuração recomendada com repositório Git:

| Opção | Valor |
|---|---|
| Branch de produção | `main` |
| Framework preset | Nenhum |
| Comando de build | `exit 0` |
| Diretório de saída | `.` |

O arquivo `index.html` está na raiz e os headers de segurança ficam em `_headers`.

Também é possível usar o envio direto da pasta pelo painel do Cloudflare Pages. Antes de escolher, considere que um projeto criado por Direct Upload não pode ser convertido depois para integração Git no mesmo projeto.

## Manutenção

- Links e textos: `index.html`
- Aparência e responsividade: `styles.css`
- Foto principal: `assets/michel-investidor.webp` e `assets/michel-investidor.jpg`
- Headers de segurança e cache: `_headers`
- Servidor local de desenvolvimento: `scripts/serve.mjs`
- Verificação automatizada: `scripts/check.mjs`
- Variações e estilos alternativos: `variacoes/`
- Fonte oficial de comportamento: `DOCUMENTACAO-SISTEMA.md`

Ao trocar a foto, mantenha os dois formatos e atualize as dimensões do elemento `img` quando necessário.
