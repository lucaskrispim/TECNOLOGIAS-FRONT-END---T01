type Categoria = "funcionalidade" | "tecnologia" | "beneficio";
type FiltroCategoria = Categoria | "todas";

interface CardInfo {
  titulo: string;
  descricao: string;
  categoria: Categoria;
  icone: string;
}

const cards: CardInfo[] = [
  {
    titulo: "Alertas de Chuva em Tempo Real",
    descricao:
      "Envio automático de alertas quando o modelo identifica alta probabilidade de chuva intensa na região monitorada.",
    categoria: "funcionalidade",
    icone: "bi-cloud-lightning-rain",
  },
  {
    titulo: "Previsão com Machine Learning",
    descricao:
      "Modelos de aprendizado de máquina treinados com séries históricas meteorológicas para prever precipitação nas próximas horas.",
    categoria: "funcionalidade",
    icone: "bi-graph-up-arrow",
  },
  {
    titulo: "Painel de Monitoramento",
    descricao:
      "Dashboard com mapas, gráficos de probabilidade e histórico de alertas emitidos para acompanhamento contínuo.",
    categoria: "funcionalidade",
    icone: "bi-speedometer2",
  },
  {
    titulo: "Python + Scikit-learn / TensorFlow",
    descricao:
      "Linguagem e bibliotecas utilizadas no treinamento e na avaliação dos modelos de previsão de precipitação.",
    categoria: "tecnologia",
    icone: "bi-cpu",
  },
  {
    titulo: "Dados Meteorológicos (INMET / NOAA)",
    descricao:
      "Integração com fontes públicas de dados meteorológicos e modelos numéricos de previsão como entrada do sistema.",
    categoria: "tecnologia",
    icone: "bi-database",
  },
  {
    titulo: "API REST + Front-end Web",
    descricao:
      "Serviço de previsão exposto via API e interface web responsiva para consulta das previsões e alertas.",
    categoria: "tecnologia",
    icone: "bi-code-slash",
  },
  {
    titulo: "Prevenção de Desastres",
    descricao:
      "Antecipação de eventos extremos de chuva ajuda a defesa civil e a população a agir antes de alagamentos e deslizamentos.",
    categoria: "beneficio",
    icone: "bi-shield-check",
  },
  {
    titulo: "Apoio à Tomada de Decisão",
    descricao:
      "Gestores públicos e produtores rurais recebem informação confiável para planejar ações com antecedência.",
    categoria: "beneficio",
    icone: "bi-people",
  },
  {
    titulo: "Baixo Custo e Escalável",
    descricao:
      "Uso de dados públicos e software livre torna a solução acessível e replicável para diferentes municípios.",
    categoria: "beneficio",
    icone: "bi-piggy-bank",
  },
];

const rotuloCategoria: Record<Categoria, string> = {
  funcionalidade: "Funcionalidade",
  tecnologia: "Tecnologia",
  beneficio: "Benefício",
};

const corCategoria: Record<Categoria, string> = {
  funcionalidade: "primary",
  tecnologia: "success",
  beneficio: "warning",
};

function criarCardHtml(card: CardInfo): string {
  return `
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100 shadow-sm">
        <div class="card-body">
          <div class="d-flex align-items-center mb-3">
            <i class="bi ${card.icone} fs-2 text-${corCategoria[card.categoria]} me-3"></i>
            <span class="badge text-bg-${corCategoria[card.categoria]}">${rotuloCategoria[card.categoria]}</span>
          </div>
          <h5 class="card-title">${card.titulo}</h5>
          <p class="card-text">${card.descricao}</p>
        </div>
      </div>
    </div>`;
}

function renderizarCards(lista: CardInfo[]): void {
  const container = document.getElementById("cards-container");
  const vazio = document.getElementById("sem-resultados");
  if (!container || !vazio) return;

  container.innerHTML = lista.map(criarCardHtml).join("");
  vazio.classList.toggle("d-none", lista.length > 0);
}

let filtroAtual: FiltroCategoria = "todas";
let termoBusca: string = "";

function filtrarCards(): CardInfo[] {
  return cards.filter((card: CardInfo): boolean => {
    const passaCategoria: boolean =
      filtroAtual === "todas" || card.categoria === filtroAtual;
    const texto: string = (card.titulo + " " + card.descricao).toLowerCase();
    const passaBusca: boolean = texto.includes(termoBusca.toLowerCase());
    return passaCategoria && passaBusca;
  });
}

function aplicarFiltros(): void {
  renderizarCards(filtrarCards());
}

function configurarFiltros(): void {
  const botoes = document.querySelectorAll<HTMLButtonElement>("[data-filtro]");
  botoes.forEach((botao: HTMLButtonElement): void => {
    botao.addEventListener("click", (): void => {
      filtroAtual = (botao.dataset.filtro ?? "todas") as FiltroCategoria;
      botoes.forEach((b: HTMLButtonElement) => b.classList.remove("active"));
      botao.classList.add("active");
      aplicarFiltros();
    });
  });

  const campoBusca = document.getElementById("campo-busca") as HTMLInputElement | null;
  if (campoBusca) {
    campoBusca.addEventListener("input", (): void => {
      termoBusca = campoBusca.value.trim();
      aplicarFiltros();
    });
  }
}

type Tema = "light" | "dark";

function aplicarTema(tema: Tema): void {
  document.documentElement.setAttribute("data-bs-theme", tema);
  const icone = document.getElementById("icone-tema");
  if (icone) {
    icone.className = tema === "dark" ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
  }
}

function configurarTema(): void {
  const botao = document.getElementById("botao-tema");
  if (!botao) return;
  botao.addEventListener("click", (): void => {
    const atual = document.documentElement.getAttribute("data-bs-theme") as Tema;
    aplicarTema(atual === "dark" ? "light" : "dark");
  });
}

function formatarDataAtual(data: Date): string {
  const meses: string[] = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
  ];
  return `Hoje é ${data.getDate()} de ${meses[data.getMonth()]} de ${data.getFullYear()}`;
}

function exibirDataAtual(): void {
  const alvo = document.getElementById("data-atual");
  if (alvo) {
    alvo.textContent = formatarDataAtual(new Date());
  }
}

document.addEventListener("DOMContentLoaded", (): void => {
  renderizarCards(cards);
  configurarFiltros();
  configurarTema();
  exibirDataAtual();
});
