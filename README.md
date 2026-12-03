# Encaixa Foto

Planejador offline de cobertura para fotógrafos e videomakers. Monte o cronograma de um evento, confira sobreposições e veja se a última etapa cabe nas horas contratadas.

## Como usar

Abra `encaixa-foto.html` no navegador. O exemplo tem cinco horas de cobertura e termina com 15 minutos de folga. Altere a recepção para 160 minutos para ver o aviso de 10 minutos além do contratado.

- Para etapas após a meia-noite, selecione **Dia seguinte**.
- Inclua deslocamentos como etapas para contabilizar o tempo.
- A ferramenta funciona sem conta, rede ou armazenamento. Não inclua dados de clientes ao compartilhar exemplos.

## Testar e contribuir

Execute `node --test regras.test.cjs` com Node.js moderno. Abra uma issue para relatar um caso que o planejador não cobre. Envie horários fictícios, o resultado esperado e o que aconteceu. Melhorias de acessibilidade e de cronogramas com equipes em paralelo são bem-vindas.

Versão inicial, em validação. Licença MIT.
