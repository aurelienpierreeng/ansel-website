---
title: "Negadocteur v2 : de l'inversion du film à son tirage"
date: 2026-12-24
draft: true
toc: true
authors:
    - Guillaume Stutin
tags:
    - film
    - négatif
    - développement
    - science des couleurs
---

[_Negadoctor_](../../doc/views/darkroom/modules/negadoctor.md) (_Negadocteur_ en français) est l'œuvre d'Aurélien Pierre, qui l'a présenté le 28 février 2020 sur le forum pixls.us comme « un module expérimental », né de l'idée d'ajouter à Darktable le système de numérisation Cineon de Kodak[^pixls]. Le module est sorti en août de la même année avec Darktable 3.2, et Ansel, qui est issu de Darktable, en a hérité.

Ce module a de vraies qualités, comparé à d'autres programmes qui inversent les négatifs sans donner de bons résultats. Avant tout, il travaille dans un flux complètement linéaire. Son efficacité et sa simplicité permettent de sortir de belles images, à condition d'avoir un bon scan. Il lit le film comme le fait un laboratoire : il mesure la couleur de la base, ce qui retire l'orange du négatif, puis compte les densités à partir de là. Et ses réglages parlent la langue de la chambre noire.

Pourtant, si vous avez déjà tiré sous un agrandisseur, sa première version vous déroute vite. Vous pouvez choisir un grade, le noir du papier et l'exposition du négatif sur le papier, mais pas le papier lui-même ; le _D max_, qui devrait appartenir au film, change d'une vue à l'autre ; vous neutralisez un gris, et les ombres virent quand même au bleu ou au vert ; quant aux curseurs censés les corriger, ils ne font rien, ou le contraire. Ayant beaucoup utilisé ce module, j'avais le sentiment que quelque chose ne collait pas dans sa formule, comme s'il manquait un engrenage dans le moteur.

J'ai fait des recherches et beaucoup d'essais pour comprendre d'où viennent ces bizarreries. J'ai aussi accumulé du matériel et testé plusieurs sources de lumière. J'en ai tiré plusieurs conclusions : l'approche d'Aurélien Pierre pour inverser le négatif en utilisant Cineon est la bonne, mais certains paramètres s'appliquent à une étape qui n'est pas la leur et, surtout, il manque le papier.

Une nouvelle version s'imposait.

## Negadoctor ne faisait que la moitié du travail

Un négatif n'est pas une image finie. C'est un intermédiaire : il enregistre une scène pour que vous puissiez la rapporter chez vous, puis on le tire sur un papier qui a son propre contraste, ses propres colorants et sa propre idée du noir. Tout dans le négatif, à commencer par son faible contraste et son masque orange, ne prend son sens que si l'on sait qu'il y a un papier au bout.

L'ancienne version lit bien le film, puis remplace le papier par une exposition, un décalage et une fonction puissance. Cela donne une image positive, mais pas un tirage.

Avant de toucher au module, j'ai cherché à me rapprocher du rendu d'un papier avec [_filmique_](../../doc/views/darkroom/modules/filmic.md) et des modules de couleur, sans résultat satisfaisant. J'ai donc ajouté à _Negadoctor_ des matrices qui reproduisent les couleurs d'un papier, et le résultat est meilleur.

La nouvelle version fait alors la seconde moitié. Elle tire les négatifs couleur à travers les courbes et les colorants publiés de vrais papiers, et les négatifs noir et blanc sur du papier Ilford Multigrade, avec ses filtres. Elle accepte les diapositives, qu'elle peut montrer telles quelles ou tirer sur Cibachrome, un papier spécial, aujourd'hui disparu, fait pour les diapositives. Elle retient et fait monter des zones de l'image, sous filtre si vous le voulez. Au passage, elle reconstruit les réglages de couleur dont le nom ne dit pas ce qu'ils font.

Pour comprendre pourquoi tout cela est nécessaire, il faut revenir à Cineon, que Kodak a construit au début des années 1990 pour faire entrer le cinéma dans les ordinateurs.

<!-- The note shortcode, written out: footnotes do not work inside it. -->
<div class="alert alert-info" role="alert">
<p class="alert-heading h6"><i class="fas fa-info-circle"></i> Note</p>

Quelques termes utilisés plus bas, pour ceux qui n'ont jamais mis les pieds dans une chambre noire :

- **Densité (D)** : la quantité de lumière que le film arrête, sur une échelle logarithmique. Elle se déduit de la transmission, la part de la lumière qui traverse le film : une différence de 0,3 D divise ou multiplie la lumière par 2, 1 D par 10, et 2 D par 100.
- **Base du film**, raccourci de _base + voile_ : le film là où rien n'a été exposé. Sur un négatif couleur, c'est l'orange. Les densités se comptent à partir de là.
- **Dmin et Dmax** : la densité la plus faible et la plus forte que l'on mesure sur un film, aux deux bouts de sa courbe caractéristique. Le Dmin est la densité de sa base, et le Dmax celle qu'il ne peut pas dépasser, même avec plus de lumière.
- **Couches et colorants** : un film couleur a trois couches, sensibles au rouge, au vert et au bleu. Au développement, elles forment des colorants cyan, magenta et jaune.
- **Status M** : la norme pour mesurer les densités des négatifs couleur. Un colorant arrête certaines couleurs plus que d'autres, donc sa densité dépend du bleu, du vert et du rouge exacts avec lesquels on la mesure. La norme fixe ces trois couleurs, avec des pics à 450, 540 et 640 nm[^iso53], pour que deux laboratoires puissent comparer leurs chiffres.
- **Status A** : l'équivalent pour les images faites pour l'œil, comme les diapositives et les tirages[^patterson]. Son bleu, son vert et son rouge sont un peu différents, avec des pics à 440, 530 et 620 nm[^iso53].
- **Grade** : le contraste d'un papier. Plus il est élevé, plus le papier est dur.
- **Courbe caractéristique** : une courbe d'analyse qui montre comment un film ou un papier, une fois développé, réagit à la lumière qu'il a reçue. Elle donne la densité obtenue pour chaque exposition. La pente de sa partie droite s'appelle le gamma : plus elle est raide, plus le contraste est fort.
- **Pied et épaule** : les deux extrémités de la courbe d'un film ou d'un papier, où le contraste s'éteint peu à peu au lieu d'écrêter.
- **Retenir et faire monter** (_dodging_ et _burning_) : donner à une partie du tirage moins de lumière que le reste, ou davantage.
- **Cartes noire, grise et blanche** : les repères standard de Kodak, qui réfléchissent 2 %, 18 % et 90 % de la lumière, pour les ombres, les tons moyens et les hautes lumières.

</div>

