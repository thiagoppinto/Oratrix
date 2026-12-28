# Desempenho

Limites do Core Web Vitals para "bom" (web.dev/articles/vitals, lido em 28/12/2026), no percentil 75, separando celular e computador:

| Medida | O que é | Limite |
|---|---|---|
| LCP | Conteúdo principal aparece | até 2,5 s |
| INP | Resposta a um clique ou tecla | até 200 ms |
| CLS | Tela pulando | até 0,1 |

Como medir:
1. Prefira dados de usuários reais. Sem eles, diga "medição de laboratório".
2. Em laboratório, meça 3 vezes, use a do meio e informe rede e aparelho simulados.
3. INP depende de uso real. Em laboratório, meça o tempo de resposta da tarefa principal e não chame de INP.
4. Liste os maiores arquivos da primeira tela: imagens, código e fontes.

Resposta percebida: a tela reage em até 400 ms (Doherty). Entre 100 ms e 1 s, indicador no próprio lugar. Acima de 1 s, esqueleto da tela. Lista longa: teste com volume real antes de aprovar.
