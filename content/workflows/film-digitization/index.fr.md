---
title: "Numériser un film : les bonnes pratiques, et leurs raisons"
date: 2026-12-24
draft: true
toc: true
latex: true
authors:
    - Guillaume Stutin
tags:
    - film
    - négatif
    - scan
    - science des couleurs
---

Les conseils ne manquent pas sur la façon de numériser un film avec un appareil photo. La plupart vous disent quoi faire. Peu vous disent pourquoi, ou à quel point cela compte, et vous ne pouvez donc pas distinguer ce qui vaut un après-midi de travail de ce qui ne vaut rien.

En reconstruisant [_Negadoctor_](../../news/negadoctor-v2/index.md), nous avons dû savoir jusqu'où l'on pouvait se fier à un scan. Nous avons donc numérisé [des mires dont les valeurs sont connues](#disclaimer-where-our-measurements-come-from). Cette page rassemble ce que ces tests nous ont appris, ce que dit la littérature, et ce qui reste à vérifier.

Elle parle surtout de numérisation avec un appareil photo numérique, pour les négatifs couleur, les diapositives et le noir et blanc, puis [des étapes dans _Negadoctor_, jusqu'au tirage](#in-practice-your-film-from-start-to-finish). Si vous avez un scanner de film, [un court passage](#with-a-film-scanner) est pour vous. Si vous cherchez le grain le plus fin possible sur un film noir et blanc, lisez [le travail d'Alain Oguse sur la numérisation en lumière ponctuelle](../film-scan/index.md), qui va beaucoup plus loin sur ce sujet.

<mark style="background-color: #ff00ff; color: #000">[image 1 à fournir : le montage de numérisation vu de côté, avec la lumière, le porte-film, le cache noir autour du film, l'objectif et l'appareil photo]</mark>

## En bref

{{< table >}}
| À faire | Parce que | Ce que cela vaut |
| ------- | --------- | ---------------- |
| Masquer tout ce qui entoure l'image | La lumière parasite éclaircit les parties les plus denses du film | Jusqu'à 0,27 D, mesuré |
| Prendre un objectif au traitement antireflet moderne | Le verre nu renvoie la lumière dans tous les sens à l'intérieur de l'objectif | 4 à 10 % réfléchis à chaque surface nue, 0,1 à 0,2 % avec un bon traitement, d'après Zeiss |
| Mettre à 0 le niveau du noir du module _exposition_ | Il soustrait une constante, qui pèse surtout sur les parties les plus denses | Jusqu'à 0,12 D, mesuré |
| Éclairer le film uniformément, et corriger le reste avec un [champ plat](#correct-the-rest-with-a-flat-field) | Toute chute de lumière se lit comme de la densité | Jusqu'à 0,05 D, mesuré |
| Sous une lumière RVB, corriger le mélange des LED, ou les photographier une par une | Votre capteur ne les sépare pas | Erreur de couleur moyenne sur une diapositive de 6,9 à 2,6 ou 2,4, mesuré |
| Numériser les diapositives sous une [lumière blanche](#white-light), ou dire au logiciel de quel film il s'agit | La lumière RVB ne voit pas les colorants comme votre œil | Erreur de couleur moyenne de 7,0 à 2,4, mesuré |
| Numériser les diapositives en rouge, vert et bleu étroits si elles ont passé, ou pour les archiver | Chaque canal lit alors surtout un colorant, dont vous pouvez corriger la densité, maintenant ou plus tard | Bien documenté, non testé par nous |
| Numériser les négatifs couleur en rouge, vert et bleu étroits | Cela imite le papier pour lequel le négatif est fait, et la mesure vaut la peine d'être gardée | Bien argumenté, non mesuré par nous |
| Sous une lumière RVB, mettre à niveau les trois canaux raw sur la base d'un négatif | La base orange prive le canal bleu de lumière | Jusqu'à 2,7 diaphragmes de bleu, calculé |
| Numériser le noir et blanc sous la LED verte seule, si vous avez une lumière RVB | Une seule couleur, c'est zéro aberration chromatique, et le vert a le plus de photosites | Connu en optique, non mesuré par nous |
| Exposer autant que possible sans écrêter | Moins de bruit dans les parties denses | Connu par la physique des capteurs |
| Photographier la base du film de chaque pellicule négative, au centre du cadre | Les densités du négatif se comptent à partir d'elle, et le centre est l'endroit où le vignetage est le plus faible | Impossible d'inverser correctement sans elle |
| Garder les mêmes réglages pour toute la pellicule | Un seul étalonnage sert à toutes les vues | Votre temps |
{{< /table >}}

Si vous ne faites que deux choses, masquez le film et remettez le niveau du noir à zéro. Elles coûtent un morceau de carton noir et un curseur.

La page suit ensuite l'ordre d'un scan : le film, la lumière, l'installation, les prises de vue, et ce qu'il faut faire dans Ansel. Le [dernier chapitre](#where-the-colors-of-a-film-come-from) explique les couleurs du film, pour les curieux. Les densités, en D, sont expliquées [juste en dessous](#what-a-developed-film-is).

## Avertissement : d'où viennent nos mesures {#disclaimer-where-our-measurements-come-from}

Tous nos tests ont été faits avec le même matériel : un appareil photo Nikon Z6, un objectif Rodenstock 50 mm à f/11 et, pour numériser, la [_Big Scanlight_](https://jackw01.github.io/scanlight/), dont les LED rouge, verte et bleue culminent à 665, 525 et 455 nm. Avec un autre matériel, vos chiffres seront différents : [testez-le avec une gamme de gris](#test-your-own-setup). À f/11, la diffraction adoucit un peu le grain : nos mesures portent sur les densités et les couleurs, pas sur la netteté.

Les mires utilisées pour ces tests :

- **Une gamme de gris** [Stouffer T2115](https://www.stouffer.net/TransPage.htm), en noir et blanc, dont le fabricant a mesuré la densité de chaque plage. Elle a servi pour la lumière parasite, le niveau du noir et le champ plat.
- **Une mire de couleurs** IT8 de [Wolf Faust](http://www.targets.coloraid.de/), sur Velvia 100, pour les couleurs des diapositives.
- **Une mire [Datacolor Spyder Checkr](https://www.datacolor.com/spyder/fr/produits/spyder-checkr/)**, à 48 plages, photographiée sur Portra 400 sous une lampe LED [Yujileds](https://www.yujiintl.com/) D65, à haut indice de rendu des couleurs. Le film a été développé par un laboratoire de confiance. Nous y avons choisi les deux gris qui règlent un négatif couleur.

« Mesuré » veut dire que le chiffre vient de nos propres prises de vue. « Calculé » veut dire qu'il vient surtout de données publiées sur les films, les papiers et les LED, sans vérification sur un scan.

Ces tests datent de novembre et décembre 2026, avec des versions d'Ansel en cours de développement. La méthode et les erreurs sont détaillées dans `doc/negadoctor.md` et `doc/trichrome.md`, dans son code source. [Ce que nous ne savons pas encore](#what-we-dont-know-yet) est à la fin de cette page.

## Ce qu'est un film développé {#what-a-developed-film-is}

Un film photographique est une feuille de plastique transparent recouverte d'une mince couche de gélatine, l'_émulsion_, qui contient d'innombrables cristaux minuscules d'halogénure d'argent. Quand la lumière touche ces cristaux, elle y laisse une marque que personne ne peut voir : l'_image latente_. Le révélateur transforme les cristaux marqués en argent métallique, qui paraît noir. Puis le fixateur retire les cristaux qui restent, car ils réagiraient encore à la lumière[^kodakguide].

L'image est donc faite de matière, répartie en plus ou moins grande quantité sur le film. Elle n'émet aucune lumière : **un film développé est un filtre**, et vous ne voyez son image qu'en l'éclairant par transparence.

La matière de ce filtre dépend du film :

- **Un négatif noir et blanc** est fait d'argent, [à quelques exceptions près](#black-and-white-green-light-if-you-can). Plus le film a reçu de lumière, plus il y a d'argent, et plus il paraît sombre : le ciel est noir, et les ombres sont claires.
- **Un négatif couleur** est fait de colorants. Il porte trois sortes d'émulsion l'une sur l'autre, sensibles au bleu, au vert et au rouge. Pendant que le révélateur fabrique l'argent, il fabrique aussi un colorant autour : jaune dans la couche bleue, magenta dans la verte, cyan dans la rouge. L'argent est ensuite retiré, et les colorants restent[^kodakguide]. Chaque colorant arrête la couleur de lumière que sa couche a enregistrée, donc les couleurs sont inversées en même temps que la luminosité : un ciel bleu sort sombre et brunâtre, une fois ajoutée la teinte orange du film.
- **Une diapositive** est faite des trois mêmes colorants, mais elle est développée deux fois. Le premier révélateur transforme les cristaux exposés en argent, sans aucun colorant. Le second fabrique les colorants à partir des cristaux qui restent, et tout l'argent est retiré[^z119]. Les colorants se retrouvent donc là où la lumière n'est _pas_ allée, et l'image est positive.

Voici ce qui arrive à la lumière dans les deux sortes de négatifs, en trois points de chaque film[^section] :

{{< figure src="film-section.svg" class="narrow-width" >}}<strong>1)</strong> et <strong>2)</strong> montrent le film en coupe, vu de côté. Il n'a pas été exposé en <strong>a)</strong>, un peu en <strong>b)</strong>, et beaucoup en <strong>c)</strong>. La largeur d'une flèche est la part de la lumière qui passe. L'argent arrête toutes les couleurs de la même façon, alors que chaque colorant en arrête surtout une : le jaune arrête le bleu, le magenta arrête le vert, et le cyan arrête le rouge. La teinte des couches magenta et cyan est le masque orange, et les quelques grains et points en <strong>a)</strong> sont le voile, tous deux expliqués plus bas. Rien n'est à l'échelle.{{< /figure >}}

Sur un négatif, les parties qui n'ont reçu aucune lumière sont les plus claires de toutes, mais elles en arrêtent quand même un peu : il y a le plastique, un léger voile laissé par le révélateur, et, sur les films couleur, la fameuse [teinte orange](#why-color-negative-films-are-orange). Ce film non exposé mais développé s'appelle _base + voile_. Sur cette page, nous disons _base du film_ pour faire court.

Numériser un film revient donc à **mesurer combien de lumière il laisse passer**, en chaque point et, pour un film couleur, dans chaque couleur. C'est sa **transmission**, de 0 quand il arrête tout à 1 quand il n'arrête rien. On décrit d'habitude les films dans l'autre sens, par leur **densité**, qui dit combien de lumière ils arrêtent. C'est le logarithme du rapport entre la lumière qui entre dans le film et celle qui en sort. À 0,3 D, la moitié de la lumière passe, à 1 D un dixième, à 2 D un centième.

## Ce qu'un scan doit fournir {#what-a-scan-has-to-deliver}

Un scan enregistre la [transmission](#what-a-developed-film-is) du film. Sur un négatif, les valeurs les plus proches de 0 sont les hautes lumières de la scène. Sur une diapositive, ce sont les ombres.

Mais la quantité d'argent ou de colorant dans le film suit sa densité, pas sa transmission. Pour travailler sur le film lui-même, le logiciel doit convertir le scan avec un logarithme :

```math
\text{densité} = -\log_{10}(\text{transmission})
```

Les deux échelles sont très différentes. De 0 à 1 D, la transmission tombe de 1 à 0,1, ce qui occupe 90 % de la plage du scan. Le deuxième D en occupe 9 %, et le troisième 0,9 %. Les parties les plus denses du film ne se distinguent donc que par de très petits nombres, où une erreur infime sur la lumière en devient une grande sur la densité.

La conversion a aussi besoin d'une référence, puisqu'un pixel seul ne dit pas combien de lumière est entrée dans le film. Par rapport à une photo de la lumière nue, elle donne la densité du film. Pour inverser un négatif, on compare plutôt chaque pixel au film non exposé, la _base du film_ :

```math
\text{densité au-dessus de la base} = \log_{10}\left(\frac{\text{base du film}}{\text{pixel}}\right)
```

C'est ainsi que fonctionnait le système Cineon de Kodak dans les années 1990, avec un scanner conçu comme un densitomètre[^patterson], et c'est ainsi que fonctionne _Negadoctor_ aujourd'hui. Cela a deux conséquences :

- **Ce qui multiplie tout s'annule.** L'exposition du scan, la puissance de la lumière, le diaphragme : ils sont à la fois dans la base et dans le pixel. Nous avons poussé un scan de 1 EV, repris la base du film, et obtenu la même image.
- **Ce qui s'ajoute ne s'annule pas.** La lumière parasite, un niveau du noir faux, la lumière d'une LED qui fuit dans un autre canal : tout cela s'ajoute au pixel, et pèse d'autant plus que le film est dense. À 1 D au-dessus de la base, une fuite de 0,1 % de la lumière passe inaperçue. À 3 D, elle est aussi forte que l'image.

Presque tout ce qui suit se ramène à ceci : **traquer ce qui s'ajoute**.

## Choisir la lumière selon le film

La lumière doit apporter les couleurs que le film va retenir, et votre appareil doit les distinguer. Ce que la lumière n'apporte pas ne peut pas être lu, et aucun curseur ne le fera revenir.

Ce que vous cherchez dépend du film :

- **Sur une diapositive**, en général ses couleurs, telles que votre œil les voit sur une table lumineuse. Il faut pour cela une lumière qui contienne toutes les couleurs, dans les proportions pour lesquelles votre appareil est étalonné.
- **Sur un négatif couleur**, la quantité de colorant dans chacune des trois couches, puisque ses couleurs ne sont pas faites pour être regardées. Il faut pour cela un rouge, un vert et un bleu bien écartés. La lumière entre les trois ne dit pas grand-chose sur aucun colorant, et c'est une chose de plus qui [s'ajoute](#what-a-scan-has-to-deliver).
- **Sur un négatif noir et blanc**, la quantité d'argent. Il arrête toutes les couleurs à peu près également, donc presque n'importe quelle lumière convient.

Pour un film couleur, **le choix de la lumière est donc critique**. Sous une lumière qui ne convient pas au film, les couleurs sortent fausses, et une balance des blancs n'y fera rien : elle met les trois canaux à niveau, mais elle ne peut pas séparer des couches qui ont été mélangées. Nous avons mesuré de combien [sur une diapositive](#slides-white-light-or-rgb-with-the-right-film).

Vous pouvez éclairer un film de quatre façons : avec une lumière blanche, avec la tête couleur d'un agrandisseur, avec une lumière RVB dont les trois LED sont allumées ensemble, ou avec les mêmes LED une à la fois. Voici ce qu'est chacune d'elles. Le [chapitre suivant](#what-each-film-needs) dit ce qu'elle apporte à votre film.

### La lumière blanche {#white-light}

Sur cette page, **lumière blanche** ne veut pas dire n'importe quelle lampe qui paraît blanche. Il s'agit d'une lampe à l'_indice de rendu des couleurs_ (IRC) élevé, au-dessus de 90[^fadgi], et dont la température de couleur est aussi proche que possible de celle de la [lumière du jour CIE D65](https://en.wikipedia.org/wiki/Standard_illuminant#Illuminant_series_D), 6504 K. L'IRC dit à quel point une lumière montre bien les couleurs à l'œil, par rapport à la lumière du jour. Quant à D65, c'est le blanc pour lequel les capteurs sont étalonnés : le profil de couleur qu'Ansel applique à vos fichiers raw [le suppose](../../resources/white-balances/index.md#balance-des-blancs-dans-ansel).

Regardez les deux chiffres, car l'un peut être bon sans l'autre. Voici cinq lumières qui paraissent toutes blanches à l'œil, une fois qu'il s'y est habitué[^cielights] :

{{< figure src="white-lights.svg" class="narrow-width" >}}<strong>3)</strong> Plus on est proche de <strong>a)</strong>, mieux c'est. <strong>b)</strong> s'en approche, avec un peu moins de bleu. <strong>c)</strong> a toutes les couleurs et un IRC de 100, parce que les lumières sous 5000 K sont comparées à une ampoule plutôt qu'à la lumière du jour. Mais à côté du vert, elle contient environ trois fois moins de bleu que <strong>a)</strong>. Une LED fait son blanc à partir d'un pic de violet, comme en <strong>d)</strong>, ou le plus souvent de bleu, comme en <strong>e)</strong>, dont un luminophore transforme une partie en d'autres couleurs. <strong>e)</strong> a presque la température de couleur de <strong>a)</strong>, mais elle manque de lumière autour de 480 nm et dans le rouge profond, et son IRC tombe à 80.{{< /figure >}}

Pourquoi D65, quand les tables lumineuses sont à 5000 K ? Parce que 5000 K est une norme pour l'œil : c'est la lumière sous laquelle on regarde une diapositive pour la comparer à son scan sur un écran[^fadgi]. Ici, c'est votre appareil photo qui regarde le film. Pour notre Z6, une lumière D50 contient environ 17 % de bleu en moins que D65, à côté du vert, d'après le calcul fait avec sa matrice de couleur. La balance des blancs compense, au prix d'un peu plus de bruit dans le bleu.

Vous pouvez vérifier votre propre lampe. Photographiez-la sans film devant, en raw et sans écrêter, puis ouvrez l'image dans Ansel. Laissez la [_balance des blancs_](../../doc/views/darkroom/modules/white-balance.md) sur _neutre boîtier_, son réglage par défaut, et désactivez la [_calibration des couleurs_](../../doc/views/darkroom/modules/color-calibration.md), qui cacherait la teinte de la lampe. Près de D65, vous obtenez un gris neutre. À 5000 K, l'image tire vers l'orange. Cela vous renseigne sur la couleur de la lampe, pas sur son IRC : une lampe peut paraître neutre et montrer quand même mal les couleurs.

### La tête couleur d'un agrandisseur

C'est la lumière pour laquelle les négatifs couleur ont été faits. Dans la chambre noire, une **tête couleur** l'envoie à travers le négatif pour le tirer sur papier. Si vous en avez une, elle peut aussi éclairer un film pour votre appareil photo.

Elle contient une ampoule halogène et trois filtres _dichroïques_. Le jaune arrête le bleu, le magenta le vert, et le cyan le rouge. Plus un filtre entre dans le faisceau, moins il reste de la couleur qu'il arrête[^colorhead].

{{< figure src="color-head.svg" class="narrow-width" >}}<strong>4)</strong> Sans ses filtres, comme en <strong>a)</strong>, c'est une lumière blanche, proche de l'ampoule de <strong>3c)</strong>, mais un peu moins orange. <strong>b)</strong> est un réglage habituel pour tirer un négatif couleur. Il y a peu de bleu et de vert, car le papier y est beaucoup plus sensible qu'au rouge. <strong>c)</strong> donne le même niveau dans les trois canaux de notre Nikon Z6 derrière la base orange d'un négatif. Aucune n'est faite de trois bandes étroites : il y a de la lumière partout entre elles.{{< /figure >}}

