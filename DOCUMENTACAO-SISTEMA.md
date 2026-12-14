# Michel Investidor — Documentação do Sistema

| Item | Valor |
|---|---|
| Versão do sistema | 1.4.0 — Card da Hotmart |
| Última atualização | 14/12/2026 — card do curso na Hotmart acima do WhatsApp |
| Fonte oficial | Este arquivo |
| Guia complementar | `docs/como-usar-o-sistema.md` |

## 1. Como usar este documento

Este arquivo é a fonte oficial do comportamento da página. Antes de alterar textos, links, aparência, segurança ou publicação, confira a seção correspondente e atualize esta documentação na mesma entrega.

## 2. Tecnologias utilizadas

| Camada | Tecnologia | Função |
|---|---|---|
| Estrutura | HTML5 | Conteúdo e links públicos |
| Aparência | CSS3 | Identidade visual, responsividade e animações |
| Desenvolvimento local | Node.js, sem pacotes | Servidor HTTP para conferir a página antes da publicação |
| Verificação | Node.js, sem pacotes | Confere links, arquivos, segurança, acessibilidade e imagens |
| Hospedagem prevista | Cloudflare Pages | Publicação dos arquivos estáticos |
| Imagens | WebP e JPG | Foto otimizada com formato de reserva e ícone do curso em JPG |

Não existe JavaScript enviado ao navegador. Também não existem backend, banco de dados, autenticação, formulário ou coleta de dados. O script `scripts/serve.mjs` é usado apenas para visualização local.

### 2.1 Histórico de versões

| Versão | Nome | Alteração | Rota |
|---|---|---|---|
| 1.0.0 | Links oficiais | Página inicial com WhatsApp, YouTube e Instagram, identidade preto e dourado e página 404 | `/` |
| 1.1.0 | Variações de mercado | Galeria com três fronts alternativos: Editorial, Aurora e Impacto | `/variacoes/` |
| 1.2.0 | Variações Avadesk | Propostas refeitas com cartão central, foto, identidade e botões: Mercado, Premium e Claro | `/variacoes/` |
| 1.3.0 | Identidade dos canais | Ícones sociais nas cores de cada rede e tipografia sem serifa na página principal | `/` |
| 1.3.1 | Identidade dos canais | Fundo carvão suavizado, botão principal verde escuro e dourado em detalhes | `/` |
| 1.3.2 | Identidade dos canais | Entrada suave e efeitos de interação nos links, respeitando movimento reduzido | `/` |
| 1.3.3 | Identidade dos canais | Sequência de abertura, brilho breve e resposta ao toque | `/` |
| 1.4.0 | Card da Hotmart | Card do curso de consultoria individual acima do WhatsApp, com ícone em imagem | `/` |

## 3. Mapa de telas e conexões

```text
Página inicial (/)
├── Confira este curso na Hotmart! → hotmart.com/.../consultoria-individual-michel-trindade
├── Entrar no grupo do WhatsApp → chat.whatsapp.com
├── Acompanhar no YouTube → youtube.com/@Michel_Investidor
├── Seguir no Instagram → instagram.com/michel_investidor
└── Feito por Avadesk → avadesk.com.br

Galeria de variações (/variacoes/)
├── Mercado → /variacoes/mercado.html
├── Premium → /variacoes/premium.html
└── Claro → /variacoes/claro.html

Cada variação → os mesmos destinos oficiais de WhatsApp, YouTube e Instagram

Endereço inexistente → 404.html → Voltar para a página inicial
```

## 4. Papéis e acesso

A página é pública e não exige login. Todo visitante pode visualizar e usar os links.

## 5. Índice de rotas e onde olhar no código

| Tela | Rota | Código |
|---|---|---|
| Links oficiais | `/` | `index.html`, `styles.css` |
| Galeria de variações | `/variacoes/` | `variacoes/index.html`, `variacoes/variacoes.css` |
| Proposta Mercado | `/variacoes/mercado.html` | `variacoes/mercado.html`, `variacoes/variacoes.css` |
| Proposta Premium | `/variacoes/premium.html` | `variacoes/premium.html`, `variacoes/variacoes.css` |
| Proposta Clara | `/variacoes/claro.html` | `variacoes/claro.html`, `variacoes/variacoes.css` |
| Página não encontrada | rota inexistente | `404.html`, `styles.css` |
| Segurança e cache | todas | `_headers` |
| Servidor de desenvolvimento | somente ambiente local | `scripts/serve.mjs` |
| Verificação automatizada | somente ambiente local | `scripts/check.mjs` |

## 6. Telas e fluxos

### 6.1 Links oficiais

| Seção | Elemento | Como funciona | Onde olhar no código |
|---|---|---|---|
| Identidade | Foto de Michel Trindade | Exibe WebP quando suportado e JPG como alternativa | `index.html`, `assets/` |
| Identidade | Michel Investidor | Nome principal da página | `index.html` |
| Identidade | @michel_investidor | Abre o Instagram oficial em nova aba | `index.html` |
| Canais | Confira este curso na Hotmart! | Abre a página do curso de consultoria individual, com ícone em imagem | `index.html`, `assets/curso-hotmart.jpg` |
| Canais | Entrar no grupo do WhatsApp | Abre o convite do grupo informado pelo cliente | `index.html` |
| Canais | Acompanhar no YouTube | Abre o canal oficial | `index.html` |
| Canais | Seguir no Instagram | Abre o perfil oficial | `index.html` |
| Rodapé | Feito por Avadesk | Abre o site da Avadesk | `index.html` |

