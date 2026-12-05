export const demos = [
  { site: "aurora", name: "Aurora", category: "Restaurant", project: "restaurant-aurora", sections: ["", "carte", "maison", "reservation"] },
  { site: "dentala", name: "Dentala", category: "Cabinet dentaire", project: "clinique-dentala", sections: ["", "soins", "cabinet", "rendez-vous"] },
  { site: "nocturne", name: "Nocturne", category: "Agence immobilière", project: "immobilier-nocturne", sections: ["", "biens", "agence", "contact"] },
  { site: "aurora-luminance", name: "Aurora Luminance", category: "Institut de beauté", project: "beaute-aurora-luminance", sections: ["", "soins", "institut", "rendez-vous"] },
] as const;

export function getDemo(site: string) { return demos.find((demo) => demo.site === site); }
export function getProjectDemo(project: string) { return demos.find((demo) => demo.project === project); }
