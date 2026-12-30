# Handoff: auditoria e protótipo do Oratrix

Atualizado em 30/12/2026. Comece por aqui; as decisões completas estão em [ux/BRIEFING.md](ux/BRIEFING.md).

## Onde estamos
A auditoria e a segunda rodada do protótipo estão prontas. **Nada foi enviado ao fornecedor.** O próximo passo é o Thiago revisar e enviar.

| Entrega | Onde | Situação |
|---|---|---|
| Auditoria para o fornecedor (14 defeitos, com critério de aceite) | https://claude.ai/artifact/6Z1rzGYfoF8DgYRFRkkNug | Pronta. Falta conferir a aparência em PDF |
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

## Diferenças entre o documento e as pranchas
Resolver antes de enviar os dois ao fornecedor. As pranchas são mais recentes em parte das medidas.

| Assunto | Documento | Pranchas |
|---|---|---|
| Master Key pública | Melhoria, opção por cliente | Defeito, gravidade 3; pede fechar também o endereço |
| Configurações | 138 controles, 76 sem nome, 79 abaixo de 24 px | 175, 96 e 80, medidos em 400 px |
| Botões sem nome no atendimento | 7 no Painel | 10 de 40 em Atendimentos e 13 de 53 no Painel |
| Conteúdo principal no celular simulado | 8,0, 8,0 e 8,2 s | 9,22, 9,26 e 10,03 s, em outra rodada |
| Falta de aviso de privacidade | Pergunta ao fornecedor | Defeito, gravidade 3 |
| Telas vazias, nomes diferentes, botão Entrar desativado | Fora da lista de defeitos | Defeito |

Só o documento traz: celular incompleto aceito, mensagem errada na recuperação de senha e contraste no tema escuro.

Sugestão: o documento fica como lista única de defeitos, atualizado com as medidas novas; as pranchas ficam com as melhorias.

## O que falta
1. **Thiago:** decidir se o protótipo continua público. Ele mostra as falhas da entrada, incluindo a Master Key.
2. Alinhar as diferenças acima.
3. **Jurídico:** confirmar os pontos de LGPD. Os artigos 41, 46 e 48 foram lidos em lgpd-brasil.info, não no Planalto.
4. **Thiago:** enviar ao fornecedor e pedir data para cada defeito. Para cada melhoria: já existe, configura, desenvolve ou não será feito.
5. Repetir os testes quando o fornecedor corrigir.
6. Depois, avaliar com a conta em uso real. A conta vista estava sem canais e sem atendimentos.

Em 30/12/2026 os testes públicos foram repetidos: os defeitos 1 a 10 continuam no ar. O 11 (endereço que não existe) e os das telas internas não foram repetidos.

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
| `node cadastro.js` | Defeito 5, mais CPF e senha |
| `node telas.js erros` | Defeitos 2 e 6 |
| `node telas.js estr` | Defeitos 3 e 9: rótulos e títulos |
| `node telas.js tab` | Ordem e foco do teclado |
| `node telas.js reflow` | Largura de 320 px e espaçamento de texto |
| `node telas.js lcp 1` | Velocidade no celular simulado; repetir 3 vezes |
| `node regras.js 1280 light` | Defeitos 4, 7 e 10 com axe-core; repetir com 390 |
| `node tema-escuro.js` | Contraste no tema escuro |

`verificacao-teclado.js` procura o controle de arrastar. Quando ele sair da tela, o teste vai parar com erro: confira então, à mão, se Entrar funciona só com o teclado.

## Para continuar em uma nova sessão
Ramo: `claude/optimistic-hypatia-x2js9i`, sem pull request. Cole:

> Leia docs/HANDOFF.md e docs/ux/BRIEFING.md. Alinhe a auditoria do fornecedor com as pranchas do protótipo, seguindo a seção "Diferenças". Não envie nada ao fornecedor e não mude o compartilhamento de nada.

Sessões anteriores:
- Auditoria e coordenação: https://claude.ai/code/session_012J2gRvaLfAwMSGSvjX2Abb
- Segunda rodada do protótipo: https://claude.ai/code/session_012J2gRs9gkhEieuZ1horLpt
