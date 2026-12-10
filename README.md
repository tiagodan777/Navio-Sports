# Navio Sports

Encontra companhia para praticar desporto. A agenda inclui sete encontros fictícios em locais de São Miguel, nos Açores, para experimentar os fluxos de pesquisa e participação.

## Executar localmente

Na pasta do projeto, executa `python3 -m http.server 8000` e abre [http://localhost:8000](http://localhost:8000). O servidor local dá a todas as páginas a mesma origem para aceder aos dados do navegador.

- Em **Pesquisa**, usa a barra para procurar por modalidade, nome do encontro ou local.
- Abre o detalhe de um encontro para ver o horário, o ponto de encontro, as vagas e quem vai. Nos encontros de demonstração, a lista inclui rankings fictícios por modalidade. Podes inscrever-te e retirar a inscrição.
- Na página inicial, o botão **Criar encontro** abre o formulário destinado a estabelecimentos. O protótipo permite experimentar o formulário e partilhar o convite a partir do detalhe.
- Em **Perfil**, experimenta a conta de demonstração da Mariana Silva, com rankings e inscrições de exemplo. Os encontros que criares aparecem na secção de organização.

O perfil, os encontros e as inscrições são guardados no navegador através de `localStorage`. A partilha inclui os detalhes do plano e, em alojamento público HTTPS, uma ligação que abre o encontro noutro navegador. A ligação é uma cópia dos detalhes à data do envio. As inscrições e a lotação não são sincronizadas entre dispositivos. A agenda fictícia usa o próximo fim de semana.

Os exemplos estão em `catalogo.js`. As fotografias estão em `imagens/` e os créditos no ficheiro [LE-ME.txt](LE-ME.txt).
