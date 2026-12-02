# Mídias reais e fallback licenciado

1. Priorizar material autorizado da empresa, incluindo fontes públicas coletadas no briefing, sem presumir licença de terceiros. Registrar origem e autorização disponível.
2. Se faltarem imagens adequadas, buscar e baixar em Unsplash, Pexels, Pixabay ou banco equivalente. Conferir na página do ativo a licença e se é gratuito; anúncios, Unsplash+ e iStock não são automaticamente liberados. Não pedir confirmação adicional para esta coleta rotineira já autorizada.
3. Salvar localmente em public/media, otimizar WebP/AVIF e gerar larguras coerentes (por exemplo 480/960/1440), proporções, width/height, alt real e srcSet. Evitar hotlink, base64 e downloads excessivos.
4. Registrar URL da página, autor/crédito, URL da licença, data de acesso, uso pretendido, hashes e dimensões em reference/media-manifest.json. Os exemplos incluídos têm evidência da página em reference/media-sources/. Conferir novamente a licença na próxima adaptação.
5. Stock é ilustrativo: marcar illustrative=true e manter rótulo visível. Não representar fotos de banco como equipe, sede, resultado de serviço ou estoque real. Evitar pessoas/marcas identificáveis em contexto que implique endosso.
6. Vídeo não é requisito. Se relevante e licenciado, baixar clipe otimizado com poster e fallback de imagem; implementar suporte no contrato/componente, autoplay somente silencioso e compatível com reduced motion. Esta versão contém imagens, não player pronto. Nunca deixar caminho de vídeo fictício.
7. Fonte bloqueada: tentar outra fonte pública; registrar lacuna se não houver ativo adequado. Preferir composição sem mídia a inventar fotos/produtos da empresa. O contrato permite imageId null.

As fotos de FORMA são demonstrações de caneca e processo cerâmico, reutilizadas nas ofertas fictícias apenas para exercitar layout. Substituir na adaptação; não apresentá-las como catálogo real.