<mark style="background-color: #ff00ff; color: #000">[image 1 à fournir : image d'ouverture. Un scan de négatif couleur, avant (le scan orange) et après (tiré avec un profil de papier complet)]</mark>

## Avertissement : d'où viennent nos mesures {#disclaimer-where-our-measurements-come-from}

Tous nos tests ont été faits avec le même matériel : un appareil photo Nikon Z6, un objectif Rodenstock 50 mm à f/11 et, pour numériser, la [_Big Scanlight_](https://jackw01.github.io/scanlight/), dont les LED rouge, verte et bleue culminent à 665, 525 et 455 nm. Avec un autre matériel, vos chiffres seront différents : [testez-le avec une gamme de gris](../../workflows/film-digitization/index.md#test-your-own-setup). À f/11, la diffraction adoucit un peu le grain : nos mesures portent sur les densités et les couleurs, pas sur la netteté.

Les mires utilisées pour ces tests :

- **Une gamme de gris** [Stouffer T2115](https://www.stouffer.net/TransPage.htm), en noir et blanc, dont le fabricant a mesuré la densité de chaque plage. Elle a servi pour la lumière parasite, le niveau du noir et le champ plat.
- **Une mire de couleurs** IT8 de [Wolf Faust](http://www.targets.coloraid.de/), sur Velvia 100, pour les couleurs des diapositives.
- **Une mire [Datacolor Spyder Checkr](https://www.datacolor.com/spyder/fr/produits/spyder-checkr/)**, à 48 plages, photographiée sur Portra 400 sous une lampe LED [Yujileds](https://www.yujiintl.com/) D65, à haut indice de rendu des couleurs. Le film a été développé par un laboratoire de confiance. Nous y avons choisi les deux gris qui règlent un négatif couleur.

« Mesuré » veut dire que le chiffre vient de nos propres prises de vue. « Calculé » veut dire qu'il vient surtout de données publiées sur les films, les papiers et les LED, sans vérification sur un scan.

Ces tests datent de novembre et décembre 2026, avec des versions d'Ansel en cours de développement. La méthode et les erreurs sont détaillées dans `doc/negadoctor.md` et `doc/trichrome.md`, dans son code source. [Ce que le module ne prétend pas faire](#what-it-does-not-claim) est à la fin de cette page.

## Ce que dit Cineon

### Un scanner qui mesure des densités

Cineon était une chaîne complète : un scanner, des stations de travail et un imageur sur film. Du film entrait, du film sortait, et le nouveau négatif devait se tirer comme l'original. Les fichiers ne contenaient donc pas des couleurs, mais ce avec quoi le laboratoire travaille : des **densités**. Richard Patterson, qui a travaillé avec ces fichiers, résume le scanner comme « un densitomètre qui prend 6 millions de mesures de densité par image »[^patterson].

Glenn Kennel et David Snider, de Kodak, ont décrit le système en 1993[^kennel93]. Chaque canal est un nombre de 0 à 1023, et chaque pas vaut 0,002 D. L'échelle entière couvre donc environ 2,05 D, assez pour toute l'étendue d'un négatif, « avec un peu de marge en haut et en bas ». Un négatif exposé normalement s'y place ainsi :

{{< figure src="cineon-scale.svg" class="narrow-width" >}}<strong>1)</strong> L'échelle Cineon, avec ses valeurs de référence. Les gris sont ceux du film sur une table lumineuse, sans son masque orange : plus le film est dense, plus il paraît sombre, et plus la scène était claire. La partie hachurée reste vide, puisque rien sur un film n'est plus clair que sa base. LAD est la plage grise dont les laboratoires de Kodak se servent pour régler leurs tireuses.{{< /figure >}}

Deux choses comptent pour nous là-dedans.

D'abord, l'exposition est une addition. Sur une échelle logarithmique, multiplier la lumière revient à ajouter une densité. Un diaphragme de plus à la prise de vue double la lumière, et ajoute donc la même densité à tous les tons : 0,18 D sur un négatif type[^gamma]. Un négatif surexposé n'est pas perdu : on le tire avec plus de lumière ou, en termes Cineon, on soustrait un décalage.

Ensuite, ce ne sont pas des densités quelconques. Ce sont des **densités de tirage** : « la densité que “voit” le film de tirage quand on tire le négatif avec un illuminant standard »[^kennel93]. Kodak a choisi la lumière et les filtres du scanner pour qu'il voie le négatif comme le voit le film de tirage. Même l'unité de mesure suppose qu'il y a un papier au bout.

### Deux façons de regarder un négatif

Comment montrer cela sur un écran ? Le même article donne deux réponses, et toute l'histoire de cette nouvelle version tient dans la différence entre les deux.

- **Pour un écran d'ordinateur ordinaire**, il donne une recette : écrêter tout ce qui dépasse la carte blanche, étirer le reste sur la plage de l'écran, et appliquer un gamma. Elle « exige quelques compromis », disent les auteurs, et ne vise qu'une image acceptable.

- **Pour les stations de travail de Kodak**, où l'on étalonnait des films, la recette ne suffisait pas. Leurs écrans chargeaient une table « construite à partir de la courbe caractéristique du film de tirage », « pour imiter la projection d'une copie ».

Patterson est arrivé à la même conclusion huit ans plus tard, après avoir travaillé des années sans les courbes des films de tirage. Pour voir l'image telle qu'elle sera, « la seule façon d'y parvenir est d'intégrer la courbe caractéristique du support de tirage en plus de celle du négatif »[^patterson].

## Votre appareil photo mesure aussi des densités {#your-camera-measures-densities-too}

Vous n'avez sans doute pas de scanner Cineon, mais un appareil photo numérique peut faire ce travail. Les nombres d'un fichier raw sont proportionnels à la lumière qui a atteint le capteur, et une densité n'est que le rapport de deux quantités de lumière, mesurées sur le film développé : celle qui traverse sa base, là où rien n'a été exposé, et celle qui traverse l'image. Divisez la première par la seconde, prenez le logarithme, et votre appareil est un densitomètre. C'est la première chose que _Negadoctor_ fait de votre scan.

Un scanner de film grand public convient aussi, même s'il donne un TIFF ou un JPEG au lieu d'un raw, à condition que le scan soit un positif brut, ni inversé ni corrigé. Les nombres y sont passés par une courbe faite pour l'écran, mais Ansel la défait grâce au profil de couleur du fichier, et ils redeviennent proportionnels à la lumière. Ce que le logiciel du scanner corrige de lui-même, comme les niveaux ou le contraste, ne se défait pas.

Pour l'appareil photo, nous l'avons vérifié sur une Stouffer T2115[^stouffer], une bande de 21 gris dont le fabricant a mesuré chaque densité en laboratoire :

{{< plotly title="**2)** La densité lue dans le scan en fonction de celle mesurée par le laboratoire, toutes deux comptées à partir du premier gris de la bande. Sur la ligne en tirets, le scan lit exactement la même chose que le laboratoire. La zone grisée est l'échelle Cineon, en prenant le premier gris comme base du film." class="narrow-width" src="stouffer-t2115.json" >}}

Le vert et le bleu restent à moins de 3 % du laboratoire, jusqu'à 2,9 D au-dessus du premier gris. L'échelle de Cineon s'arrête à 1,86 D au-dessus de la base du film : un négatif couleur y tient largement. Le capteur, lui, ne s'arrête que vers 4,3 D, là où le bruit de lecture égale le signal. Le rouge lit jusqu'à 7 % de densité en plus. L'essentiel de cet écart est déjà dans le fichier raw et suit la densité des gris : il vient donc très probablement de l'argent lui-même, et non de l'appareil[^photrio].

Cela demande tout de même du soin. Nous avons masqué tout ce qui entourait la bande : lors d'un premier essai sans cache, le gris le plus dense était faux de 0,27 D. Nous avons mis à 0 la _correction du niveau du noir_ du module _exposition_, car sa valeur par défaut coûtait à elle seule 0,12 D sur ce même gris. Et nous avons divisé le scan par une photo de la lumière nue, pour retirer la chute de lumière du panneau et de l'objectif. Notre guide sur la [numérisation de film](../../workflows/film-digitization/index.md) explique comment y arriver.

Ce test a une limite. La bande est un morceau de film noir et blanc, dont les gris sont faits de grains d'argent. Il montre que chaque canal mesure correctement la lumière, pas que l'appareil voit les colorants d'un film couleur comme le fait un papier. Cette partie-là dépend de la lumière avec laquelle vous numérisez.

L'appareil ne voit pas non plus ces colorants comme le densitomètre d'un laboratoire. Il ne suit ni le Status M ni le Status A : il mesure à travers ses propres filtres, dans la lumière que vous lui donnez, qui culmine à 455, 525 et 665 nm pour nos LED. Au même endroit d'un film couleur, il lit d'autres densités.

N'attendez donc pas des chiffres de _Negadoctor_ qu'ils correspondent à ceux d'une fiche technique ou d'un laboratoire. Ceux de Cineon n'y correspondent pas non plus, et aucune conversion unique n'y suffirait, puisque la relation entre les deux « change d'un film à l'autre »[^h387]. _Negadoctor_ s'en passe : ce dont il a besoin, à commencer par la base du film, se mesure sur vos propres scans. L'important est que la lumière reste la même de l'un à l'autre.

## Où l'ancienne version se trompait

La lecture du film suit Cineon, et elle n'a pas changé. Le problème est dans ce qui suit.

### Le tirage était un écran

Regardez ce que font le noir du papier, l'exposition du tirage, le grade et le brillant du papier : un point noir, un niveau de blanc, un gamma et un écrêtage doux des hautes lumières. Ce sont les quatre réglages d'affichage que Ken McGaugh recommandait en 2005, sur la liste de diffusion d'OpenEXR, pour regarder des fichiers Cineon sur un écran[^mcgaugh]. La compression des hautes lumières vient tout droit de ce message.

Autrement dit, derrière les noms de la seconde réponse de Kodak, l'ancienne version est bien plus proche de la première, celle des écrans ordinaires.

Qu'est-ce que cela change ? J'ai fait passer les tons de référence de Cineon dans les deux, en réglant l'exposition et le grade pour que, dans chacun, la carte blanche sorte à 90 % et la carte grise à 18 %[^calc] :

{{< plotly title="**3)** Les tons de référence de Cineon, tirés par l'ancienne version et sur Kodak Endura Premier. Chaque pas de l'échelle de gauche est 10 fois plus lumineux que le précédent. Au-delà de la carte blanche, le papier s'infléchit avant d'atteindre 100 %, alors que l'ancienne version s'y heurte et écrête, sauf si vous réglez le _brillant du papier_. Une fois ses niveaux ajustés et son noir réglé sur celui du papier, [_filmique_](../../doc/views/darkroom/modules/filmic.md), le module de mappage tonal d'Ansel, garde les tons à moins de 0,3 EV du papier." class="narrow-width" src="print-curves.json" >}}

Avec ses réglages par défaut, l'ancienne version sort la carte blanche à 36 % : une image plate et terne pour commencer. Pour remonter ce blanc, il faut un grade d'environ 7, presque au bout du curseur. Les tons moyens sont alors bons. Ils tombent même à peu près là où un vrai papier les met. Mais les ombres profondes tombent d'une falaise, alors qu'un papier se pose en douceur dans son propre noir : la carte noire sort à 0,02 %, contre 0,5 % sur le papier.

### Les ombres récoltaient toutes les dominantes

Cette falaise a une conséquence que je trouve pire que la perte des ombres. Supposez que l'une des trois couches de votre film soit fausse d'un tout petit 0,05 D. De combien teinte-t-elle le tirage ?

{{< plotly title="**4)** De combien cette couche sort plus claire, pour le même 0,05 D tout le long du film. Tout est réglé comme en **3)**. L'ancienne version écrête juste après la carte blanche : les trois couches y sortent toutes à 100 %, et il ne reste plus de dominante." class="narrow-width" src="print-cast.json" >}}

Sur du papier, une dominante est la plus forte dans les tons moyens, où vous la voyez et pouvez la juger, et elle s'éteint aux deux bouts. Dans l'ancienne version, elle ne cessait de grandir vers les noirs. Vous pouviez neutraliser un gris et voir quand même les ombres virer au bleu ou au vert de plus d'un EV. Il n'y fallait ni mauvais film ni mauvais scan : une petite erreur parfaitement normale passait par une courbe qui l'amplifiait.

_Filmique_ pouvait retirer l'essentiel de cette dominante, mais au prix de beaucoup de réglages : l'exposition et le grade dans _Negadoctor_, puis les niveaux de _filmique_, et enfin son noir, à régler à la main sur celui du papier. Et au bout du compte, les couleurs n'étaient toujours pas celles d'un papier, puisqu'il manquait ses colorants. C'était fastidieux, pour un résultat peu satisfaisant.

### La dérive couleur des ombres, qui ne faisait rien, ou le contraire

Il y avait un réglage pour cela, _dérive couleur des ombres_. Il ne corrigeait pas les ombres. Il multipliait le _biais d'exposition du scan_. Avec un biais à zéro, il multipliait zéro : vous aviez beau bouger les curseurs dans tous les sens, rien ne changeait. Avec un biais négatif, il marchait à l'envers. Et le biais par défaut était négatif. Même la documentation s'y est perdue : elle dit que le réglage est sans effet quand le biais n'est _pas_ à zéro[^olddoc]. C'est l'inverse.

Maintenant, supposez qu'il ait fonctionné comme prévu. Cela serait resté le mauvais outil.

La documentation explique l'idée : choisir un gris dans les ombres et le rendre neutre, puis faire de même dans les hautes lumières, chacun avec ses curseurs. C'est ainsi qu'on étalonne une image numérique, où les ombres et les hautes lumières peuvent avoir chacune leur teinte. Sur un film, une dominante vient de l'un de ces trois endroits, et aucun n'est « les ombres » :

- **La base du film et la lumière du scan** ajoutent la même densité à toute l'image. Mesurer la base du film retire les deux, même quand la base s'est dégradée avec l'âge, ce qui est le principal usage que la documentation donne à ces curseurs.
- **La lumière de la scène** décale toute une couche de la même densité, sauf dans les ombres les plus profondes.
- **Le contraste des couches** n'est pas le même, donc la dominante change des ombres aux hautes lumières. Seule une pente peut corriger cela, comme nous le verrons plus bas.

Ce que ces curseurs ajoutent est une densité, la même pour toute la couche. Elle ne peut pas rester dans les ombres : les 0,05 D qui effacent une dominante de 1,7 EV sur la carte noire déplacent aussi la carte grise de 0,37 EV. Vous nettoyiez donc les noirs, ce qui teintait le reste de l'image, puis vous changiez le contraste des couches pour nettoyer le reste. Deux endroits devenaient neutres, et vous ne saviez toujours pas ce qui n'allait pas dans le film.

Les ombres sont aussi le pire endroit pour juger une couleur. La courbe du film s'y infléchit, ses couches s'écartent, et nous venons de voir comment le tirage amplifiait la moindre erreur.

Ajouter une densité à chaque couche restait une bonne idée. C'est ainsi qu'on corrige la lumière de la scène. Mais cela équilibre toute l'image : c'est donc une balance des blancs, et elle se règle sur un gris moyen.

### Le D max qui ne mesurait rien

_D max_ a l'air d'une propriété de votre film, et sa pipette laissait croire qu'on pouvait la mesurer sur l'image. Pourtant, sa valeur par défaut, 2,046, n'est pas un film. C'est 1023 × 0,002, la longueur de l'échelle de Cineon : l'étendue de densités qu'un fichier Cineon peut contenir.

Et la densité de chaque pixel se lit dans le scan sans lui, parce qu'elle vient directement des valeurs raw : c'est le logarithme du rapport entre celle de la base du film et celle du pixel. _D max_ ne faisait que changer le contraste, ce que d'autres curseurs du module font déjà. C'était un réglage de contraste déguisé en mesure.

Aurait-il donc suffi de le mesurer correctement ? Non, car l'idée elle-même ne tient pas. Pour la documentation, _D max_ est « la plage dynamique de votre film », il « fixe en pratique le point blanc du film », et sa pipette fait « une utilisation maximale de l'histogramme sans écrêtage »[^olddoc]. Cela fait trois choses différentes pour un seul curseur :

- **La densité maximale du film** existe bel et bien. Mais il faut toute la lumière que le film peut recevoir, et une image n'y arrive presque jamais, comme nous le verrons plus bas. Vous ne pouvez pas la mesurer sur une vue, et vous n'en avez pas besoin : une densité veut dire la même chose sur n'importe quel film, inutile de la comparer à la plus élevée.
- **La plus forte densité de l'image** est ce que trouve la pipette. Fallait-il donc régler _D max_ une fois pour tout le film, ou vue par vue ? La documentation ne le dit pas. Le curseur est rangé dans les propriétés du film, mais son infobulle le fait aussi dépendre de « la plage dynamique de la scène », qui n'est pas la même sur chaque vue. Et la pipette donne une valeur différente selon la vue que vous choisissez. Un grain de poussière suffit même à fausser la mesure, car il arrête la lumière et passe pour une zone très dense. Sur l'une de nos vues, une poussière dans le ciel portait _D max_ à 1,6, quand le reste de l'image dépassait à peine 1,4.
- **Remplir l'histogramme** est ce que font les niveaux automatiques d'une photo numérique. Un tirage n'y est pas obligé. Un paysage dans le brouillard n'a ni noir ni blanc, et si vous l'étirez jusqu'à ce qu'il ait les deux, il n'y a plus de brouillard.

Suivez la documentation à la lettre, et vous verrez où cela mène. Sur un négatif normal, la carte grise sort à 23 %[^dmax]. Mettez maintenant dans l'image une lampe trois diaphragmes plus claire que la carte blanche. Sa densité devient le nouveau _D max_, et la carte grise tombe à 10 %. Rien n'a pourtant changé sur cette carte, ni sa lumière ni sa densité sur le film.

Il y avait une vraie question derrière _D max_ : quelle densité doit sortir en blanc ? Mais la réponse n'est pas sur le film. Sous un agrandisseur, le papier fixe le contraste, et le temps d'exposition décide de ce qui reste blanc. **C'est un choix, et il appartient au tirage**. C'est là que la nouvelle version vous laisse le faire.

### Les trois couches n'ont pas le même contraste

La recette de Kodak suppose qu'un gris a la même densité dans les trois canaux, du noir au blanc. Patterson l'a vérifié sur un vrai film négatif de l'époque, l'Eastman 5245, et a trouvé des pentes de 0,47 dans le rouge, 0,59 dans le vert et 0,63 dans le bleu[^patterson]. Un gris équilibré à un endroit n'est alors plus gris ailleurs. Ce sont les dominantes croisées, où les ombres partent d'un côté et les hautes lumières de l'autre.

{{< plotly title="**5)** Les trois couches d'un film imaginaire, dans la lumière pour laquelle il est fait, avec des contrastes plus écartés que sur un vrai film. Une densité est ajoutée aux couches rouge et verte, pour accorder les trois sur la seule carte grise : les courbes s'y croisent. Un négatif plus dense donne un tirage plus clair : la couche rouge prend le dessus dans les gris foncés, la bleue dans les gris clairs. La bande du fond mélange les trois couches, pour montrer la couleur que prend chaque gris. La base du film est déjà retirée, donc le masque orange n'apparaît pas." class="narrow-width" src="crossed-curves.json" >}}

L'ancienne version avait le bon outil pour les corriger, mais sous des noms trompeurs : _balance des blancs des hautes lumières_, avec un _gain de l'illuminant_ pour chaque canal. Ils laissent croire qu'il faut équilibrer les couleurs selon la lumière de la scène, comme avec la balance des blancs d'une photo numérique. Le réglage fait autre chose. Il change le contraste de chaque couche, et son but réel est la calibration : rendre la dominante identique des ombres aux hautes lumières, pour qu'une balance des blancs puisse ensuite la retirer.

Il mélangeait aussi deux choses dans la mesure :
- Vous choisissiez une zone censée être neutre,
- le module donnait à chaque canal la pente qui la rendait neutre, en comptant depuis le point noir que fixait le _biais d'exposition du scan_.

Une seule pente s'occupait des deux, le contraste de la couche et la lumière de la scène. Prenez un film dont les trois couches ont exactement le même contraste, dans une lumière avec un demi-diaphragme de rouge en plus et un demi-diaphragme de bleu en moins. Il n'a besoin d'aucune correction de contraste, et pourtant l'ancienne version lui donnait des pentes écartées d'environ 15 %. La zone choisie devenait neutre, les tons plus sombres non, et le réglage ne valait que pour cette image.

### Les primaires du tirage

Le dernier problème est le moins visible dans l'interface, et le plus visible dans les images.

L'ancienne version tirait chaque canal de son côté : la densité rouge du film faisait le rouge de l'image, et rien d'autre. Mais _quel_ rouge ? Celui de l'espace de travail, qui est Rec. 2020 par défaut. Ses trois primaires sont des couleurs spectrales pures[^bt2020], comme celles d'un laser. Le module tirait donc sur un papier aux colorants parfaits : un cyan qui n'arrête que le rouge, un magenta qui n'arrête que le vert, un jaune qui n'arrête que le bleu.

Personne n'a jamais fabriqué de tels colorants. Sur Kodak Endura Premier, quand la couche magenta retire 0,70 D de vert, elle retire aussi 0,23 D de rouge et 0,15 D de bleu. Chaque colorant salit les deux autres. C'est même pour cela que vos négatifs sont orange : le masque est là pour compenser les absorptions indésirables des colorants du _film_[^hanson]. Celles du papier restent dans le tirage, et font partie de son rendu.

Sur un diagramme de chromaticité, puis sur une image, cela donne :

{{< figure src="paper-gamut.svg" class="narrow-width" >}}<strong>6)</strong> Le diagramme CIE 1976 u'v', avec les couleurs de Rec. 2020 et celles d'un tirage sur Kodak Endura Premier. C'est un papier RA-4, du nom du procédé qui tire les négatifs couleur. Plus on s'éloigne du blanc, plus la couleur est saturée. Les points montrent jusqu'où va un colorant seul à la densité 1. Les couleurs ne sont qu'indicatives, puisqu'aucun écran ne peut toutes les montrer.{{< /figure >}}

<div style="max-width: var(--reading-width, 36rem)">
<div class="mx-auto" style="max-width: 481px">

{{< compare before="print-primaries-before.jpg" after="print-primaries-after.jpg" >}}
Le même négatif tiré avec les primaires de Rec. 2020 (_avant_), puis avec celles de Kodak Endura Premier (_après_). Les deux viennent de la nouvelle version, avec le _profil du papier_ sur _None_, puis sur _Paper primaries only_. La baguette a remonté la saturation du second, pour compenser ce que les colorants enlèvent, mais les teintes diffèrent quand même : le ciel passe du turquoise au bleu, et la pierre du rose à l'orange.
{{< /compare >}}

</div>
</div>

En **6)**, le papier dans son ensemble couvre l'essentiel de Rec. 2020, et ses bleus les plus sombres en sortent même. Mais un colorant n'approche du bord du diagramme que s'il y en a beaucoup, et beaucoup de colorant, c'est sombre. Dans les tons clairs, le papier couvre au mieux la moitié de Rec. 2020[^gamut].

Puis le grade aggravait les choses. Comme il élève chaque canal à une puissance, il étire les différences entre canaux tout autant que les tons. Sur une vue d'Agfa HDC 200, passer du grade 4,5 au grade 8,5 faisait monter de 30 % à 56 % la part des rouges qui ne tiennent pas dans sRGB. Et nous venons de voir qu'il fallait monter le grade pour obtenir un blanc.

Vous pouviez ensuite baisser la saturation globale, mais cela traite toutes les couleurs de la même façon, ce que ne font pas les colorants.

Vous pouviez aussi choisir un espace de travail plus étroit, plus proche d'un papier, mais c'est également dans cet espace que le module lisait le négatif : les écarts entre canaux se creusaient dès la lecture, et la saturation revenait au tirage, souvent plus forte qu'avant. Et les primaires d'un tel espace sont fixes, alors que les couleurs accessibles à un papier changent avec la clarté : un espace juste dans les tons clairs est trop terne dans les tons sombres.

Le résultat n'était pas le rendu du film. C'était le rendu d'un film tiré sur un papier qui ne peut pas exister.

### Ce qui manquait {#what-was-missing}

Tout cela concerne ce que faisait l'ancienne version. Il y a aussi des choses qu'elle ne savait pas faire du tout :

- **Le papier noir et blanc**. Le contraste d'un tirage Multigrade vient d'un filtre, et il n'y en avait aucun.
- **Les diapositives**. Le film était soit un _négatif couleur_, soit un _négatif noir & blanc_. Rien ne corrigeait non plus les couleurs d'une diapositive numérisée sous des lumières rouge, verte et bleue étroites.
- **Retenir et faire monter**. Vous n'aviez ici qu'une autre instance du module [_exposition_](../../doc/views/darkroom/modules/exposure.md), avec un masque.

  Ce masque ne donne pas le bon résultat, ni d'un côté ni de l'autre de _Negadoctor_[^burn] :

  - **Avant lui**, vous changez le scan. Sur un film couleur, chaque canal passe ensuite par le contraste de sa propre couche, donc votre correction n'a pas la même force dans les trois. Avec les pentes mesurées par Patterson, un demi-diaphragme sur le scan suffit pour que le rouge de la carte grise sorte un demi-diaphragme plus sombre que son bleu. Un film noir et blanc, avec sa couche unique, n'a pas ce problème.
  - **Après lui**, vous changez un tirage déjà fait. Prenez deux tons d'un nuage, un et deux diaphragmes plus clairs que la carte blanche. L'ancienne version les sort tous deux à 100 %. Assombrissez ce tirage d'un diaphragme, et les deux tombent à 50 % : vous obtenez une tache grise, pas un nuage. Le film l'avait pourtant enregistré. Donnez un diaphragme de lumière de plus à un papier, et les deux mêmes tons sortent à 68 % et 91 %.

## Ce que change la nouvelle version

Alors, que fait-on ? Suivons l'image à travers le module : le film, la vue, le tirage, puis vos mains. Les diapositives et les photos numériques viennent en dernier.

{{< note >}}
Les nouveaux réglages ne sont pas encore traduits dans Ansel. Leur nom anglais, celui que vous verrez à l'écran, est donné entre parenthèses la première fois.
{{< /note >}}

### Les réglages sont rangés par film, vue et tirage

Les réglages sont maintenant rangés selon ce qu'ils décrivent, pour que vous sachiez lesquels régler une fois, et lesquels régler sur chaque vue :

- **Ce qui appartient au film** : la couleur de sa base, et le contraste de chacune de ses trois couches, désormais appelé par son nom. Cela vient de l'émulsion, de son développement et de votre lumière de numérisation. C'est pareil pour toute la pellicule.
- **Ce qui appartient à la vue** : comment elle a été exposée, et la couleur de la lumière ce jour-là.
- **Ce qui appartient au tirage** : le papier, l'exposition, le noir, le grade. C'est là que vous prenez les décisions.

Ce sont les trois premiers onglets du module : _film_, _corrections_ et _impression_, dans cet ordre. _D max_ n'est dans aucun d'eux : la nouvelle version ne s'en sert pas du tout.

### Accorder le contraste des trois couches

Le contraste de chaque couche, qui se cachait derrière _balance des blancs des hautes lumières_, se mesure maintenant sur deux zones dans l'image. Un contraste est une pente, et il faut deux points pour en mesurer une. Les deux zones doivent avoir la même teinte, la même saturation et la même source de lumière, mais l'une doit être plus sombre que l'autre : par exemple un mur uni éclairé par une seule lampe, pris près de la lampe puis loin d'elle. Le plus sûr est de les prendre sur la photo d'une charte de gris : un gris neutre foncé (_darker neutral_) et un gris neutre clair (_lighter neutral_). Dans chaque canal, leur couleur et celle de la lumière décalent les deux zones de la même densité, donc elles s'annulent : ce qui sépare encore ces zones est le contraste de la couche, et rien d'autre. Le module relève ensuite les deux couches les plus douces au contraste de la plus dure, et **les trois courbes deviennent parallèles**. C'est tout l'enjeu : Kodak veut que les courbes d'un film couleur soient « aussi semblables que possible », car cela veut dire que les trois couches réagissent à la lumière de la même façon[^h740].

Voici le film de **5)** avec ses contrastes accordés, cette fois dans une lumière plus chaude :

{{< plotly title="**7)** Le même film imaginaire dans la nouvelle version, sans sa base et avec ses contrastes accordés sur deux gris. Ces deux gris sont éclairés par la même lumière, mais pas forcément par celle pour laquelle le film est fait : ici, elle est plus chaude, ce qui écarte les courbes sans changer leur pente. Dans leur partie droite, elles sont parallèles, avec la même densité entre les deux gris dans chacune. La bande du fond, faite comme avant, montre qu'il reste une dominante." class="narrow-width" src="matched-curves.json" >}}

### Un point noir par canal

La nouvelle version remplace le biais et la dérive couleur des ombres par un _point noir_ (_black point_) général, et un de plus par canal : rouge, vert et bleu. Tous les quatre sont des densités comptées à partir de la base du film : ce qui a cette densité sur le film sort en noir. Le général ne s'ajoute pas aux autres : c'est le niveau des trois, leur moyenne. Déplacez-le, et les trois suivent. Une dominante est maintenant simplement une différence entre les trois. Les curseurs se lisent en densités ou, si vous venez d'un laboratoire, en points de tireuse.

Des courbes parallèles doivent encore se superposer, et cela dépend de la lumière. Un film est fait pour une seule lumière, celle du jour ou le tungstène. Dans cette lumière, une fois la base du film retirée et les contrastes accordés, l'image « aura un équilibre de couleurs neutre »[^kennel93]. Toute autre lumière laisse les contrastes tranquilles, mais fait glisser les courbes sur le côté : vers la gauche pour une couche qui reçoit plus de lumière, vers la droite pour une couche qui en reçoit moins. En **7)**, la lumière est plus chaude, donc le rouge part à gauche et le bleu à droite.

La _balance des blancs_ les réunit. Vous lui montrez un point neutre de la scène, et elle change le point noir de chaque canal jusqu'à ce que ce point sorte neutre. Cela soustrait une densité à toute la couche, donc **elle déplace les courbes vers le haut ou vers le bas**, et non sur le côté. Sur la partie droite, les deux mouvements donnent le même résultat. Dans le pied non, et les ombres profondes peuvent garder une légère dominante quand la lumière était loin de celle pour laquelle le film est fait.

Voici le même film après la balance des blancs :

{{< plotly title="**8)** Le film de **7)** après la balance des blancs, réglée sur un point neutre de la scène, ici la carte grise. Les trois courbes y ont la même densité, et elles coïncident sur toute leur partie droite. Le point noir, ici la carte noire, est au niveau moyen des trois. La bande du fond, faite comme avant, est maintenant grise partout où les couches coïncident." class="narrow-width" src="white-balance.json" >}}

Les pipettes ne se marchent plus sur les pieds. La _balance des blancs_ règle la couleur des points noirs et garde leur niveau. Le _point noir_ règle leur niveau et garde leur couleur. Utilisez-les dans l'ordre que vous voulez, le résultat est le même.

{{< figure src="black-points.svg" class="narrow-width" >}}<strong>9)</strong> Les points noirs d'un film imaginaire, en densités au-dessus de la base du film, et le tirage qu'ils donnent, de la carte noire à la carte blanche. Les deux chemins mènent aux mêmes valeurs. Si vous commencez par la balance des blancs, le vert et le bleu passent d'abord sous la base du film, d'où leurs valeurs négatives en <strong>b)</strong> : le point noir les ramène ensuite au-dessus.{{< /figure >}}

