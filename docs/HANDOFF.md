# Handoff: auditoria e protótipo do Oratrix

Atualizado em 30/12/2026. Comece por aqui; as decisões completas estão em [ux/BRIEFING.md](ux/BRIEFING.md).

## Onde estamos
A auditoria e a segunda rodada do protótipo estão prontas. **Nada foi enviado ao fornecedor.** O próximo passo é o Thiago revisar e enviar.

| Entrega | Onde | Situação |
|---|---|---|
| Auditoria para o fornecedor (27 defeitos, com critério de aceite) | https://claude.ai/artifact/6Z1rzGYfoF8DgYRFRkkNug | Pronta. Falta conferir a aparência em PDF |
| Protótipo e melhorias (16 pranchas) | https://claude.ai/artifact/H5nw9dipov8n9FhVoCD3rw | Pronto. **Está público** desde antes de 30/12/2026 |
| Skills de UX | `.claude/skills/ux-heuristics` e `.claude/skills/auditoria-ux-tpo` | Instaladas neste repositório |
| Perfil visual | `.ux-profile.md` | Tem itens "a confirmar" |
| Testes que podem ser repetidos | `docs/ux/testes/` | Ver "Como testar de novo" |

As skills de domínio do VectorLab ficam no plugin da conta do Thiago, não neste repositório.

## Decisões que não mudam sem o Thiago
1. Quem mais usa: atendente e dono.
2. A verificação de arrastar sai da entrada. A Master Key sai da tela pública.
3. Cor principal: azul da entrada, também por dentro. No protótipo, só Conversas é verde, para lembrar o WhatsApp.
4. O código é de um fornecedor. Entregamos protótipo e especificação, não código.
5. O contrato cobre defeitos e acessibilidade.
6. O sistema é o mesmo para vários clientes. Correção vale para todos. Melhoria de tela entra como opção por cliente, desligada por padrão.
7. Oratrix e PrumoHub são independentes, sem integração. O PrumoHub é só referência de desenho.
8. Quem faz login é o Thiago. Não pedir senha, não enviar nem alterar nada no sistema, e cobrir dados de clientes.

## Pranchas do protótipo
- **Acesso:** Entrar, Criar conta, Recuperar senha, Entrar no celular.
- **Uso:** Hoje do atendente, Hoje do dono, Conversas e Mapa, cada uma também no celular.
- **Leitura:** Pedido ao fornecedor, Auditoria da entrada e do cadastro, Auditoria das telas internas, LGPD e desempenho.

O texto das pranchas de Hoje e Conversas inclui os estados carregando, sem internet, canal desconectado, sem permissão e tentar de novo. Nesta revisão, li os arquivos, mas não usei as telas. O arraste com toque simulado foi pedido à segunda sessão; o resultado não foi conferido aqui.

## Qual material vale para quê
Alinhado em 30/12/2026. O **documento** é a lista única de defeitos. A prancha **Pedido ao fornecedor** descreve as melhorias. As três pranchas de auditoria ficam como registro da análise: têm numeração própria e não foram alteradas.

O que difere nelas, por escolha:
- "Exemplo cortado no campo da senha" é gravidade 2 na prancha e 1 no documento: a regra completa aparece logo abaixo do campo.
- Celular incompleto, mensagem errada na recuperação e contraste no tema escuro estão só no documento.
- No documento, "Recomendação" marca o que não tem norma obrigatória por trás.

## O que falta
1. **Thiago:** decidir se o protótipo continua público. Ele mostra as falhas da entrada, incluindo a Master Key.
2. Conferir a aparência do documento em PDF antes de enviar.
3. **Jurídico:** confirmar os pontos de LGPD. Os artigos 41, 46 e 48 foram lidos em lgpd-brasil.info, não no Planalto.
4. **Thiago:** enviar ao fornecedor e pedir data para cada defeito. Para cada melhoria: já existe, configura, desenvolve ou não será feito.
5. Repetir os testes quando o fornecedor corrigir.
6. Depois, avaliar com a conta em uso real. A conta vista estava sem canais e sem atendimentos.

Em 30/12/2026 os testes públicos foram repetidos: os defeitos 1 a 5, 8 a 12 (telas públicas), 15 e 17 continuam no ar. Os demais vêm das medições de 28/12/2026.

## O que não foi avaliado
Fila cheia, envio real de mensagens, campanhas, segurança do servidor, separação de dados entre clientes, Safari, Firefox e leitor de tela real. Conformidade completa com a WCAG 2.2 AA não foi comprovada.

## Como testar de novo
Precisa de Node e Playwright com Chromium. Os testes abrem só as telas públicas e **bloqueiam todo envio**: nada chega ao servidor.

```bash
cd docs/ux/testes && npm install
```

| Comando | O que confere |
|---|---|
| `node verificacao-teclado.js` | Defeito 1: entrar só com teclado |
| `node cadastro.js` | Defeito 10, mais CPF e senha |
| `node telas.js erros` | Defeitos 4 e 11 |
| `node telas.js estr` | Defeitos 3 e 12: rótulos e títulos |
| `node telas.js tab` | Ordem e foco do teclado |
| `node telas.js reflow` | Largura de 320 px e espaçamento de texto |
| `node telas.js lcp 1` | Defeito 19: velocidade no celular simulado; repetir 3 vezes |
| `node regras.js 1280 light` | Defeitos 5, 9 e 17 com axe-core; repetir com 390 |
| `node tema-escuro.js` | Defeito 9 no tema escuro |

`verificacao-teclado.js` procura o controle de arrastar. Quando ele sair da tela, o teste vai parar com erro: confira então, à mão, se Entrar funciona só com o teclado.

## Para continuar em uma nova sessão
Ramo: `claude/optimistic-hypatia-x2js9i`, sem pull request. Cole:

> Leia docs/HANDOFF.md e docs/ux/BRIEFING.md. Siga a lista "O que falta". Não envie nada ao fornecedor e não mude o compartilhamento de nada.

Sessões anteriores:
- Auditoria e coordenação: https://claude.ai/code/session_012J2gRvaLfAwMSGSvjX2Abb
- Segunda rodada do protótipo: https://claude.ai/code/session_012J2gRs9gkhEieuZ1horLpt
