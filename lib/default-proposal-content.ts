import type { LanguageId } from "./contracts";

export type ProposalDefaults = {
  // Pre-filled in both modes
  assumptions: string;
  guidelines: string;
  // Pre-filled in full mode only
  purpose: string;
  keyPoint: string;
  fundamentals: string;
  coverage: string;
  serviceDeliveryForm: string;
  macroSteps: string;
  serviceGovernance: string;
  steeringCommittee: string;
  implementationCommittee: string;
  internalConsultantsCommittee: string;
  trainingCommittee: string;
  suppliersCommittee: string;
  communicationCommittee: string;
  softwareCommittee: string;
  servicePlanning: string;
  support: string;
  planning: string;
  diagnosis: string;
  development: string;
  implementationStrategy: string;
  training: string;
  internalConsultantsTraining: string;
  initialTrainingScope: string;
  implementation: string;
  resultsAnalysisActions: string;
  resultsMeetings: string;
  maturation: string;
  continuousTraining: string;
  fieldFollowUp: string;
  communication: string;
  evaluation: string;
  maintenance: string;
  annualStrategicObjectivesDeployment: string;
  newManagersInitialTraining: string;
  newFacilitatorsInitialTraining: string;
  paymentMethod: string;
  expenses: string;
  proposalValidity: string;
  responsibleEmail: string;
  responsiblePhone: string;
};