### Le Dmin et le Dmax ne sont pas les points noir et blanc de l'image, et ils ne sont pas neutres

Pourquoi ne pas simplement prendre la base du film comme noir ? Après tout, sa densité est la plus faible du négatif, le Dmin, donc elle sort plus sombre que tout le reste.

Parce que la base du film est l'endroit où il n'a reçu _aucune lumière_, et qu'il n'y en a presque jamais dans une photographie. Un manteau noir réfléchit encore un peu de lumière, et cette lumière laisse une densité. Kodak fait aussi la différence, entre un « noir typique d'une scène » et un « noir absolu »[^lad].

Leur écart dépend de l'exposition. Dans les chiffres de Cineon, une carte noire à 2 % se trouve 0,17 D au-dessus de la base quand le négatif est exposé normalement, et à 0,53 D quand il est surexposé de deux diaphragmes[^kennel93]. Tirez ce second négatif avec la base du film comme noir, et ses noirs sortiront gris.

Ce sont donc deux réglages : le zéro des densités, et le noir de l'image.

Les deux peuvent se rejoindre, quand les ombres étaient si sous-exposées que le film n'y a rien enregistré. Et certaines images n'ont pas de noir du tout. Dans ce cas, n'utilisez pas la pipette sur le gris le plus sombre que vous trouvez, elle en ferait un noir. Réglez le niveau à l'œil, avec le curseur _point noir_.

