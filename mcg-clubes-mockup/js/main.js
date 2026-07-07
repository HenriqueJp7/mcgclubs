// ==========================================================================
// CLUBES MCG — dados e lógica (JS puro, sem dependências, funciona em file://)
// ==========================================================================

// Dados dos clubes embutidos diretamente (sem fetch, para funcionar em file://)
const clubes = [
  {
    id: "padel-tenis",
    nome: "MCG Padel & Ténis",
    descricao_curta: "Encontros regulares de padel e ténis entre colegas.",
    membros: 24,
    presidente: "Vítor Pereira",
    imagem: "padel.jpg",
    proxima_atividade: { confirmados: 8, necessarios: 12 }
  },
  {
    id: "musicos",
    nome: "Músicos MCG",
    descricao_curta: "Jam sessions e ensaios para quem toca ou quer aprender.",
    membros: 15,
    presidente: "Sofia Marques",
    imagem: "musicos.jpg",
    proxima_atividade: { confirmados: 5, necessarios: 6 }
  },
  {
    id: "runners",
    nome: "MCG Runners",
    descricao_curta: "Corridas em grupo, do passeio ao treino para maratona.",
    membros: 38,
    presidente: "André Costa",
    imagem: "runners.jpg",
    proxima_atividade: { confirmados: 14, necessarios: 20 }
  },
  {
    id: "futebol",
    nome: "MCG Futebol",
    descricao_curta: "Jogos semanais de futebol de 7 às sextas-feiras.",
    membros: 31,
    presidente: "Ricardo Nunes",
    imagem: "futebol.jpg",
    proxima_atividade: { confirmados: 11, necessarios: 14 }
  },
  {
    id: "voluntariado",
    nome: "MCG Voluntariado",
    descricao_curta: "Iniciativas solidárias e ações de impacto na comunidade.",
    membros: 19,
    presidente: "Marta Fonseca",
    imagem: "voluntariado.jpg",
    proxima_atividade: { confirmados: 6, necessarios: 10 }
  },
  {
    id: "bike",
    nome: "MCG Bike",
    descricao_curta: "Passeios de BTT e estrada ao fim de semana.",
    membros: 27,
    presidente: "João Almeida",
    imagem: "bike.jpg",
    proxima_atividade: { confirmados: 9, necessarios: 10 }
  }
];

// Atividades recentes (conteúdo estático de exemplo)
const atividadesRecentes = [
  {
    titulo: "Torneio interno de padel",
    data: "28 de junho de 2026",
    imagem: "padel.jpg",
    clube: "MCG Padel & Ténis"
  },
  {
    titulo: "Corrida solidária de 5 km",
    data: "21 de junho de 2026",
    imagem: "runners.jpg",
    clube: "MCG Runners"
  },
  {
    titulo: "Concerto acústico de verão",
    data: "14 de junho de 2026",
    imagem: "musicos.jpg",
    clube: "Músicos MCG"
  }
];

// --------------------------------------------------------------------------
// Placeholders coloridos gerados via SVG (data URI) — sem imagens reais
// --------------------------------------------------------------------------
const coresPlaceholder = {
  "padel.jpg": ["#1a8fd1", "#0b5f91"],
  "musicos.jpg": ["#8e44ad", "#5b2c6f"],
  "runners.jpg": ["#e67e22", "#b9600f"],
  "futebol.jpg": ["#27ae60", "#166b3a"],
  "voluntariado.jpg": ["#e74c3c", "#a83224"],
  "bike.jpg": ["#16a085", "#0b6155"]
};

const iconesPlaceholder = {
  "padel.jpg": "🎾",
  "musicos.jpg": "🎸",
  "runners.jpg": "🏃",
  "futebol.jpg": "⚽",
  "voluntariado.jpg": "🤝",
  "bike.jpg": "🚴"
};

