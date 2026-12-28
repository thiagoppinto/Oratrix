---
name: auditoria-ux-tpo
description: Use para avaliar a UI/UX de um site ou sistema e entregar os problemas por gravidade com um protótipo de melhorias. Coordena as outras skills de UX e cobre o que falta nelas - leis de Miller, Von Restorff, Pico-Fim e Zeigarnik, WCAG 2.2, LGPD, desempenho e ordem de gravidade. Use também quando pedirem "todas as leis e regras" de UX.
---

# Auditoria de UX

Junta as skills de UX em uma ordem só, com um papel para cada uma. Responda em português simples.

## Antes de começar

Descubra no pedido, no `.ux-profile.md` ou no `docs/ux/` do projeto: usuário principal, tarefa mais importante, o que melhorar e o que não pode mudar. Pergunte só o que faltar e mudar o resultado.

Limites ao abrir um sistema real:
- Não peça senha. Quem entra é a pessoa.
- Só olhe. Não envie, não altere e não abra conversa de cliente.
- Cubra dados de clientes em qualquer imagem.

## Ordem e papéis

| Passo | Skill | Para quê |
|---|---|---|
| 1 | `ux-heuristics` (neste repositório) | 10 heurísticas de Nielsen, WCAG 2.2 AA, padrões enganosos |
| 2 | `ux-audit` e as skills de domínio do plugin VectorLab | Regras de formulário, teclado, texto, cor e movimento |
| 3 | [leis.md](referencias/leis.md) | Leis de psicologia que as outras não têm |
| 4 | [lgpd.md](referencias/lgpd.md) | Dados pessoais na interface |
| 5 | [desempenho.md](referencias/desempenho.md) | Velocidade medida |
| 6 | [gravidade.md](referencias/gravidade.md) | Uma escala só para ordenar tudo |
| 7 | `ux-copy` e `pick-ui-library` | Textos finais e bibliotecas |

Se o `ux-audit` não achar as skills de domínio no projeto, elas estão no plugin. Leia de lá e não copie para o repositório. Se uma skill faltar, diga qual e siga com as outras.

## Quando as regras discordam

1. Lei e acessibilidade vencem estética.
2. A tarefa principal vence a tarefa rara.
3. Desfazer vence confirmar. Exceção: ação que não volta, atinge muita gente ou envolve dinheiro. Nela, confirme mostrando quantidade, destino e valor.
4. Vale a regra mais exigente: alvo de 44 px do projeto, mesmo com o mínimo de 24 px na WCAG 2.2.

## Prova

Marque cada achado como **medido** (número e como mediu), **visto** (tela e passo) ou **opinião**. Sem prova, vira pergunta, não problema. Nunca invente número. Junte achados iguais vindos de skills diferentes.

## Gestos e atalhos

- Todo arraste tem botão visível que faz o mesmo (WCAG 2.5.7).
- Atalho de uma letra só vale com o foco na lista, ou pode ser desligado (2.1.4).
- O aviso de Desfazer pausa com o mouse ou o foco nele, e a ação também pode ser revista depois (2.2.1).
- Login sem teste de quebra-cabeça e com colar senha liberado (3.3.8).

## Entrega

1. Até 10 problemas por área, do mais grave ao menos grave: onde, prova, regra, impacto e correção.
2. O que já está bom e deve ficar.
3. Protótipo navegável em computador e celular, com dados de exemplo identificados.
4. O que não foi testado.
5. Críticas às ideias do pedido e até 5 perguntas que mudam o resultado.