C'est la même chose à l'autre bout : le Dmax du film n'est pas non plus le point blanc de l'image. Kodak dit des films noir et blanc que « dans un usage normal, le film n'est jamais assez exposé » pour l'atteindre[^h740]. Le blanc d'une image arrive bien avant. Dans les chiffres de Cineon, une carte blanche se trouve 1,18 D au-dessus de la base, et un négatif peut encore enregistrer environ dix fois plus de lumière au-delà, pour les reflets, les lampes et les vues surexposées[^kennel93]. Tirez le Dmax en blanc, et cette carte blanche sortira grise.

Voici un film dont la balance des blancs a été faite, par erreur, sur les deux bouts, le Dmin et le Dmax :

{{< plotly title="**10)** Un film imaginaire, exposé normalement, dans une lumière plus chaude que celle pour laquelle il est fait. Équilibrées sur le Dmin et le Dmax, ses trois couches coïncident aux deux bouts. Mais tout le long de l'image, en gras, elles sont écartées : l'image a une dominante." class="narrow-width" src="film-ends-dmin.json" >}}

Le voici avec la _balance des blancs_ faite sur un point neutre de l'image :

{{< plotly title="**11)** Le même film, avec la balance des blancs faite sur un gris de l'image : en couleur ses trois couches, en noir leur moyenne, qui suit les densités de Cineon. L'image, en gras, va de son point noir, ici la carte noire, à son point blanc, ici la carte blanche. Dans le pied et dans l'épaule, les trois couches s'écartent, donc le Dmin et le Dmax ne sont pas neutres." class="narrow-width" src="film-ends.json" >}}

