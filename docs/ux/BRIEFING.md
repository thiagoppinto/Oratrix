# Briefing da segunda rodada do protótipo Oratrix

Site: https://pro1.oratrixchat.com.br/ · Primeira rodada: 28/12/2026

## Decisões do Thiago
1. Usam mais o sistema: **atendente** e **dono**.
2. A verificação de arrastar no login não nasceu de ataque. **Sai.**
3. A Master Key **não** fica na tela pública.
4. Vale o **azul da entrada**, também por dentro.
5. Não há conta de demonstração. **Simular a fila cheia no protótipo.**
6. Base das melhorias: PrumoHub (Conversas, cockpit Hoje, menu com mapa, arraste).

7. O código do Oratrix é de um **fornecedor**. A entrega final é o protótipo mais uma especificação para ele, não código.

8. O contrato inclui correção de **defeitos e de acessibilidade**. Separar DEFEITO (entra na correção) de MELHORIA (a combinar).
9. O sistema é o **mesmo para vários clientes**. Correção vale para todos; menu, Hoje, Conversas e Mapa entram como opção por cliente, desligada por padrão.
10. Oratrix e PrumoHub são **sistemas independentes**. Sem integração, API ou telas de um dentro do outro. O PrumoHub é só referência de desenho.

A auditoria para o fornecedor fica em documento separado; o protótipo cuida das melhorias.

## O que já existe
Artefato "Oratrix · Auditoria e protótipo": https://claude.ai/artifact/H5nw9dipov8n9FhVoCD3rw
Pranchas em `project/`: Main (Entrar), Cadastro, Recuperar, Celular, Hoje, Conversas, Mapa, HojeCelular, Auditoria (entrada e cadastro), AuditoriaInterna.
O que já faz: teclado J/K/A/R/X/Z/Enter/Esc em Hoje, Desfazer de 5 s com pausa, filtros, edição da sugestão da IA, Mapa com 61 telas em 7 grupos e busca, arraste, segurar para editar, barra de 5 abas. Tudo com 6 itens de exemplo.

## O que falta
1. **Hoje por perfil.** Atendente: a própria fila, prazo de resposta, próxima conversa. Dono: decisões, maior espera, equipe, canais, vendas e o que saiu do normal.
2. **Volume.** Pelo menos 40 itens simulados: nomes longos, mensagens longas, áudio, anexo, vários canais por pessoa, atrasados, conversa já assumida por outro atendente.
3. **Estados.** Carregando, vazio, erro ao enviar com nova tentativa, sem internet, canal desconectado, sem permissão.
4. **Ações de risco.** Campanha, desconto e lote pedem confirmação com quantidade, destino e valor, além do Desfazer.
5. **Gestos de verdade.** Testar o arraste com toque simulado em navegador. Só a lógica foi testada.
6. **LGPD, desempenho e gravidade.** Reclassificar os 20 achados na escala 0 a 4 e procurar os que faltam.
7. **Mapa.** Os grupos do perfil Supervisor podem sair; ficam Atendente, Dono e Administrador.

## Medidas da primeira rodada
Conta sem canais e sem atendimentos: vale para estrutura e navegação, não para uso com fila cheia.

- Entrada: verificação ignorada pelo teclado e botão Entrar travado; "Esqueci minha senha" com 16 px de altura; tema e idioma com 32 px; painel de serviços em PNG de 1,58 MB sem texto alternativo; um JavaScript de 2,16 MB (617 KB transferidos); LCP de cerca de 7,0 s em **uma** medição de laboratório; CLS 0.
- Contraste na entrada: dica da verificação 2,64; botão desativado 2,05; link 4,49; texto apagado 4,67; botão 4,65.
- Cadastro: 5 campos sem rótulo ligado, nome ou preenchimento automático; envio vazio mostra só um aviso no topo e o foco fica no botão.
- Menu: 62 destinos em 9 grupos mais Home e Dashboard; 2.666 px de altura aberto em 698 px visíveis; "Instagram" em dois grupos.
- Configurações: 97 opções, 138 controles, 76 sem nome acessível, 79 abaixo de 24 px, 17 textos abaixo de 12 px.
- Painel de Atendimentos: 7 botões só com ícone, sem nome.
- Celular (390 px): o guia inicial espreme o texto e corta "Dispensar". Nenhuma tela medida rola para o lado.
- Bom: português declarado, zoom livre, login aceita gerenciador de senhas, busca por ⌘K, busca em Configurações, texto "Tudo em dia".

## Padrões do PrumoHub a seguir
- **Hoje:** abas Hoje, Decisões e Conversas com contador; faixa "N itens precisam de você" que some no zero; "Fila zerada"; seleção em lote; Desfazer de 5 s, com o envio só depois.
- **Conversas:** uma lista só para WhatsApp, Instagram, e-mail e equipe; filtros Minhas, Fila e Todas; tempo sem resposta; sugestão da IA "no seu tom" com ajuste; cartão de decisão dentro da conversa; nada sai sem aprovação.
- **Folha de decisão no celular:** abas Prévia, Conferência e Histórico, com Aprovar e enviar e Descartar embaixo.
- **Arraste:** direita aprova ou envia, esquerda devolve ou resolve; cor e nome da ação aparecem durante o gesto; começa em 8 px; rolagem vertical acima de 10 px cancela; segurar 0,55 s edita; botões sempre visíveis.
- **Mapa:** menu na ordem do trabalho, filtrado por perfil; a busca acha também funções dentro das telas e diz onde ficam; telas fixadas no topo.
- **Celular:** Início, Conversas, Criar, Avisos e Menu; no máximo 4 ações em Criar.