### La lumière RVB : les trois LED ensemble {#rgb-light-the-three-leds-together}

Une **lumière RVB** contient des LED rouges, vertes et bleues. Chaque couleur est une bande étroite du spectre, avec très peu de lumière entre elles. Ensemble, elles peuvent vous paraître blanches, mais ce n'est pas la lumière blanche décrite plus haut : les couleurs entre les bandes manquent, et l'IRC ne peut pas atteindre 90.

Une seule prise de vue suffit, comme sous une lumière blanche. Mais les filtres de votre capteur sont plus larges que les bandes, donc chaque LED fuit aussi dans les canaux des autres. Ansel sait [mesurer cette fuite et la défaire](#one-shot-or-three-under-rgb-light).

Les lumières dont nous savons quelque chose :

{{< table >}}
| Lumière | Pics rouge / vert / bleu | D'où viennent les chiffres |
| ------- | ------------------------ | -------------------------- |
| Scanlight, v4 et big | 665 / 525 / 455 nm | Son fabricant |
| CineStill CS-LITE+ | 626 / 538 / 460 nm | Lus sur un relevé de spectromètre publié par un utilisateur |
| Cute New Design RGB Pro et Light Air | 650 / 540 / 450 nm | Son fabricant |
| toneScan RGB System | 660 / 530 / 448 nm | Son fabricant |
{{< /table >}}

Voici de quoi leur lumière est faite, dessinée d'après ces pics[^ledbands] :

{{< figure src="rgb-lights.svg" class="narrow-width" >}}<strong>5)</strong> Chaque lumière place ses trois bandes à sa façon. Cela compte surtout pour les diapositives, où le logiciel <a href="#slides-white-light-or-rgb-with-the-right-film">doit savoir quelle lumière vous avez utilisée</a>. Les trois LED sont dessinées avec la même force, mais certaines lumières vous laissent régler la puissance de chacune.{{< /figure >}}

### R, V, B en bandes étroites : une LED à la fois

Si votre lumière RVB vous laisse allumer chaque couleur seule, vous pouvez faire une prise de vue par LED. De chacune, vous ne gardez que le canal de la LED allumée, donc rien ne fuit d'un canal dans l'autre. Ansel [fusionne ensuite les trois prises de vue](#one-shot-or-three-under-rgb-light) en un seul fichier raw. Le prix à payer : deux prises de vue de plus.

{{< figure src="led-shots.svg" class="narrow-width" >}}<strong>6)</strong> Les trois prises de vue, avec la lumière de <strong>5a)</strong>. En <strong>b)</strong>, les photosites bleus du capteur voient aussi un peu de la LED verte, mais on ne garde que les verts. Il en va de même pour les deux autres.{{< /figure >}}

## Ce dont chaque film a besoin {#what-each-film-needs}

### Négatifs couleur : rouge, vert et bleu étroits

Ce que chaque lumière apporte :

- **Lumière blanche** : un scan simple, en une prise de vue. Mais les couches se mélangent, comme expliqué plus bas.
- **Tête couleur** : la lumière que le papier reçoit dans la chambre noire. Pour votre appareil photo, c'est une lumière blanche de plus, mais ses filtres cyan et magenta vous laissent mettre à niveau les trois canaux sur la base du film. Vous pouvez aussi pousser deux filtres à leur maximum, ce qui ne laisse que du rouge, du vert ou du bleu, et faire une prise de vue pour chacun.
- **Lumière RVB** : trois bandes étroites, qui imitent ce que voit le papier. Si vous pouvez régler la puissance de chaque LED, vous pouvez aussi [mettre à niveau les trois canaux sur la base du film](#under-rgb-light-level-the-three-channels-on-the-film-base), ce qui donne au bleu la lumière qui lui manque.
- **Une LED à la fois** : pareil que les trois LED ensemble, sans les fuites. Et si la puissance des LED ne se règle pas, vous pouvez mettre les canaux à niveau avec le temps de pose de chaque prise de vue.

Un négatif couleur est fait pour être tiré sur un papier sensible à trois bandes assez étroites du spectre, et presque aveugle à ce qui se trouve entre elles. Kodak l'a pris au mot : la lumière et les filtres du scanner Cineon étaient conçus pour qu'il voie le négatif comme le voit le film de tirage[^kennel93].

Votre appareil photo est fait pour autre chose : voir les couleurs comme vous. Ses filtres rouge, vert et bleu se recouvrent largement. Sous une lumière blanche, il enregistre beaucoup de jaune et d'orange que le papier aurait ignorés, et qui traversent le film sans dire grand-chose de ses trois colorants. Les couches se mélangent. Jack Whittaker, qui conçoit la _Scanlight_, un projet libre, explique cela en détail, scans à l'appui[^scanlight].

{{< figure src="paper-bands.svg" class="narrow-width" >}}<strong>7)</strong> Le papier est Kodak Endura Premier. En <strong>a)</strong>, sous la lumière du jour de <strong>3a)</strong>, il ignore presque tout le jaune et l'orange, mais votre appareil les enregistre. <strong>b)</strong> est la lumière pour laquelle il est fait, celle de la tête couleur en <strong>4b)</strong>. Cette lumière contient aussi du jaune et de l'orange, et le papier les ignore tout autant : les trois bandes étroites viennent du papier, pas de la lumière. Les trois lignes noires sont ramenées à la même hauteur.{{< /figure >}}

Le papier lit donc bien les colorants, même sous une lumière qui contient toutes les couleurs[^papersens]. D'un colorant qui arrête 1 D à son pic, il lit 0,77 à 0,89 D sous sa tête couleur. Mettez votre appareil à sa place, et il ne lit que 0,4 à 0,6 D avec n'importe lequel des trois réglages de **4)**, parce que ses filtres larges prennent aussi de la lumière que le colorant laisse passer[^headread]. Avec deux filtres de la tête à leur maximum, en trois prises de vue, il lirait 0,64 à 0,70 D.

