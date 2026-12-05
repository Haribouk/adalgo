import { tousLesPrenoms, totalPoints, aMaitriseCompetence, projetsEnRetard, resumePromo } from "./06-imbriques.js"

// À ce stade tu sais écrire des tests complets.
// Écris tes propres describe et it pour chaque fonction.
// Pense aux cas limites : tableau vide, aucun résultat, un seul élément.

describe("tousLesPrenoms", () => {
  it("retourne un tableau plat de tous les prénoms", () => {
    const personnes = [
      { nom: "Lovelace", prenoms: ["Ada", "Augusta"] },
      { nom: "Hopper", prenoms: ["Grace"] }
    ]
    expect(tousLesPrenoms(personnes)).toEqual(["Ada", "Augusta", "Grace"])
  })

  it("retourne un tableau vide si le tableau est vide", () => {
    expect(tousLesPrenoms([])).toEqual([])
  })
})

describe("totalPoints", () => {
  it("retourne un tableau avec le total des notes de chaque étudiante", () => {
    const etudiantes = [
      { nom: "Ada", notes: [12, 15, 18] },
      { nom: "Grace", notes: [10, 14] }
    ]
    expect(totalPoints(etudiantes)).toEqual([{ nom: "Ada", total: 45 }, { nom: "Grace", total: 24 }])
  })

  it("retourne un tableau vide si le tableau est vide", () => {
    expect(totalPoints([])).toEqual([])
  })

  it("retourne un total de 0 si une étudiante n'a pas de notes", () => {
    expect(totalPoints([{ nom: "Ada", notes: [] }])).toEqual([{ nom: "Ada", total: 0 } ])
  })
})

describe("aMaitriseCompetence", () => {
  it("retourne les noms des étudiantes qui ont la compétence demandée", () => {
    const etudiantes = [
      { nom: "Ada", competences: ["HTML", "CSS", "JS"] },
      { nom: "Grace", competences: ["HTML", "Python"] }
    ]
    expect(aMaitriseCompetence(etudiantes, "JS")).toEqual(["Ada"])
  })

  it("retourne un tableau vide si aucune étudiante n'a la compétence", () => {
    const etudiantes = [
      { nom: "Ada", competences: ["HTML", "CSS", "JS"] },
      { nom: "Grace", competences: ["HTML", "Python"] }
    ]
    expect(aMaitriseCompetence(etudiantes, "React")).toEqual([])
  })
})

describe("projetsEnRetard", () => {
  it.todo("à compléter")
})

describe("resumePromo", () => {
  it.todo("à compléter")
})
