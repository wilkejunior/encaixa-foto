# Encaixa Foto

Planejador de cronograma de cobertura para fotógrafos, videomakers e equipes de eventos. A versão 0.2 funciona no navegador, sem cadastro, instalação ou conexão. Tudo fica na memória da aba. Nada é gravado, enviado ou integrado ao CRM.

## Experimente em dois minutos

1. Abra `index.html` no navegador. Ele já traz um casamento fictício com cobertura das 16h às 21h e 15 minutos de folga.
2. Escolha o modelo de **5 horas** ou **7 horas**, ou informe a duração contratada, em minutos. Carregar um modelo substitui as etapas, após confirmação.
3. Edite as etapas e escolha a equipe (**Foto**, **Vídeo**, **Foto e vídeo** ou **Sem equipe**). No modelo de 7h, foto e vídeo trabalham em paralelo sem conflito. Duas tarefas que usam a mesma equipe sinalizam sobreposição; etapas adjacentes não.
4. Se souber o horário da cerimônia, marque **É cerimônia** na etapa correspondente e habilite **Fixar horário da cerimônia**. Por exemplo, uma chegada às 18h10 viola uma cerimônia fixada às 18h para a mesma equipe. Inclua deslocamentos como etapas, com sua duração.
5. Se uma etapa **começa** depois de meia-noite, escolha **Dia seguinte**. Uma cobertura das 17h às 02h dura 540 minutos; etapas que começam antes de meia-noite e terminam depois são calculadas automaticamente.
6. Revise os avisos e clique em **Copiar resumo**. Cole onde quiser, inclusive no WhatsApp. O app não abre conversas nem envia mensagens. Se a cópia for bloqueada, ele seleciona o texto para você copiar.

Responsável e local são opcionais. Use dados fictícios para testar ou pedir ajuda. A folga exibida é o tempo restante após a última etapa, não a soma dos intervalos disponíveis. Cada equipe representa um recurso único; o app não separa dois fotógrafos em subequipes.

## Testes e contribuição

Sem dependências externas no navegador. Para rodar os testes, use Node.js 18 ou posterior: `node --test regras.test.cjs`.

Uma boa contribuição é descrever uma situação de agenda que o planejador não detecta, usando horários e nomes de etapas fictícios. Não publique informações de clientes, credenciais ou dados de outros projetos.

Licença [MIT](LICENSE).