// Devolve um data URI SVG a servir de imagem placeholder para o clube
function placeholderImagem(nomeFicheiro) {
  const cores = coresPlaceholder[nomeFicheiro] || ["#1a8fd1", "#0b5f91"];
  const icone = iconesPlaceholder[nomeFicheiro] || "★";
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">' +
    '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="' + cores[0] + '"/>' +
    '<stop offset="1" stop-color="' + cores[1] + '"/>' +
    '</linearGradient></defs>' +
    '<rect width="600" height="400" fill="url(#g)"/>' +
    '<text x="300" y="230" font-size="150" text-anchor="middle">' + icone + '</text>' +
    '</svg>';
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

// Devolve a src da imagem: tenta a imagem real, cai no placeholder se falhar
function srcImagem(nomeFicheiro) {
  // Como o site é um mockup, usamos diretamente os placeholders SVG.
  // Se colocares imagens reais em /images, troca esta linha por:
  // return "images/" + nomeFicheiro;
  return placeholderImagem(nomeFicheiro);
}

// --------------------------------------------------------------------------
// Helpers
// --------------------------------------------------------------------------
function getParam(nome) {
  const params = new URLSearchParams(window.location.search);
  return params.get(nome);
}

function escapeHtml(texto) {
  const div = document.createElement("div");
  div.textContent = texto;
  return div.innerHTML;
}

// --------------------------------------------------------------------------
// Menu de navegação (comum às páginas)
// --------------------------------------------------------------------------
function renderNavClubes() {
  const nav = document.getElementById("nav-clubes");
  if (!nav) return;
  nav.innerHTML = clubes
    .map(function (c) {
      return '<a href="inscricoes.html#clube-' + c.id + '">' + escapeHtml(c.nome) + "</a>";
    })
    .join("");
}

// --------------------------------------------------------------------------
// HOMEPAGE — Próximas Atividades
// --------------------------------------------------------------------------
function renderProximasAtividades() {
  const container = document.getElementById("proximas-atividades");
  if (!container) return;

  container.innerHTML = clubes
    .filter(function (c) {
      return c.proxima_atividade;
    })
    .map(function (c) {
      const pa = c.proxima_atividade;
      const pct = Math.min(100, Math.round((pa.confirmados / pa.necessarios) * 100));
      return (
        '<article class="card card--atividade">' +
        '<img class="card__img" src="' + srcImagem(c.imagem) + '" alt="' + escapeHtml(c.nome) + '">' +
        '<div class="card__body">' +
        '<h3 class="card__title">' + escapeHtml(c.nome) + "</h3>" +
        '<div class="progresso">' +
        '<div class="progresso__barra"><span style="width:' + pct + '%"></span></div>' +
        '</div>' +
        '<p class="progresso__texto">' +
        pa.confirmados + " de " + pa.necessarios + " confirmados — falta pouco!" +
        "</p>" +
        '<a class="btn btn--primary btn--block" href="inscricoes.html#clube-' + c.id + '">' +
        "Inscreve-te para que se realize</a>" +
        "</div>" +
        "</article>"
      );
    })
    .join("");
}

// --------------------------------------------------------------------------
// HOMEPAGE — Atividades Recentes
// --------------------------------------------------------------------------
function renderAtividadesRecentes() {
  const container = document.getElementById("atividades-recentes");
  if (!container) return;

  container.innerHTML = atividadesRecentes
    .map(function (a) {
      return (
        '<article class="card card--recente">' +
        '<img class="card__img" src="' + srcImagem(a.imagem) + '" alt="' + escapeHtml(a.titulo) + '">' +
        '<div class="card__body">' +
        '<span class="badge">' + escapeHtml(a.clube) + "</span>" +
        '<h3 class="card__title">' + escapeHtml(a.titulo) + "</h3>" +
        '<p class="card__meta">' + escapeHtml(a.data) + "</p>" +
        "</div>" +
        "</article>"
      );
    })
    .join("");
}

// --------------------------------------------------------------------------
// INSCRIÇÕES — Grid de clubes + formulário
// --------------------------------------------------------------------------
function renderGridClubes() {
  const grid = document.getElementById("grid-clubes");
  if (!grid) return;

  grid.innerHTML = clubes
    .map(function (c) {
      return (
        '<article class="card card--clube" id="clube-' + c.id + '">' +
        '<img class="card__img" src="' + srcImagem(c.imagem) + '" alt="' + escapeHtml(c.nome) + '">' +
        '<div class="card__body">' +
        '<h3 class="card__title">' + escapeHtml(c.nome) + "</h3>" +
        '<p class="card__meta">' + c.membros + " membros</p>" +
        '<p class="card__desc">' + escapeHtml(c.descricao_curta) + "</p>" +
        '<button class="btn btn--primary btn--block" data-clube-id="' + c.id + '">' +
        "Inscrever-me</button>" +
        "</div>" +
        "</article>"
      );
    })
    .join("");

  // Liga os botões "Inscrever-me" ao formulário (sem página intermédia)
  grid.querySelectorAll("button[data-clube-id]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      abrirFormulario(btn.getAttribute("data-clube-id"));
    });
  });
}

