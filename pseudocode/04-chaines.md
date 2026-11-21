EXOS CHAINES : 

EXO 1 :
Variables : chaine:CHAINE

DEBUT
    inverse <- ""
    Pour i <- chaine.length - 1 à 0 par pas de -1
        inverse <- inverse + chaine[i]
    Fin Pour
    RETOURNER inverse
FIN

EXO 2 :
Variables : chaine:CHAINE

DEBUT
    inverse <- ""
    Pour i <- chaine.length - 1 à 0 par pas de -1
        inverse <- inverse + chaine[i]
    Fin Pour
    Si inverse == chaine alors
        RETOURNER true
    Sinon 
        RETOURNER false
    Fin Si
FIN

EXO 3 :
Variables : chaine:CHAINE

DEBUT
    voy <- ["a", "e", "i", "o", "u", "y"]
    compteur <- 0
    Pour i <- 0 à chaine.length - 1
        Si chaine[i] est dans voy alors
            compteur++
        Fin Si
    Fin Pour
    RETOURNER compteur
FIN