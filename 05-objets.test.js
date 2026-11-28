import { fullName, filtrerParAge, trierParNom, grouperParVille, statistiques, prixTotal, plusCher } from "./05-objets.js"

// Les fonctions retournent des objets et des tableaux d'objets.
// Utilise .toBe() pour une string, .toEqual() pour un objet ou un tableau.
// Plus d'indications sur les cas — choisis toi-même ce qui est pertinent à tester.

describe("fullName", () => {
  it("retourne le nom complet", () => {
    expect(fullName({ prenom: "Ada", nom: "Lovelace" })).toBe("Ada Lovelace")
  })
})

describe("filtrerParAge", () => {
  it("retourne les personnes dont l'âge est >= ageMin", () => {
    const personnes = [{ nom: "Ada", age: 28 }, { nom: "Alan", age: 17 }]
    expect(filtrerParAge(personnes, 18)).toEqual([{ nom: "Ada", age: 28 }])
  })

  it("retourne un tableau vide si personne ne correspond", () => {
    const personnes = [{ nom: "Ada", age: 28 }, { nom: "Alan", age: 17 }]
    expect(filtrerParAge(personnes, 30)).toEqual([])
  })
})

describe("trierParNom", () => {
  it("retourne le tableau trié par ordre alphabétique du nom", () => {
    const personnes = [{ nom: "Turing" }, { nom: "Lovelace" }, { nom: "Hopper" }]
    expect(trierParNom(personnes)).toEqual([{ nom: "Hopper" }, { nom: "Lovelace" }, { nom: "Turing" }])
  })
})

// [FACULTATIF]
describe("grouperParVille", () => {
  it.todo("à compléter")
})

// [FACULTATIF]
describe("statistiques", () => {
  it.todo("à compléter")
})

// [FACULTATIF]
describe("prixTotal", () => {
  it.todo("à compléter")
})

// [FACULTATIF]
describe("plusCher", () => {
  it.todo("à compléter")
})