A página principal usa uma família sem serifa nativa do sistema, sem download de fonte externa. Os ícones mantêm seus desenhos SVG e usam verde no WhatsApp, vermelho no YouTube e degradê no Instagram. O card da Hotmart usa a imagem enviada pelo cliente como ícone circular.

A paleta da página principal usa carvão e verde escuro, com dourado discreto em detalhes. O WhatsApp continua como ação principal, agoralogo abaixo do card do curso.

A página apresenta entrada suave e efeitos discretos ao interagir com os links. A preferência de movimento reduzido do dispositivo desativa esses efeitos adicionais.

Na abertura, cartão, foto, identificação e links entram em sequência; a foto e o WhatsApp recebem brilho breve. Ao pressionar um link, ele muda suavemente de escala e cor.

### 6.2 Página não encontrada

Quando um endereço inexistente for acessado, a página apresenta uma mensagem clara e um link para voltar aos links oficiais.

### 6.3 Variações visuais

| Direção | Linguagem visual | Relação com o mercado |
|---|---|---|
| Mercado | Preto, verde e fundo quadriculado | Leitura profissional e ligação discreta com o mercado financeiro |
| Premium | Preto, dourado e acabamento sóbrio | Aproveita a moldura dourada da foto e reforça autoridade |
| Claro | Marfim, verde e cartão iluminado | Leitura leve, confiável e próxima das referências claras |

As três direções adotam a mesma estrutura das referências fornecidas: cartão central estreito, imagem em destaque, identificação curta, ações empilhadas e assinatura discreta.

A galeria existe para comparação. Nenhuma variação substitui a página principal até o cliente escolher uma direção.

## 7. Regras de negócio

1. O card da Hotmart aparece acima do WhatsApp e abre o curso de consultoria individual em nova aba.
2. O WhatsApp é apresentado como grupo, pois o destino é um convite de grupo e não uma conversa individual.
3. WhatsApp é a ação principal; YouTube e Instagram são ações secundárias.
4. Links externos abrem em nova aba com `noopener noreferrer`.
5. A foto deve preservar a arte completa, sem recorte destrutivo.
6. A página não coleta, grava ou envia dados do visitante.
7. As variações devem preservar os destinos oficiais da página principal.
8. Os elementos de bolsa são conceituais e não exibem cotação, recomendação ou dado financeiro em tempo real.
9. As rotas de variação usam `noindex` enquanto forem propostas de escolha.

## 8. Como usar o sistema

1. Acesse a página publicada.
2. Escolha **Confira este curso na Hotmart!**, **Entrar no grupo do WhatsApp**, **Acompanhar no YouTube** ou **Seguir no Instagram**.
3. O destino escolhido será aberto em nova aba ou no aplicativo correspondente, conforme o dispositivo.

Para manutenção e publicação, consulte `docs/como-usar-o-sistema.md` e `README.md`.

Para comparar os fronts, acesse `/variacoes/` e abra cada proposta. A escolha não altera `/` automaticamente.

## 9. Checklist de validação

- Conferir a página em 320, 375, 768 e 1280 pixels.
- Confirmar ausência de rolagem horizontal.
- Testar os quatro links externos e o link da Avadesk.
- Confirmar que o card da Hotmart vem antes do WhatsApp e abre o curso correto.
- Navegar pelos links usando Tab e verificar foco visível.
- Verificar a foto em WebP e a alternativa JPG.
- Verificar o ícone do curso em `assets/curso-hotmart.jpg`.
- Verificar a preferência de movimento reduzido.
- Confirmar o funcionamento de `/` e da página 404 em servidor HTTP.
- Executar `node scripts/check.mjs` sem falhas.
- Conferir Mercado, Premium e Claro em 320, 375, 768 e 1280 pixels.

## 10. Segurança

- O projeto não contém segredos nem dados privados.
- A política de segurança bloqueia scripts, formulários, frames, conexões e objetos não usados.
- O site envia headers contra interpretação incorreta de conteúdo, enquadramento por terceiros e vazamento excessivo de referência.
- Links externos usam isolamento de contexto.
- HTTPS será fornecido pelo ambiente de produção do Cloudflare.

## 11. Deploy e ambiente

Não existem variáveis de ambiente.

No Cloudflare Pages, usar:

| Configuração | Valor |
|---|---|
| Branch | `main` |
| Comando de build | `exit 0` |
| Diretório de saída | `.` |

O domínio final ainda não está definido. Depois da publicação, substituir as imagens sociais relativas por URLs absolutas do domínio final caso a plataforma de compartilhamento utilizada exija esse formato.

## 12. Ao atualizar este documento

Atualize a data da capa, o histórico de versões, a ficha da tela afetada, as regras e o guia sempre que o comportamento visível, os links ou a publicação mudarem.
