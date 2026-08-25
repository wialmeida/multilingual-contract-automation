export const brands = {
  qualitin: {
    id: "qualitin",
    label: "Qualitin",
    website: "www.qualitin.com",
    address: "R. Cândido Silveira, 198/502 - Auxiliadora, Porto Alegre - RS, 90540-010",
    phone: "+55 (51) 3330-7771",
    logo: "/logos/qualitin.png",
    templates: {
      "pt-BR": "templates/editable/qualitin/pt-BR.docx",
      "en-US": "templates/editable/qualitin/en-US.docx",
      "es-ES": "templates/editable/qualitin/es-ES.docx",
    },
  },
  quattrus: {
    id: "quattrus",
    label: "Quattrus",
    website: "www.quattrus.com",
    address: "",
    phone: "",
    logo: "/logos/quattrus.png",
    templates: {
      "pt-BR": "templates/editable/quattrus/pt-BR.docx",
      "en-US": "templates/editable/quattrus/en-US.docx",
      "es-ES": "templates/editable/quattrus/es-ES.docx",
    },
  },
  qplus: {
    id: "qplus",
    label: "Q+",
    website: "",
    address: "",
    phone: "",
    logo: "/logos/qplus.png",
    templates: {
      "pt-BR": "templates/editable/qplus/pt-BR.docx",
      "en-US": "templates/editable/qplus/en-US.docx",
      "es-ES": "templates/editable/qplus/es-ES.docx",
    },
  },
} as const;

export type BrandId = keyof typeof brands;
export type LanguageId = "pt-BR" | "en-US" | "es-ES";

export const brandIds = Object.keys(brands) as BrandId[];
export const languageIds: LanguageId[] = ["pt-BR", "en-US", "es-ES"];

export const languageLabels: Record<LanguageId, string> = {
  "pt-BR": "Português (BR)",
  "en-US": "English (US)",
  "es-ES": "Español",
};
