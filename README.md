# Navio Sports

Encontra companhia para praticar desporto. A agenda inclui seis encontros fictícios para experimentar os fluxos de pesquisa e participação.

## Executar localmente

Na pasta do projeto, executa `python3 -m http.server 8000` e abre [http://localhost:8000](http://localhost:8000). O servidor local dá a todas as páginas a mesma origem para aceder aos dados do navegador.

- Em **Pesquisa**, escolhe uma modalidade ou pesquisa pelo nome ou local. Podes restringir a um dia e mostrar apenas encontros com vagas.
- Abre o detalhe de um encontro para ver o horário, o ponto de encontro e a lotação. Podes inscrever-te e retirar a inscrição.
- Na página inicial, o botão **Criar encontro** abre o formulário destinado a estabelecimentos. O protótipo permite experimentar o formulário e partilhar o convite a partir do detalhe.
- Em **Perfil**, consulta as tuas inscrições e os encontros que organizas.

O perfil, os encontros e as inscrições são guardados no navegador através de `localStorage`. A partilha inclui os detalhes do plano e, em alojamento público HTTPS, uma ligação que abre o encontro noutro navegador. A ligação é uma cópia dos detalhes à data do envio. As inscrições e a lotação não são sincronizadas entre dispositivos. A agenda fictícia usa o próximo fim de semana.

Os exemplos estão em `catalogo.js`. As fotografias estão em `imagens/` e os créditos no ficheiro [LE-ME.txt](LE-ME.txt).
