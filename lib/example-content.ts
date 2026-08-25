import type { LanguageId } from "./contracts";
import type { ContractFormData } from "./validation";

type ExampleContent = Partial<ContractFormData>;

const ptBR: ExampleContent = {
  dateLocation: "Porto Alegre, 25 de junho de 2026",
  recipientName: "Acme Consultoria Ltda.",
  projectYear: "2026",
  objective:
    "Implementar um sistema de gestão por indicadores de desempenho (KPIs) que permita à liderança monitorar resultados em tempo real, identificar desvios com agilidade e garantir a execução das metas estratégicas com consistência e visibilidade em todos os níveis da organização.",
  focusResult:
    "Ao final do programa, a empresa terá uma cultura de gestão orientada por dados, com líderes capacitados para tomar decisões baseadas em indicadores confiáveis, planos de ação ativos e reuniões de resultados estruturadas com frequência e método.",
  applicationScope:
    "O programa abrange todos os níveis de liderança, incluindo diretoria, gerências, coordenações e supervisores de primeira linha. A implementação ocorrerá nas áreas operacionais, comerciais e administrativas, com foco nos processos críticos que impactam diretamente os resultados do negócio.",
  phases: [
    {
      name: "Fase 1 — Diagnóstico e Planejamento",
      description:
        "Levantamento da situação atual, identificação de oportunidades de melhoria, definição dos indicadores-chave e estruturação do plano de trabalho detalhado.",
    },
    {
      name: "Fase 2 — Formação e Capacitação",
      description:
        "Treinamento das lideranças nas metodologias de gestão, desenvolvimento das competências de facilitação e construção dos primeiros painéis de indicadores.",
    },
    {
      name: "Fase 3 — Implementação e Acompanhamento",
      description:
        "Implantação dos rituais de gestão, ativação dos planos de ação, acompanhamento de campo e ajustes contínuos com base nos resultados observados.",
    },
    {
      name: "Fase 4 — Maturação e Sustentabilidade",
      description:
        "Consolidação da cultura de gestão por indicadores, transferência de know-how para a equipe interna e validação dos resultados alcançados em relação às metas estabelecidas.",
    },
  ],
  execution:
    "O programa será conduzido por consultores especializados em gestão por indicadores, com presença presencial e suporte remoto. A execução seguirá uma metodologia estruturada em fases sequenciais, com transferência progressiva de conhecimento e crescente autonomia para as equipes internas.",
  executionPhase1:
    "A Fase 1 compreende o diagnóstico detalhado da maturidade gerencial da organização, a definição colaborativa dos indicadores estratégicos e operacionais, o mapeamento dos processos críticos e a elaboração do plano de trabalho com metas, responsáveis e prazos definidos.",
  steps:
    "1. Reunião de kick-off com a alta liderança\n2. Diagnóstico da maturidade gerencial\n3. Definição e validação dos KPIs\n4. Formação das lideranças\n5. Implantação dos rituais de gestão\n6. Acompanhamento de campo e ajustes\n7. Avaliação de resultados e encerramento",
  phase1Duration: "3 meses",
  recipientTitle: "VP Marketing e Crescimento",
  startDate: "01/07/2026",
  endDate: "30/06/2027",
  paymentSchedule:
    "50% no início do programa (assinatura do contrato) e 50% distribuídos em parcelas mensais iguais ao longo da execução, com vencimento no dia 10 de cada mês.",
  responsibleName: "João Silva",
  responsiblePhone: "+55 51 99999-0000",
  responsibleEmail: "joao.silva@consultoria.com",
};

