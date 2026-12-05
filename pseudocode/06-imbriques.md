EXOS IMBRIQUES :

EXO 1 : 
Variables : personnes:[]

DEBUT
    resultat <- []
    Pour i <- 0 à personnes.length - 1
        Pour j <- 0 à personnes[i].prenoms.length - 1
            AJOUTER personnes[i].prenoms[j] à resultat
        Fin Pour
    Fin Pour
    RETOURNER resultat
FIN

EXO 2 :
Variables : etudiantes:[]

DEBUT
    resultat <- []
    Pour i <- 0 à etudiantes.length - 1
        total <- 0
        Pour j <- 0 à etudiantes[i].notes.length - 1
            total <- total + etudiantes[i].notes[j]
        Fin Pour
        AJOUTER { nom: etudiantes[i].nom, total: total } à resultat
    Fin Pour
    RETOURNER resultat
FIN

EXO 3 : 
Variables : etudiantes:[], competence:CHAINE

DEBUT
    resultat <- []
    Pour i <- 0 à etudiantes.length - 1
        Si competence est dans etudiantes[i].competences alors
            AJOUTER etudiantes[i].nom à resultat
        Fin Si
    Fin Pour
    RETOURNER resultat
FIN