**Les LED étroites imitent le papier.** Elles mettent les trois bandes étroites dans la lumière elle-même, et ne donnent rien à voir entre elles à l'appareil. Une LED à la fois, le même appareil lit environ 0,9 D de chaque colorant. Cela fait aussi une meilleure [archive](#archive-a-measurement-of-the-film) de vos négatifs.

Vous pourriez alors vouloir des LED exactement aux pics du papier, qui sont à 475, 550 et 695 nm. **Ce n'est pas une bonne idée** : ce n'est pas le papier qui regarde votre film ici, mais le capteur de votre appareil, et il faut tenir compte de sa propre sensibilité spectrale[^camsens] :

{{< figure src="paper-and-camera.svg" class="narrow-width" >}}<strong>8)</strong> Les LED sont celles de <strong>5a)</strong>, et le papier celui de <strong>7)</strong>. En <strong>a)</strong>, aucune LED n'est à un pic du papier, mais chacune tombe dans la bande d'une seule couche. En <strong>b)</strong>, les lignes en tirets montrent ce que l'appareil voit aux pics du papier.{{< /figure >}}

À chacun de ces pics :

- **Rouge à 695 nm** : le capteur le voit à peine, car le filtre qui le protège de l'infrarouge arrête aussi l'essentiel de ce rouge profond. Il enregistrerait environ dix fois moins de lumière qu'à 665 nm.
- **Bleu à 475 nm** : les photosites verts voient aussi ce bleu, environ deux fois plus qu'à 455 nm. Avec les trois LED allumées ensemble, deux fois plus de bleu fuirait dans le canal vert.
- **Vert à 550 nm** : celui-ci conviendrait à l'appareil comme au papier, mais les LED vertes donnent peu de lumière à cette longueur d'onde[^scanlight].

Les bonnes LED sont donc un compromis. Chacune doit tomber dans la bande d'une seule couche du papier, là où un canal de l'appareil la voit bien et les deux autres le moins possible. Cela mène à un bleu autour de 450 nm, un vert entre 525 et 550 nm, et un rouge autour de 660 nm, à peu près là où la plupart des lumières de **5)** ont les leurs.

Les LED tombent aussi sur les trois colorants du film, plus ou moins près de leurs pics. Chacune lit donc surtout un colorant, comme le fait chaque couche du papier[^ledread] :

{{< figure src="leds-on-dyes.svg" class="narrow-width" >}}<strong>9)</strong> Ce négatif couleur est imaginaire : il contient de chaque colorant ce qu'il faut pour arrêter 1 D à son pic, en plus de la base du film. Chaque courbe a la couleur de son colorant, et les bandes colorées sont les LED des quatre lumières de <strong>5)</strong>. Elles lisent toutes 0,87 D ou plus, sauf la LED rouge de <strong>b)</strong> : elle tombe sur la pente du colorant cyan et n'en lit que 0,68 D, donc le canal rouge a moins de contraste. Les autres colorants fuient peu dans les bandes. La plus forte fuite est celle du colorant jaune sous les LED vertes, 0,13 à 0,17 D.{{< /figure >}}

{{< note >}}
Nous n'avons pas comparé la lumière blanche et la lumière RVB sur un négatif couleur aux valeurs connues, donc je ne peux pas vous donner de chiffre ici, contrairement aux diapositives. Les recommandations des agences fédérales américaines (FADGI), écrites pour les bibliothèques et les archives, demandent un IRC au-dessus de 90, que des LED étroites ne peuvent pas atteindre. Mais cet indice porte sur les couleurs telles que l'œil les voit, et personne ne regarde un négatif de cette façon.
{{< /note >}}

#### Sous une lumière RVB, mettre à niveau les trois canaux sur la base du film {#under-rgb-light-level-the-three-channels-on-the-film-base}

Avec un négatif couleur sous une lumière RVB, il reste une chose à régler : la puissance de chaque LED, pour que le **film non exposé donne le même niveau dans les canaux rouge, vert et bleu du fichier raw**, juste sous l'écrêtage. Faites-le sur la base du film, pas sur la lumière nue. Kodak faisait exactement cela : « la source de lumière du scanner est équilibrée sur le Dmin du film »[^kennel93], le Dmin étant la densité du film non exposé.

La raison est la base orange. Sur le film Eastman documenté par Patterson, elle arrête 0,13 D de rouge, 0,55 D de vert et 0,95 D de bleu[^patterson]. Si vos LED sont mises à niveau sur la lumière nue, alors, une fois le film en place, le bleu atteint le capteur 6,6 fois plus faible que le rouge. Cela fait 2,7 diaphragmes de sous-exposition, dans une image qui paraît bien exposée parce que le canal rouge l'est.

Voici les niveaux raw d'une même vue, comme sur un scope en parade RVB[^parade]. Les LED sont à niveau sur la lumière nue en **a)**, et sur la base du film en **b)** :

{{< plotly title="**10)** Chaque colonne est un canal du fichier raw, avec l'image de gauche à droite. Sur un négatif, les ombres de la scène sont en haut, contre la base du film, et les hautes lumières en bas : la pointe est un reflet du soleil. En **a)**, l'exposition est réglée sur la base du film, mais seul le rouge arrive juste sous l'écrêtage, et le bleu descend vers le bruit du boîtier. En **b)**, les trois canaux y arrivent, et le bleu s'éloigne du bruit de 2,7 EV. Un négatif surexposé, donc plus dense, descendrait encore plus bas." class="narrow-width" src="raw-parade.json" >}}

La mise à niveau sur la base du film vous apporte :

- **Moins de bruit dans le bleu, et dans le vert.** Chaque canal reçoit autant de lumière que le capteur peut en prendre. Sans elle, le bleu aurait environ 2,6 fois plus de bruit par rapport au signal, si l'on ne compte que le bruit de la lumière elle-même. L'inversion amplifie ensuite ce bruit, surtout dans les hautes lumières de la scène, là où le négatif est le plus dense.
- **Plus de valeurs pour le bleu.** Un fichier raw est linéaire : le premier diaphragme sous l'écrêtage prend la moitié des valeurs, le suivant un quart, et ainsi de suite. Avec la mise à niveau, une feuille blanche de la scène arrive vers 760 dans le bleu, au lieu de 115. Sur notre Z6 en 14 bits, vous ne verrez pas la différence, car le bruit est plus grand que l'écart entre deux valeurs, et le cache. En 12 bits, sans la mise à niveau, il ne le cache plus : des marches peuvent apparaître dans les parties denses, une fois l'image inversée.
- **Plus de marge avant les erreurs qui s'ajoutent.** Un niveau du noir légèrement faux représente le même nombre d'unités raw dans chaque canal, donc il pèse 6,6 fois plus sur un canal bleu 6,6 fois plus faible. Comme il ne touche pas également les trois canaux, vous obtenez une dominante dans les parties denses, et pas seulement une perte de contraste.
- **Une pire fuite moins forte entre les LED**, si vous allumez les trois à la fois. Sur notre appareil, la LED verte fuit dans le canal bleu à hauteur de 31 % de son signal, au lieu de 79 %. En contrepartie, plus de bleu fuit dans le vert, 26 % au lieu de 10 %.

Ces chiffres sont calculés à partir de la base de ce film Eastman, et du bruit et des fuites de notre Z6, pas mesurés sur un scan. Les vôtres seront différents, mais dans le même sens.

Ce que cela n'apporte pas, ce sont de meilleures couleurs en soi. _Negadoctor_ divise de toute façon chaque canal par la base du film, donc la différence de niveau entre eux s'annule. Le bruit et les fuites, non.

En pratique :

1. Cadrez un morceau de film non exposé, de la même pellicule, avec tout le reste masqué.
2. Photographiez-le en raw, et lisez la moyenne de chaque canal dans un logiciel qui montre les valeurs raw, comme RawDigger. L'histogramme de votre appareil ne convient pas : il vient du JPEG, après la balance des blancs.
3. Montez la puissance de la LED la plus faible, en général la bleue. Si elle est déjà à son maximum, baissez les deux autres et posez plus longtemps.
4. Recommencez jusqu'à ce que les trois canaux soient proches les uns des autres, juste sous l'écrêtage. Quelques pour cent d'écart ne font pas de mal, puisque l'inversion s'en charge.
5. Notez les réglages, et gardez-les pour toute la pellicule.

Si les LED s'allument une par une mais que leur puissance ne se règle pas, faites [trois prises de vue](#one-shot-or-three-under-rgb-light) et donnez à chacune son **temps de pose**, avec le même diaphragme et la même sensibilité. Ansel tient compte des temps de pose quand il fusionne les prises de vue : le bleu revient donc à son vrai niveau, mais avec la lumière qu'il a reçue.

### Diapositives : lumière blanche, ou RVB avec le bon film {#slides-white-light-or-rgb-with-the-right-film}

Ce que chaque lumière apporte :