const esES: ProposalDefaults = {
  assumptions:
    "Se presupone que la alta dirección está comprometida con el proceso de cambio y mejora continua; que los líderes dispondrán del tiempo necesario para participar activamente del programa; que la empresa proveerá espacios físicos adecuados para las actividades; que existe disposición organizacional para implementar cambios en los procesos de gestión; y que las personas involucradas participarán con actitud de aprendizaje y compromiso.",

  guidelines:
    "Orientación permanente a los resultados del negocio y a la generación de valor; desarrollo de capacidades internas de liderazgo, consultoría y facilitación; metodología basada en datos, evidencias y prácticas de gestión probadas; integración de equipos interdisciplinarios en todos los niveles; y comunicación transparente, continua y alineada con los objetivos estratégicos.",

  purpose:
    "Esta propuesta tiene como propósito presentar el plan de trabajo para la implementación del Sistema de Gestión de Mejora Continua, orientado al desarrollo de las personas, la estandarización de los procesos y la mejora sostenida de los resultados de la organización.",

  keyPoint:
    "El éxito del programa está sustentado en el desarrollo efectivo de las competencias de liderazgo y en la construcción de una cultura organizacional de mejora continua, autónoma y sustentable en el tiempo.",

  fundamentals:
    "La metodología está basada en la Gestión Lean, con enfoque en el desarrollo de las personas, la estandarización de procesos y la mejora continua de los resultados. El programa integra herramientas de gestión visual, resolución estructurada de problemas y liderazgo situacional, adaptadas a la realidad y contexto de la organización.",

  coverage:
    "El programa abarca todos los niveles de liderazgo de la organización, desde la alta dirección hasta los líderes de primera línea, con foco en las áreas estratégicas definidas conjuntamente con el cliente. La cobertura incluye procesos productivos, administrativos y de soporte, según el alcance acordado.",

  serviceDeliveryForm:
    "El servicio será prestado de forma presencial y/o remota, con visitas periódicas a las instalaciones del cliente, sesiones de formación, talleres de diagnóstico, acompañamiento de campo y reuniones de seguimiento de resultados. La frecuencia y formato de las actividades serán definidos en la planificación inicial del programa.",

  macroSteps:
    "1) Diagnóstico y planificación detallada; 2) Formación y desarrollo de capacidades internas; 3) Implementación y seguimiento de resultados; 4) Maduración, autonomía y sustentación de resultados.",

  serviceGovernance:
    "La gobernanza del programa estará asegurada por un sistema de comités con diferentes niveles de responsabilidad y frecuencias de reunión, garantizando el alineamiento estratégico y operacional, la toma de decisiones ágil y el seguimiento continuo de los indicadores de resultado.",

  steeringCommittee:
    "Formado por la alta dirección y los directores de área. Responsable por las definiciones estratégicas, la evaluación de los resultados globales y la toma de decisiones sobre el programa. Frecuencia: mensual o bimestral.",

  implementationCommittee:
    "Formado por los gerentes y líderes de área involucrados en el programa. Responsable por la planificación operacional, el seguimiento de los indicadores de implementación y la remoción de obstáculos. Frecuencia: quincenal.",

  internalConsultantsCommittee:
    "Formado por los consultores internos y facilitadores designados por la empresa. Responsable por la replicación de la metodología, el apoyo a los equipos en el día a día y el seguimiento de los estándares. Frecuencia: semanal.",

  trainingCommittee:
    "Responsable por la planificación y ejecución de las actividades de formación, garantizando la calidad, coherencia y adecuación de los contenidos impartidos a los participantes. Frecuencia: mensual.",

  suppliersCommittee:
    "Responsable por la extensión de la metodología a los proveedores estratégicos, cuando sea aplicable, promoviendo la alineación de prácticas de gestión en la cadena de valor. Frecuencia: bimestral o según demanda.",

  communicationCommittee:
    "Responsable por la elaboración, revisión y difusión de los contenidos de comunicación interna relacionados con el programa, garantizando el engajamiento de todos los colaboradores. Frecuencia: mensual.",

  softwareCommittee:
    "Responsable por la implementación, configuración y mantenimiento de las herramientas tecnológicas de soporte al programa. Frecuencia: mensual o según demanda.",

  servicePlanning:
    "La planificación detallada del servicio será elaborada conjuntamente con el cliente al inicio del proyecto, definiendo el cronograma de actividades, las responsabilidades de cada parte, los indicadores de seguimiento y los criterios de éxito del programa.",

  support:
    "Durante toda la duración del proyecto, el equipo de consultores estará disponible para brindar apoyo remoto a los líderes y equipos a través de canales de comunicación previamente definidos (correo electrónico, teléfono, videoconferencia), con tiempo de respuesta máximo de 48 horas.",

  planning:
    "Elaboración conjunta del plan de trabajo detallado, definición de los indicadores de resultado, mapping del flujo de valor, identificación de las oportunidades prioritarias de mejora y alineamiento de expectativas entre las partes.",

  diagnosis:
    "Levantamiento del estado actual de los procesos de gestión, análisis de los indicadores de desempeño vigentes, identificación de las principales pérdidas y oportunidades de mejora, y caracterización del perfil de liderazgo de la organización.",

  development:
    "Diseño de la solución personalizada para la organización, elaboración de los materiales de formación, definición de los estándares de trabajo y de los nuevos procesos de gestión a implementar, adaptados a la cultura y realidad del cliente.",

  implementationStrategy:
    "Definición del plan de implementación por fases, selección de las áreas y equipos piloto, establecimiento de los mecanismos de seguimiento, definición de los criterios de éxito y preparación de los agentes de cambio internos.",

  training:
    "Programa de formación estructurado para desarrollar las competencias de liderazgo y las habilidades técnicas necesarias para la implementación y sustentación de la metodología en todos los niveles de la organización.",

  internalConsultantsTraining:
    "Formación especializada para los consultores internos y facilitadores designados por la empresa, habilitándolos para replicar la metodología, facilitar los procesos de mejora y apoyar a los equipos de forma autónoma.",

  initialTrainingScope:
    "La formación inicial abarca los fundamentos de la gestión lean, las herramientas de gestión visual, las técnicas de resolución estructurada de problemas, los conceptos de liderazgo situacional y los estándares de gestión del programa.",

  implementation:
    "Implementación de los estándares de trabajo, de los sistemas de gestión visual y de las rutinas de mejora continua en las áreas piloto, con el acompañamiento continuo del equipo consultor y el apoyo de los consultores internos.",

  resultsAnalysisActions:
    "Análisis periódico de los indicadores de resultado en relación a las metas establecidas, identificación de las causas raíz de los desvíos y definición colaborativa de las acciones correctivas y de mejora necesarias.",

  resultsMeetings:
    "Reuniones estructuradas para la evaluación colectiva de los resultados, el intercambio de buenas prácticas entre las áreas, la celebración de los logros alcanzados y la toma de decisiones sobre las acciones de mejora.",

  maturation:
    "Fase de consolidación de los conocimientos y las prácticas implementadas, con foco en el desarrollo de la autonomía de los equipos, la transferencia gradual de la gestión del programa y la sustentación de los resultados obtenidos.",

  continuousTraining:
    "Programa de formación continua para el desarrollo permanente de las competencias de los líderes y equipos, incluyendo actualización de contenidos, reciclaje de conceptos y abordaje de nuevos temas según las necesidades identificadas.",

  fieldFollowUp:
    "Acompañamiento presencial en el campo para observar la aplicación de los estándares y las rutinas de gestión, brindar feedback en tiempo real y apoyar la resolución de las dificultades encontradas en la práctica.",

  communication:
    "Elaboración y difusión de materiales de comunicación interna para sensibilizar, motivar y comprometer a todos los niveles de la organización con el proceso de mejora continua, destacando los resultados alcanzados.",

  evaluation:
    "Evaluación periódica del progreso del programa a través de indicadores cuantitativos y cualitativos, identificando los logros alcanzados, los desafíos pendientes y las oportunidades de perfeccionamiento del proceso.",

  maintenance:
    "Actividades de mantenimiento y sustentación del sistema implementado, garantizando la preservación y mejora continua de los resultados en el largo plazo y la actualización permanente de los estándares de gestión.",

  annualStrategicObjectivesDeployment:
    "Proceso anual de despliegue de los objetivos estratégicos de la organización hacia los diferentes niveles jerárquicos, garantizando el alineamiento entre la estrategia corporativa y las metas operacionales de los equipos.",

  newManagersInitialTraining:
    "Formación inicial estructurada para nuevos directivos incorporados a la organización, asegurando la comprensión del sistema de gestión implementado, su rol en el proceso de mejora continua y la alineación con la cultura organizacional.",

  newFacilitatorsInitialTraining:
    "Formación inicial para nuevos facilitadores y consultores internos incorporados al programa, garantizando la continuidad de la implementación, la capacidad de replicación de la metodología y la preservación del know-how organizacional.",

  paymentMethod:
    "El pago podrá realizarse mediante transferencia bancaria u otro medio acordado entre las partes, de acuerdo con el cronograma de pagos establecido en esta propuesta.",

  expenses:
    "Los gastos de desplazamiento, hospedaje y alimentación del equipo consultor, cuando sean necesarios para la prestación del servicio presencial, serán cobrados al costo real con presentación de los comprobantes correspondientes.",

  proposalValidity: "30 días a partir de la fecha de emisión.",

  responsibleEmail: "contacto@qualitin.com",

  responsiblePhone: "+55 (51) 3330-7771",
};

