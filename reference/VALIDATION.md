# Validação local — 2026-12-02

Build/export web e docs concluído. Vinte rotas estáticas servidas com HTTP 200, incluindo documentação e páginas auxiliares. Catálogo ativo contém apenas premium-editorial-001 e nenhum manifesto inválido. Skill passou na validação de estrutura. Backup: 31 hashes conferidos, nenhuma diferença.

Inspeção no navegador em 1440×1000 e 390×844: imagens locais, sem overflow horizontal; filtros por categoria e limpar todos; busca sem resultados; detalhe com variante; preço sob consulta; contatos ausentes sem links fictícios. Ajustados filtros no celular para ocupar largura integral.

Modo ecommerce-demo ativado temporariamente para conferir adição com variante Claro, quantidade 3 persistida após reload e remoção para estado vazio. Aviso de simulação permanece visível. Restituído showcase na fonte e no export final; cart não é gerado nesse modo.

Parallax/Lenis ativados temporariamente: transformação aplicada ao hero e rolagem suavizada inicializada; mudar preferência para reduced removeu a transformação e destruiu Lenis. Corrigida busca de alvo em páginas sem hero. Padrão final: ambos desligados; nenhuma recomendação automática de ativação.

Reduced motion: translate desativado e transição de revelação reduzida a 160ms; imagens carregadas e conteúdo acessível. Build final após correções aprovado.

Lighthouse mobile local: {"performance": 97, "accessibility": 100, "best-practices": 100, "seo": 66}. SEO afetado por noindex intencional da prévia, preservado. Não há site de cliente anterior para comparação nesta manutenção. Relatórios completos em .local/template-adaptation/lighthouse-final.report.{html,json} na raiz do Site Studio. Medição de laboratório, não garantia de acessibilidade integral ou resultados reais.

Storybook, testes automatizados, lint e cobertura não executados. Nenhum site de cliente criado, nenhuma publicação ou mensagem nesta manutenção. Integração de WhatsApp real depende de evidência WAHA do briefing; não foi realizada validação/envio de número comercial nesta demonstração.
