# Verde+ — Protótipo Frontend (estático)

Este documento descreve o protótipo estático entregue em /frontend e mapeia os requisitos do pedido original para o que foi implementado.

Sumário
- O que foi entregue
- Arquitetura de arquivos
- Funcionalidades implementadas (frontend estático)
- Interações JavaScript leves
- Mapeamento de requisitos
- Limitações e próximos passos

O que foi entregue
- Protótipo 100% estático em HTML + CSS + Bootstrap (sem backend).
- Páginas navegáveis, estilos, imagens e interações leves via JavaScript (localStorage).

Estrutura de arquivos

frontend/
- index.html
- css/style.css
- js/app.js  (funcionalidades leves: carrinho local, toasts, calculadora, validação)
- pages/
  - catalogo.html
  - produto.html
  - carrinho.html
  - checkout.html
  - pedido.html
  - relatorio.html
  - rastreamento.html
  - feedback.html
  - carbon-calculadora.html
  - perfil.html
  - fornecedor-cadastro.html
  - fornecedor-painel.html
  - fornecedor-produto.html
  - admin-painel.html
  - admin-validacao-fornecedores.html

Funcionalidades (visuais e UX)
- Layout moderno baseado em Bootstrap 5.
- Paleta solicitada: verde (#2ecc71), verde-escuro (#27ae60), cinza-claro (#f5f5f5), preto suave.
- Componentes: cards, tabelas, badges, alerts, forms, grids responsivos.
- Todas as páginas incluem navbar e footer com links entre as páginas (navegação completa).
- Imagens otimizadas via atributo loading="lazy" e classes responsivas.

Interações JavaScript leves (em `js/app.js`)
- Carrinho local: itens adicionados por botões "add-to-cart" são salvos em localStorage (chave `verde_cart`).
  - Suporta adicionar itens, remover itens no carrinho, cálculo simples de subtotal e total (com frete selecionável).
  - O carrinho não persiste além do localStorage do navegador e não há sincronização com servidor.
- Toasters: mensagens de confirmação ao adicionar/remover.
- Calculadora de Carbono (simulada): analisa formato simples de input e gera estimativa rápida; aplica redução se frete ecológico selecionado.
- Validação simples no formulário de cadastro de fornecedor (alertas e toast).

Mapeamento dos requisitos originais

1) Escopo: O usuário solicitou apenas o front-end estático.

2) Páginas requeridas: Todas as telas listadas foram implementadas como arquivos HTML navegáveis. Cada página inclui navbar, header/hero (quando aplicável), conteúdo central e footer.

3) Componentes e estilos: Implementados com Bootstrap 5 e `css/style.css`. Componentes reutilizáveis visuais foram aplicados (cards, badges, tabelas, formulários).

4) Dados e conteúdo: Todos os dados são fictícios (placeholders) conforme requisitado. Não há nenhum backend nem chamadas de API.

5) Regras de negócio: Como sistema estático, regras que dependem de backend foram simuladas na interface onde faz sentido (ex.: não é possível validar fornecedor de verdade). Regras implementadas no frontend:
- Adição de itens ao carrinho por produto (localStorage).
- Seleção de frete com influência no valor total exibido (simulação).
- Calculadora aplica uma redução percentual quando frete ecológico selecionado.

6) Autenticação/Segurança/LGPD: Não foram implementadas — não há contas reais nem armazenamento pessoal sensível. Caso precise, posso adicionar telas e fluxos fictícios de login, ou endpoints mockados.

Limitações
- Produto totalmente estático: não há persistência entre dispositivos, nem integração com pagamentos.
- Regras de negócio complexas (validação de compras antes de feedback, geração de relatórios detalhados, cálculo preciso de impacto) estão em forma de placeholder/estimativas visuais.
- Acessibilidade tem melhorias possíveis (aria-labels mais completos, contraste testado, foco de teclado).

Próximos passos (opções)
- A: Adicionar interações client-side extras (cálculo de frete por distância, carrinho mais robusto com edição de quantidades, modal de confirmação). — Posso fazer agora.
- B: Gerar um modo "mock API" local (JSON estático + fetch) para simular backend e permitir fluxos mais verossímeis sem servidor.
- C: Implementar documentação de interface (wireframes e instruções para integrar com backend real).

Como abrir localmente
1. Na raiz do repositório, abra `frontend/index.html` no navegador.
2. Recomendo servir via um servidor estático (p.ex. `python3 -m http.server`) para evitar restrições de CORS se quiser usar recursos adicionais.

Contato
Se quiser que eu implemente a opção A, B ou C, diga qual e eu continuo.