const ptBR: ProposalDefaults = {
  assumptions:
    "Pressupõe-se que a alta direção está comprometida com o processo de mudança e melhoria contínua; que os líderes terão tempo disponível para participar ativamente do programa; que a empresa disponibilizará espaços físicos adequados para as atividades; que existe disposição organizacional para implementar mudanças nos processos de gestão; e que as pessoas envolvidas participarão com atitude de aprendizado e comprometimento.",

  guidelines:
    "Orientação permanente aos resultados do negócio e à geração de valor; desenvolvimento de capacidades internas de liderança, consultoria e facilitação; metodologia baseada em dados, evidências e práticas de gestão comprovadas; integração de equipes interdisciplinares em todos os níveis; e comunicação transparente, contínua e alinhada aos objetivos estratégicos.",

  purpose:
    "Esta proposta tem como propósito apresentar o plano de trabalho para a implementação do Sistema de Gestão de Melhoria Contínua, orientado ao desenvolvimento das pessoas, à padronização dos processos e à melhoria sustentada dos resultados da organização.",

  keyPoint:
    "O sucesso do programa está sustentado no desenvolvimento efetivo das competências de liderança e na construção de uma cultura organizacional de melhoria contínua, autônoma e sustentável no tempo.",

  fundamentals:
    "A metodologia está baseada na Gestão Lean, com foco no desenvolvimento das pessoas, na padronização de processos e na melhoria contínua dos resultados. O programa integra ferramentas de gestão visual, resolução estruturada de problemas e liderança situacional.",

  coverage:
    "O programa abrange todos os níveis de liderança da organização, desde a alta direção até os líderes de primeira linha, com foco nas áreas estratégicas definidas conjuntamente com o cliente.",

  serviceDeliveryForm:
    "O serviço será prestado de forma presencial e/ou remota, com visitas periódicas às instalações do cliente, sessões de formação, workshops de diagnóstico e reuniões de acompanhamento de resultados.",

  macroSteps:
    "1) Diagnóstico e planejamento detalhado; 2) Formação e desenvolvimento de capacidades internas; 3) Implementação e acompanhamento de resultados; 4) Maturação, autonomia e sustentação de resultados.",

  serviceGovernance:
    "A governança do programa será assegurada por um sistema de comitês com diferentes níveis de responsabilidade e frequências de reunião, garantindo o alinhamento estratégico e operacional do programa.",

  steeringCommittee:
    "Formado pela alta direção e pelos diretores de área. Responsável pelas definições estratégicas e pela avaliação dos resultados globais. Frequência: mensal ou bimestral.",

  implementationCommittee:
    "Formado pelos gerentes e líderes de área envolvidos no programa. Responsável pelo planejamento operacional e acompanhamento dos indicadores de implementação. Frequência: quinzenal.",

  internalConsultantsCommittee:
    "Formado pelos consultores internos e facilitadores designados pela empresa. Responsável pela replicação da metodologia e apoio às equipes no dia a dia. Frequência: semanal.",

  trainingCommittee:
    "Responsável pelo planejamento e execução das atividades de formação. Frequência: mensal.",

  suppliersCommittee:
    "Responsável pela extensão da metodologia aos fornecedores estratégicos. Frequência: bimestral ou conforme demanda.",

  communicationCommittee:
    "Responsável pela elaboração e difusão dos conteúdos de comunicação interna do programa. Frequência: mensal.",

  softwareCommittee:
    "Responsável pela implementação e manutenção das ferramentas tecnológicas de suporte ao programa. Frequência: mensal ou conforme demanda.",

  servicePlanning:
    "O planejamento detalhado do serviço será elaborado conjuntamente com o cliente no início do projeto, definindo o cronograma de atividades, as responsabilidades e os indicadores de acompanhamento.",

  support:
    "Durante toda a duração do projeto, a equipe de consultores estará disponível para oferecer apoio remoto aos líderes e equipes através dos canais de comunicação definidos.",

  planning:
    "Elaboração conjunta do plano de trabalho detalhado, definição dos indicadores de resultado, mapeamento do fluxo de valor e identificação das oportunidades prioritárias de melhoria.",

  diagnosis:
    "Levantamento do estado atual dos processos de gestão, análise dos indicadores de desempenho, identificação das principais perdas e oportunidades de melhoria.",

  development:
    "Design da solução personalizada para a organização, elaboração dos materiais de formação e definição dos padrões de trabalho a implementar.",

  implementationStrategy:
    "Definição do plano de implementação por fases, seleção das áreas piloto e estabelecimento dos mecanismos de acompanhamento.",

  training:
    "Programa de formação estruturado para desenvolver as competências de liderança e as habilidades técnicas necessárias para a implementação da metodologia.",

  internalConsultantsTraining:
    "Formação especializada para os consultores internos e facilitadores designados, habilitando-os para replicar a metodologia de forma autônoma.",

  initialTrainingScope:
    "A formação inicial abrange os fundamentos da gestão lean, as ferramentas de gestão visual, as técnicas de resolução de problemas e os conceitos de liderança situacional.",

  implementation:
    "Implementação dos padrões de trabalho, dos sistemas de gestão visual e das rotinas de melhoria contínua nas áreas piloto, com acompanhamento do time consultor.",

  resultsAnalysisActions:
    "Análise periódica dos indicadores de resultado em relação às metas estabelecidas e definição colaborativa das ações corretivas necessárias.",

  resultsMeetings:
    "Reuniões estruturadas para avaliação coletiva dos resultados, compartilhamento de boas práticas e tomada de decisão sobre ações de melhoria.",

  maturation:
    "Fase de consolidação dos conhecimentos e práticas implementadas, com foco no desenvolvimento da autonomia das equipes.",

  continuousTraining:
    "Programa de formação contínua para o desenvolvimento permanente das competências dos líderes e equipes.",

  fieldFollowUp:
    "Acompanhamento presencial no campo para observar a aplicação dos padrões e rotinas de gestão, com feedback em tempo real.",

  communication:
    "Elaboração e difusão de materiais de comunicação interna para engajar todos os níveis da organização no processo de melhoria contínua.",

  evaluation:
    "Avaliação periódica do progresso do programa através de indicadores quantitativos e qualitativos.",

  maintenance:
    "Atividades de manutenção e sustentação do sistema implementado, garantindo a preservação dos resultados no longo prazo.",

  annualStrategicObjectivesDeployment:
    "Processo anual de desdobramento dos objetivos estratégicos da organização para os diferentes níveis hierárquicos.",

  newManagersInitialTraining:
    "Formação inicial estruturada para novos gestores incorporados à organização.",

  newFacilitatorsInitialTraining:
    "Formação inicial para novos facilitadores e consultores internos incorporados ao programa.",

  paymentMethod:
    "O pagamento poderá ser realizado por transferência bancária ou outro meio acordado entre as partes.",

  expenses:
    "As despesas de deslocamento, hospedagem e alimentação da equipe consultora, quando necessárias, serão cobradas ao custo real com apresentação dos comprovantes.",

  proposalValidity: "30 dias a partir da data de emissão.",

  responsibleEmail: "contato@qualitin.com",

  responsiblePhone: "+55 (51) 3330-7771",
};

