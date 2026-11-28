EXOS OBJETS : 

EXO 1 :
Variables : personne:OBJET

DEBUT
    RETOUNER personne.prenom + " " + personne.nom
FIN

EXO 2 :
Variables : personnes:[], ageMin:ENTIER

DEBUT
    resultat <- []
    Pour i <- 0 à personnes.length - 1
        Si personnes[i].age >= ageMin alors
            ajouter personnes[i] à resultat
        Fin Si
    Fin Pour
    RETOURNER resultat
FIN

EXO 3 :
Variables : personnes:[]

DEBUT
    
FIN