const esES: ExampleContent = {
  dateLocation: "Buenos Aires, 25 de junio de 2026",
  recipientName: "Acme Consultoría S.A.",
  projectYear: "2026",
  objective:
    "Implementar un sistema de gestión por indicadores de desempeño (KPIs) que permita al liderazgo monitorear resultados en tiempo real, identificar desvíos con agilidad y garantizar la ejecución de las metas estratégicas con consistencia y visibilidad en todos los niveles de la organización.",
  focusResult:
    "Al final del programa, la empresa tendrá una cultura de gestión orientada a datos, con líderes capacitados para tomar decisiones basadas en indicadores confiables, planes de acción activos y reuniones de resultados estructuradas con frecuencia y método.",
  applicationScope:
    "El programa abarca todos los niveles de liderazgo, incluyendo dirección, gerencias, coordinaciones y supervisores de primera línea. La implementación se realizará en las áreas operacionales, comerciales y administrativas, con foco en los procesos críticos que impactan los resultados del negocio.",
  phases: [
    {
      name: "Fase 1 — Diagnóstico y Planificación",
      description:
        "Relevamiento de la situación actual, identificación de oportunidades de mejora, definición de los indicadores clave y estructuración del plan de trabajo detallado.",
    },
    {
      name: "Fase 2 — Formación y Capacitación",
      description:
        "Capacitación de los líderes en metodologías de gestión, desarrollo de competencias de facilitación y construcción de los primeros tableros de indicadores.",
    },
    {
      name: "Fase 3 — Implementación y Seguimiento",
      description:
        "Implementación de los rituales de gestión, activación de planes de acción, acompañamiento de campo y ajustes continuos con base en los resultados observados.",
    },
    {
      name: "Fase 4 — Maduración y Sustentabilidad",
      description:
        "Consolidación de la cultura de gestión por indicadores, transferencia de know-how al equipo interno y validación de los resultados frente a las metas establecidas.",
    },
  ],
  execution:
    "El programa será conducido por consultores especializados en gestión por indicadores, con presencia presencial y soporte remoto. La ejecución seguirá una metodología estructurada en fases secuenciales, con transferencia progresiva de conocimiento y creciente autonomía para los equipos internos.",
  executionPhase1:
    "La Fase 1 comprende el diagnóstico de la madurez gerencial de la organización, la definición colaborativa de los indicadores estratégicos y operacionales, el mapeo de los procesos críticos y la elaboración del plan de trabajo con metas, responsables y plazos definidos.",
  steps:
    "1. Reunión de kick-off con la alta dirección\n2. Diagnóstico de madurez gerencial\n3. Definición y validación de KPIs\n4. Formación de liderazgos\n5. Implementación de rituales de gestión\n6. Acompañamiento de campo y ajustes\n7. Evaluación de resultados y cierre",
  phase1Duration: "3 meses",
  recipientTitle: "VP Marketing y Crecimiento",
  startDate: "01/07/2026",
  endDate: "30/06/2027",
  paymentSchedule:
    "50% al inicio del programa (firma del contrato) y 50% distribuido en cuotas mensuales iguales a lo largo de la ejecución, con vencimiento el día 10 de cada mes.",
  responsibleName: "Juan García",
  responsiblePhone: "+54 11 9999-0000",
  responsibleEmail: "juan.garcia@consultoria.com",
};

const enUS: ExampleContent = {
  dateLocation: "New York, June 25th, 2026",
  recipientName: "Acme Consulting LLC",
  projectYear: "2026",
  objective:
    "Implement a KPI-driven management system that enables leadership to monitor results in real time, quickly identify deviations, and ensure the consistent execution of strategic goals with full visibility across all organizational levels.",
  focusResult:
    "By the end of the program, the company will have a data-driven management culture, with leaders capable of making decisions based on reliable indicators, active action plans, and structured performance review meetings held consistently.",
  applicationScope:
    "The program covers all leadership levels, including executives, managers, coordinators, and frontline supervisors. Implementation will focus on operational, commercial, and administrative areas, targeting the critical processes that most directly impact business results.",
  phases: [
    {
      name: "Phase 1 — Diagnosis & Planning",
      description:
        "Assessment of the current state, identification of improvement opportunities, definition of key indicators, and development of a detailed project plan with milestones and responsibilities.",
    },
    {
      name: "Phase 2 — Training & Development",
      description:
        "Leadership training in management methodologies, development of facilitation competencies, and construction of initial KPI dashboards.",
    },
    {
      name: "Phase 3 — Implementation & Follow-up",
      description:
        "Deployment of management routines, activation of action plans, field coaching, and continuous adjustments based on observed results.",
    },
    {
      name: "Phase 4 — Maturation & Sustainability",
      description:
        "Consolidation of the management culture, knowledge transfer to internal teams, and validation of results against established targets.",
    },
  ],
  execution:
    "The program will be delivered by specialized consultants, combining on-site presence with remote support. Execution will follow a structured phase-by-phase methodology, with progressive knowledge transfer and increasing autonomy for internal teams.",
  executionPhase1:
    "Phase 1 covers the organizational management maturity assessment, collaborative definition of strategic and operational KPIs, mapping of critical processes, and development of the detailed action plan with defined goals, owners, and deadlines.",
  steps:
    "1. Kick-off meeting with senior leadership\n2. Management maturity assessment\n3. KPI definition and validation\n4. Leadership training\n5. Management routine deployment\n6. Field coaching and adjustments\n7. Results review and project close",
  phase1Duration: "3 months",
  recipientTitle: "VP Marketing & Growth",
  startDate: "07/01/2026",
  endDate: "06/30/2027",
  paymentSchedule:
    "50% at program start (upon contract signature) and 50% split into equal monthly installments throughout the engagement, due on the 10th of each month.",
  responsibleName: "John Smith",
  responsiblePhone: "+1 (555) 999-0000",
  responsibleEmail: "john.smith@consulting.com",
};

const examples: Record<LanguageId, ExampleContent> = {
  "pt-BR": ptBR,
  "es-ES": esES,
  "en-US": enUS,
};

export function getExampleContent(language: LanguageId): ExampleContent {
  return examples[language] ?? ptBR;
}