const enUS: ProposalDefaults = {
  assumptions:
    "It is assumed that senior leadership is committed to the change and continuous improvement process; that leaders will have the necessary time to actively participate in the program; that the company will provide adequate physical spaces for training activities; that there is organizational willingness to implement changes in management processes; and that all involved individuals will participate with a learning mindset and commitment.",

  guidelines:
    "Permanent focus on business results and value generation; development of internal leadership, consulting, and facilitation capabilities; methodology based on data, evidence, and proven management practices; integration of interdisciplinary teams at all organizational levels; and transparent, continuous communication aligned with strategic objectives.",

  purpose:
    "This proposal aims to present the work plan for implementing the Continuous Improvement Management System, focused on people development, process standardization, and sustained improvement of organizational results.",

  keyPoint:
    "Program success is grounded in the effective development of leadership competencies and building a self-sustaining organizational culture of continuous improvement.",

  fundamentals:
    "The methodology is based on Lean Management, focusing on people development, process standardization, and continuous improvement of results. The program integrates visual management tools, structured problem-solving, and situational leadership.",

  coverage:
    "The program covers all leadership levels, from senior management to frontline leaders, focusing on the strategic areas jointly defined with the client.",

  serviceDeliveryForm:
    "Services will be delivered on-site and/or remotely, through periodic visits, training sessions, diagnostic workshops, and results follow-up meetings.",

  macroSteps:
    "1) Diagnosis and detailed planning; 2) Training and internal capability development; 3) Implementation and results monitoring; 4) Maturation, autonomy, and results sustainability.",

  serviceGovernance:
    "Program governance will be ensured by a committee system with different levels of responsibility and meeting frequencies, guaranteeing strategic and operational alignment.",

  steeringCommittee:
    "Composed of senior leadership and area directors. Responsible for strategic decisions and global results evaluation. Frequency: monthly or bi-monthly.",

  implementationCommittee:
    "Composed of managers and area leaders. Responsible for operational planning and implementation indicators. Frequency: bi-weekly.",

  internalConsultantsCommittee:
    "Composed of designated internal consultants and facilitators. Responsible for methodology replication and day-to-day team support. Frequency: weekly.",

  trainingCommittee:
    "Responsible for planning and executing training activities. Frequency: monthly.",

  suppliersCommittee:
    "Responsible for extending the methodology to strategic suppliers. Frequency: bi-monthly or on demand.",

  communicationCommittee:
    "Responsible for creating and disseminating internal program communication. Frequency: monthly.",

  softwareCommittee:
    "Responsible for implementing and maintaining program technology tools. Frequency: monthly or on demand.",

  servicePlanning:
    "Detailed service planning will be jointly developed with the client at program start, defining the activity schedule, responsibilities, and monitoring indicators.",

  support:
    "Throughout the project, the consulting team will provide remote support to leaders and teams via agreed communication channels.",

  planning:
    "Joint elaboration of the detailed work plan, definition of result indicators, value stream mapping, and identification of priority improvement opportunities.",

  diagnosis:
    "Assessment of current management processes, performance indicator analysis, and identification of main losses and improvement opportunities.",

  development:
    "Design of the customized solution, creation of training materials, and definition of work standards to be implemented.",

  implementationStrategy:
    "Definition of the phased implementation plan, selection of pilot areas, and establishment of monitoring mechanisms.",

  training:
    "Structured training program to develop the leadership competencies and technical skills needed for methodology implementation.",

  internalConsultantsTraining:
    "Specialized training for designated internal consultants and facilitators to independently replicate the methodology.",

  initialTrainingScope:
    "Initial training covers lean management foundations, visual management tools, problem-solving techniques, and situational leadership concepts.",

  implementation:
    "Implementation of work standards, visual management systems, and continuous improvement routines in pilot areas with consultant support.",

  resultsAnalysisActions:
    "Periodic analysis of result indicators against established targets and collaborative definition of corrective actions.",

  resultsMeetings:
    "Structured meetings for collective results evaluation, best practice sharing, and improvement action decisions.",

  maturation:
    "Consolidation phase focusing on team autonomy development and sustainability of achieved results.",

  continuousTraining:
    "Ongoing training program for permanent development of leader and team competencies.",

  fieldFollowUp:
    "On-site field observation of standards and management routine application, with real-time feedback.",

  communication:
    "Creation and dissemination of internal communication materials to engage all organizational levels in the continuous improvement process.",

  evaluation:
    "Periodic program progress evaluation through quantitative and qualitative indicators.",

  maintenance:
    "Maintenance activities to ensure long-term sustainability of implemented results.",

  annualStrategicObjectivesDeployment:
    "Annual deployment of strategic objectives to different organizational levels.",

  newManagersInitialTraining:
    "Structured initial training for newly incorporated managers.",

  newFacilitatorsInitialTraining:
    "Initial training for new facilitators and internal consultants joining the program.",

  paymentMethod:
    "Payment may be made by bank transfer or any other method agreed between the parties.",

  expenses:
    "Travel, accommodation, and meal expenses for the consulting team, when required for on-site service delivery, will be charged at actual cost with receipts.",

  proposalValidity: "30 days from the date of issue.",

  responsibleEmail: "contact@qualitin.com",

  responsiblePhone: "+55 (51) 3330-7771",
};

const defaults: Record<LanguageId, ProposalDefaults> = {
  "es-ES": esES,
  "pt-BR": ptBR,
  "en-US": enUS,
};

export function getDefaultContent(language: LanguageId): ProposalDefaults {
  return defaults[language] ?? defaults["es-ES"];
}
