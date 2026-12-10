const chaveDados = 'navio-sports-v1';
const pagina = document.body.dataset.page;
const parametros = new URLSearchParams(location.search);
const movimentoReduzido = matchMedia('(prefers-reduced-motion: reduce)');
const niveis = ['Todos os níveis', 'Iniciação', 'Intermédio', 'Avançado'];
const formatadorDia = new Intl.DateTimeFormat('pt-PT', {
  weekday: 'short', day: 'numeric', month: 'short'
});
const formatadorData = new Intl.DateTimeFormat('pt-PT', { dateStyle: 'full' });

function texto(valor) {
  const caracteres = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(valor).replace(/[&<>"']/g, caracter => caracteres[caracter]);
}

function icone(nome, classe = '') {
  return `<svg class="icon ${classe}" aria-hidden="true" focusable="false"><use href="#icon-${nome}"></use></svg>`;
}

function montarNavegacao() {
  const separadores = [
    ['inicio', 'index.html', 'Início'],
    ['pesquisa', 'pesquisa.html', 'Pesquisa'],
    ['perfil', 'perfil.html', 'Perfil']
  ];
  document.querySelector('#cabecalho').innerHTML = `
    <a class="skip-link" href="#conteudo">Saltar para o conteúdo</a>
    ${bibliotecaIcones}
    <header class="site-header container">
      <a class="brand" href="index.html" aria-label="Navio Sports — página inicial">
        ${icone('marca', 'brand-mark')} <span>Navio Sports</span>
      </a>
      <p class="header-location">${icone('pin')} São Miguel, Açores</p>
    </header>`;
  document.querySelector('#rodape').innerHTML = `
    <footer class="site-footer container">
      <p>Navio Sports</p>
      <p>Agenda de demonstração · Fotografias ilustrativas do <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer">Unsplash</a>.</p>
    </footer>
    <nav class="glass-nav" aria-label="Navegação principal">
      ${separadores.map(([id, href, nome]) => `
        <a href="${href}"${pagina === id ? ' aria-current="page"' : ''}>
          ${icone(id)} <span>${nome}</span>
        </a>`).join('')}
    </nav>`;
}

function lerDados() {
  try {
    const dados = JSON.parse(localStorage.getItem(chaveDados));
    if (dados && Array.isArray(dados.criados) && Array.isArray(dados.inscricoes)) {
      // As inscrições de exemplo guardam a data original e seguem os locais do catálogo.
      dados.inscricoes = dados.inscricoes.map(encontro => {
        if (!encontro.demo) return encontro;
        const exemplo = exemplos.find(item => encontro.id === `${item.id}-${encontro.date}`);
        return exemplo ? { ...encontro, ...exemplo, id: encontro.id } : encontro;
      });
      return dados;
    }
  } catch {
    // A agenda de demonstração continua disponível sem armazenamento.
  }
  const inscricoes = agendaExemplo().filter(encontro => ['surf', 'futebol'].includes(encontro.sport));
  return { nome: '', criados: [], inscricoes };
}

function guardar(alterar, estado) {
  try {
    const dados = alterar(lerDados());
    localStorage.setItem(chaveDados, JSON.stringify(dados));
    return true;
  } catch {
    estado.textContent = 'O navegador não conseguiu guardar a alteração.';
    return false;
  }
}

function dataISO(data) {
  return [
    String(data.getFullYear()).padStart(4, '0'),
    String(data.getMonth() + 1).padStart(2, '0'),
    String(data.getDate()).padStart(2, '0')
  ].join('-');
}

function dataDoEncontro(encontro) {
  return new Date(`${encontro.date}T${encontro.start}`);
}

function porData(eventos) {
  return [...eventos].sort((a, b) => dataDoEncontro(a) - dataDoEncontro(b));
}

function agendaExemplo() {
  const sabado = new Date();
  sabado.setHours(0, 0, 0, 0);
  sabado.setDate(sabado.getDate() + ((6 - sabado.getDay() + 7) % 7 || 7));
  return exemplos.map(exemplo => {
    const dia = new Date(sabado);
    dia.setDate(dia.getDate() + exemplo.dayOffset);
    const date = dataISO(dia);
    return { ...exemplo, date, id: `${exemplo.id}-${date}`, demo: true };
  });
}

function agenda(dados) {
  const encontros = [...agendaExemplo(), ...dados.inscricoes, ...dados.criados];
  return porData([...new Map(encontros.map(encontro => [encontro.id, encontro])).values()]);
}

function inscrito(encontro, dados) {
  return dados.inscricoes.some(item => item.id === encontro.id);
}

function participantes(encontro, dados) {
  return encontro.base + Number(inscrito(encontro, dados));
}

function vagas(encontro, dados) {
  return Math.max(0, encontro.capacity - participantes(encontro, dados));
}

function comecou(encontro) {
  return dataDoEncontro(encontro) <= new Date();
}

function detalhesUrl(encontro) {
  return `encontro.html?id=${encodeURIComponent(encontro.id)}`;
}

function mapa(encontro) {
  const pesquisa = new URLSearchParams({ api: '1', query: encontro.location });
  return encontro.map || `https://www.google.com/maps/search/?${pesquisa}`;
}

function dataHora(encontro, extensa = false) {
  const formatador = extensa ? formatadorData : formatadorDia;
  return `<time datetime="${encontro.date}">${formatador.format(dataDoEncontro(encontro))}</time>
    <span class="separator" aria-hidden="true">·</span>
    <span><time datetime="${encontro.date}T${encontro.start}">${encontro.start}</time><span aria-hidden="true">–</span><span class="sr-only"> às </span><time datetime="${encontro.date}T${encontro.end}">${encontro.end}</time></span>`;
}

function imagem(encontro, decorativa = false, prioridade = false) {
  const foto = exemplos.find(exemplo => exemplo.sport === encontro.sport && exemplo.imageAlt);
  return foto
    ? `<img src="imagens/${foto.sport}.jpg" alt="${decorativa ? '' : texto(foto.imageAlt)}" width="1000" height="680" loading="${prioridade ? 'eager' : 'lazy'}" decoding="async">`
    : `<div class="sport-art" aria-hidden="true">${icone(encontro.sport)}</div>`;
}

function cartao(encontro, dados, ordem) {
  const disponiveis = vagas(encontro, dados);
  const disponibilidade = comecou(encontro) ? 'Passado'
    : disponiveis === 1 ? '1 vaga' : disponiveis ? `${disponiveis} vagas` : 'Lotado';
  return `<article class="event-card" aria-labelledby="titulo-${texto(encontro.id)}">
    <figure class="event-photo">
      ${imagem(encontro, false, ordem < 3)}
      <figcaption class="sport-badge">${icone(encontro.sport)} ${modalidades[encontro.sport]}</figcaption>
    </figure>
    <div class="event-body">
      <p class="event-time">${icone('calendario')} ${dataHora(encontro)}</p>
      <h3 id="titulo-${texto(encontro.id)}"><a class="event-title-link" href="${detalhesUrl(encontro)}">${texto(encontro.title)}</a></h3>
      <p class="event-address">${texto(encontro.location)}</p>
      <footer class="event-footer">
        <span>${inscrito(encontro, dados) ? 'Inscrito' : disponibilidade}</span>
        ${icone('seta')}
      </footer>
    </div>
  </article>`;
}

function linhaEncontro(encontro) {
  return `<article class="event-row" aria-labelledby="titulo-${texto(encontro.id)}">
    <div class="row-photo">${imagem(encontro, true)}</div>
    <div class="row-copy">
      <p class="row-meta">${modalidades[encontro.sport]} · <time datetime="${encontro.date}">${formatadorDia.format(dataDoEncontro(encontro))}</time></p>
      <h3 id="titulo-${texto(encontro.id)}"><a class="event-title-link" href="${detalhesUrl(encontro)}">${texto(encontro.title)}</a></h3>
      <p class="event-address">${texto(encontro.location)}</p>
    </div>
    ${icone('seta', 'row-arrow')}
  </article>`;
}

function mostrarCartoes(destino, eventos, dados, vazio) {
  const lista = document.querySelector(destino);
  const emLinhas = lista.classList.contains('event-list');
  lista.innerHTML = eventos.length
    ? eventos.map((encontro, ordem) => emLinhas ? linhaEncontro(encontro) : cartao(encontro, dados, ordem)).join('')
    : `<div class="surface empty-state"><p>${vazio}</p></div>`;
  return lista;
}

function mostrarInicio() {
  const dados = lerDados();
  const encontros = agenda(dados).filter(encontro => !comecou(encontro));
  const exemplosNaAgenda = encontros.filter(encontro => encontro.demo).length;
  document.querySelector('#contagem-inicio').textContent = exemplosNaAgenda === encontros.length
    ? `${encontros.length} encontros de exemplo`
    : `${encontros.length} encontros · ${exemplosNaAgenda} de exemplo`;
  mostrarCartoes('#agenda-inicio', encontros, dados, 'Ainda não há encontros na agenda.');
}

function opcoesModalidades() {
  return Object.entries(modalidades).map(([id, nome]) => id === 'todos'
    ? '<option value="">Escolhe uma modalidade</option>'
    : `<option value="${id}">${nome}</option>`).join('');
}

function normalizar(valor) {
  return valor.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
}

function prepararPesquisa() {
  const formulario = document.querySelector('#filtros');
  const q = formulario.elements.q;
  const limpar = formulario.querySelector('.search-clear');
  const modalidade = parametros.get('modalidade');
  const titulo = document.querySelector('#titulo-resultados');
  const contagem = document.querySelector('#contagem-resultados');
  const termoInicial = Object.hasOwn(modalidades, modalidade) && modalidade !== 'todos'
    ? modalidades[modalidade] : '';
  q.value = (parametros.get('q') ?? termoInicial).slice(0, 160);

  function pesquisar() {
    const dados = lerDados();
    const termos = normalizar(q.value).split(/\s+/).filter(termo => termo && !['em', 'no', 'na', 'de'].includes(termo));
    const resultados = agenda(dados).filter(encontro => {
      const textoPesquisa = normalizar([encontro.title, encontro.location, modalidades[encontro.sport], encontro.description].join(' '));
      return !comecou(encontro) && termos.every(termo => textoPesquisa.includes(termo));
    });
    limpar.hidden = !q.value;
    titulo.textContent = termos.length ? 'Resultados' : 'Próximos encontros';
    contagem.textContent = resultados.length === 1 ? '1 encontro' : `${resultados.length} encontros`;
    const lista = mostrarCartoes('#resultados', resultados, dados, 'Nenhum encontro encontrado.');
    if (movimentoReduzido.matches) return;
    Array.from(lista.children).slice(0, 6).forEach((linha, indice) => linha.animate(
      [{ opacity: 0, transform: 'translateY(7px)' }, { opacity: 1, transform: 'none' }],
      { duration: 260, delay: indice * 25, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'backwards' }
    ));
  }

  formulario.addEventListener('input', pesquisar);
  formulario.addEventListener('submit', evento => {
    evento.preventDefault();
    pesquisar();
  });
  limpar.addEventListener('click', () => {
    q.value = '';
    pesquisar();
    q.focus();
  });
  pesquisar();
}

function prepararCriacao() {
  const formulario = document.querySelector('#novo-encontro');
  const campos = formulario.elements;
  campos.modalidade.innerHTML = opcoesModalidades();
  campos.dia.min = dataISO(new Date());
  const estado = formulario.querySelector('.form-status');
  formulario.addEventListener('submit', evento => {
    evento.preventDefault();
    const encontro = {
      id: typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : Array.from(
        crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2, '0')
      ).join(''),
      title: campos.titulo.value.trim(),
      sport: campos.modalidade.value,
      level: campos.nivel.value,
      location: campos.local.value.trim(),
      date: campos.dia.value,
      start: campos.inicio.value,
      end: campos.fim.value,
      description: campos.descricao.value.trim(),
      capacity: campos.lotacao.valueAsNumber,
      base: 1,
      host: lerDados().nome || perfilDemo.nome
    };
    if (!encontro.title || !encontro.location) {
      estado.textContent = 'Preenche o nome e o local do encontro.';
      (encontro.title ? campos.local : campos.titulo).focus();
      return;
    }
    if (comecou(encontro)) {
      estado.textContent = 'Escolhe uma hora de início no futuro.';
      campos.inicio.focus();
      return;
    }
    if (encontro.end <= encontro.start) {
      estado.textContent = 'A hora de fim tem de ser posterior à hora de início, no mesmo dia.';
      campos.fim.focus();
      return;
    }
    const guardado = guardar(dados => ({ ...dados, criados: [...dados.criados, encontro] }), estado);
    if (guardado) location.assign(detalhesUrl(encontro));
  });
}

function conviteRecebido(id) {
  if (location.hash.length > 12000 || !/^[0-9a-f-]{32,36}$/.test(id || '')) return null;
  const convite = new URLSearchParams(location.hash.slice(1));
  const encontro = {
    id,
    sport: convite.get('desporto'),
    title: convite.get('titulo')?.trim(),
    location: convite.get('local')?.trim(),
    date: convite.get('dia'),
    start: convite.get('inicio'),
    end: convite.get('fim'),
    level: convite.get('nivel'),
    capacity: Number(convite.get('lugares')),
    description: convite.get('detalhes') || '',
    base: 1
  };
  if (!Object.hasOwn(modalidades, encontro.sport) || encontro.sport === 'todos'
    || !encontro.title || encontro.title.length > 80 || !encontro.location || encontro.location.length > 140
    || encontro.description.length > 600 || !niveis.includes(encontro.level)
    || !/^\d{4}-\d{2}-\d{2}$/.test(encontro.date)
    || ![encontro.start, encontro.end].every(hora => /^([01]\d|2[0-3]):[0-5]\d$/.test(hora))
    || encontro.end <= encontro.start || !Number.isFinite(dataDoEncontro(encontro).getTime())
    || dataISO(dataDoEncontro(encontro)) !== encontro.date
    || !Number.isInteger(encontro.capacity) || encontro.capacity < 2 || encontro.capacity > 100) return null;
  return encontro;
}

function textoConvite(encontro) {
  const mensagem = [
    `${encontro.title} · ${modalidades[encontro.sport]}`,
    `${formatadorData.format(dataDoEncontro(encontro))}, ${encontro.start}–${encontro.end} (hora local)`,
    encontro.location,
    mapa(encontro),
    encontro.description
  ];
  if (location.protocol === 'https:' && !['localhost', '127.0.0.1'].includes(location.hostname)) {
    const url = new URL(detalhesUrl(encontro), location.href);
    url.hash = new URLSearchParams({
      desporto: encontro.sport, titulo: encontro.title, local: encontro.location,
      dia: encontro.date, inicio: encontro.start, fim: encontro.end,
      nivel: encontro.level, lugares: encontro.capacity, detalhes: encontro.description
    }).toString();
    mensagem.push(url.href);
  }
  return mensagem.filter(Boolean).join('\n');
}

function prepararConvite(encontro, destino) {
  const mensagem = textoConvite(encontro);
  const estado = destino.querySelector('#estado-encontro');
  destino.querySelector('[data-partilhar]').addEventListener('click', async () => {
    try {
      if (navigator.canShare?.({ text: mensagem })) {
        await navigator.share({ title: encontro.title, text: mensagem });
        return;
      }
      await navigator.clipboard.writeText(mensagem);
      estado.textContent = 'Convite copiado.';
    } catch (erro) {
      if (erro.name === 'AbortError') return;
      const campo = destino.querySelector('#copiar-convite');
      campo.hidden = false;
      const textoPartilha = campo.querySelector('textarea');
      textoPartilha.value = mensagem;
      textoPartilha.focus();
      textoPartilha.select();
      estado.textContent = 'Copia o texto selecionado para partilhar o convite.';
    }
  });
}

function iniciais(nome) {
  return nome.trim().split(/\s+/u).slice(0, 2).map(parte => Array.from(parte)[0]?.toUpperCase() || '').join('');
}

function pessoasDoEncontro(encontro, dados, organizador, participa) {
  const lista = [];
  if (encontro.demo) {
    const deslocamento = Object.keys(modalidades).indexOf(encontro.sport);
    const lugaresOcupados = new Set([perfilDemo.rankings[encontro.sport]]);
    for (let indice = 0, rank = 3 + deslocamento; indice < encontro.base; indice++, rank += 4) {
      while (lugaresOcupados.has(rank)) rank++;
      lista.push({
        ...participantesDemo[(indice + deslocamento) % participantesDemo.length],
        funcao: indice === 0 ? 'Organização' : '',
        rank
      });
    }
  } else {
    lista.push({ nome: encontro.host || (organizador ? dados.nome || perfilDemo.nome : 'Organizador do encontro'), funcao: organizador ? 'Tu · Organização' : 'Organização' });
  }
  if (participa) {
    lista.push({
      nome: dados.nome || perfilDemo.nome,
      funcao: 'Tu',
      rank: encontro.demo ? perfilDemo.rankings[encontro.sport] : undefined,
      nivel: encontro.demo ? perfilDemo.niveis[encontro.sport] : undefined,
      presencas: encontro.demo ? perfilDemo.presencas : undefined
    });
  }
  return lista.sort((a, b) => (a.rank ?? Infinity) - (b.rank ?? Infinity));
}

function inscricoesHTML(encontro, pessoas) {
  return `<section class="surface detail-info" aria-labelledby="titulo-participantes">
    <div class="section-header">
      <h2 id="titulo-participantes">Quem vai</h2>
      <p>${pessoas.length} / ${encontro.capacity}</p>
    </div>
    ${encontro.demo ? `<p class="local-note">Ranking de ${modalidades[encontro.sport]} · Demonstração</p>` : ''}
    <ul class="attendees">
      ${pessoas.map((pessoa, posicao) => `<li>
        <button class="attendee-button" type="button" data-participante="${posicao}" aria-haspopup="dialog">
          <span class="attendee-avatar" aria-hidden="true">${texto(iniciais(pessoa.nome))}</span>
          <span>
            <span class="attendee-name">${texto(pessoa.nome)}</span>
            ${pessoa.funcao ? `<span class="attendee-meta">${pessoa.funcao}</span>` : ''}
          </span>
          ${pessoa.rank ? `<span class="attendee-rank" aria-label="Posição ${pessoa.rank}">#${pessoa.rank}</span>` : '<span></span>'}
          ${icone('chevron')}
        </button>
      </li>`).join('')}
    </ul>
    <dialog class="participant-dialog" aria-labelledby="participante-nome">
      <div class="participant-sheet">
        <form method="dialog" class="participant-close">
          <button type="submit" class="participant-close-button" aria-label="Fechar ficha" autofocus>${icone('fechar')}</button>
        </form>
        <div class="participant-content"></div>
      </div>
    </dialog>
  </section>`;
}

function prepararParticipantes(destino, encontro, pessoas) {
  const lista = destino.querySelector('.attendees');
  const dialogo = destino.querySelector('.participant-dialog');
  const conteudo = dialogo.querySelector('.participant-content');
  let botaoAtivo;

  lista.addEventListener('click', evento => {
    const botao = evento.target.closest('[data-participante]');
    if (!botao) return;
    const pessoa = pessoas[Number(botao.dataset.participante)];
    const assiduidade = pessoa.presencas == null ? 'Sem histórico'
      : pessoa.presencas >= 8 ? 'Assíduo' : pessoa.presencas >= 6 ? 'Regular' : 'Ocasional';
    botaoAtivo = botao;
    conteudo.innerHTML = `
      <div class="participant-heading">
        <span class="attendee-avatar participant-avatar" aria-hidden="true">${texto(iniciais(pessoa.nome))}</span>
        <div>
          <p class="participant-sport">${modalidades[encontro.sport]}${pessoa.funcao ? ` · ${pessoa.funcao}` : ''}</p>
          <h2 id="participante-nome">${texto(pessoa.nome)}</h2>
        </div>
      </div>
      <dl class="participant-stats">
        <div><dt>Ranking</dt><dd>${pessoa.rank ? `#${pessoa.rank}` : 'Sem posição'}</dd></div>
        <div><dt>Nível</dt><dd>${pessoa.nivel || 'Por indicar'}</dd></div>
        <div><dt>Assiduidade</dt><dd>${assiduidade}</dd></div>
      </dl>
      ${encontro.demo && pessoa.presencas != null
        ? `<p class="participant-note">${pessoa.presencas} presenças nas últimas 10 inscrições · Demonstração</p>`
        : ''}`;
    dialogo.showModal();
  });

  dialogo.addEventListener('click', evento => {
    if (evento.target === dialogo) dialogo.close();
  });
  dialogo.addEventListener('close', () => botaoAtivo?.focus({ preventScroll: true }));
}

function mostrarDetalhe(mensagem = '', focarAcao = false) {
  const destino = document.querySelector('#detalhe');
  const id = parametros.get('id');
  const dados = lerDados();
  const encontro = agenda(dados).find(item => item.id === id) || conviteRecebido(id);
  if (!encontro) {
    destino.innerHTML = '<div class="surface empty-state"><h1>Encontro indisponível</h1><p>Volta à pesquisa para ver os encontros disponíveis.</p></div>';
    return;
  }
  document.title = `${encontro.title} — Navio Sports`;
  const organizador = dados.criados.some(item => item.id === id);
  const participa = inscrito(encontro, dados);
  const pessoas = pessoasDoEncontro(encontro, dados, organizador, participa);
  const passado = comecou(encontro);
  const disponiveis = vagas(encontro, dados);
  const mostrarAcao = !organizador && (participa || (!passado && disponiveis > 0));
  const resumo = passado ? 'Encontro passado' : disponiveis === 1 ? '1 vaga' : disponiveis ? `${disponiveis} vagas` : 'Lotado';
  destino.innerHTML = `
    <article class="event-detail">
      <header class="detail-hero">
        <figure class="detail-photo">${imagem(encontro, false, true)}</figure>
        <div class="detail-heading">
          <p class="detail-category">${icone(encontro.sport)} ${modalidades[encontro.sport]}</p>
          <h1>${texto(encontro.title)}</h1>
        </div>
      </header>
      <div class="detail-layout">
        <section class="surface detail-info" aria-labelledby="plano">
          <h2 id="plano">O plano</h2>
          <dl class="detail-list">
            <div><dt>Quando</dt><dd class="detail-time">${dataHora(encontro, true)}</dd></div>
            <div><dt>Onde</dt><dd><a class="map-link" href="${texto(mapa(encontro))}" target="_blank" rel="noopener noreferrer">${texto(encontro.location)} ${icone('externo')}<span class="sr-only"> (Google Maps, novo separador)</span></a></dd></div>
            <div><dt>Nível</dt><dd>${texto(encontro.level)}</dd></div>
            <div><dt>Disponibilidade</dt><dd>${resumo}</dd></div>
          </dl>
          ${encontro.description ? `<p class="detail-description">${texto(encontro.description)}</p>` : ''}
          ${organizador ? '<p class="participation-state">És quem organiza este encontro.</p>' : ''}
          ${participa ? '<p class="participation-state">A tua inscrição está guardada.</p>' : ''}
          <div class="detail-actions">
            ${mostrarAcao ? `<button class="app-button ${participa ? 'app-button-light' : ''}" type="button" data-participar>${participa ? 'Retirar inscrição' : 'Participar'}</button>` : ''}
            ${!encontro.demo ? '<button class="app-button app-button-light" type="button" data-partilhar>Partilhar convite</button>' : ''}
          </div>
          <p class="local-note">${encontro.demo ? 'Este encontro é fictício.' : 'As inscrições e a contagem refletem apenas os dados deste navegador.'}</p>
          <p class="form-status" id="estado-encontro" tabindex="-1" role="status">${texto(mensagem)}</p>
          <label class="field" id="copiar-convite" hidden>Texto do convite<textarea readonly rows="6"></textarea></label>
        </section>
        ${inscricoesHTML(encontro, pessoas)}
      </div>
    </article>`;
  const botao = destino.querySelector('[data-participar]');
  const estado = destino.querySelector('#estado-encontro');
  botao?.addEventListener('click', () => {
    const dadosAtuais = lerDados();
    if (!participa && (comecou(encontro) || (!inscrito(encontro, dadosAtuais) && vagas(encontro, dadosAtuais) === 0))) {
      mostrarDetalhe('As inscrições estão fechadas.', true);
      return;
    }
    const guardado = guardar(atual => ({
      ...atual,
      inscricoes: participa
        ? atual.inscricoes.filter(item => item.id !== id)
        : inscrito(encontro, atual) ? atual.inscricoes : [...atual.inscricoes, encontro]
    }), estado);
    if (guardado) mostrarDetalhe(participa ? 'Inscrição retirada.' : 'Inscrição guardada neste navegador.', true);
  });
  prepararParticipantes(destino, encontro, pessoas);
  if (!encontro.demo) prepararConvite(encontro, destino);
  if (focarAcao) (botao || estado).focus();
}

function prepararPerfil() {
  const formulario = document.querySelector('#editar-perfil');
  const nome = formulario.elements.nome;
  const estado = formulario.querySelector('.form-status');
  nome.value = lerDados().nome || perfilDemo.nome;
  formulario.addEventListener('submit', evento => {
    evento.preventDefault();
    const valor = nome.value.trim();
    if (!valor) {
      estado.textContent = 'Escreve o teu nome.';
      nome.focus();
      return;
    }
    if (guardar(dados => ({ ...dados, nome: valor }), estado)) {
      nome.value = valor;
      estado.textContent = 'Nome guardado.';
      mostrarIdentidade(valor);
    }
  });
  mostrarPerfil();
}

function mostrarIdentidade(nome) {
  document.querySelector('#perfil-nome').textContent = nome;
  document.querySelector('#perfil-iniciais').textContent = iniciais(nome);
}

function mostrarPerfil() {
  const dados = lerDados();
  mostrarIdentidade(dados.nome || perfilDemo.nome);
  document.querySelector('#perfil-ranking').innerHTML = Object.entries(perfilDemo.rankings).map(([sport, rank]) => `
    <a class="rank-card" href="pesquisa.html?modalidade=${sport}">
      <span>${icone(sport)} ${modalidades[sport]}</span>
      <strong>#${rank}</strong>
    </a>`).join('');
  mostrarCartoes('#inscricoes', porData(dados.inscricoes), dados,
    'Ainda não participas em nenhum encontro. <a href="pesquisa.html">Explorar a agenda</a>');
  document.querySelector('#secao-organizados').hidden = !dados.criados.length;
  mostrarCartoes('#organizados', porData(dados.criados), dados, '');
}

function limparOnda() {
  delete document.documentElement.dataset.onda;
  document.querySelector('.wave-screen')?.remove();
}

function animarOnda(fase) {
  document.body.insertAdjacentHTML('beforeend', `<svg class="wave-screen" viewBox="0 0 100 100"
    preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <path d="M0 -11 C21 -22 33 -18 51 -10 S83 -1 100 -19 L100 108 C83 118 68 114 50 108 S18 100 0 116 Z"/>
    <path d="M0 -7 C19 -19 34 -16 53 -8 S85 -3 100 -15 L100 111 C83 119 69 118 50 110 S18 103 0 119 Z"/>
  </svg>`);
  document.documentElement.dataset.onda = fase;
  const animacoes = document.querySelector('.wave-screen').getAnimations({ subtree: true });
  return Promise.allSettled(animacoes.map(animacao => animacao.finished));
}

function prepararOnda() {
  const chave = 'navio-abertura-evento';
  if (pagina === 'encontro') {
    try {
      const destino = JSON.parse(sessionStorage.getItem(chave));
      sessionStorage.removeItem(chave);
      if (destino?.url === location.href && Date.now() - destino.hora < 5000 && !movimentoReduzido.matches) {
        animarOnda('revelar').then(limparOnda);
      }
    } catch {
      // A navegação direta continua disponível.
    }
  }
  document.addEventListener('click', evento => {
    const link = evento.target.closest('.event-title-link');
    if (!link || evento.defaultPrevented || evento.button !== 0 || evento.metaKey || evento.ctrlKey
      || evento.shiftKey || evento.altKey || movimentoReduzido.matches || document.documentElement.dataset.onda) return;
    try {
      sessionStorage.setItem(chave, JSON.stringify({ url: link.href, hora: Date.now() }));
    } catch {
      return;
    }
    evento.preventDefault();
    animarOnda('cobrir').then(() => location.assign(link.href));
  });
}

montarNavegacao();
const inicializar = {
  inicio: mostrarInicio,
  pesquisa: prepararPesquisa,
  criar: prepararCriacao,
  perfil: prepararPerfil,
  encontro: mostrarDetalhe
};
inicializar[pagina]();
prepararOnda();
if (pagina === 'encontro') {
  addEventListener('hashchange', () => mostrarDetalhe());
}

addEventListener('pageshow', evento => {
  if (!evento.persisted) return;
  limparOnda();
  if (pagina === 'perfil') {
    document.querySelector('#editar-perfil').elements.nome.value = lerDados().nome || perfilDemo.nome;
    mostrarPerfil();
  }
  if (pagina === 'inicio') mostrarInicio();
  if (pagina === 'encontro') mostrarDetalhe();
  if (pagina === 'pesquisa') document.querySelector('#filtros').dispatchEvent(new Event('input'));
});