C'est une raison de plus de ne pas s'en servir : équilibrer les couleurs sur le Dmin ou sur le Dmax ne garantit pas que l'image sera neutre.

Vous décidez donc quelle densité sort en blanc avec l'_ajustement exposition_, ou vous montrez une haute lumière détaillée à la baguette, comme nous le verrons plus bas. Tout ce qui est plus dense se fond dans le blanc du papier.

### Choisir un papier

C'est la seconde réponse de Kodak. Dans l'onglet _impression_, un négatif couleur a maintenant un _profil du papier_ (_paper profile_), qui dit comment se fait le tirage :

- _Full paper profile_, le profil complet, par défaut : l'image passe par la courbe caractéristique du papier, puis par ses trois colorants,
- _Paper primaries only_, les primaires seules : on n'applique à l'image qui sort du film que les primaires du papier, celles que font ses trois colorants. La courbe du papier est laissée de côté, donc vous gardez le contraste du film, et c'est à vous de régler le _grade_. Les gris neutres ne bougent pas, seules les couleurs changent,
- _None_, aucun : l'ancien tirage, exposition et puissance, dans les primaires de l'espace de travail.

Et puis il y a le papier lui-même. Il se choisit dans _papier_ (_paper_) pour un négatif couleur, et dans _tirer sur_ (_print on_) pour un négatif noir et blanc ou une diapositive :