- **Lumière blanche** : leurs couleurs telles que vous les voyez sur une table lumineuse, avec un bon profil d'appareil. C'est la façon la plus simple de les numériser.
- **Lumière RVB** : [des densités que vous pouvez retoucher](#what-rgb-light-lets-you-do-edit-the-densities), proches des colorants, ce qui aide surtout quand une diapositive a passé. Mais ses couleurs sont fausses tant que vous n'avez pas dit au logiciel de quel film il s'agit.
- **Une LED à la fois** : des couleurs aussi justes que dans une seule prise de vue corrigée, et meilleures dans les couleurs profondes et saturées, où [la correction peut échouer](#one-shot-or-three-under-rgb-light). Le logiciel doit toujours connaître le film. C'est aussi le meilleur scan à [archiver](#archive-a-measurement-of-the-film).

**Alors, laquelle ?** Prenez une lumière blanche si vous voulez leurs couleurs avec le moins d'efforts. Prenez une lumière RVB, de préférence en [trois prises de vue](#one-shot-or-three-under-rgb-light), si elles ont passé, si vous voulez travailler sur leurs colorants, ou pour [les archiver](#archive-a-measurement-of-the-film).

Sous une lumière blanche, les couleurs valent ce que vaut le profil de votre appareil. FADGI recommande de construire le profil à partir de la mire IT8 la plus proche de votre film, et prévient qu'une mire sur Ektachrome ne convient pas au Kodachrome, dont les colorants sont différents[^fadgi].

Sous des LED étroites, l'erreur sur les couleurs est prévisible, dès que l'on connaît les colorants du film et la couleur des LED. C'est ce que font les réglages _source de lumière_ (_light source_) et _film_ de _Negadoctor_. Nous les avons testés sur une mire IT8 sur Velvia 100, 264 plages de couleur, numérisée une LED à la fois. Les erreurs sont en CIEDE2000, où 1 est à peu près la plus petite différence visible :

{{< table >}}
| Correction | Erreur moyenne | 95 % des plages en dessous de |
| ---------- | -------------- | ----------------------------- |
| Aucune | 7,0 | 13,3 |
| Velvia 100 | 2,4 | 5,2 |
| Provia 100F, le mauvais film exprès | 2,8 | 5,9 |
| Meilleure matrice possible, ajustée sur la mire elle-même | 2,1 | 4,8 |
{{< /table >}}

Même le mauvais film vaut bien mieux que rien.

Les diapositives n'ont pas de masque orange, donc mettez les LED à niveau sur la lumière nue. **Ne le faites pas sur la base du film**, comme pour un négatif. Les parties les plus claires d'une diapositive peuvent avoir une légère teinte, et cette teinte [appartient à l'image](#shoot-the-film-base-at-the-center-of-the-frame) : mettez les LED à niveau dessus, et vous la retirez de toute la diapositive.

#### Ce que permet la lumière RVB : retoucher les densités {#what-rgb-light-lets-you-do-edit-the-densities}

Un scan sous des LED étroites a aussi un avantage bien à lui : il vous laisse retoucher l'image **dans les densités du film**, au plus près de ses colorants, et pas seulement dans ses couleurs.

Dans une lumière d'une seule longueur d'onde, la densité d'un colorant est proportionnelle à sa quantité (c'est la loi de Beer-Lambert). Des LED étroites s'en approchent, donc le canal rouge dit surtout combien il y a de cyan, le vert combien de magenta, et le bleu combien de jaune. Avec des filtres larges, la loi ne tient plus, et les canaux mélangent les colorants. Rudolf Gschwind, qui a travaillé sur la restauration numérique de films passés, a montré que jusqu'à la moitié de la densité lue par le canal rouge d'une caméra couleur ordinaire peut venir du colorant magenta[^gschwind].

Dans _Negadoctor_, avec le type de film (_film stock_) sur _Color slide_, diapositive couleur, cela vous donne, pour chaque couche :

- son **point blanc**, qui ajoute ou retire la même densité partout, comme un filtre de couleur posé sur la diapositive. Il retire une dominante ou une base jaunie,
- son **contraste de couche**, qui multiplie ses densités, comme si la couche contenait plus ou moins de colorant. C'est ce qu'il faut à une dominante qui change entre les hautes lumières et les ombres, là où une balance des blancs échoue.

Le meilleur usage en est les **diapositives passées**. Les colorants pâlissent à des vitesses différentes, en général en proportion de leur densité : l'image perd du contraste dans une couche plus que dans les autres, et vire souvent au rose[^chatterjee]. Le modèle de Gschwind pour ce vieillissement est précisément une multiplication et un décalage des densités, plus quelques échanges entre les couches, et il demande un scan en bandes étroites, à 450, 550 et 650 nm, pour le défaire[^gschwind].

Attention aux limites, toutefois. Même sous des LED étroites, chaque colorant absorbe un peu dans les bandes des deux autres, et ces réglages ne séparent pas cela. Un colorant entièrement disparu ne reviendra pas, car il ne reste rien à multiplier. Et nous n'avons pas encore testé cela sur une diapositive passée.

### Noir et blanc : lumière verte si vous pouvez {#black-and-white-green-light-if-you-can}

Ce que chaque lumière apporte :

- **Lumière blanche** : les bonnes densités pour les films argentiques ordinaires, puisque l'argent arrête toutes les couleurs à peu près également.
- **Lumière RVB** : rien de plus qu'une lumière blanche pour les films argentiques ordinaires. Les films chromogènes et les négatifs teintés, décrits plus bas, s'en trouvent mieux, si vous gardez les trois canaux.
- **Une LED à la fois** : pour les films argentiques ordinaires, la LED verte seule, comme en **6b)**, suffit, en une prise de vue. C'est aussi la plus nette, comme expliqué plus bas.

L'argent n'a pas de couleur, ou à peine : sur notre gamme de gris, le canal rouge lisait 3 à 4 % de densité de plus que le vert, sans doute à cause de l'argent lui-même, et c'est tout.

Mais si vous avez une lumière RVB, **allumez la LED verte seule**. Les trois canaux vous diraient de toute façon la même chose, et une seule couleur a des avantages pour la netteté :

- **Pas d'aberration chromatique.** Un objectif ne met pas toutes les couleurs au point au même endroit, ni tout à fait à la même taille. Avec une seule bande étroite, il n'y a qu'une image à mettre au point, et rien à réaligner.
- **Le plus de photosites.** La moitié de ceux d'un capteur ordinaire (Bayer) sont verts, contre un quart pour le rouge et un quart pour le bleu. La LED verte seule vous donne donc la grille la plus fine des trois.
- **Moins de diffraction que dans le rouge.** Le flou de diffraction grandit avec la longueur d'onde : au même diaphragme, il est environ 20 % plus petit à 525 nm qu'à 665 nm. Le bleu ferait encore mieux, mais avec moitié moins de photosites.
- **Rien à démêler, rien à équilibrer.** Les autres LED sont éteintes, donc elles ne peuvent pas fuir dans les photosites verts. Une seule prise de vue suffit, sans étalonnage, et avec un seul canal à exposer.

Le fichier raw paraît tout vert, c'est normal. Exposez pour le canal vert, juste sous l'écrêtage sur le film clair, et n'utilisez que ce canal : les photosites rouges et bleus voient aussi un peu de la LED verte (11 % et 31 % sur notre Z6), et ils apporteraient surtout du bruit. L'article sur [la méthode d'Alain Oguse](../film-scan/index.md) donne les réglages qui gardent les trois canaux séparés dans Ansel, du dématriçage à la conversion en noir et blanc. Nous n'avons pas mesuré sur notre propre installation combien de netteté cela apporte.

Avec un **appareil monochrome**, tous les photosites voient le vert, donc leur nombre ne compte plus. FADGI rapporte qu'une lumière bleue étroite augmente alors la résolution, et prévient qu'elle fait l'inverse sur un capteur à filtres de couleur[^fadgi].

#### Lumière diffuse ou dirigée

Ce qui compte davantage pour les densités, c'est que la lumière soit **diffuse ou dirigée**. Les grains d'argent dispersent la lumière. Sous une lumière dirigée, celle qu'ils dispersent manque l'objectif, donc les zones denses paraissent plus denses et le négatif gagne en contraste. C'est l'_effet Callier_[^callier], et c'est pourquoi le même négatif se tirait plus dur dans un agrandisseur à condenseur que sous une tête diffusante. Les colorants d'un film couleur moderne dispersent beaucoup moins la lumière, donc cela ne les concerne guère.

Aucune des deux n'est mauvaise. Une lumière diffuse cache les rayures et correspond à la façon dont on mesure les densités, une lumière ponctuelle donne le grain le plus net. Mais n'en changez pas au milieu d'une pellicule.

#### Les films qui ne sont pas faits que d'argent {#films-that-are-not-made-of-silver-alone}

Deux sortes de films noir et blanc ne suivent pas ces règles, parce que leur image n'est pas faite que d'argent :

- **Les films chromogènes**, comme l'Ilford XP2 Super, se développent comme des négatifs couleur. Leur image est faite de colorants, et Ilford dit que son contraste, contrairement à celui de l'argent, « n'est pratiquement pas affecté par le système d'éclairage de l'agrandisseur »[^xp2]. L'effet Callier n'est donc pas un souci, mais le vieillissement en est un, comme pour tout colorant.
- **Les négatifs développés dans un révélateur teintant**, comme le pyrogallol, portent une teinte jaune ou brune par-dessus l'argent, qui arrête plus de bleu que de vert. Sur une gamme de gris développée au pyrogallol, les mesures de Bob Herbst placent la densité dans le bleu environ 0,25 D au-dessus de celle dans le vert[^herbst]. Ici, la couleur de la lumière change le contraste que vous obtenez. Gardez les trois canaux, et comparez-les avant de choisir celui à partir duquel tirer.

La base de ces deux sortes de films est souvent teintée. Sous une lumière RVB, [mettez les trois canaux à niveau dessus](#under-rgb-light-level-the-three-channels-on-the-film-base), comme pour un négatif couleur.

## Installer le matériel

Quels que soient le film et la lumière, l'installation se ramène à quatre choses.

### Combattre d'abord la lumière parasite

La lumière atteint votre capteur de deux façons : à travers l'objectif, comme prévu, ou après avoir rebondi entre les lentilles, les parois de l'appareil et les parties brillantes de votre installation. La seconde s'appelle la _lumière parasite_ (_veiling glare_). Elle vient des parties les plus claires du cadre, se répand partout, et limite l'étendue des tons qu'un appareil peut enregistrer, quel que soit son capteur[^talvala].

Un porte-film est un des pires cas : une image dense entourée d'une lumière nue. Avec un négatif couleur, c'est pire encore : à cause de la base orange, la lumière nue autour de l'image est environ 9 fois plus claire, dans le canal bleu, que ce qu'il y a de plus clair dans l'image.

Nous avons mesuré ce que cela coûte sur la Stouffer T2115[^stouffer], une bande de 21 gris. D'abord avec ses bords et ses numéros transparents visibles, puis avec un cache autour des gris :

{{< plotly title="**11)** L'erreur sur la densité des 21 gris, sans et avec un cache autour d'eux, dans le canal vert des fichiers raw. À zéro, un gris tombe sur la ligne droite que suivent les plus clairs." class="narrow-width" src="stray-light.json" >}}

Sur le gris le plus dense, la lumière parasite représentait environ 0,1 % de la lumière du plus clair. C'est infime, et pourtant c'était presque autant que l'image elle-même. Avec le cache, elle est tombée sous 0,01 %, et les canaux vert et bleu lisaient les densités du fabricant à environ 2 % près, jusqu'à 2,9 D au-dessus du premier gris.

Le plus drôle est que nous avions d'abord accusé les caches imprimés autour du film, sans mesurer. En fait, plus de la moitié de la lumière du cadre venait des numéros et des bords transparents de la bande elle-même, juste à côté des gris denses. **La lumière qui fait le plus de mal est la plus proche.**

En pratique :

- couvrez de noir mat tout ce qui n'est pas du film : le panneau lumineux autour du porte-film, les perforations, les vues voisines,
- masquez aussi le film non exposé autour de l'image, puisque la base du film a droit à [sa propre prise de vue](#shoot-the-film-base-at-the-center-of-the-frame),
- numérisez dans une pièce sombre, avec un pare-soleil, et éteignez la lampe derrière vous. FADGI dit la même chose[^fadgi],
- prenez un objectif au traitement antireflet moderne, pour les raisons ci-dessous,
- vérifiez que votre objectif n'est pas voilé en l'éclairant par transparence avec une petite lampe.

Le traitement compte parce que chaque surface de verre au contact de l'air renvoie une partie de la lumière, dont un peu finit sur le capteur, là où elle ne devrait pas être. D'après Zeiss, le verre nu réfléchit 4 à 10 % de la lumière, selon son type. Un traitement monocouche ramène cela à environ 1 %, et sept couches ou plus à 0,1 ou 0,2 % sur la plus grande partie du spectre visible[^zeiss]. Réfléchissez donc à deux fois avant de numériser avec un vieil objectif d'agrandisseur ou macro : il peut être très piqué, et pourtant non traité, ou traité avec une seule couche. Cherchez « multicouche » (_multicoated_) dans ses caractéristiques.

Cela ne remplace pas le cache. Le capteur lui-même réfléchit environ 5 % de la lumière qu'il reçoit[^zeiss], et aucun traitement d'objectif n'empêche la lumière de rebondir sur un porte-film brillant. Nous n'avons pas comparé un objectif traité et un non traité sur notre gamme de gris, donc je ne peux pas vous dire combien de centièmes de densité vous gagneriez.

Sur un négatif, oublier tout cela grise vos nuages et vos robes de mariée. Sur une diapositive, cela grise les noirs : sur notre mire IT8, le gris le plus dense, à 3,3 D, ne se lisait encore qu'à 2,7 ou 2,8 D. Il n'y a pas de cache parfait quand les plages claires sont dans l'image.

<mark style="background-color: #ff00ff; color: #000">[image 2 à fournir : la gamme de gris sans cache puis avec cache, et pour les deux la courbe de la densité lue en fonction de la densité du fabricant]</mark>

### Éclairer uniformément {#light-it-evenly}

Un coin qui reçoit moins de lumière se lit comme un coin plus dense. Entre la chute de lumière de notre panneau et le vignetage de l'objectif, nous perdions jusqu'à 0,05 D au milieu de la gamme de gris. Cela paraît peu, mais c'est un sixième de diaphragme sur le film, multiplié par le contraste du papier.

- Si la poussière ou la texture du panneau se voit dans le scan, éloignez un peu le film du panneau, pour qu'elles sortent de la zone de netteté.
- Utilisez le centre du panneau, et choisissez-en un beaucoup plus grand que votre film.
- Fermez un peu le diaphragme, ce qui réduit le vignetage.

### Corriger le reste avec un champ plat {#correct-the-rest-with-a-flat-field}

Même avec un bon panneau, il reste une chute de lumière, et le vignetage de l'objectif. Pour retirer les deux, photographiez la lumière nue, sans aucun film, et divisez vos scans par cette image. C'est la correction par _champ plat_ (_flat field_). Elle s'occupe aussi d'un panneau dont la couleur change d'un côté à l'autre.

Dans Ansel, c'est le module _raw flat field_ qui le fait :

1. Photographiez la lumière nue en raw, avec tout comme dans vos scans : même appareil, même objectif, même diaphragme, même distance et même mise au point, même lumière, mêmes puissances de LED. Seul le temps de pose peut être différent : raccourcissez-le si la lumière nue écrête.
2. Dans _raw flat field_, choisissez cette image comme référence.
3. Copiez le module sur toute la pellicule, et sur l'image de la base du film aussi.

Le centre de l'image est laissé tel quel, et le reste est ramené à son niveau. Le module floute la référence, pour que sa poussière et son bruit ne finissent pas dans vos images.

Si vous [fusionnez trois prises de vue](#one-shot-or-three-under-rgb-light), faites de même avec la lumière nue : une prise de vue par LED, fusionnées de la même façon. Le fichier fusionné est votre référence, et chaque canal est corrigé par la prise de vue de sa propre LED.

Ce n'est pas une raison pour négliger la lumière : un coin qui en a reçu moins est ramené au bon niveau, mais garde son bruit.

### Régler l'appareil photo

**Photographiez en raw, à la sensibilité la plus basse, en mode manuel, et exposez autant que possible sans écrêter aucun canal.** Sur un négatif, rien ne devrait être plus clair que le film non exposé, donc réglez l'exposition sur [l'image de la base du film](#shoot-the-film-base-at-the-center-of-the-frame) : juste sous l'écrêtage, sur l'histogramme raw et non sur celui du JPEG. Sur une diapositive, réglez-la sur la lumière nue, sans aucun film : c'est le zéro de ses densités, donc elle ne doit pas écrêter non plus.

Ce que vous gagnez, c'est de la lumière : plus de photons, donc moins de bruit par rapport au signal[^martinec]. Et les parties denses du film sont celles où la lumière est rare. À 2 D au-dessus de la base, il en reste 1 %.

**Gardez les mêmes réglages pour toute la pellicule** : exposition, diaphragme, puissance des LED, balance des blancs. La base du film est alors la même dans chaque vue, et vous la réglez une seule fois.

**Prenez un objectif macro fait pour les sujets plats.** Les objectifs généralistes ne conviennent pas à une mise au point aussi proche. FADGI demande un champ plan et que toutes les couleurs soient nettes dans le même plan, et place le meilleur diaphragme « un à deux diaphragmes sous l'ouverture maximale », à trouver par des essais[^fadgi]. Ne fermez pas beaucoup plus. À 1:1, votre objectif laisse entrer la lumière d'une ouverture plus petite de deux diaphragmes que celle qui est gravée dessus : f/8 se comporte comme f/16, et la diffraction adoucit le grain.

**Mettez le film bien à plat et l'appareil parallèle à lui.** Un petit miroir posé à la place du film aide : l'appareil est parallèle quand l'objectif se voit lui-même au centre du cadre. Passez-vous de verre si le film le permet, car le verre apporte de la poussière et des anneaux de Newton. S'il vous en faut un, FADGI recommande un verre antireflet plutôt que l'ancien verre anti-Newton[^fadgi].

**Évitez les vibrations**, avec l'obturateur électronique ou un déclenchement retardé.

## Faire les prises de vue

### Une prise de vue ou trois, sous une lumière RVB {#one-shot-or-three-under-rgb-light}

Si vous allumez les trois LED à la fois, chacune [fuit dans les canaux des autres](#rgb-light-the-three-leds-together), et les couches se mélangent à nouveau, cette fois dans l'appareil.

Il y a deux façons d'en sortir, et Ansel a les deux, dans le menu _Fichier_ de la table lumineuse :

- **Trois prises de vue**, une par LED. _Blend or merge images…_ (fondre ou fusionner des images), avec _RGB trichrome_, prend de chacune les photosites de sa propre couleur et écrit un seul fichier raw. Il ne reste rien à démêler. L'appareil et le film ne doivent pas bouger entre les prises de vue.
- **Une prise de vue**, avec une correction. Photographiez la lumière nue trois fois, une LED à la fois, et _Apply RGB LED correction…_ (appliquer la correction des LED RVB) mesurera la fuite et la défera sur vos scans.

Sur la même mire IT8, avec la correction Velvia 100 :

{{< table >}}
| Scan | Erreur moyenne (CIEDE2000) |
| ---- | -------------------------- |
| Une prise de vue, telle quelle | 6,9 |
| Une prise de vue, corrigée | 2,6 |
| Trois prises de vue | 2,4 |
{{< /table >}}

En moyenne, la prise de vue unique corrigée vaut l'autre méthode. Elle échoue sur les couleurs très denses et saturées. Sur trois magentas profonds de la mire, la fuite était plus grande que ce qui restait du vert, et la correction n'avait rien avec quoi travailler : leur erreur atteignait 20 à 26. Faites donc une prise de vue pour une pellicule de photos de famille, et trois pour une diapositive aux couleurs profondes que vous voulez garder.

{{< warning >}}
Faites l'étalonnage avec les **mêmes puissances de LED** que pour le film. La fuite en dépend. Seul le temps de pose peut être différent : des LED mises à niveau sur la base du film écrêteront sans doute sur la lumière nue, et Ansel refuse les images d'étalonnage surexposées, donc raccourcissez-le.
{{< /warning >}}

### Photographier la base du film, au centre du cadre {#shoot-the-film-base-at-the-center-of-the-frame}

Pour inverser un négatif, il vous faut une image de sa base. Pas une bande sur le côté d'une vue : une prise de vue à elle, une par pellicule, avec le **film non exposé au centre du cadre**. Toutes les densités de la pellicule se comptent à partir d'elle.

L'endroit compte parce que [la lumière n'est jamais tout à fait uniforme](#light-it-evenly). Dans un coin, la base reçoit moins de lumière, donc elle paraît plus dense qu'elle ne l'est. Si vous la mesurez là sans champ plat, toutes les densités de la pellicule sortent trop faibles, même celles du centre de vos images. Un coin plus sombre d'un tiers de diaphragme suffit à les décaler de 0,10 D, alors que Cineon place une carte noire à seulement 0,17 D au-dessus de la base. Même avec un champ plat, le centre est l'endroit le plus sûr.

1. Prenez un morceau de film non exposé de la même pellicule, développé avec elle.
2. Placez-le au centre du cadre et masquez tout le reste. Si vous n'avez que l'espace entre deux vues, centrez celui-ci.
3. Photographiez-le avec les réglages que vous utilisez pour les images : même lumière, même exposition, même diaphragme, même distance.
4. Dans _Negadoctor_, choisissez la _couleur du film_ sur une petite zone au centre de cette image, puis copiez-la sur la pellicule.

Pour une diapositive, photographiez la source de lumière nue, pas la base du film. La teinte de sa base [appartient à l'image](#slides-white-light-or-rgb-with-the-right-film). Choisissez aussi la lumière nue au centre, puisque les coins reçoivent moins de lumière. L'image faite pour le champ plat convient, si elle a la même exposition que vos scans.

### Archiver une mesure du film {#archive-a-measurement-of-the-film}

Cela vaut pour **les négatifs couleur comme pour les diapositives**. Un scan sous une lumière blanche garde l'aspect du film, à travers les filtres d'un appareil donné. Un scan sous des LED étroites garde une mesure du film lui-même, proche de la quantité de chaque colorant. Les colorants des films couleur, négatifs compris, ne sont pas stables : Gschwind compte leur durée de vie en années ou en décennies[^gschwind]. Le film continuera de pâlir, mais pas la mesure, et vous pourrez toujours repartir d'elle plus tard, avec de meilleurs outils.

Avec les négatifs couleur, le scan qui convient au tirage est aussi celui à garder. Avec les diapositives, il faut choisir entre l'aspect et la mesure.

Les **films noir et blanc** sont plus simples. Un canal suffit, sous la LED verte seule ou une lumière blanche. L'argent survit aux colorants, mais il s'oxyde et change de couleur avec le temps[^gschwind]. Traitez toutefois comme des films couleur [les films chromogènes et les négatifs teintés](#films-that-are-not-made-of-silver-alone).

Pour une telle archive, l'image seule ne suffit pas. Gardez avec elle :

- les **fichiers raw**, qui contiennent les transmissions, et pas seulement l'image inversée : une fois un négatif tiré, la courbe du papier a écrasé une partie de ses densités,
- les **références**, sans lesquelles personne ne peut transformer ces transmissions en densités : une image de la lumière nue, et pour un négatif une image du film non exposé aussi, avec les mêmes puissances de LED,
- une **note** avec le nom du film, la lumière et les pics de ses LED. Le scan mesure le film à trois longueurs d'onde, et non sur tout le spectre des colorants : celui qui ouvrira les fichiers plus tard doit savoir lesquelles. Pour l'argent, notez si la lumière était diffuse ou dirigée, puisque cela change les densités que vous lisez.

### Avec un scanner de film {#with-a-film-scanner}

Un scanner de film peut remplacer l'appareil photo, à condition que le scan soit un positif brut : le film tel quel, ni inversé ni corrigé.

**Le plus sûr est le mode raw**, si votre logiciel en a un. Le fichier garde alors ce que le scanner a mesuré, sans inversion, sans correction et sans courbe pour l'écran :

- **Dans VueScan**, choisissez les options _Professional_. Dans l'onglet _Output_, réglez _Raw file_ sur _TIFF_ et _Raw file type_ sur _48 bit RGB_. Laissez _Raw output with_ sur _Scan_, et _Raw save film_ et _Raw DNG format_ désactivés[^vuescan].
- **Dans SilverFast**, choisissez le format raw _HDR_ de 48 bits, et non _HDRi_, qui ajoute un canal infrarouge[^silverfast].

**Sans mode raw**, numérisez le négatif comme une diapositive et coupez toutes les corrections, comme les niveaux, le contraste ou la restauration des couleurs. Enregistrez en TIFF 16 bits, pas en JPEG : dans les parties denses du film, à 1,86 D au-dessus de la base, un JPEG avance par pas de 0,02 D, dix fois ceux de Cineon.

Dans tous les cas, réglez l'exposition sur le film non exposé, puis verrouillez-la pour toute la pellicule. Numérisez aussi [cette base](#shoot-the-film-base-at-the-center-of-the-frame), avec la même exposition.

Dans Ansel, le [_profil de couleur d'entrée_](../../doc/views/darkroom/modules/input-color-profile.md) dépend ensuite du fichier :

- **Un fichier du mode raw** paraît très sombre, et c'est normal : ses nombres sont proportionnels à la lumière. Choisissez _RVB Rec2020 linéaire_. C'est aussi le profil de travail d'Ansel, donc les trois canaux arrivent à _Negadoctor_ sans être mélangés. Sans ce réglage, Ansel prend un fichier sans profil pour du sRGB, et les densités sortent environ deux fois trop grandes.
- **Un TIFF ordinaire** porte en général son profil : le menu affiche _profil ICC intégré_, et il n'y a rien à changer. Pour une diapositive, préférez ce fichier-là, car ses couleurs ont besoin du profil.

Dans la liste qui suit, passez l'étape _raw flat field_ : une image de scanner n'en a en principe pas besoin, car le scanner s'étalonne déjà sur sa propre lumière.

Nous n'avons mesuré aucun scanner de film. Ces conseils viennent de la documentation des deux logiciels et de la façon dont Ansel lit les fichiers.

## Avant d'inverser, dans Ansel

- Activez _raw flat field_, avec [votre image de la lumière nue](#correct-the-rest-with-a-flat-field) comme référence.
- Dans le module [_exposition_](../../doc/views/darkroom/modules/exposure.md), mettez la _correction du niveau du noir_ à 0. Sa valeur par défaut pour les fichiers raw, -0,0002, est prévue pour les photos numériques et paraît inoffensive. Sur notre gamme de gris, elle coûtait jusqu'à 0,12 D sur le gris le plus dense, pour la raison vue plus haut : elle s'ajoute.
- Désactivez tous les autres modules qui changent les tons ou les couleurs de l'aperçu, qu'Ansel les ait activés de lui-même ou qu'un préréglage l'ait fait. [_Filmique_](../../doc/views/darkroom/modules/filmic.md) et tout autre mappage tonal : le module avec lequel vous inversez doit voir la lumière du film, pas une image de celle-ci. [_Reconstruire hautes lumières_](../../doc/views/darkroom/modules/highlight-reconstruction.md) : il est inutile ici, puisque rien sur le film ne devrait être écrêté, et qu'aucune lumière nue ne devrait apparaître dans l'image. [_Calibration des couleurs_](../../doc/views/darkroom/modules/color-calibration.md) : il adapte les couleurs à la lumière d'une photo numérique, et teinterait votre tirage. Vous pouvez garder [_correction des objectifs_](../../doc/views/darkroom/modules/lens-correction.md), mais réglez son _vignetage_ sur _no correction_ (aucune correction) : le champ plat s'en occupe déjà. Vous pourrez réactiver vos modules créatifs une fois l'image inversée.
- Sous une lumière blanche, laissez le [_profil de couleur d'entrée_](../../doc/views/darkroom/modules/input-color-profile.md) sur la matrice de votre appareil. Les fichiers fusionnés à partir de trois prises de vue portent le leur, et n'ont besoin de rien. La correction des LED a besoin d'un profil fait d'une matrice, et refuse les autres.
- Utilisez les mêmes réglages sur toute la pellicule, puis passez à [_Negadoctor_](../../doc/views/darkroom/modules/negadoctor.md), en commençant par [la base du film](#shoot-the-film-base-at-the-center-of-the-frame).

## En pratique : votre film du début à la fin {#in-practice-your-film-from-start-to-finish}

Voici tout le chemin d'un coup d'œil. L'étape 0, le scan, est tout ce qui précède. Les autres se font dans _Negadoctor_, et [l'article sur sa nouvelle version](../../news/negadoctor-v2/index.md) explique ce que fait chaque réglage.

```mermaid
---
title: "12) Étapes du scan au tirage"
---
%%{init: {"themeCSS": ".flowchartTitleText { font-weight: bold; } .cluster-label { translate: -130px 0; } .spacer rect { x: -0.5px; width: 1px; fill: #666; stroke: none; }"}}%%
flowchart TD
    scan["Étape 0 : scanner<br/>la pellicule et sa base,<br/>ou la lumière nue<br/>pour les diapositives"]
    scan -->|Négatif couleur| cn1
    scan -->|Négatif noir et blanc| bw1
    scan -->|Diapositive couleur| sl1

    subgraph film["Étape 1 : le film, une fois"]
        cn1["Couleur du film"] --> cn2["Étalonnage des couches,<br/>avec une charte de gris"]
        bw1["Couleur du film"] --- bw2[" "]:::spacer
        sl1["Couleur de la lumière nue"] --> sl2["Source de lumière et film,<br/>si la lumière est RVB"]
    end

    cn2 -->|Copier sur la pellicule| cn3
    bw2 -->|Copier sur la pellicule| bw3
    sl2 -->|Copier sur la pellicule| sl3

    subgraph frame["Étape 2 : la vue"]
        cn3["Balance des blancs"] --> cn4["Point noir"]
        bw3["Point noir"]
        sl3["Point blanc"]
    end

    cn4 --> cn5
    bw3 --> bw5
    sl3 --> sl5

    subgraph print["Étape 3 : le tirage"]
        cn5["Profil du papier,<br/>puis papier"] --> tune
        bw5["Papier Multigrade,<br/>ou aucun"] --> tune
        sl5["Cibachrome,<br/>ou aucun"] --> tune
        tune["Réglage automatique<br/>du tirage"] --> expo["Exposition"]
        expo --> grade["Grade, ou contraste"]
    end

    grade --> hands["Étape 4 : retenir<br/>et faire monter"]
```

### Étape 1 : le film, une fois par pellicule

Ouvrez l'image de la base du film, ou celle de la lumière nue pour des diapositives. Dans l'onglet _film_, commencez par le type de film (_film stock_), car il décide des réglages que vous aurez. Utilisez ensuite la pipette [**au centre du scan**](#shoot-the-film-base-at-the-center-of-the-frame) :

- **Négatif couleur** : choisissez la _couleur du film_ sur le film non exposé. Cela règle le _D min_, le zéro à partir duquel se comptent toutes les densités de la pellicule.
- **Négatif noir et blanc** : pareil, avec un seul _D min_ au lieu de trois.
- **Diapositive couleur, sans inversion** : choisissez la couleur de la lumière nue (_color of the bare light_) sur la source de lumière, jamais sur la base du film. Si vous numérisez sous une lumière RVB, choisissez aussi la _source de lumière_, puis le _film_.

Pour un film couleur, si vous avez [photographié une charte de gris, ou deux gris,](#think-of-it-when-you-shoot-the-film) sur la pellicule, copiez ces réglages sur son image, puis ouvrez-y l'étalonnage des couches (_layer calibration_) et choisissez un gris neutre foncé et un gris neutre clair. Cela mesure le contraste des trois couches et retire les dominantes croisées, celles où les ombres virent au vert pendant que les hautes lumières virent au rose. Sinon, n'y touchez pas.

Copiez ensuite ces réglages sur le reste de la pellicule. Ils ne valent que pour les vues numérisées avec les mêmes réglages que la base du film, ou que la lumière nue.

### Étape 2 : la vue

Dans _corrections_ :

- **Négatif couleur** : utilisez la pipette de la _balance des blancs_ sur quelque chose de neutre, un gris moyen plutôt qu'un noir, puis celle du _point noir_ (_black point_) sur les ombres qui doivent sortir en noir, pas sur le film non exposé.
- **Négatif noir et blanc** : passez directement au _point noir_. Il n'y a pas de couleur à équilibrer.
- **Diapositive couleur** : le _point noir_ devient un _point blanc_ (_white point_). Choisissez-le sur les blancs. N'utilisez la _balance des blancs_ que s'il y a une dominante à retirer, puisque les couleurs d'une diapositive sont déjà celles de l'image.

La pipette n'est qu'un point de départ. Si les ombres du tirage, ou les blancs d'une diapositive, ne vous conviennent pas, déplacez le curseur du _point noir_, ou du _point blanc_. Il ne déplace que le niveau, donc votre balance des blancs reste.

### Étape 3 : le tirage

Dans _impression_, commencez par le papier :

- **Négatif couleur** : choisissez le _profil du papier_ (_paper profile_), puis le _papier_ (_paper_).
- **Négatif noir et blanc** : dans _tirer sur_ (_print on_), choisissez un papier Multigrade, dont le _grade_ (_paper grade_) règle le filtre, ou gardez _None_ pour tirer sans papier.
- **Diapositive couleur** : dans _tirer sur_, gardez _None (the slide itself)_ pour la voir comme sur une table lumineuse, ou choisissez un Cibachrome, le papier des diapositives. Le grade s'appelle _contraste_.

Utilisez ensuite [la baguette](../../news/negadoctor-v2/index.md#la-baguette), le _réglage automatique du tirage_ (_Auto tune print_), sur une haute lumière détaillée. C'est votre tirage de travail. Maintenant, regardez-le, et ajustez l'exposition, puis le grade, c'est-à-dire le contraste, à votre goût. Si vous changez de papier, reprenez la baguette.

### Étape 4 : les mains

[Retenez et faites monter](../../news/negadoctor-v2/index.md#retenir-et-faire-monter) ce qui en a besoin. C'est fini.

<mark style="background-color: #ff00ff; color: #000">[image 3 à fournir : la même photo après chacune des étapes 1, 2, 3 et 4 (galerie sur 2 colonnes)]</mark>

## Y penser dès la prise de vue {#think-of-it-when-you-shoot-the-film}

Deux habitudes aident beaucoup, et elles se prennent bien avant le scan :

- **Photographiez une charte de gris une fois par pellicule**, éclairée par une seule lumière. Elle n'a pas besoin d'être celle pour laquelle le film est fait, ni celle de toutes vos images. Les trois couches d'un film couleur n'ont pas le même contraste, et cela permet à _Negadoctor_ de le mesurer. Choisissez deux gris bien écartés, mais ni le noir ni le blanc : sur une charte photographiée sur Portra 400, le noir était faux de 0,9 EV au pire quand nous choisissions le blanc, et de 0,26 EV au plus avec deux gris pris à l'intérieur de la gamme. Vous n'avez toutefois pas besoin d'une charte entière : un gris foncé et un gris clair suffisent, dans la même lumière, tant que leur teinte ne change pas de l'un à l'autre. _Negadoctor_ ne regarde que ce qui les sépare, donc une teinte qu'ils partagent s'annule, mais une différence de teinte passerait pour une différence entre les couches. C'est pourquoi une même surface neutre, en partie au soleil et en partie à l'ombre, ne fonctionne pas : l'ombre reçoit sa lumière d'ailleurs, du ciel bleu par exemple, donc sa teinte est différente.
- **Gardez du film non exposé pour la base.** Le plus simple est de sacrifier une vue, prise avec le bouchon sur l'objectif : elle est assez grande pour remplir le centre du scan. Sinon, ne coupez pas la fin de la pellicule ni l'espace entre les vues. Attention à l'amorce : la partie qui a vu le jour quand vous avez chargé l'appareil est noire, pas claire.

## Tester votre propre installation {#test-your-own-setup}

Vous n'êtes pas obligé de nous croire. Une gamme de gris vous dira ce que vaut votre propre chaîne.

1. Procurez-vous-en une aux densités connues. La T2115 a 21 gris espacés de 0,15 D, jusqu'à environ 3 D[^stouffer]. Celles qui sont étalonnées sont plus chères et plus précises.
2. Numérisez-la comme vous numérisez votre film, avec un cache le long de ses bords.
3. Photographiez la lumière nue avec les mêmes réglages, et servez-vous-en comme [champ plat](#correct-the-rest-with-a-flat-field).
4. Dans un export linéaire, mesurez la moyenne du centre de chaque gris.
5. Prenez `-log10` du résultat, soustrayez la valeur du premier gris, et comparez aux densités de la bande.

Si les points suivent une ligne droite, puis plient vers des densités plus faibles à la fin, vous avez de la lumière parasite, ou un niveau du noir faux. Si la pente est fausse dès le début, quelque chose dans votre chaîne n'est pas linéaire : cherchez une courbe tonale.

Mesurez loin des bords. Sur la nôtre, près des bords de la fente, les gris se lisaient jusqu'à 0,07 D plus denses qu'au centre.

Et sachez ce que ce test ne dit pas. Une gamme de gris en argent est grise : elle vous dit que chaque canal mesure correctement la lumière, pas que vos trois canaux séparent les colorants d'un négatif.

## D'où viennent les couleurs d'un film {#where-the-colors-of-a-film-come-from}

Vous pouvez très bien numériser sans lire ceci. Ce chapitre explique comment les colorants font les couleurs, pourquoi les négatifs couleur sont orange, et ce que l'on fait contre les défauts des colorants.

### Six couleurs avec trois colorants

Dans un film couleur, les colorants agissent en retirant des couleurs à la lumière blanche. Un ou deux d'entre eux suffisent à faire les six couleurs principales :

{{< figure src="film-colors.svg" class="narrow-width" >}}<strong>13)</strong> Le film couleur de <strong>2)</strong>, avec un colorant à gauche, et deux à droite. Chaque colorant arrête sa couleur, et ce qui reste se mélange pour donner la couleur que vous voyez. Les colorants sont dessinés comme s'ils étaient parfaits, et sans le masque orange.{{< /figure >}}

Dans un négatif couleur, le masque orange change l'aspect de ces couleurs pour l'œil :

{{< figure src="film-negative-colors.svg" class="narrow-width" >}}<strong>14)</strong> Les colorants de <strong>13)</strong> dans un négatif couleur, avec la couleur de l'objet en haut. Les colorants seuls donneraient la couleur opposée : jaune pour un objet bleu, cyan pour un rouge. Mais les coupleurs restés dans les couches magenta et cyan arrêtent aussi une partie de la lumière : les jaunâtres rétrécissent la flèche bleue, et les rougeâtres la flèche verte. Ce sont eux, le masque orange, expliqué plus bas. Avec eux, le jaune devient orange, et le cyan devient vert. C'est calculé pour 1,5 D de chaque colorant, sur la base du film de <strong>2)</strong>.{{< /figure >}}

### Pourquoi les négatifs couleur sont orange {#why-color-negative-films-are-orange}

L'orange des négatifs couleur est un **masque**. Sa couleur est dans le film dès le départ, et le développement la retire là où les colorants se forment. Il est là parce qu'aucun colorant n'est parfait. Le magenta ne devrait arrêter que le vert, mais il arrête aussi un peu de bleu, et le cyan arrête aussi un peu de vert et un peu de bleu. Si on laissait faire, cela gâterait les couleurs du tirage.

On donne donc une couleur aux _coupleurs_, les substances de l'émulsion qui se transforment en colorant : jaunâtre pour ceux qui font le magenta, rougeâtre pour ceux qui font le cyan. Un coupleur perd cette couleur quand il se transforme en colorant, et la garde là où le film n'a pas été exposé. Le bleu que le colorant magenta arrête à un endroit est donc arrêté par le coupleur non utilisé à un autre, et la couche en arrête à peu près la même quantité partout, quelle que soit l'image[^kodakcolor].

Le jaunâtre et le rougeâtre ensemble font de l'orange. Les défauts des colorants sont toujours là, mais ils sont devenus plus uniformes, comme si un filtre orange était posé sur tout le film. Et un filtre uniforme est facile à retirer : un laboratoire le fait avec les filtres de son agrandisseur, et _Negadoctor_ en divisant le scan par la base du film. Les diapositives n'ont pas ce masque, bien que leurs colorants [aient les mêmes défauts](#slides-and-prints-have-the-same-defects) : elles sont faites pour être regardées directement, et un masque rendrait leurs blancs orange[^kodakguide][^pfaff].

Vous pouvez voir ce masque à l'œuvre dans les courbes que Kodak publie pour sa Vision3 500T, un film négatif couleur pour le cinéma[^v3dyes]. Dans le bleu, le colorant magenta passe même un peu sous zéro : là où il y a du magenta, le film arrête légèrement _moins_ de bleu que sa base nue, parce que le coupleur jaunâtre a disparu.

{{< plotly title=`**15)** les trois colorants de Kodak Vision3 500T, chacun ramené à 1 D à son pic et compté à partir de la base du film. Les lignes en tirets sont les colorants magenta et cyan sans leur masque, et les surfaces colorées sont ce que le masque compense. Les lignes en pointillés sont les coupleurs de ces deux colorants là où le film n'a pas reçu de lumière, comptés à partir du plastique nu. Ils arrêtent la lumière quel que soit le colorant qui les entoure, et disparaissent à mesure que se forme le leur. **16)** la base du film. Les bandes verticales sont le bleu, le vert et le rouge du Status M, plus marquées là où ils comptent le plus.` class="narrow-width" min-width="576px" src="dye-absorption.json" >}}

Les courbes en tirets et en pointillés sont estimées à partir d'autres films et papiers[^maskless] et d'un brevet de Kodak de 1947[^coupler].
- À 450 nm, 1 D de magenta consomme environ 0,13 D de coupleur jaunâtre, ou entre 0,10 et 0,24 D selon le colorant auquel nous comparons : cette fuite est corrigée.
- À 540 nm, 1 D de cyan ne consomme qu'environ 0,04 D de coupleur rougeâtre, et arrête encore 0,09 D de vert : celle-ci n'est corrigée qu'en partie. Prenez ce second résultat comme un ordre de grandeur, puisqu'il vient d'un seul colorant, et d'un ancien.

Ces deux longueurs d'onde sont les pics du bleu et du vert du _Status M_, la norme que les laboratoires utilisent pour mesurer les négatifs couleur[^iso53]. Les LED étroites ont leurs pics ailleurs, donc n'espérez pas lire les mêmes densités sous elles.

Voici ce qui se passe en trois points du film, pour chacun de ces deux coupleurs. Le point **a)** n'a pas reçu de lumière, donc tout le coupleur est encore là. Le point **c)** en a reçu beaucoup, ce qui a formé 1,5 D de colorant, et le point **b)** a la moitié de ce colorant. Plus il y a de colorant, moins il reste de coupleur, et la lumière que le colorant arrête par erreur prend sa place.

{{< plotly title=`**17)** la couche de Kodak Vision3 500T qui fait le colorant magenta, seule, dans le bleu. - **18)** celle qui fait le colorant cyan, seule, dans le vert.
- La ligne noire est tout ce que la couche arrête. En **b)** et **c)**, la ligne en pointillés répète le coupleur de **a)**, pour montrer combien il en a disparu.
- Les pourcentages sont des parts du colorant, pas la quantité de lumière reçue : avec la moitié de la lumière, ce film formerait encore presque autant de colorant.
- Les bandes verticales sont le bleu et le vert du Status M, plus marquées là où ils comptent le plus. Les densités de bleu et de vert, en haut, sont calculées sur ces bandes entières.` class="narrow-width" min-width="576px" src="couplers-by-exposure.json" >}}

- Dans le bleu, la couche qui fait le colorant magenta arrête presque la même densité sans aucun colorant ou avec beaucoup. Si le coupleur n'avait pas de couleur, le bleu passerait de 0 à environ 0,18 D. L'équilibre se perd au-delà de 470 nm, où le colorant magenta commence son vrai travail, mais cette lumière compte peu dans le bleu.

- Dans le vert, l'équilibre n'est pas tenu : le colorant cyan ajoute plus de densité que le coupleur n'en retire, donc la ligne noire monte au-dessus de la pointillée. À titre d'ordre de grandeur, le masque compense environ un quart de cette fuite.

### Les diapositives et les tirages ont les mêmes défauts {#slides-and-prints-have-the-same-defects}

Rien de cela n'est propre aux négatifs : les colorants des diapositives et des papiers couleur ne sont pas parfaits non plus. Dans les trois films pour diapositives et les cinq papiers qui ont servi à la courbe magenta en tirets de **15)**, 1 D de magenta arrête aussi environ 0,1 D de bleu, à 450 nm. Quand rien ne compense ces fuites, les couleurs d'un tirage sont plus ternes. Les bleus, les cyans et les verts sortent trop sombres, les rouges, les oranges et les jaunes trop clairs, et certaines teintes se décalent[^kodakcolor].

Sur une diapositive, les fuites comptent une fois. Sur un tirage fait d'après un négatif, elles comptent deux fois, dans le film puis dans le papier, et le masque ne compense que celles du film.

Ce masque a été fait pour le tirage[^kodakguide]. Un appareil photo, un scanner ou votre œil ne lisent pas le film aux mêmes longueurs d'onde que le papier, donc ils ne reçoivent pas tout à fait la même correction.

Les diapositives ne sont pas laissées sans aide pour autant. Leurs coupleurs n'ont pas de couleur, et sont choisis pour faire des colorants aussi purs que possible[^kodakguide]. Et leurs couches agissent les unes sur les autres : **pendant qu'une couche se développe, elle retient ses voisines**. C'est l'_effet interimage_[^interimage], déjà utilisé contre les fuites des colorants en 1952.

- **Dans une diapositive**, là où il y a beaucoup de magenta, il y a un peu moins de jaune, et cela compense une partie du bleu que le magenta arrête par erreur.
- **Dans un négatif couleur**, il peut s'ajouter au masque, avec le même résultat[^pfaff].

Tout cela est terminé une fois le film développé, donc il n'y a rien à régler pour cela dans le logiciel.

## Ce que nous ne savons pas encore {#what-we-dont-know-yet}

- Ce que la lumière RVB apporte aux négatifs couleur, en chiffres. Il faudrait le négatif d'une charte dont les densités de tirage sont connues.
- Ce que donne une tête couleur sur un vrai négatif. Tout ce que nous en disons est calculé.
- Jusqu'où l'on peut faire revenir une diapositive passée à partir de ses densités dans _Negadoctor_.
- Comment les lumières CineStill et Cute New Design se comportent sur une vraie mire. Leurs corrections pour les diapositives sont calculées à partir de leurs pics.
- Ce qui reste valable avec d'autres appareils photo.

Si vous possédez l'une de ces lumières, une gamme de gris ou une mire IT8, vos mesures sont les bienvenues.

[^kodakguide]: Eastman Kodak Company. _The Essential Reference Guide for Filmmakers_. [URL](https://www.kodak.com/content/products-brochures/Film/kodak-essential-reference-guide-for-filmmakers.pdf). La structure d'un film et ses colorants sont aux p. 29-32, le voile p. 50, le masque orange et son absence des diapositives p. 58-59, et le développement p. 141-142.

[^section]: C'est un exemple calculé à partir de densités, pas une mesure. La base du film arrête 0,13 D de rouge, 0,55 D de vert et 0,95 D de bleu sur le film couleur, comme sur le film Eastman documenté par Patterson[^patterson]. Dans chaque couleur, 0,13 D en est le plastique et le voile, et le reste est le masque orange. La source ne sépare pas le plastique du voile : nous avons supposé 0,04 D pour le plastique, à peu près ce que réfléchissent ses deux faces, et 0,09 D pour le voile, dans le colorant de chaque couche. Sur le film noir et blanc, nous avons supposé 0,20 D en tout. L'exposition ajoute ensuite 0,4 D en **b)** et 1 D en **c)**, d'argent ou de chacun des trois colorants.

[^kodakcolor]: Eastman Kodak Company. _Exploring the Color Image_, publication H-188, 1996, p. 40-42. [URL](https://www.kodak.com/content/products-brochures/Film/Exploring-the-Color-Image.pdf). Voir aussi : Hanson, W. T. Color Correction with Colored Couplers. _Journal of the Optical Society of America_, vol. 40, no. 3, 1950, p. 166. [doi:10.1364/JOSA.40.000166](https://doi.org/10.1364/JOSA.40.000166)

[^v3dyes]: Eastman Kodak Company. _KODAK VISION3 500T Color Negative Film 5219 / 7219_, fiche technique H-1-5219t, juillet 2015. [URL](https://www.kodak.com/content/products-brochures/Film/VISION3-500T-Color-Negative-Film-7219-TECHNICAL-DATA.pdf). Les courbes de la figure sont relevées sur le dessin de ce document.

[^maskless]: Kodak Ektachrome E100, relevé sur le dessin de sa fiche technique, [publication E-4000](https://imaging.kodakalaris.com/sites/default/files/files/products/e4000_ektachrome_100.pdf), août 2018. Fujifilm Provia 100F, Velvia 100 et Crystal Archive Type II, Kodak Ektacolor Edge, Endura Premier, Portra Endura et Ultra Endura, numérisés par Andrea Volpato dans [spektrafilm](https://github.com/andreavolpato/spektrafilm), sous licence CC BY-SA 4.0. Nous avons ramené le pic de chaque colorant magenta à 1 D et à la longueur d'onde de celui du négatif, puis soustrait la courbe du négatif. Les 0,13 D et la ligne magenta en tirets de la figure sont la médiane des huit résultats.

[^coupler]: Vittum, Paul W., et Arnold, Rebecca J., Eastman Kodak Company. _Photographic Color Correction Using Colored Couplers_. Brevet américain 2,428,054, 30 septembre 1947. [URL](https://patents.google.com/patent/US2428054A/en). Nous avons relevé les courbes sur les dessins. Le colorant cyan est la courbe E de la fig. 4, dont le coupleur est entièrement consommé. Son pic est à 678 nm, contre 685 nm dans le négatif, alors que ceux de nos huit films et papiers sont trop loin, entre 630 et 660 nm. Nous en avons retiré 0,18 D pour le film en dessous, puis ramené son pic à 1 D et à la longueur d'onde de celui du négatif. Avec 0,15 ou 0,21 D au lieu de 0,18, la correction à 540 nm serait de 0,06 ou 0,03 D. Le coupleur jaunâtre est la courbe A de la fig. 3. Pour séparer les coupleurs de la base du film, nous avons supposé que le plastique et le voile arrêtent 0,15 D à chaque longueur d'onde, et que le coupleur rougeâtre arrête dix fois moins de bleu que de vert, à peu près comme le colorant magenta sans son masque. S'il n'arrêtait pas du tout de bleu, la courbe jaunâtre culminerait à 0,72 D, et s'il en arrêtait trois fois plus, à 0,61 D. Dans le vert, la courbe rougeâtre ne changerait guère. Cette courbe est ce qui reste de la base du film, donc elle contient tout ce qu'il peut y avoir d'autre dedans.

[^pfaff]: Pfaff, Maurice, et Thomas, Regis, Eastman Kodak Company. _Color Image-Forming Photographic Reversal Element with Improved Interimage Effects_. Brevet américain 4,729,943, 8 mars 1988. [URL](https://patents.google.com/patent/US4729943A/en). Il explique pourquoi une diapositive ne peut pas avoir de masque, et décrit comment une couche peut retenir ses voisines.

[^interimage]: Hanson, W. T., et Horton, C. A. Subtractive Color Reproduction: Interimage Effects. _Journal of the Optical Society of America_, vol. 42, no. 9, 1952, p. 663-669. [doi:10.1364/JOSA.42.000663](https://doi.org/10.1364/JOSA.42.000663). Nous n'avons pas lu cet article, seulement ce qu'en dit un brevet de Kodak : Bent, Richard L., et Mowrey, Rowland G., Eastman Kodak Company. _Reversal Color Photographic Processes_. Brevet américain 3,658,525, 25 avril 1972. [URL](https://patents.google.com/patent/US3658525A/en). Ce brevet dit aussi qu'une couche qui a été retenue fait plus de colorant. Qu'il y ait moins de jaune là où il y a beaucoup de magenta est ce que nous en déduisons.

[^iso53]: American National Standards Institute. _Photography - Density Measurements - Part 3: Spectral Conditions_, ANSI/ISO 5-3-1995, ANSI/NAPM IT2.18-1996, table 4. [URL](https://law.resource.org/pub/us/cfr/ibr/001/aimm.it2.18.1996.pdf). L'édition actuelle est [ISO 5-3:2009](https://www.iso.org/standard/52915.html).

[^z119]: Eastman Kodak Company. _Processing Solutions and Their Effects_, premier chapitre du manuel du procédé E-6, publication Z-119. [Copie](https://125px.com/docs/unsorted/kodak/z119-1.pdf)

[^parade]: C'est calculé pour une vue imaginaire en plein soleil, pas mesuré sur un scan, avec les LED allumées une à la fois. La base est celle de l'Eastman 5245. Les densités suivent les tons de Cineon, avec les pentes que Patterson donne pour chaque couche : 0,474, 0,592 et 0,627. Le reflet est environ 8 fois plus clair qu'une feuille blanche, ce qui fait 1,8 D au-dessus de la base dans le bleu. Le bruit du boîtier est celui de la lecture du capteur, à 14,3 EV sous l'écrêtage pour le Nikon Z6 à 100 ISO, d'après le profil de bruit d'Ansel. Le bruit de la lumière elle-même s'y ajoute.

[^patterson]: Patterson, Richard. _Understanding Cineon_. First draft, Illusion Arts, octobre 2001. [Copie archivée](https://web.archive.org/web/20160919050553/http://www.digital-intermediate.co.uk/film/pdf/Cineon.pdf). Les densités de base citées sont celles de l'Eastman 5245, en Status M : 0,13 dans le rouge, 0,55 dans le vert et 0,95 dans le bleu.

[^kennel93]: Kennel, Glenn, et Snider, David. Gray-Scale Transformations of Digital Film Data for Display, Conversion, and Film Recording. _SMPTE Journal_, vol. 102, no. 12, décembre 1993, p. 1109-1119. [doi:10.5594/J01652](https://doi.org/10.5594/J01652)

[^papersens]: Les courbes du papier viennent de sa fiche technique, la publication E-4070 de Kodak, numérisée par Andrea Volpato dans [spektrafilm](https://github.com/andreavolpato/spektrafilm), sous licence CC BY-SA 4.0.

[^colorhead]: C'est calculé, pas mesuré. Nous avons pris une ampoule halogène à 3400 K derrière un verre Schott KG3, qui protège le film de la chaleur et prend aussi une partie du rouge profond. Les courbes des filtres, ceux d'une tête Durst, et le réglage de **4b)**, pour un Kodak Portra 400 tiré sur Kodak Endura Premier, viennent de [spektrafilm](https://github.com/andreavolpato/spektrafilm), d'Andrea Volpato. Derrière la base du film, ce réglage donne aux trois couches du papier la même exposition à 20 % près. Sans les filtres, la couche rouge en recevrait trois fois moins que la verte. La base du film est celle de Kodak Vision3 500T, et la sensibilité du Z6 est celle de **8)**. Sans les filtres, son canal bleu serait 2,6 fois plus faible que le rouge.

[^headread]: C'est calculé, pas mesuré, avec les colorants et la base du film de Kodak Vision3 500T, et les données de **4)** et **8)**. Nous avons pris 130 comme maximum des filtres. À 170, le résultat est le même.

[^camsens]: C'est calculé pour des LED de 25 nm de large, pas mesuré sur un scan. La sensibilité de notre Nikon Z6 vient des [ssf-data](https://github.com/butcherg/ssf-data) de Glenn Butcher. Nous avons fait le même calcul pour 28 autres appareils, mesurés dans : Jiang, Jun, Liu, Dengyu, Gu, Jinwei, et Süsstrunk, Sabine. What is the space of spectral sensitivity functions for digital color cameras? _IEEE Workshop on Applications of Computer Vision_, 2013, p. 168-179. [doi:10.1109/WACV.2013.6475015](https://doi.org/10.1109/WACV.2013.6475015), [données](https://zenodo.org/records/3245883). La moitié d'entre eux enregistreraient au moins 12 fois moins de rouge à 695 nm qu'à 665 nm, et les photosites verts de la moitié d'entre eux verraient au moins 2,1 fois plus de bleu à 475 nm qu'à 455 nm, par rapport aux bleus. Les deux jeux de données sont sous licence CC BY-NC-SA 4.0, et **8)** aussi.

[^ledread]: C'est calculé, pas mesuré. Les colorants sont ceux de Kodak Vision3 500T, montrés à nouveau en **15)** avec leur masque, et les densités sont des moyennes sur la bande entière de chaque LED. La courbe magenta passe un peu sous zéro à cause du [masque orange](#why-color-negative-films-are-orange). Sous la tête couleur de **4b)**, le papier de **7)** lirait 0,77 D de jaune, 0,82 D de magenta et 0,89 D de cyan, et sa plus forte fuite, celle du jaune dans le vert là aussi, serait de 0,14 D. Sa couche rouge est 18 fois moins sensible que la verte, et 37 fois moins que la bleue, mais cette tête donne beaucoup plus de rouge que de bleu. Les chiffres des LED valent quand elles sont allumées une à la fois. Quand elles sont allumées ensemble, votre appareil [ajoute ses propres fuites](#one-shot-or-three-under-rgb-light).

[^talvala]: Talvala, Eino-Ville, Adams, Andrew, Horowitz, Mark, et Levoy, Marc. Veiling glare in high dynamic range imaging. _ACM Transactions on Graphics_, vol. 26, no. 3, 2007, article 37. [doi:10.1145/1276377.1276424](https://doi.org/10.1145/1276377.1276424). Voir aussi : McCann, John J., et Rizzi, Alessandro. Camera and visual veiling glare in HDR images. _Journal of the Society for Information Display_, vol. 15, no. 9, 2007, p. 721-730. [doi:10.1889/1.2785205](https://doi.org/10.1889/1.2785205)

[^zeiss]: Blahnik, Vladan, et Voelker, Benjamin. _About the reduction of reflections for camera lenses. How T\*-coating made glass invisible_. Carl Zeiss AG, mars 2016. [URL](https://lenspire.zeiss.com/photo/app/uploads/2022/02/technical-article-about-the-reduction-of-reflections-for-camera-lenses.pdf). Zeiss vend des objectifs traités, mais la réflectance du verre nu ne dépend que de son indice de réfraction.

[^stouffer]: Stouffer Industries, _Transmission Step Wedges_. [URL](https://www.stouffer.net/TransPage.htm). La nôtre va de 0,07 à 2,98 D, d'après les mesures du fabricant.

[^fadgi]: Federal Agencies Digital Guidelines Initiative. _Technical Guidelines for Digitizing Cultural Heritage Materials_, 3e édition, mai 2023. [URL](https://www.digitizationguidelines.gov/guidelines/digitize-technical.html). La table lumineuse à 5000 K est dans la section 2.6.2, la lumière parasite en 2.6.5, l'éclairage en 2.6.6, et les diapositives et négatifs dans le chapitre 3.

[^cielights]: Commission internationale de l'éclairage (CIE). Données des illuminants normalisés [D65](https://doi.org/10.25039/CIE.DS.hjfjmt59), [D50](https://doi.org/10.25039/CIE.DS.etgmuqt5) et [A](https://doi.org/10.25039/CIE.DS.8jsxjrsn), le dernier étant l'ampoule, et des [lampes LED typiques](https://doi.org/10.25039/CIE.DS.vgssnyfg) LED-V2 et LED-B5, sous licence CC BY-SA 4.0. Les températures de couleur et les IRC viennent de la publication CIE 015:2018, table 15, et nous les avons recalculés à partir des données. D65 et D50 sont des modèles : une vraie lampe ne fait que s'en approcher.

[^ledbands]: Ce sont des courbes en cloche calculées aux pics du tableau, pas des mesures. Les fabricants de **a)**, **c)** et **d)** ne disent pas quelle est la largeur de leurs bandes, donc nous avons supposé 25 nm à mi-hauteur. Le concepteur de **a)** ne donne qu'une fourchette pour les LED vertes de ce genre, 15 à 30 nm[^scanlight]. Pour **b)**, nous avons lu 25 nm pour le rouge, et 27 nm pour le vert et le bleu, sur le relevé cité dans le tableau. Les vraies bandes traînent un peu plus loin sur les côtés : sur ce relevé, il reste 4 % du pic bleu à 510 nm, entre le bleu et le vert.

[^gschwind]: Gschwind, Rudolf. Restoration of Movie Films by Digital Image Processing. Dans _Preserve Then Show_, Danish Film Institute, 2002, p. 168-178. [URL](https://www.dfi.dk/files/docs/2018-01/RudolfGschwind.pdf)

[^chatterjee]: Chatterjee, Sreya, Trumpy, Giorgio, et Ruedel, Ulrich. Digital Unfading of Chromogenic Film Informed by Its Spectral Densities. _Heritage_, vol. 6, no. 4, 2023, p. 3418-3428. [doi:10.3390/heritage6040181](https://doi.org/10.3390/heritage6040181)

[^scanlight]: Whittaker, Jack. _A Better Light Source For Scanning Color Negative Film_. 2024, mis à jour en 2026. [URL](https://jackw01.github.io/scanlight/). Sur le choix de la lumière d'après les colorants du film, voir aussi : Trumpy, Giorgio, et Flueckiger, Barbara. Light source criteria for digitizing color films. _Colour and Visual Computing Symposium_, IEEE, 2015. [doi:10.1109/CVCS.2015.7274894](https://doi.org/10.1109/CVCS.2015.7274894)

[^callier]: Chavel, Pierre, et Lowenthal, Serge. Noise and coherence in optical image processing. I. The Callier effect and its influence on image contrast. _Journal of the Optical Society of America_, vol. 68, no. 5, 1978, p. 559. [doi:10.1364/JOSA.68.000559](https://doi.org/10.1364/JOSA.68.000559). Les densités se mesurent avec la géométrie diffuse de la norme ISO 5-2:2009.

[^xp2]: Ilford Photo, _XP2 Super, Technical Information_. [URL](https://www.freestylephoto.com/pdf/product_pdfs/ilford/Ilford_XP2.pdf)

[^herbst]: Herbst, Bob. _A Densitometer for Reading Pyro Negatives_. Unblinking Eye. [URL](https://unblinkingeye.com/Articles/Densi/densi.html). Il donne la teinte en diaphragmes, par rapport à une lecture dans l'ultraviolet : 2/3 de diaphragme de plus que dans le canal bleu, 1,5 diaphragme de plus que dans le vert. Les 0,25 D sont la différence entre les deux.

[^vuescan]: Hamrick Software. _VueScan Manual_, page [_Output Tab_](https://www.hamrick.com/vuescan/html/vuesc33.htm). Les fichiers raw de 16 bits par canal y sont linéaires, ceux de 8 bits non. Pour l'exposition, voir [_How and Why to Lock Exposure when Scanning Film_](https://www.hamrick.com/vuescan/html/vuesc16.htm).

[^silverfast]: LaserSoft Imaging. _SilverFast 9 - First Steps_, mars 2026, p. 15. [PDF](https://www.silverfast.com/download/docu/silverfast9firststeps_en_2026-03-05.pdf). Dans ces formats, les négatifs restent des négatifs, toutes les corrections sont désactivées, et les nombres sont linéaires.

[^martinec]: Martinec, Emil. _Noise, Dynamic Range and Bit Depth in Digital SLRs_, page 3, 2008, mis à jour en 2010. [URL](https://homes.psd.uchicago.edu/~ejmartin/pix/20d/tests/noise/noise-p3.html)
