# Contrato de adaptação

## Escolha e briefing

Usar somente após escolha explícita do usuário no Site Studio. Ler `template.json`, briefing, evidências, contato validado e esta documentação. A base fornece composição e capacidades; os fatos vêm exclusivamente do briefing. Não reutilizar nomes, preços, FAQs ou descrições fictícias de FORMA como dados do cliente.

## Informação necessária

Preencher `business`: ID exclusivo estável por empresa, nome, descrição, tagline, locale BCP47, currency ISO4217, tipo products/services/mixed, endereço/telefone E164/e-mail/maps quando publicados. Ausência é null. `isDemo` identifica conteúdo fictício; a prévia continua noindex independentemente desse sinal. Usar o rótulo de prévia nos textos do cliente quando adequado.

WhatsApp exige status valid, provider waha, checkedAt ISO e sourceUrl da evidência pública. Não copiar tokens/credenciais nem respostas privadas de WAHA para o repositório. A evidência técnica permanece em research, o conteúdo público registra apenas o resultado e fonte pública. Sem validação, não exibir link WhatsApp; telefone e e-mail publicados podem continuar disponíveis.

`offerings` aceita produtos e serviços, categoria por ID, foto opcional, descrição, destaque, variantes e preço não negativo ou null (sob consulta). Nunca estimar preço ou inventar produto. Categoria e IDs de mídia devem existir. O diretório inicial pt-BR é uma localização de arquivo; ao trocar o locale, atualizar o conteúdo, config e, se renomear a pasta, o import na content.factory.ts. Todo texto da interface e metadados está em `copy`; traduzir tudo, não só o hero. Formatação monetária usa locale/currency do negócio.

## Páginas e composição

`pages` habilita home/catalog/category/product/search/about/contact/cart. `routing` define slugs únicos ASCII; IDs também estáveis em ASCII. Rotas são geradas no build e respeitam basePath, inclusive imagens. Não remover páginas que o briefing exige sem alternativa funcional.

`sections` define ordem e presença de hero/categories/featured/editorial/faq/contact/newsletter na home. Serviços podem usar catálogo como lista de serviços e produto como detalhe de serviço, com rótulos e slugs traduzidos. Site institucional pode reduzir páginas e seções. Não exibir seções vazias ou conteúdo sem evidência apenas para preencher o layout.

## Modos e limites

- showcase: padrão, vitrine e canais disponíveis; sem carrinho.
- whatsapp: consulta manual ao número comercial validado via WAHA. Nunca envia mensagem automaticamente.
- ecommerce-demo: carrinho local com variantes/quantidade, persistência isolada pelo ID da empresa, sem checkout nem pedidos reais. Aviso visível em todas as páginas. Serviços não entram no carrinho. Não traduzir “demo” para promessa de compra real.

Newsletter é uma simulação explícita, desligada na composição padrão; não coleta e-mails. Formulários, checkout, pagamentos, agendamento real, estoque e integrações de backend requerem escopo próprio. Nunca alegar que a ação aconteceu na prévia. Carrinho vazio e preços ausentes têm mensagens configuráveis.

## Direção visual e motion

Consultar UI/UX Pro Max pelo nicho e registrar recomendações aceitas/rejeitadas. Personalizar `design-assets/tokens.json`, tipografia e composição preservando a identidade do cliente. Passar pelas skills de Emil e motion do Site Studio, avaliando a base existente antes de adicionar animações.

Padrão: CSS/IntersectionObserver, revelação discreta de seções para guiar leitura, sem repetir ao digitar/filtar; foco libera conteúdo escondido. Hover em imagens somente para ponteiro fino, feedback de interação e reduced motion. GSAP/ScrollTrigger e Lenis são imports opcionais, apenas se `motion.parallax` ou `motion.smoothScroll` justificar seu propósito. Ambos desligados por padrão. Não ativar só por existir no template. Não substituir a decisão do Emil pelo preset de intensidade.

## Arquitetura e saída

Não acessar localStorage diretamente na UI: usar CartPort/factory/adapter. CMS validado por Zod em build com referências e arquivos de mídia locais. Configuração em apps/*/config/default.json, providers e packages/core. Tokens separados da UI. Executar configure-pages para o novo slug/destino e revisar config/docs/canonical/sitemap antes da futura publicação em freela-mgmt; nunca publicar esta demonstração no lugar do cliente.

Ao instanciar, copiar a base para sites/<slug> sem node_modules/.next/out/.pages/.turbo, BACKUP-MIGRATION.json ou relatórios locais da demonstração; não modificar o catálogo como se fosse um site de cliente. Atualizar nome do workspace, namespace se necessário e documentação. Manter pnpm-lock atualizado. Não copiar credenciais.

Build/export e revisão visual/funcional/reduced motion permanecem necessários. Lighthouse antes/depois conforme Site Studio. Storybook, testes, lint e cobertura desligados por padrão. A escolha de template não remove o briefing, UI/UX, Emil, revisão, publicação e entrega de contatos do fluxo normal.

## Migração do original

Mantidos: composição editorial, categorias, catálogo, busca, detalhes, FAQ, sobre/contato, variações e carrinho demonstrativo opcional. Adaptados: conteúdo tipado por empresa, produtos/serviços, preços opcionais, locale/currency, contato validado, arquitetura do monorepo e static export. Substituídos SVGs genéricos por duas fotos ilustrativas licenciadas. Removidas promessas de checkout/newsletter reais e animações globais automáticas; motion segue propósito e preferência do visitante.