{{< table class="full-width w-100" >}}
| Papiers pour négatifs couleur |
| ----------------------------- |
| Fujicolor Crystal Archive |
| Kodak Ektacolor Edge |
| Kodak Endura Premier |
| Kodak Portra Endura |
| Kodak Supra Endura |
| Kodak Ultra Endura |
| Papier générique (_Generic paper_) |
{{< /table >}}

{{< table class="full-width w-100" >}}
| Films de tirage pour négatifs couleur |
| ------------------------------------- |
| Kodak Vision 2383 |
| Kodak Vision Premier 2393 |
{{< /table >}}

{{< table class="full-width w-100" >}}
| Papiers pour négatifs noir et blanc |
| ----------------------------------- |
| Ilford Multigrade FB Classic |
| Ilford Multigrade RC Deluxe |
{{< /table >}}

{{< table class="full-width w-100" >}}
| Papiers pour diapositives |
| ------------------------- |
| Cibachrome |
| Cibachrome, soft toe and shoulder |
{{< /table >}}

Qu'est-ce que cela change ? La courbe a un vrai pied et une vraie épaule : les hautes lumières se fondent dans le blanc du papier au lieu de heurter un plafond, et les ombres se tassent vers le noir du papier, que vous pouvez garder tel quel ou descendre au noir de votre écran. Les colorants ramènent les couleurs à celles qu'un papier peut faire, moins saturées que des primaires RVB, et pas de la même façon selon les teintes. Une bonne partie de ce qu'on appelle le « rendu » d'un tirage est là.

Si le contraste que vous voulez apporte trop de couleur avec lui, le nouveau curseur _saturation du papier_ (_paper saturation_) sépare les deux.

Le _papier générique_ est le seul qui n'a jamais existé. Il a la courbe moyenne des six autres papiers pour négatifs couleur et les teintes de leurs colorants, débarrassés de leurs absorptions indésirables autant que le permet l'espace Rec. 2020. Utilisez-le quand vous voulez les tons d'un papier avec des couleurs plus vives.

<mark style="background-color: #ff00ff; color: #000">[image 2 à fournir : la même photo en trois variantes côte à côte, <em>None</em>, <em>Kodak Endura Premier</em> et <em>Generic paper</em>. Mêmes points noirs pour les trois, baguette utilisée sur chacune]</mark>

#### Multigrade, pour le noir et blanc

Par défaut, un négatif noir et blanc est tiré sans papier, comme avant. Avec un papier Multigrade, le curseur _grade_ devient le filtre, de 00 à 5, et les courbes sont ajustées sur celles qu'Ilford publie pour chaque filtre.

Un papier Multigrade est fait de trois émulsions qui réagissent pareillement à la lumière bleue et différemment à la verte. Le filtre change le mélange des deux, et c'est ainsi qu'une seule boîte de papier donne tous les contrastes. Le module modélise exactement cela, et c'est pourquoi les demi-filtres marchent aussi, comme sur une tête couleur.

Le module garde le blanc en place : changer de filtre fait tourner le contraste autour de lui, donc vous pouvez comparer les filtres sans refaire l'exposition.

{{< plotly title="**12)** Multigrade RC Deluxe à travers chacun de ses filtres, tel que le module le tire. Les couleurs vont du jaune au magenta, comme celles des filtres. Toutes les courbes se rejoignent au blanc. À partir de là, plus le filtre est bas, plus le tirage fonce lentement : à travers le filtre 00, le papier accepte une étendue de densités du film presque trois fois plus large qu'à travers le filtre 5. La ligne en tirets est le filtre _000_, propre au module." class="narrow-width" src="multigrade-curves.json" >}}

Vous trouverez un filtre _000_ du côté le plus doux. Ce n'est pas un filtre d'Ilford. Il prolonge le modèle en dessous du filtre 00, pour les négatifs trop contrastés pour n'importe quel vrai filtre, et cela a un prix : passé un certain point, les émulsions du papier se séparent et les gris foncés sortent plats. À garder en dernier recours.

<mark style="background-color: #ff00ff; color: #000">[image 3 à fournir : un négatif noir et blanc tiré sur <em>Multigrade FB Classic</em> avec les filtres 0, 2 et 4]</mark>

#### La baguette

Vous n'êtes pas obligé de régler tout cela à la main. Le _réglage automatique du tirage_ (_Auto tune print_), juste sous le papier, ne demande qu'une chose : une haute lumière détaillée. Une chemise blanche, un nuage, un mur au soleil. Il règle alors le noir, l'exposition et le grade, dans cet ordre, pour que cette haute lumière sorte à 90 % et les tons moyens à 18 %. La distance entre les deux sur le film, 0,43 D, est celle qui sépare les cartes blanche et grise de Cineon.

Les voici sur la courbe d'un film :

{{< plotly title="**13)** Un film imaginaire de contraste ordinaire, exposé normalement, avec ses contrastes accordés et sa balance des blancs faite. Vous choisissez une haute lumière détaillée, et les tons moyens suivent. Une lampe ou un reflet est plus dense que cette haute lumière, donc il sort encore plus clair, jusqu'au blanc du papier, et y perd ses détails." class="narrow-width" src="wand-curve.json" >}}

La baguette garde toujours cette distance, mais elle prend la position de votre haute lumière, car un négatif qui n'a pas été exposé normalement a besoin de sa propre lumière de tirage.

Si vous préférez régler les curseurs vous-même, suivez le même ordre. Le noir ne dépend ni de l'exposition ni du grade, et le grade tourne autour de la haute lumière fixée par l'exposition : vous n'avez donc pas à courir après un curseur avec l'autre.

{{< warning >}}
Ne donnez jamais à la baguette une lampe, un reflet sur du chrome ou un grain de poussière. Elle le prendra pour votre haute lumière, comme vous le lui demandez, et tirera tout le reste dans le noir.
{{< /warning >}}

### Retenir et faire monter

Le quatrième onglet, _dodge and burn_, rend la partie la plus physique du tirage. Dessinez une forme, donnez-lui une force en EV, et cette zone du papier reçoit plus de lumière, ou moins. Une force positive fait monter, une force négative retient. Faire monter assombrit le tirage d'un négatif et éclaircit celui d'une diapositive, comme sous un agrandisseur.