// Preenche e mostra o formulário de inscrição para o clube escolhido
function abrirFormulario(clubeId) {
  const clube = clubes.find(function (c) {
    return c.id === clubeId;
  });
  if (!clube) return;

  const seccao = document.getElementById("seccao-formulario");
  const nomeClubeEl = document.getElementById("form-clube-nome");
  const clubeHidden = document.getElementById("form-clube-id");
  if (!seccao) return;

  if (nomeClubeEl) nomeClubeEl.textContent = clube.nome;
  if (clubeHidden) clubeHidden.value = clube.nome;

  const pillTexto = document.getElementById("form-clube-display-text");
  if (pillTexto) pillTexto.textContent = clube.nome;

  seccao.hidden = false;
  seccao.scrollIntoView({ behavior: "smooth", block: "start" });

  const primeiroCampo = document.getElementById("form-nome");
  if (primeiroCampo) {
    // pequeno atraso para o scroll suave terminar antes do foco
    setTimeout(function () {
      primeiroCampo.focus();
    }, 300);
  }
}

// Trata a submissão do formulário (mock, sem backend) → confirmação
function ligarFormularioInscricao() {
  const form = document.getElementById("form-inscricao");
  if (!form) return;

  form.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const clube = document.getElementById("form-clube-id").value || "";
    // Redireciona para o ecrã de confirmação (passa o clube só para mostrar contexto)
    window.location.href = "inscricao-confirmada.html?clube=" + encodeURIComponent(clube);
  });
}

// --------------------------------------------------------------------------
// CONFIRMAÇÃO
// --------------------------------------------------------------------------
function renderConfirmacao() {
  const el = document.getElementById("confirmacao-clube");
  if (!el) return;
  const clube = getParam("clube");
  if (clube) {
    el.textContent = clube;
    const wrap = document.getElementById("confirmacao-clube-wrap");
    if (wrap) wrap.hidden = false;
  }
}

// --------------------------------------------------------------------------
// Arranque
// --------------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", function () {
  renderNavClubes();
  renderProximasAtividades();
  renderAtividadesRecentes();
  renderGridClubes();
  ligarFormularioInscricao();
  renderConfirmacao();

  // Ano no rodapé
  const ano = document.getElementById("ano-atual");
  if (ano) ano.textContent = new Date().getFullYear();

  // Se a página abriu com #clube-xxx, abre logo o formulário desse clube
  if (document.getElementById("grid-clubes")) {
    const hash = window.location.hash;
    if (hash.indexOf("#clube-") === 0) {
      const id = hash.replace("#clube-", "");
      // dá tempo ao grid de renderizar
      setTimeout(function () {
        abrirFormulario(id);
      }, 100);
    }
  }
});