Contrairement à [un masque sur le module _exposition_](#what-was-missing), cet onglet agit sur la lumière qui tombe sur le papier. Faire monter de 1 EV revient exactement à baisser l'exposition du tirage de 1 EV, à cet endroit seulement.

Chaque forme peut aussi avoir :

- **un filtre de couleur**, en jaune, magenta et cyan comme sur la tête couleur d'un agrandisseur, ou sous la forme d'une teinte et d'une densité. C'est ainsi que vous nettoyez une ombre bleue ou réchauffez un ciel sans toucher au reste,
- **un grade à elle**, avec le _split grade_. Faites monter un ciel à travers un grade doux pour ramener ses tons clairs, ou une ombre à travers un grade dur pour l'asseoir sans griser les blancs qui l'entourent.

Les formes additionnent leur lumière là où elles se chevauchent et le long de leurs bords adoucis, comme le font deux mains au-dessus du margeur. Elles sont dans une liste où vous pouvez masquer, dupliquer ou supprimer chacune d'elles.

<mark style="background-color: #ff00ff; color: #000">[image 4 à fournir : avant / après d'un ciel assombri (<em>burn</em>), avec l'onglet <em>dodge and burn</em> visible et la forme dessinée sur l'image]</mark>

### Les diapositives aussi

Réglez le type de film (_film stock_) sur _Color slide (no inversion)_, diapositive couleur sans inversion, et le module montre la lumière à travers le film au lieu de le tirer. Les réglages changent de nom en conséquence : la base du film devient la _lumière nue_ (_bare light_), à choisir là où la lumière atteint l'appareil sans rien traverser, et le grade devient un _contraste_.

#### Numériser sous des lumières RVB

Nous sommes nombreux à numériser maintenant avec des LED rouge, verte et bleue étroites. Sur une diapositive, cela cache un piège. Votre œil voit les colorants du film sur tout le spectre, alors que chaque LED les regarde par un trou de serrure. Le colorant magenta, par exemple, absorbe aussi un peu de rouge, qu'une LED rouge profond ne voit pas. Les couleurs sortent fausses, et aucune balance des blancs n'y peut rien, car l'erreur n'est pas la même pour toutes les couleurs.

Le module demande donc maintenant quelle _source de lumière_ (_light source_) vous utilisez (Scanlight, CineStill CS-LITE+, Cute New Design) et quel _film_ est posé dessus (Provia 100F, Velvia 100, Ektachrome E100, Kodachrome 64), et remet ce que les LED ont manqué.

Je l'ai vérifié sur une mire IT8 sur Velvia 100 : l'erreur de couleur moyenne (CIEDE2000) tombe de 7,0 à 2,4, sachant que 1 est à peu près la plus petite différence visible. Notre guide sur la numérisation de film donne [les détails](../../workflows/film-digitization/index.md#slides-white-light-or-rgb-with-the-right-film).

Sous une lumière blanche, laissez la _source de lumière_ sur _White light_ (lumière blanche) : le profil d'entrée de votre appareil fait déjà ce travail. Et si votre lumière RVB n'est pas dans la liste, prenez celle dont le vert est le plus proche du vôtre.

<mark style="background-color: #ff00ff; color: #000">[image 5 à fournir : la mire IT8 scannée sous la lumière RGB, sans film choisi puis avec <em>Velvia 100</em>]</mark>

#### Tirer sur Cibachrome

Le Cibachrome, rebaptisé plus tard Ilfochrome Classic, porte la mention _approximate_, et il l'est. Les fiches techniques d'Ilford donnent les colorants sous forme de courbes propres, mais réduisent la courbe tonale à trois nombres : une étendue de densité, une pente et une étendue d'exposition. Il y a plus d'une façon de tracer une courbe avec cela, et c'est pourquoi il y a deux entrées, dont l'une au pied et à l'épaule plus doux. Le papier avait aussi une couche de masquage qui nettoyait ses couleurs, dont nous avons ajusté la force sur la même mire IT8. Un Cibachrome démarre avec 15 % de _saturation_ : c'est un choix, pas une mesure, puisque nous n'avons aucun vrai tirage d'une mire à lui comparer. À 0 %, vous avez la courbe, la couche de masquage et les colorants seuls.

<div style="max-width: var(--reading-width, 36rem)">
<div class="mx-auto" style="max-width: 576px">

{{< compare before="it8-rec2020.jpg" after="it8-cibachrome.jpg" >}}
La mire IT8, numérisée sous une lumière RVB. D'abord sans _film_ ni papier, donc avec les primaires de Rec. 2020 (_avant_), puis avec sa _source de lumière_ et son _film_ réglés, et tirée sur _Cibachrome, soft toe and shoulder_ (_après_). L'exposition et le contraste sont les mêmes. Les colorants du papier font passer les magentas du rose au violet, retirent la teinte orange des jaunes et calment les rouges. Sa courbe joue aussi son rôle : elle éclaircit les tons clairs. La première image n'est pas ce que vous verriez sur une table lumineuse : pour cela, il faut aussi régler le _film_.
{{< /compare >}}

</div>
</div>

### Tirer une photo numérique

Puisque nous avons un papier, pourquoi le réserver au film ? Avec _Digital image (virtual negative)_, image numérique en négatif virtuel, comme type de film, _Negadoctor_ transforme une photo numérique en le négatif couleur qu'elle aurait pu donner, correctement exposé, puis le tire comme n'importe quel autre. Le préréglage _digital image on a color paper_ règle tout cela sur Kodak Endura Premier, avec le gris moyen à sa place d'origine.

Attention, c'est une simulation de papier, pas de film. Le négatif virtuel n'a ni grain, ni couleur propre, ni marque. Vous obtenez la courbe du papier et ses colorants, et cela décale bel et bien les teintes : sur un jeu de couleurs de test, de 9° en moyenne, les bleus allant vers le cyan et les oranges vers le jaune.

## En pratique

Tout le chemin, du scan au tirage, est dans notre guide sur la numérisation de film : [votre film du début à la fin](../../workflows/film-digitization/index.md#in-practice-your-film-from-start-to-finish). Commencez par soigner le scan, car le module ne peut tirer que ce que le scan a enregistré.

## Vos anciens développements ne bougent pas

Les images déjà développées avec _Negadoctor_ gardent l'ancienne version, avec ses anciens réglages, et le même rendu qu'avant. Les nouvelles commencent en v2. Vous pouvez changer avec la liste _version_, en haut du module. Passer de la v1 à la v2 convertit les points noirs, mais pas le contraste : si votre _D max_ n'était pas à sa valeur par défaut de 2,046, le tirage deviendra plus dur ou plus doux. C'est le bon moment pour lui donner un papier et prendre la baguette.

## Ce qu'il ne prétend pas faire {#what-it-does-not-claim}

Je préfère le dire ici plutôt que de vous le laisser découvrir :

- Les papiers sont modélisés à partir de données publiées, pas de feuilles que nous aurions exposées et mesurées. Les colorants sont réduits à une matrice, dont l'erreur moyenne est d'environ 1 CIEDE2000 par rapport à un calcul spectral complet pour la plupart des papiers, et d'environ 3 pour Ultra Endura.
- Les densités sont lues par votre appareil photo ou votre scanner. [Ce ne sont pas celles d'un laboratoire](#your-camera-measures-densities-too), et sur un négatif couleur, la séparation des trois couches dépend de votre lumière.
- Le _split grade_ sur les papiers couleur suppose une émulsion douce et une dure que ces papiers n'ont pas. C'est un outil, pas une simulation. Sur Multigrade, il utilise celles du papier.
- Les corrections pour les lumières CineStill et Cute New Design sont calculées à partir des pics de leurs LED. Seule la Scanlight a été vérifiée sur une vraie mire à ce jour. Si vous possédez l'une des autres et une diapositive IT8, vos mesures sont les bienvenues.

## Remerciements

Merci à Aurélien Pierre, qui a écrit la première version de _Negadoctor_, sur laquelle la nouvelle est bâtie.

Les courbes des papiers et la plupart des données sur les colorants viennent de [spektrafilm](https://github.com/andreavolpato/spektrafilm), d'Andrea Volpato, et de [NegPy](https://github.com/marcinz606/NegPy). Tous deux font un beau travail de simulation du film et du papier, et tous deux partagent leurs données sous licence libre, sans quoi il n'y aurait aucun papier dans ce module. Si vous êtes curieux de savoir d'où viennent les chiffres, les scripts qui les calculent sont dans le dossier `tools/` du code source d'Ansel.

{{< note >}}
<!-- TODO before publishing: replace with the first build that ships it. -->
Le nouveau _Negadoctor_ est disponible dans les versions d'Ansel > TODO.
{{< /note >}}

[^pixls]: Pierre, Aurélien. Re: inverting photos of color negatives with darktable. Forum _pixls.us_, 28 février 2020. [URL](https://discuss.pixls.us/t/inverting-photos-of-color-negatives-with-darktable/9140/42)

[^patterson]: Patterson, Richard. _Understanding Cineon_. First draft, Illusion Arts, octobre 2001. [Copie archivée](https://web.archive.org/web/20160919050553/http://www.digital-intermediate.co.uk/film/pdf/Cineon.pdf). Les pentes citées sont les valeurs « best fit for contrast », 0,474, 0,592 et 0,627. Le Status A est expliqué pages 17 et 18.

[^kennel93]: Kennel, Glenn, et Snider, David. Gray-Scale Transformations of Digital Film Data for Display, Conversion, and Film Recording. _SMPTE Journal_, vol. 102, no. 12, décembre 1993, p. 1109-1119. [doi:10.5594/J01652](https://doi.org/10.5594/J01652). Le scanner et l'imageur sont décrits dans : Kennel, Glenn. Digital Film Scanning and Recording: The Technology and Practice. _SMPTE Journal_, vol. 103, no. 3, mars 1994. [doi:10.5594/J03691](https://doi.org/10.5594/J03691). Kodak donnait encore 0,002 D par pas en 2011, dans sa publication [H-387](https://web.archive.org/web/20240117202706/https://www.kodak.com/content/products-brochures/Film/Users-Guide-and-Digital-Recorder-Calibration-and-Aims-H-387.pdf).

[^gamma]: Un négatif type a un gamma de 0,6 : quand la lumière est multipliée par 10, sa densité monte de 0,6 D. Un diaphragme ne la multiplie que par 2, soit 0,3 sur l'échelle logarithmique : la densité monte alors de 0,6 × 0,3, soit 0,18 D.

[^iso53]: American National Standards Institute. _Photography - Density Measurements - Part 3: Spectral Conditions_, ANSI/ISO 5-3-1995, ANSI/NAPM IT2.18-1996, tables 3 et 4. [URL](https://law.resource.org/pub/us/cfr/ibr/001/aimm.it2.18.1996.pdf). L'édition actuelle est [ISO 5-3:2009](https://www.iso.org/standard/52915.html).

[^h387]: Eastman Kodak Company. _KODAK Digital LAD Test Image_, publication H-387, 2011, p. 4 et table VII. [Copie archivée](https://web.archive.org/web/20240117202706/https://www.kodak.com/content/products-brochures/Film/Users-Guide-and-Digital-Recorder-Calibration-and-Aims-H-387.pdf).

[^lad]: Eastman Kodak Company. _LAD for KODAK Color Negative Film_, publication H-61A, 1992. [URL](https://www.kodak.com/content/products-brochures/Film/LAD-for-KODAK-Color-Negative-Film-H-61a.pdf)

[^h740]: Eastman Kodak Company. _Basic Photographic Sensitometry Workbook_, publication H-740, 2006, p. 8 et 14. [URL](https://www.kodak.com/content/products-brochures/Film/Basic-Photographic-Sensitometry-Workbook.pdf)

[^mcgaugh]: McGaugh, Ken. Re: Cineon -> half conversion? Liste de diffusion _openexr-devel_, 2 mars 2005. [URL](https://lists.gnu.org/archive/html/openexr-devel/2005-03/msg00009.html)

[^olddoc]: Documentation utilisateur d'Ansel, _Negadoctor_, sections _Film properties_ et _Corrections_, version de septembre 2026. [URL](https://github.com/aurelienpierreeng/ansel-doc/blob/f62f36c318437c6cd19ac8577be52023b37f79a4/content/views/darkroom/modules/negadoctor.md)

[^calc]: C'est un calcul sur des tons neutres, pas une mesure sur une image. Les densités sont celles de Cineon (0,17, 0,75 et 1,18 D, et 0,43 D pour le gris à 5 %, d'après la pente de 0,6). L'ancienne version est calculée avec sa formule, un _D max_ de 2,046 et un _noir_ du papier de 7,55 %. La courbe par défaut comprend le biais et le brillant par défaut ; la courbe ajustée n'a ni biais ni brillant, une exposition de 1,216 et un grade de 7,07. _Filmique_ est calculé avec le code d'Ansel. Ses niveaux sont ceux que ses _niveaux automatiques_ trouvent sur ce tirage, un blanc à +2,44 EV et un noir à -13,56 EV du gris moyen. Sa _luminance du noir cible_ est de 0,40 %, le noir le plus profond d'Endura Premier, et le reste est laissé par défaut. Avec tous ses réglages par défaut pour un fichier raw, il sortirait la carte blanche à 76 % et la carte noire à 0,015 %. Le papier est la courbe que _Negadoctor_ utilise pour Endura Premier, sans la correction du noir du papier. Un EV de lumière vaut 0,18 D sur le film. En **4)**, un canal est rendu plus dense de 0,05 D sur le film, et les courbes montrent de combien ce canal change dans le tirage. _Filmique_ mélange les canaux, donc sa courbe est la moyenne des trois couches, qui diffèrent d'environ 0,1 EV au plus.

[^dmax]: C'est aussi un calcul, sur les mêmes cartes, avec les réglages de tirage par défaut de l'ancienne version. _D max_ et le _biais d'exposition du scan_ sont réglés comme le font leurs pipettes, sur l'endroit le plus dense et sur le moins dense de la vue. La lampe est à 1,72 D au-dessus de la base du film.

[^burn]: Encore un calcul. L'ancienne version est ajustée comme en **3)**, et le papier est le même Endura Premier. Pour tirer un gris, les pentes de Patterson demandent un gain de 1,32 sur la couche rouge et de 1,06 sur la verte. Avec un _brillant du papier_ de 75 %, les deux tons du nuage sortent à 98 et presque 100 %, et les assombrir donne le même gris plat.

[^bt2020]: Recommandation UIT-R BT.2020, _Parameter values for ultra-high definition television systems for production and international programme exchange_. [URL](https://www.itu.int/rec/R-REC-BT.2020)

[^hanson]: Hanson, W. T. Color Correction with Colored Couplers. _Journal of the Optical Society of America_, vol. 40, no. 3, 1950, p. 166. [doi:10.1364/JOSA.40.000166](https://doi.org/10.1364/JOSA.40.000166)

[^gamut]: C'est un calcul, pas une mesure sur un tirage. Les densités spectrales des colorants viennent de la fiche technique d'Endura Premier par Kodak (publication E-4070), telle que l'a relevée NegPy. Elles montent jusqu'à un _D max_ de 2,4 D, sous une lumière D50, et le résultat est adapté au blanc de Rec. 2020. La couleur du support papier est laissée de côté, tout comme les reflets à sa surface, qui tireraient un peu le contour vers le blanc. Les tons clairs sont ceux d'une clarté _L*_ de 65 ou plus.

[^stouffer]: Stouffer Industries, _Transmission Step Wedges_. [URL](https://www.stouffer.net/TransPage.htm). La nôtre va de 0,07 à 2,98 D, d'après les mesures du fabricant.

[^photrio]: The Stouffer step wedge I received today (January 23, 2023). Forum _Photrio_. [URL](https://www.photrio.com/forum/threads/the-stouffer-step-wedge-i-received-today-january-23-2023.196814/). Un message y fait le même constat avec une lumière rouge à 660 nm, tout près de celle de nos LED : « Pourquoi une lumière rouge donnerait-elle une pente plus forte sur une gamme Stouffer ? » L'hypothèse avancée est que l'espacement des grains provoque des interférences. La cause n'est pas établie : l'argent peut absorber un peu plus le rouge, ou le diffuser autrement.
