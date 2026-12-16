window.DATAD = {
subjects: [
  {id:'mathfi', name:'Maths financières', color:'#f59e0b', ready:true},
  {id:'histecco', name:'Histoire de l’économie', color:'#0ea5e9', ready:true},
  {id:'philo', name:'Philosophie', color:'#8b5cf6', ready:true},
  {id:'sport', name:'Entraînement sportif', color:'#10b981', ready:true},
  {id:'apero', name:'Cocktails & Dardons', color:'#ec4899', ready:true},
  {id:'plages', name:'Plages & météo', color:'#06b6d4', ready:true},
  {id:'porsche', name:'Porsche', color:'#d4af37', ready:true}
],
modules: {
  apero: [
    {id:'cocktails', title:'Cocktails, avec ou sans', desc:'Grands classiques, dosage, dilution, mocktails', ic:'C', color:'#ec4899'}
  ],
  plages: [
    {id:'plagesmonde', title:'Les plus belles plages', desc:'Asie, Pacifique, Europe, Amériques : quand y aller', ic:'P', color:'#06b6d4'}
  ],
  porsche: [
    {id:'porscheworld', title:'Porsche : la légende', desc:'De la 356 à la Taycan : histoire, modèles, mythe 911', ic:'P', color:'#d4af37'}
  ],
  sport: [
    {id:'entrainement', title:'S’entraîner malin', desc:'Course à pied, marche, triathlon : zones FC, allures, enchaînements', ic:'S', color:'#10b981'}
  ],
  mathfi: [
    {id:'interets', title:'Intérêts simples et composés', desc:'Valeur acquise, capitalisation, règle de 72', ic:'%', color:'#f59e0b'},
    {id:'emprunt', title:'Emprunts et crédit', desc:'Mensualités, coût total du crédit, TAEG', ic:'E', color:'#f59e0b'},
    {id:'budget', title:'Budget, prix et inflation', desc:'TVA, HT / TTC, pouvoir d’achat, épargne', ic:'B', color:'#f59e0b'}
  ],
  histecco: [
    {id:'industries', title:'Les révolutions industrielles', desc:'Vapeur, électricité, pétrole, numérique', ic:'I', color:'#0ea5e9'},
    {id:'crises', title:'Les grandes crises', desc:'De 1929 aux subprimes, New Deal', ic:'C', color:'#0ea5e9'},
    {id:'monnaies', title:'Histoire de la monnaie', desc:'Du troc à l’euro : étalon-or, Bretton Woods', ic:'M', color:'#0ea5e9'},
    {id:'rgpd', title:'RGPD et données perso', desc:'Consentement, droits, CNIL, sanctions', ic:'R', color:'#0ea5e9'}
  ],
  philo: [
    {id:'antiquite', title:'Socrate, Platon, Aristote', desc:'Maïeutique, allégorie de la caverne, eudémonisme', ic:'A', color:'#8b5cf6'},
    {id:'liberte', title:'Liberté et responsabilité', desc:'Stoïciens, Kant, Spinoza, Sartre', ic:'L', color:'#8b5cf6'}
  ]
},
fiches: {
  cocktails: [
    '<h2>Fiche — cocktails</h2>',
    '<p><b>Avec alcool</b> : Mojito (rhum, menthe, citron vert, sucre, soda), Negroni (gin, vermouth rouge, Campari, parts égales), Margarita (téquila, triple sec, citron vert), Old Fashioned (whisky, sucre, bitter), Gin Tonic (gin, tonic, zeste).</p>',
    '<p><b>Sans alcool (mocktails)</b> : Virgin Mojito (mêmes ingrédients sans rhum), Virgin Piña Colada (ananas, coco), Shirley Temple (ginger ale, grenadine), Cocktail Sunset (jus d’orange, grenadine).</p>',
    '<p><b>Les règles d’or</b> : glaçons généreux (la dilution fait le cocktail), ingrédients frais (citron pressé, menthe pilée doucement), équilibre acide/sucré, et un verre froid.</p>'
  ],
  plagesmonde: [
    '<h2>Fiche — plages du monde</h2>',
    '<p><b>Europe</b> : Ses Illetes (Majorque), Navagio (Zante, Grèce), Zlatni Rat (Croatie). Saison : juin à septembre.</p>',
    '<p><b>Asie</b> : White Beach (Boracay, Philippines), Railay (Thaïlande), Phú Quốc (Vietnam). <b>Pacifique</b> : Whitehaven (Australie), Matira (Bora Bora).</p>',
    '<p><b>Amériques</b> : Tulum et Cancún (Mexique), Lanikai (Hawaï), Copacabana et Ipanema (Brésil), Tayrona (Colombie).</p>',
    '<p><b>La clé : l’hémisphère</b>. Nord : meilleur de juin à septembre. Sud (Brésil, Australie, Polynésie) : décembre à mars. L’Asie du Sud-Est vit au rythme de la <b>mousson</b> ; les Caraïbes redoutent les <b>cyclones</b> de juin à novembre.</p>'
  ],
  entrainement: [
    '<h2>Fiche — s’entraîner malin</h2>',
    '<p><b>Trois principes</b> : progressivité (on n’augmente le volume que pas à pas), spécificité (on s’entraîne comme on court), récupération (le progrès se fait au repos).</p>',
    '<p><b>Zones d’intensité</b> : endurance fondamentale (EF, conversation possible, FC basse), seuil (effort soutenu mais contrôlé), fractionné (court et intense). En côte, <b>c’est la FC qui pilote l’allure</b>, pas le chronomètre.</p>',
    '<p><b>Triathlon</b> : natation, vélo, course. La séance clé est le <b>brick</b> (vélo immédiatement suivi de course). Les 2-3 semaines avant la course : <b>affûtage</b>, volume réduit, un peu d’intensité.</p>'
  ],
  rgpd: [
    '<h2>Fiche — RGPD</h2>',
    '<p><b>Règlement Général sur la Protection des Données</b> (UE 2016/679), en vigueur depuis le <b>25 mai 2018</b>, applicable à toute organisation traitant des données de résidents de l’UE.</p>',
    '<p><b>Principes</b> : objectif précis et légitime, durée limitée, minimisation — on ne collecte que le nécessaire. Tout traitement repose sur un <b>fondement légal</b> (consentement, contrat, obligation légale, intérêt légitime…).</p>',
    '<p><b>Droits des personnes</b> : information, accès, rectification, effacement (droit à l’oubli), portabilité, opposition, limitation.</p>',
    '<p><b>Sanctions</b> : jusqu’à <b>20 M€ ou 4 % du chiffre d’affaires mondial</b>. En France, l’autorité de contrôle est la <b>CNIL</b>.</p>'
  ],
  interets: [
    '<h2>Fiche — intérêts</h2>',
    '<p><b>Intérêts simples</b> (calculés sur le capital initial) : <b>V = V0 × (1 + t × n)</b>. Court terme.</p>',
    '<p><b>Intérêts composés</b> (les intérêts produisent des intérêts) : <b>V = V0 × (1 + t)ⁿ</b>. Long terme : chaque année, on repart du capital acquis.</p>',
    '<p><b>Règle de 72</b> : un capital double approximativement en <b>72 / t</b> années à t % par an.</p>'
  ],
  emprunt: [
    '<h2>Fiche — emprunt</h2>',
    '<p>Coût total du crédit = <b>somme versée (mensualités + frais + assurance) − capital emprunté</b>.</p>',
    '<p>Le <b>TAEG</b> inclut intérêts, frais et assurance : c’est le seul chiffre comparable entre deux banques. Durée plus longue = mensualité plus faible mais coût total plus élevé.</p>'
  ],
  budget: [
    '<h2>Fiche — budget et inflation</h2>',
    '<p><b>TTC = HT × (1 + taux de TVA)</b>. TVA standard en France : 20 %.</p>',
    '<p>Perte (ou gain) de pouvoir d’achat = <b>inflation − variation du revenu</b>. L’épargne de précaution (environ 3 mois de charges) précède tout investissement.</p>'
  ],
  industries: [
    '<h2>Fiche — révolutions industrielles</h2>',
    '<p>1re (fin XVIIIe, Angleterre) : <b>vapeur</b>, charbon, textile, chemin de fer. 2e (fin XIXe) : <b>électricité</b>, pétrole, chimie, automobile.</p>',
    '<p>3e (fin XXe) : <b>numérique</b>, micro-informatique, Internet. Taylorisme puis fordisme : travail à la chaîne et production de masse à bas coût.</p>'
  ],
  crises: [
    '<h2>Fiche — grandes crises</h2>',
    '<p><b>1929</b> : krach de Wall Street (jeudi noir, 24 octobre), déflation mondiale, chômage de masse. Réponse : le <b>New Deal</b> de Roosevelt (1933).</p>',
    '<p><b>1973</b> : choc pétrolier, stagflation (inflation + chômage). <b>2008</b> : crise des subprimes, faillite de Lehman Brothers, sauvetages bancaires publics.</p>'
  ],
  monnaies: [
    '<h2>Fiche — la monnaie</h2>',
    '<p>Troc → monnaies métalliques → billets (Chine, XVIIe siècle en Europe). XIXe : <b>étalon-or</b>, les billets sont convertibles en or.</p>',
    '<p><b>1944 : Bretton Woods</b> : seul le dollar reste convertible en or. <b>1971</b> : fin de cette convertibilité, monnaies <b>flottantes</b>. <b>1999-2002</b> : l’euro.</p>'
  ],
  antiquite: [
    '<h2>Fiche — les fondateurs</h2>',
    '<p><b>Socrate</b> : n’a rien écrit ; maïeutique, « connais-toi toi-même » ; condamné à la ciguë en 399 av. J.-C.</p>',
    '<p><b>Platon</b> : le monde des Idées, <b>allégorie de la caverne</b>. <b>Aristote</b> : le bonheur (eudémonisme) s’acquiert par l’action et la vertu, juste milieu entre les excès.</p>'
  ],
  liberte: [
    '<h2>Fiche — liberté</h2>',
    '<p><b>Stoïciens</b> (Épictète, Marc Aurèle) : distinguer ce qui dépend de nous (jugements, actes) de ce qui n’en dépend pas (réputation, santé, richesse).</p>',
    '<p><b>Kant</b> : agir par devoir selon l’impératif catégorique. <b>Sartre</b> : l’existence précède l’essence, nous sommes condamnés à être libres, donc responsables.</p>'
  ]
},
lessons: {
  cocktails: [
    '<h2>1. Les piliers du bar</h2>',
    '<p>Un bon cocktail est un <b>équilibre</b> : une base (spiritueux ou jus), un acide (citron vert, citron), un sucré (sirop, liqueur), et parfois un amer (bitter). Le Mojito réunit tout : rhum, citron vert, sucre de canne, menthe, eau pétillante.</p>',
    '<h2>2. Les grands classiques avec alcool</h2>',
    '<p><b>Negroni</b> : 1/3 gin, 1/3 vermouth rouge, 1/3 Campari — le rapport le plus simple du bar. <b>Margarita</b> : téquila, triple sec, citron vert, bordure de sel. <b>Old Fashioned</b> : whisky, sucre, bitter, zeste d’orange. <b>Gin Tonic</b> : gin de qualité, tonic froid, zeste (jamais de citron en rondelle qui finit dans le verre).</p>',
    '<h2>3. Sans alcool : les mocktails</h2>',
    '<p>Même logique d’équilibre, sans spiritueux : <b>Virgin Mojito</b>, <b>Virgin Piña Colada</b> (ananas + lait de coco), <b>Shirley Temple</b> (ginger ale + grenadine), jus pressés + eau pétillante + sirop maison. Les enfants et les Darons qui conduisent trinquent aussi.</p>',
    '<h2>4. Le savoir-vivre</h2>',
    '<p>De l’eau entre chaque verre, jamais au volant après un verre d’alcool, et la qualité des ingrédients prime sur la quantité : un cocktail réussi se déguste lentement.</p>'
  ],
  plagesmonde: [
    '<h2>1. Lire les saisons : l’hémisphère décide</h2>',
    '<p>Dans l’hémisphère <b>Nord</b>, l’été plage va de juin à septembre ; dans l’hémisphère <b>Sud</b>, c’est l’inverse : décembre à mars. Équateur : saison quasi toute l’année, mais attention aux saisons des pluies locales.</p>',
    '<h2>2. Europe et Méditerranée</h2>',
    '<p><b>Ses Illetes</b> (Majorque), <b>Navagio</b> (Zante, accessible en bateau), <b>Zlatni Rat</b> (Brac, Croatie, langue de galets qui change de forme selon le vent). Meilleure fenêtre : juin à septembre ; juillet-août = chaleur, foule et prix maximum ; juin et septembre = le bon compromis Daron.</p>',
    '<h2>3. Asie et Pacifique</h2>',
    '<p><b>White Beach, Boracay</b> (Philippines) : sable poudré, décembre à avril. <b>Railay, Thaïlande</b> : falaises et eau émeraude, novembre à avril (côte Andaman) — de mai à octobre, la mousson s’en charge. <b>Whitehaven, Whitsundays</b> (Australie) : sable de silice ultra pur, austral summer décembre à mars. <b>Matira, Bora Bora</b> (Polynésie) : saison sèche et agréable de mai à octobre.</p>',
    '<h2>4. Amériques et Caraïbes</h2>',
    '<p><b>Copacabana et Ipanema</b> (Rio) : été austral, décembre à mars. <b>Tayrona</b> (Colombie) : décembre à mars aussi (saison sèche). <b>Tulum, Cancún</b> (Mexique) et les Caraïbes : décembre à avril ; de juin à novembre, risque de <b>cyclones</b> (pic août-octobre). <b>Lanikai, Oahu</b> (Hawaï) : toute l’année, légèrement plus douce d’avril à octobre.</p>',
    '<h2>5. La check-list météo Daron</h2>',
    '<p>Avant de réserver : vérifier la saison des pluies, la température de l’eau (courants froids comme au Pérou ou en Californie du Nord), les marées et courants (baïnes atlantiques), et le fuseau horaire pour arriver en pleine forme.</p>'
  ],
  entrainement: [
    '<h2>1. Les règles de l’entraînement</h2>',
    '<p>Le corps progresse par cycles : <b>charge</b> (la séance), <b>récupération</b> (le corps reconstruit plus fort), <b>adaptation</b>. Trop de charge sans repos = blessure ou fatigue ; pas assez de charge = stagnation. On augmente le volume d’environ <b>10 % par semaine au maximum</b>, et chaque semaine allégée suit une semaine dure.</p>',
    '<h2>2. Course à pied : courir à la FC, pas au chrono</h2>',
    '<p>La <b>fréquence cardiaque (FC)</b> mesure l’effort réel. L’endurance fondamentale (EF) se court à FC basse, en pouvant parler : c’est 80 % du volume. Le <b>fractionné</b> et le <b>seuil</b> forment les 20 % restants. En côte, la FC monte vite : on ralentit, voire on <b>marche</b> — le dénivelé peut coûter environ 50 s/km à effort égal. En compétition, l’erreur classique est de partir trop vite : la meilleure stratégie est la <b>progression</b> (negative split).</p>',
    '<h2>3. La marche, arme secrète</h2>',
    '<p>La marche rapide développe l’endurance sans choc articulaire : parfaite en récupération, en échauffement, ou en montée quand la FC dérape. En trail, alterner course et marche selon la pente est la méthode des meilleurs.</p>',
    '<h2>4. Triathlon : trois sports, un enchaînement</h2>',
    '<p>Natation (eau libre : la <b>brasse</b> permet de relever la tête et de gérer le stress), vélo, course. Le vrai secret est l’<b>enchaînement</b> : le <b>brick</b> (vélo puis course immédiate) apprend aux jambes à courir après le vélo. Semaine type : 2 fractionnés + 1 sortie longue + endurance facile + natation. Avant la course : <b>affûtage</b> (2-3 semaines, volume réduit, intensité conservée).</p>'
  ],
  interets: [
    '<h2>1. Intérêts simples</h2>',
    '<p>Les intérêts sont toujours calculés sur le capital initial V0 : <b>I = V0 × t × n</b> et <b>V = V0 × (1 + t × n)</b>. Exemple : 1 000 € à 2 % pendant 3 ans : I = 1 000 × 0,02 × 3 = <b>60 €</b>, valeur finale 1 060 €.</p>',
    '<h2>2. Intérêts composés</h2>',
    '<p>Chaque année, les intérêts s’ajoutent au capital et produisent à leur tour des intérêts : <b>V = V0 × (1 + t)ⁿ</b>. Exemple : 1 000 € à 2 % composés pendant 3 ans : 1 000 × 1,02³ ≈ <b>1 061,21 €</b>. Sur longue durée, l’écart avec les intérêts simples devient énorme.</p>',
    '<h2>3. La règle de 72</h2>',
    '<p>Un placement double approximativement en <b>72 / t</b> années. À 6 % par an : 72 / 6 = 12 ans. À 9 % : 8 ans.</p>',
    '<h2>4. Ce qu’il faut retenir</h2>',
    '<p>Les intérêts composés sont la première force des patrimoines longue durée. Le temps est plus déterminant que le taux : commencer tôt vaut mieux que chercher un point de plus.</p>'
  ],
  emprunt: [
    '<h2>1. Mensualité et coût total</h2>',
    '<p>Chaque mensualité contient des <b>intérêts</b> et du <b>capital remboursé</b>. Au début du prêt, la part d’intérêts est maximale. <b>Coût total = tout ce qui a été versé − capital emprunté</b>. Exemple : 100 000 € empruntés, 130 000 € remboursés au total : coût = <b>30 000 €</b>.</p>',
    '<h2>2. Durée et mensualité</h2>',
    '<p>Allonger la durée fait baisser la mensualité mais augmente le coût total (on paie des intérêts plus longtemps). Raccourcir la durée : mensualité plus lourde, coût total plus faible.</p>',
    '<h2>3. TAEG</h2>',
    '<p>Le <b>taux annuel effectif global</b> inclut les intérêts, les frais de dossier, les frais de garantie et l’assurance obligatoire. C’est le seul taux comparable d’une offre à l’autre : la loi impose de l’afficher.</p>',
    '<h2>4. Réflexes</h2>',
    '<p>Comparer les TAEG, pas les taux affichés. Négocier l’assurance emprunteur. Vérifier les pénalités de remboursement anticipé. Taux fixe (sécurité) contre taux variable (risque).</p>'
  ],
  budget: [
    '<h2>1. HT, TTC et TVA</h2>',
    '<p>La TVA est un pourcentage ajouté au prix hors taxes. En France, taux standard 20 %, taux réduits 10 %, 5,5 % et 2,1 %. <b>TTC = HT × 1,20</b> et <b>HT = TTC / 1,20</b>. Exemple : 120 € TTC = 100 € HT + 20 € de TVA.</p>',
    '<h2>2. Inflation et pouvoir d’achat</h2>',
    '<p>L’inflation est la hausse générale des prix. Si les prix montent de 2 % et le revenu de 1 %, le pouvoir d’achat baisse d’environ 1 %. Placé sans intérêt, un billet perd chaque année environ le taux d’inflation en pouvoir d’achat.</p>',
    '<h2>3. Budget et épargne</h2>',
    '<p>Règle pratique : d’abord l’épargne de précaution (3 mois de charges, immédiatement disponible), ensuite l’investissement. Épargner automatiquement le jour de la paie plutôt qu’avec ce qui reste en fin de mois.</p>',
    '<h2>4. Exemple complet</h2>',
    '<p>Un loyer de 800 €, 400 € de charges et de courses, 150 € de transport : budget mensuel de 1 350 €. Avec 1 600 € de revenu, il reste 250 € : environ 18 % de taux d’épargne.</p>'
  ],
  industries: [
    '<h2>1. La première révolution industrielle</h2>',
    '<p>Angleterre, fin du XVIIIe siècle : la <b>machine à vapeur</b> de James Watt, le charbon, le textile (métiers à tisser), puis le chemin de fer. Exode rural, urbanisation, naissance de la classe ouvrière.</p>',
    '<h2>2. La deuxième</h2>',
    '<p>1870-1914 : <b>électricité</b>, <b>pétrole</b>, chimie, acier, automobile. Le <b>taylorisme</b> décompose le travail en gestes simples, le <b>fordisme</b> ajoute la chaîne de montage et les salaires élevés qui permettent aux ouvriers d’acheter les produits.</p>',
    '<h2>3. La troisième</h2>',
    '<p>Depuis les années 1970 : électronique, micro-informatique, Internet, robotique, aujourd’hui l’intelligence artificielle. Services et économie de l’information prennent le pas sur l’industrie.</p>',
    '<h2>4. L’essentiel</h2>',
    '<p>Chaque révolution combine une source d’énergie nouvelle et une organisation du travail nouvelle : vapeur + usine, électricité + chaîne, numérique + réseau.</p>'
  ],
  crises: [
    '<h2>1. 1929 : le krach</h2>',
    '<p>Spéculation boursière, puis <b>jeudi noir, le 24 octobre 1929</b> : Wall Street s’effondre. Les banques font faillite, le crédit se fige, la déflation mondiale et le chômage de masse s’installent (un quart d’actifs sans emploi aux États-Unis).</p>',
    '<h2>2. Le New Deal</h2>',
    '<p>À partir de 1933, <b>Roosevelt</b> fait intervenir l’État : grands travaux, régulation bancaire (Glass-Steagall), protection sociale naissante. L’État-keynésien naît de cette crise.</p>',
    '<h2>3. 1973 et 2008</h2>',
    '<p><b>1973</b> : quadruplement du prix du pétrole, stagflation. <b>2008</b> : crédit subprime américain, titrisation, faillite de <b>Lehman Brothers</b>, gel du crédit mondial, sauvetages publics et plans de relance.</p>',
    '<h2>4. Le schéma des crises</h2>',
    '<p>Euphorie et endettement → choc déclencheur → panique et faillites → intervention publique → régulation nouvelle. 1929 → New Deal, 2008 → Bâle III et régulation renforcée.</p>'
  ],
  monnaies: [
    '<h2>1. Avant la monnaie</h2>',
    '<p>Le troc exige une double coïncidence des besoins : lent et impraticable à grande échelle. Les monnaies métalliques (or, argent, bronze) apparaissent dès l’Antiquité : réserve de valeur, unité de compte, moyen d’échange.</p>',
    '<h2>2. Billets et étalon-or</h2>',
    '<p>Les premiers billets circulent en Chine, puis en Europe au XVIIe siècle. Au XIXe siècle, l’étalon-or garantit la convertibilité des billets en or : discipline monétaire, mais crise de confiance en cas de panique bancaire.</p>',
    '<h2>3. Bretton Woods (1944)</h2>',
    '<p>Dollar convertible en or pour les banques centrales seulement, toutes les autres monnaies rattachées au dollar, création du FMI et de la Banque mondiale.</p>',
    '<h2>4. De 1971 à l’euro</h2>',
    '<p>En <b>1971</b>, Nixon suspend la convertibilité du dollar : les monnaies deviennent <b>flottantes</b> et purement fiduciaires (fondées sur la confiance). L’<b>euro</b> naît en 1999 (scriptural) et 2002 (pièces et billets) : première monnaie commune souveraine partagée par des États démocratiques.</p>'
  ],
  antiquite: [
    '<h2>1. Socrate (470-399 av. J.-C.)</h2>',
    '<p>Il n’a rien écrit : nous le connaissons par Platon. Sa méthode, la <b>maïeutique</b>, accouche les idées par le questionnement. Devise : « Connais-toi toi-même. » Accusé de corrompre la jeunesse, il refuse de fuir et boit la <b>ciguë</b> en 399 av. J.-C.</p>',
    '<h2>2. Platon</h2>',
    '<p>Le monde sensible n’est que l’ombre du <b>monde des Idées</b>. L’<b>allégorie de la caverne</b> : des prisonniers prennent des ombres pour la réalité ; se libérer, c’est douloureux mais c’est la tâche du philosophe.</p>',
    '<h2>3. Aristote</h2>',
    '<p>Le bonheur (<b>eudémonisme</b>) n’est pas un plaisir passif mais une activité de l’âme conforme à la vertu. La vertu est un <b>juste milieu</b> entre deux excès : le courage entre lâcheté et témérité.</p>',
    '<h2>4. Pourquoi ça sert encore</h2>',
    '<p>Socrate apprend à interroger avant d’affirmer, Platon à distinguer l’apparence du réel, Aristote à viser l’équilibre. Trois réflexes de pensée pour un Daron.</p>'
  ],
  liberte: [
    '<h2>1. Les stoïciens : Épictète et Marc Aurèle</h2>',
    '<p>« Il y a ce qui dépend de nous et ce qui ne dépend pas de nous. » Nos jugements, nos désirs, nos actes dépendent de nous ; le reste (santé, réputation, marché, météo), non. La sérénité vient de concentrer l’énergie sur le premier groupe.</p>',
    '<h2>2. Kant : la liberté comme devoir</h2>',
    '<p>Être libre, ce n’est pas faire n’importe quoi : c’est agir selon une règle qu’on voudrait universelle (<b>impératif catégorique</b>). La liberté véritable est morale, pas capricieuse.</p>',
    '<h2>3. Spinoza et Sartre</h2>',
    '<p><b>Spinoza</b> : comprendre les causes qui nous déterminent, c’est déjà augmenter sa liberté. <b>Sartre</b> : « L’existence précède l’essence », aucun destin écrit : nous sommes « condamnés à être libres », donc entièrement responsables de ce que nous faisons de notre situation.</p>',
    '<h2>4. Application Daron</h2>',
    '<p>Sur ce qui dépend de vous (décisions, effort, discipline patrimoniale), agissez à fond. Sur le reste (taux, conjoncture, opinion des autres), stoïcisme : ni plainte ni panique.</p>'
  ],
  porscheworld: [
    '<h2>Fiche — Porsche : la légende</h2>',
    '<p><b>Les origines (1931-1948)</b> : Ferdinand Porsche fonde son bureau d\'ingénierie à Stuttgart en 1931. Il conçoit aussi la Coccinelle pour Volkswagen. Après-guerre, son fils Ferry lance la <b>356</b> en 1948 à Gmünd (Autriche) : première voiture de série portant le nom Porsche, moteur 4 cylindres à plat refroidi par air en porte-à-faux arrière, la philosophie de la marque est née.</p>',
    '<p><b>La 911, colonne vertébrale (1963)</b> : dessinée par « Butzi » Porsche, présentée comme type 901 au salon de Francfort 1963, rebaptisée <b>911</b> (Peugeot réserve les zéros centraux). Son <b>6 cylindres à plat</b> (flat-six) refroidi par air jusqu\'à la génération 993 (1998), sa silhouette invariable et son moteur en porte-à-faux arrière en font l\'icône absolue. Le principe de la marque : faire évoluer la 911 sans jamais la trahir.</p>',
    '<p><b>Turbo et course (années 70)</b> : la <b>930 Turbo</b> (1975), première Porsche de série à turbocompresseur, surnommée « veuve noire » pour son caractère. En endurance, Porsche détient le <b>record de victoires aux 24 Heures du Mans</b> (19 succès), dont la légendaire 917 (1970).</p>',
    '<p><b>Élargissement de gamme</b> : Boxster (1996, roadster moteur central), Cayenne (2002, premier SUV), Carrera GT (2003), Panamera (2009, berline), 918 Spyder hybride (2013), <b>Taycan</b> (2019, première 100 % électrique). Chaque fois le même pari : rester Porsche malgré le segment.</p>',
    '<p><b>L\'écusson</b> : écu du Land de Bade-Wurtemberg surmonté du <b>cheval rampant</b> de Stuttgart — « Stutengarten », le jardin des juments, donna son nom à la ville et au cheval.</p>',
    '<p><b>Trois chiffres à retenir</b> : 1931 (fondation), 1948 (356), 1963 (911).</p>'
  ]
},
generic: {
  cocktails: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'Un Negroni se compose de :', opts:['gin, vermouth rouge, Campari à parts égales','rhum et cola','vodka et jus d’orange'], a:0, e:'Le trio 1/3 - 1/3 - 1/3, sur glace, zeste d’orange.'},
      {q:'Le Mocktail le plus célèbre (sans alcool) :', opts:['Virgin Mojito','Bloody Mary','Old Fashioned'], a:0, e:'Menthe, citron vert, sucre, soda — sans rhum.'},
      {q:'Un Gin Tonic seigneur se garnit de :', opts:['une rondelle de citron','un zeste (le plic !)','un parapluie'], a:1, e:'Le zeste exprime les huiles essentielles sur le verre.'},
      {q:'La Margarita contient :', opts:['téquila, triple sec, citron vert','gin et menthe','rhum et ananas'], a:0, e:'Servie frozen ou sur glace, bordure de sel.'},
      {q:'La dilution d’un cocktail vient :', opts:['des glaçons qui fondent','du sucre','du zeste'], a:0, e:'Glaçons généreux dès le départ : dilution maîtrisée.'},
      {q:'Après un cocktail alcoolisé, au volant :', opts:['un café et ça passe','on ne conduit pas','un grand verre d’eau et ça passe'], a:1, e:'Aucune recette ne fait baisser l’alcoolémie : seule l’heure compte.'}
    ]},
    {type:'fill', title:'Complète', items:[
      {s:'Le cocktail rhum, menthe, citron vert, sucre et soda de Cuba s’appelle le {réponse}', a:['mojito'], e:'Le Mojito, né à La Havane.'},
      {s:'Un cocktail sans alcool s’appelle un {réponse}', a:['mocktail'], e:'Mocktail : mock = imitation.'},
      {s:'Le cocktail ginger ale et grenadine inventé pour une enfant star : Shirley {réponse}', a:['temple'], e:'Shirley Temple, actrice des années 1930.'},
      {s:'Le bitter emblématique du bar à cocktails s’appelle l’Angostura {réponse}', a:['bitter'], e:'Quelques gouttes suffisent.'},
      {s:'L’équilibre d’un cocktail repose sur la base, l’acide et le {réponse}', a:['sucre','sucré'], e:'Acide-sucré : le yin et le yang du bar.'}
    ]}
  ]},
  plagesmonde: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'Pour la plage, l’été de l’hémisphère Sud va de :', opts:['juin à septembre','décembre à mars','mars à juin'], a:1, e:'Rio, Sydney, Bora Bora : été en Noël.'},
      {q:'La meilleure saison pour la côte Andaman (Railay, Phuket) :', opts:['novembre à avril','mai à octobre','toute l’année'], a:0, e:'De mai à octobre, la mousson prend le relais.'},
      {q:'La zone à surveiller pour les cyclones aux Caraïbes :', opts:['décembre à mars','juin à novembre','jamais'], a:1, e:'Pic de risque août à octobre.'},
      {q:'Le fameux sable ultra pur de silice, c’est :', opts:['Whitehaven (Australie)','Copacabana (Brésil)','Zlatni Rat (Croatie)'], a:0, e:'Whitsundays : 98 % de silice, frais sous les pieds.'},
      {q:'Pour la Méditerranée en évitant la foule :', opts:['juillet-août','juin et septembre','janvier'], a:1, e:'L’arrière-saison Daron : douce, moins chère, moins de monde.'},
      {q:'La better saison à Bora Bora (saison sèche) :', opts:['mai à octobre','novembre à avril','juin à novembre'], a:0, e:'Polynésie : hiver austral sec et agréable.'}
    ]},
    {type:'fill', title:'Complète', items:[
      {s:'La plage de sable noir volcanique se trouve plutôt en Islande ou à Hawaï : les plages blanches sont faites de {réponse} corallien ou de silice', a:['sable','coralien'], e:'Le corail et la silice donnent les sables blancs.'},
      {s:'En Asie du Sud-Est, la saison très pluvieuse s’appelle la {réponse}', a:['mousson','mousson'], e:'La mousson alterne saison sèche et saison humide.'},
      {s:'La plage emblématique de Rio de Janeiro bordée de sable et de volley : la {réponse}', a:['copacabana'], e:'Copacabana, avec sa voisine Ipanema.'},
      {s:'L’hémisphère {Nord ou Sud} a son été plage de juin à septembre', a:['nord','nord'], e:'Nord : Europe, Mexique, Thaïlande du Nord…'},
      {s:'La langue de galets de Croatie qui change de forme selon les vents : Zlatni {réponse}', a:['rat'], e:'Zlatni Rat, île de Brac.'}
    ]}
  ]},
  entrainement: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'En endurance fondamentale, l’allure se pilote par :', opts:['la fréquence cardiaque','la vitesse du GPS','la douleur'], a:0, e:'La FC mesure l’effort réel ; le chrono dépend du terrain.'},
      {q:'En montée, pour rester en endurance :', opts:['on maintient la vitesse','on ralentit et la FC pilote l’effort','on sprinte'], a:1, e:'Le dénivelé coûte jusqu’à ~50 s/km : la FC décide, pas le chrono.'},
      {q:'La marche rapide en montée est :', opts:['une triche à proscrire','un outil d’endurance parfaitement valable','du dopage'], a:1, e:'Elle limite la FC et l’usure : les traileurs alternent course et marche.'},
      {q:'Un « brick » en triathlon :', opts:['du vélo immédiatement suivi de course','deux séances de natation','un mur d’escalade'], a:0, e:'Il apprend aux jambes à courir après le vélo.'},
      {q:'L’affûtage avant une course :', opts:['augmenter le volume','réduire le volume en gardant un peu d’intensité','arrêter totalement'], a:1, e:'2-3 semaines : moins de volume, la fraîcheur remplace la fatigue.'},
      {q:'En eau libre, la brasse permet :', opts:['de nager plus vite qu’en crawl','de relever la tête pour s’orienter et gérer le stress','de respirer sous l’eau'], a:1, e:'Visibilité et gestion du stress : deux atouts décisifs.'}
    ]},
    {type:'fill', title:'Complète', items:[
      {s:'La fréquence cardiaque se mesure en {réponse} par minute', a:['battements','bpm'], e:'Battements par minute : l’unité de mesure de l’effort.'},
      {s:'La séance qui enchaîne vélo puis course à pied s’appelle le {réponse}', a:['brick'], e:'Le brick, séance clé du triathlon.'},
      {s:'Les 2-3 semaines de volume réduit avant une course forment l’{réponse}', a:['affutage','affûtage'], e:'L’affûtage : frais le jour J.'},
      {s:'Finir une course plus vite qu’on l’a commencée s’appelle un split {réponse}', a:['negatif','négatif'], e:'Le negative split : partir lent, finir fort.'},
      {s:'Un triathlon enchaîne {réponse} disciplines', a:['trois','3'], e:'Natation, vélo, course à pied.'}
    ]}
  ]},
  rgpd: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'Le RGPD est en vigueur depuis :', opts:['25 mai 2018','1er janvier 2000','juillet 2023'], a:0, e:'Règlement UE 2016/679, applicable le 25 mai 2018.'},
      {q:'L’autorité de contrôle en France est :', opts:['la BCE','la CNIL','l’INSEE'], a:1, e:'Commission Nationale de l’Informatique et des Libertés.'},
      {q:'Le « droit à l’oubli » correspond au droit :', opts:['d’effacement','de propriété','de vote'], a:0, e:'Demander la suppression de ses données personnelles.'},
      {q:'Amende maximale :', opts:['20 M€ ou 4 % du CA mondial','1 000 €','10 % du CA français'], a:0, e:'Le plus élevé des deux s’applique.'},
      {q:'La minimisation signifie :', opts:['collecter toutes les données possibles','ne collecter que le nécessaire','tout anonymiser'], a:1, e:'Limiter les données à ce qui est strictement nécessaire.'},
      {q:'Un traitement doit reposer sur :', opts:['l’humeur du dirigeant','un fondement légal','une majorité des actionnaires'], a:1, e:'Consentement, contrat, obligation légale, intérêt légitime… au choix parmi les 6.'}
    ]},
    {type:'fill', title:'À retenir', items:[
      {s:'Le sigle RGPD signifie Règlement Général sur la Protection des {réponse}', a:['Données'], e:'Données personnelles des résidents de l’UE.'},
      {s:'En France, l’autorité de contrôle du RGPD est la {réponse}', a:['CNIL'], e:'Commission Nationale de l’Informatique et des Libertés.'},
      {s:'L’amende maximale est de 20 millions d’euros ou {réponse} % du chiffre d’affaires mondial', a:['4'], e:'Le plus élevé des deux s’applique.'},
      {s:'Le droit à l’{réponse} permet de demander la suppression de ses données', a:['oubli'], e:'Appelé aussi droit d’effacement.'},
      {s:'Le RGPD s’applique depuis le {réponse} mai 2018', a:['25'], e:'Vingt-cinq mai 2018.'}
    ]}
  ]},
  interets: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'Les intérêts simples sont calculés sur :', opts:['le capital initial uniquement','le capital + les intérêts passés','la dernière mensualité'], a:0, e:'Toujours V0 : c’est la différence avec les composés.'},
      {q:'Formule des intérêts composés :', opts:['V = V0 × (1 + t × n)','V = V0 × (1 + t)ⁿ','V = V0 + tⁿ'], a:1, e:'Les intérêts sont capitalisés chaque période.'},
      {q:'1 000 € placés à 5 % d’intérêts simples pendant 2 ans rapportent :', opts:['50 €','100 €','105 €'], a:1, e:'1 000 × 0,05 × 2 = 100 €.'},
      {q:'À taux égal et durée longue, les intérêts composés rapportent :', opts:['moins que les simples','autant','plus que les simples'], a:2, e:'Les intérêts produisent eux-mêmes des intérêts.'},
      {q:'Règle de 72 : à 6 % par an, un capital double en environ :', opts:['6 ans','12 ans','72 ans'], a:1, e:'72 / 6 = 12 ans.'},
      {q:'Le facteur le plus puissant des intérêts composés est :', opts:['le taux','le temps','la banque'], a:1, e:'Commencer tôt vaut mieux que chercher un point de plus.'}
    ]},
    {type:'fill', title:'Calcule', items:[
      {s:'2 000 € à 3 % d’intérêts simples pendant 4 ans. Intérêts = {montant en €}', a:['240'], e:'2 000 × 0,03 × 4 = 240 €.'},
      {s:'500 € à 4 % composés pendant 2 ans. Valeur finale ≈ {montant en €} (arrondi à l’euro)', a:['541','540','540.8','540,8'], e:'500 × 1,04² = 540,80 €.'},
      {s:'À 8 % par an, la règle de 72 donne un doublement en {nombre} ans', a:['9'], e:'72 / 8 = 9 ans.'},
      {s:'1 000 € à 2 % composés pendant 3 ans. Valeur ≈ {montant} (arrondi)', a:['1061','1061.21','1061,21','1060'], e:'1 000 × 1,02³ ≈ 1 061,21 €.'},
      {s:'Un placement double en 24 ans. Taux approximatif = {nombre en %} %', a:['3'], e:'72 / 24 = 3 %.'}
    ]}
  ]},
  emprunt: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'Le coût total d’un crédit est :', opts:['la somme des mensualités','tout versé (mensualités + frais) − capital emprunté','le TAEG'], a:1, e:'On retire le capital : le reste est ce que le crédit a coûté.'},
      {q:'Le TAEG inclut :', opts:['seulement les intérêts','intérêts + frais + assurance obligatoire','seulement l’assurance'], a:1, e:'C’est le taux complet, comparable entre offres.'},
      {q: 'Allonger la durée d’un prêt :', opts:['baisse la mensualité et le coût total','baisse la mensualité mais augmente le coût total','augmente les deux'], a:1, e:'On paie des intérêts pendant plus longtemps.'},
      {q:'Au début d’un prêt amortissable, la mensualité est surtout :', opts:['du capital','des intérêts','de l’assurance'], a:1, e:'La part d’intérêts est maximale au départ.'},
      {q:'Quel taux comparer entre deux banques ?', opts:['le taux nominal affiché','le TAEG','le taux d’usure'], a:1, e:'Le TAEG normalise frais et assurance.'},
      {q:'200 000 € empruntés, 260 000 € remboursés au total. Coût du crédit :', opts:['60 000 €','260 000 €','20 000 €'], a:0, e:'260 000 − 200 000 = 60 000 €.'}
    ]},
    {type:'fill', title:'Calcule', items:[
      {s:'150 000 € empruntés, 195 000 € versés au total. Coût = {montant en €}', a:['45000','45 000','45000€','45000 euros'], e:'195 000 − 150 000 = 45 000 €.'},
      {s:'Prix affiché 100 € HT. Avec TVA à 20 %, le client paie {montant en €} € TTC', a:['120'], e:'100 × 1,20 = 120 €.'},
      {s:'La part d’une mensualité qui rembourse réellement le capital s’appelle l’amortissement. Vrai ou faux : au début du prêt, l’amortissement est la plus grande part. {vrai / faux}', a:['faux'], e:'Ce sont les intérêts qui dominent au début.'},
      {s:'Une assurance emprunteur de 0,4 % par an sur 200 000 € coûte {montant en €} € par an', a:['800'], e:'200 000 × 0,004 = 800 €.'},
      {s:'Un remboursement anticipé total ou partiel est généralement : autorisé ou interdit ? {mot}', a:['autorise','autorisé'], e:'Autorisé, parfois avec indemnités limitées par la loi.'}
    ]}
  ]},
  budget: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'TTC = 240 €, TVA 20 %. Le prix HT est :', opts:['220 €','200 €','192 €'], a:1, e:'240 / 1,20 = 200 €.'},
      {q:'Le taux de TVA standard en France est :', opts:['5,5 %','10 %','20 %'], a:2, e:'Taux normal : 20 %.'},
      {q:'Inflation 3 %, augmentation de salaire 1 %. Le pouvoir d’achat :', opts:['augmente','reste stable','baisse'], a:2, e:'3 − 1 = 2 % de perte environ.'},
      {q:'L’épargne de précaution doit couvrir environ :', opts:['3 mois de charges','10 ans de charges','rien, on investit tout'], a:0, e:'Trois mois de charges, immédiatement disponibles.'},
      {q:'Une somme non placée avec 2 % d’inflation :', opts:['garde son pouvoir d’achat','perd environ 2 % par an de pouvoir d’achat','double tous les 10 ans'], a:1, e:'Le billet ne change pas, mais les prix montent.'},
      {q:'Le bon moment pour épargner est :', opts:['en fin de mois avec ce qui reste','le jour de la rentrée d’argent, automatiquement','jamais'], a:1, e:'Payer d’abord son épargne : la règle des 3 comptes.'}
    ]},
    {type:'fill', title:'Calcule', items:[
      {s:'Prix HT 50 €, TVA 20 %. TTC = {montant en €} €', a:['60'], e:'50 × 1,2 = 60 €.'},
      {s:'Prix TTC 121 € avec TVA à 10 %. HT = {montant en €} €', a:['110'], e:'121 / 1,10 = 110 €.'},
      {s:'Inflation 4 %, revenu +2 %. Perte de pouvoir d’achat ≈ {nombre en %} %', a:['2'], e:'4 − 2 = 2 %.'},
      {s:'Revenu 1 800 €, charges 1 500 €. Il reste {montant en €} € pour épargner chaque mois', a:['300'], e:'1 800 − 1 500 = 300 €.'},
      {s:'Un objet à 100 € cette année coûtera {montant en €} € l’an prochain avec 5 % d’inflation (arrondi)', a:['105'], e:'100 × 1,05 = 105 €.'}
    ]}
  ]},
  industries: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'La première révolution industrielle repose sur :', opts:['l’électricité','la machine à vapeur et le charbon','l’informatique'], a:1, e:'Angleterre, fin XVIIIe siècle.'},
      {q:'Le fordisme associe :', opts:['chaîne de montage et production de masse','artisanat de luxe','télétravail'], a:0, e:'Standardisation et cadences élevées.'},
      {q:'La deuxième révolution industrielle est portée par :', opts:['le numérique','l’électricité et le pétrole','la vapeur'], a:1, e:'Chimie, acier, automobile, 1870-1914.'},
      {q:'Le taylorisme consiste à :', opts:['découper le travail en gestes simples et chronométrés','laisser l’ouvrier organiser son travail','supprimer les usines'], a:0, e:'Science du mouvement, productivité maximale.'},
      {q:'La troisième révolution industrielle est celle :', opts:['du charbon','du numérique','de l’automobile'], a:1, e:'Électronique, Internet, robotique.'},
      {q:'La première révolution industrielle a démarré en :', opts:['France','Angleterre','Allemagne'], a:1, e:'Le Royaume-Uni, berceau du textile et du chemin de fer.'}
    ]},
    {type:'fill', title:'Complète', items:[
      {s:'L’inventeur clé de la machine à vapeur améliorée est James {nom}', a:['watt'], e:'James Watt, perfectionne la machine de Newcomen.'},
      {s:'Travail à la chaîne inventé pour l’automobile par Henry {nom}', a:['ford'], e:'Ford, avec le Model T.'},
      {s:'Le fordisme donne aussi aux ouvriers des salaires élevés pour qu’ils achètent les produits : vrai ou faux ? {vrai / faux}', a:['vrai'], e:'Le célèbre salaire à 5 dollars par jour de 1914.'},
      {s:'Énergie de la 2e révolution industrielle issue du pétrole et du charbon... au fait, la 2e repose surtout sur l’électricité et le {mot}', a:['petrole','pétrole'], e:'Électricité et pétrole.'},
      {s:'Le passage des campagnes vers les villes s’appelle l’exode {mot}', a:['rural','ruraux'], e:'L’exode rural, moteur de l’urbanisation.'}
    ]}
  ]},
  crises: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'Le krach de Wall Street a eu lieu le :', opts:['24 octobre 1929','14 juillet 1789','15 septembre 2008'], a:0, e:'Le « jeudi noir ».'},
      {q:'Le New Deal est la politique de :', opts:['Roosevelt','Reagan','Thatcher'], a:0, e:'À partir de 1933, l’État intervient massivement.'},
      {q:'La crise de 1973 vient d’un :', opts:['krach boursier','choc pétrolier','bogue informatique'], a:1, e:'Quadruplement du prix du pétrole, stagflation.'},
      {q:'La crise de 2008 est née des :', opts:['subprimes','tulipes','dot-com'], a:0, e:'Crédits immobiliers toxiques américains, titrisés.'},
      {q:'La banque emblématique de la faillite 2008 :', opts:['Lehman Brothers','Goldman Sachs','Crédit Lyonnais'], a:0, e:'Lehman Brothers, 15 septembre 2008.'},
      {q:'La stagflation combine :', opts:['croissance et plein emploi','inflation et stagnation/chômage','déflation et croissance'], a:1, e:'Le mauvais cocktail des années 1970.'}
    ]},
    {type:'fill', title:'Complète', items:[
      {s:'Le krach de 1929 est surnommé le {deux mots}', a:['jeudi noir'], e:'Black Thursday, 24 octobre 1929.'},
      {s:'Le New Deal est lancé par le président Franklin D. {nom}', a:['roosevelt'], e:'FDR, élu en 1932, New Deal dès 1933.'},
      {s:'L’année du choc pétrolier fondateur : {année}', a:['1973'], e:'Embargo de l’OPEP, 1973.'},
      {s:'La crise des subprimes a éclaté pleinement en {année}', a:['2008'], e:'Faillite de Lehman Brothers le 15 septembre 2008.'},
      {s:'La réponse réglementaire à 1929 aux États-Unis a séparé banques de dépôt et banques d’affaires : la loi Glass-{nom}', a:['steagall','steagal'], e:'Glass-Steagall, 1933.'}
    ]}
  ]},
  monnaies: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'Sous Bretton Woods (1944) :', opts:['toutes les monnaies sont convertibles en or','seul le dollar est convertible en or','il n’y a plus d’or nulle part'], a:1, e:'Les autres monnaies sont rattachées au dollar.'},
      {q:'En 1971 :', opts:['l’euro est créé','la convertibilité or du dollar prend fin','le dollar disparaît'], a:1, e:'Décision de Nixon : monnaies flottantes.'},
      {q:'Une monnaie fiduciaire repose sur :', opts:['la confiance','l’or physique','le pétrole'], a:0, e:'Fides, la confiance : plus aucune contre-valeur physique.'},
      {q:'L’euro est arrivé en espèces en :', opts:['1999','2002','2010'], a:1, e:'1999 scriptural, 2002 pièces et billets.'},
      {q:'Sous l’étalon-or du XIXe :', opts:['les billets étaient convertibles en or','l’or était interdit','les prix doublaient chaque année'], a:0, e:'Chaque billet donnait droit à son poids d’or.'},
      {q:'Le troc exige :', opts:['une double coïncidence des besoins','une banque centrale','des billets'], a:0, e:'Chacun doit vouloir exactement ce que l’autre propose.'}
    ]},
    {type:'fill', title:'Complète', items:[
      {s:'Les accords monétaires de 1944 se sont tenus à {ville}', a:['bretton woods'], e:'Bretton Woods, New Hampshire.'},
      {s:'Le président qui a suspendu la convertibilité du dollar en 1971 : Richard {nom}', a:['nixon'], e:'Le « Nixon shock », 15 août 1971.'},
      {s:'L’année des pièces et billets en euros : {année}', a:['2002'], e:'1er janvier 2002.'},
      {s:'Le métal monétaire de référence de l’Antiquité au XIXe siècle : {mot}', a:['or','l or','l’or'], e:'L’or, rare, inaltérable, divisible.'},
      {s:'Depuis 1971, les monnaies s’échangent librement sur le marché : on dit qu’elles sont {mot}', a:['flottantes','flottante'], e:'Leurs cours varient selon l’offre et la demande.'}
    ]}
  ]},
  antiquite: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'Socrate est mort en :', opts:['399 av. J.-C., condamné à la ciguë','exilé à Athènes','de vieillesse à Rome'], a:0, e:'Accusé de corrompre la jeunesse, il boit la ciguë.'},
      {q:'La maïeutique est :', opts:['l’art d’accoucher les idées par le questionnement','un style de danse','une école de peinture'], a:0, e:'Accoucher les esprits comme une sage-femme.'},
      {q:'L’allégorie de la caverne est de :', opts:['Socrate','Platon','Aristote'], a:1, e:'La République, livre VII : sortir des ombres.'},
      {q:'Pour Aristote, le bonheur (eudémonisme) s’acquiert par :', opts:['le hasard','l’action vertueuse','l’héritage'], a:1, e:'Une activité conforme à la vertu, toute une vie.'},
      {q:'Le juste milieu aristotélicien se situe :', opts:['exactement au milieu des excès','n’importe où','dans l’excès le plus utile'], a:0, e:'Courage = milieu entre lâcheté et témérité.'},
      {q:'Qui n’a rien écrit ?', opts:['Platon','Aristote','Socrate'], a:2, e:'On ne le connaît que par les dialogues de Platon.'}
    ]},
    {type:'fill', title:'Complète', items:[
      {s:'La devise socratique « Connais-{pronom} toi-même » :', a:['toi','toi-meme','toi-même'], e:'Gnôthi seauton, inscrit au temple de Delphes.'},
      {s:'L’auteur de l’allégorie de la caverne : {nom}', a:['platon'], e:'Platon, dans La République.'},
      {s:'Le poison bu par Socrate : la {mot}', a:['cigue','ciguë'], e:'La ciguë, en 399 av. J.-C.'},
      {s:'Pour Aristote, la vertu est un juste {mot} entre deux excès', a:['milieu','moyen'], e:'Juste milieu, médiété.'},
      {s:'L’élève de Socrate qui a fondé l’Académie : {nom}', a:['platon'], e:'Platon fonde l’Académie vers 387 av. J.-C.'}
    ]}
  ]},
  liberte: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'Pour Épictète, ce qui dépend de nous :', opts:['nos jugements et nos actes','notre réputation','la richesse'], a:0, e:'Seule notre volonté dépend entièrement de nous.'},
      {q:'L’impératif catégorique est de :', opts:['Kant','Sartre','Marc Aurèle'], a:0, e:'Agir selon une règle universalisable.'},
      {q:'« Condamné à être libre » est une formule de :', opts:['Spinoza','Sartre','Platon'], a:1, e:'L’existence précède l’essence : tout repose sur nous.'},
      {q:'Spinoza pense que la liberté augmente en :', opts:['renforçant la volonté contre tout','comprenant les causes qui nous déterminent','fuyant la société'], a:1, e:'Comprendre, c’est se libérer en partie.'},
      {q:'Marc Aurèle était :', opts:['un empereur romain stoïcien','un banquier florentin','un professeur athénien'], a:0, e:'Pensées à lui-même, écrit au front de l’Empire.'},
      {q:'Le stoïcisme face à un marché qui baisse :', opts:['paniquer','distinguer ce qui dépend de nous et agir','cesser d’exister'], a:1, e:'Le marché ne dépend pas de nous ; nos décisions, si.'}
    ]},
    {type:'fill', title:'Complète', items:[
      {s:'« Ce qui dépend de nous » : formule du stoïcien {nom}', a:['epictete','épictète','epictète','épictete'], e:'Épictète, esclave affranchi, Manuel d’Épictète.'},
      {s:'L’empereur stoïcien auteur des Pensées : Marc {nom}', a:['aurele','aurèle','aurele'], e:'Marc Aurèle, 121-180.'},
      {s:'« L’existence précède l’essence » : philosophie de Jean-Paul {nom}', a:['sartre'], e:'Sartre, existentialisme.'},
      {s:'Agir seulement selon une règle qu’on voudrait universelle : l’impératif {mot} de Kant', a:['categorique','catégorique'], e:'L’impératif catégorique.'},
      {s:'Le philosophe qui dit « comprendre les causes, c’est augmenter sa liberté » : {nom}', a:['spinoza'], e:'Spinoza, l’Éthique.'}
    ]}
  ]}
},
daily: { bonus: 2, items: [
  {q:'Un Negroni :', opts:['gin-vermouth-Campari','rhum-cola','vodka-orange'], a:0, e:'À parts égales, sur glace.', mod:'Cocktails & Dardons'},
  {q:'Un cocktail sans alcool :', opts:['un mocktail','un bitter','un zeste'], a:0, e:'Virgin Mojito, Shirley Temple…', mod:'Cocktails & Dardons'},
  {q:'Été plage en Australie :', opts:['décembre à mars','juin à septembre','mars à juin'], a:0, e:'Hémisphère Sud : été à Noël.', mod:'Plages & météo'},
  {q:'Mousson sur la côte Andaman (Thaïlande) :', opts:['mai à octobre','novembre à avril','jamais'], a:0, e:'La saison sèche court de novembre à avril.', mod:'Plages & météo'},
  {q:'En montée, qui décide de l’allure en endurance ?', opts:['la FC','le GPS','le voisin'], a:0, e:'La FC pilote l’effort, le dénivelé fait le reste.', mod:'Entraînement sportif'},
  {q:'Vélo immédiatement suivi de course :', opts:['un brick','un smoothie','un tri'], a:0, e:'La séance clé du triathlon.', mod:'Entraînement sportif'},
  {q:'L’affûtage, c’est :', opts:['réduire le volume avant la course','doubler l’entraînement','une boisson'], a:0, e:'Moins de volume, un peu d’intensité, de la fraîcheur.', mod:'Entraînement sportif'},
  {q:'1 000 € à 5 % d’intérêts simples pendant 2 ans rapportent :', opts:['50 €','100 €','105 €'], a:1, e:'1 000 × 0,05 × 2 = 100 €.', mod:'Maths financières'},
  {q:'Le seul taux comparable entre deux offres de crédit :', opts:['le taux nominal','le TAEG','le taux de l’assurance'], a:1, e:'Le TAEG inclut frais et assurance.', mod:'Maths financières'},
  {q:'Prix TTC 120 €, TVA 20 %. Le HT est :', opts:['100 €','96 €','110 €'], a:0, e:'120 / 1,20 = 100 €.', mod:'Maths financières'},
  {q:'La première révolution industrielle repose sur :', opts:['la vapeur et le charbon','l’électricité','Internet'], a:0, e:'Angleterre, fin XVIIIe.', mod:'Histoire de l’économie'},
  {q:'Le « jeudi noir » de Wall Street :', opts:['24 octobre 1929','15 septembre 2008','4 août 1789'], a:0, e:'Début de la crise de 1929.', mod:'Histoire de l’économie'},
  {q:'En 1944, Bretton Woods fait du... la seule monnaie convertible en or :', opts:['le franc','le dollar','la livre'], a:1, e:'Le dollar, les autres monnaies rattachées à lui.', mod:'Histoire de l’économie'},
  {q:'« Condamné à être libre » : ', opts:['Kant','Sartre','Spinoza'], a:1, e:'Sartre : l’existence précède l’essence.', mod:'Philosophie'},
  {q:'L’allégorie de la caverne est de :', opts:['Platon','Aristote','Épictète'], a:0, e:'Platon, La République, livre VII.', mod:'Philosophie'},
  {q:'Pour les stoïciens, nos jugements dépendent-ils de nous ?', opts:['oui','non'], a:0, e:'Nos jugements et actes, oui ; le reste, non.', mod:'Philosophie'},
  {q:'La règle de 72 : à 9 % par an, un capital double en environ :', opts:['8 ans','9 ans','72 ans'], a:0, e:'72 / 9 = 8 ans.', mod:'Maths financières'}
]},
  porscheworld: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'Porsche est fondée en 1931 par :', opts:['Ferdinand Porsche','Ferry Porsche','Ferdinand Piëch'], a:0, e:'Ferdinand Porsche ouvre son bureau d\'études à Stuttgart ; Ferry, son fils, lancera la 356.', mod:'Porsche'},
      {q:'La première Porsche de série est la :', opts:['356','911','924'], a:0, e:'La 356, produite dès 1948 à Gmünd, Autriche.', mod:'Porsche'},
      {q:'La 911 est présentée en :', opts:['1955','1963','1974'], a:1, e:'Salon de Francfort 1963, sous le nom de type 901.', mod:'Porsche'},
      {q:'Pourquoi le type 901 devient-il 911 ?', opts:['Peugeot réserve les zéros centraux','Un caprice de Ferry','Homonymie avec BMW'], a:0, e:'Peugeot déposa une réclamation : les nombres à trois chiffres avec zéro central sont sa marque.', mod:'Porsche'},
      {q:'Le moteur emblématique de la 911 est un :', opts:['4 cylindres en ligne','6 cylindres à plat','V8'], a:1, e:'Le flat-six, refroidi par air jusqu\'à la 993 (1998).', mod:'Porsche'},
      {q:'La première Porsche de série à turbo est la :', opts:['930 Turbo (1975)','959 (1986)','911 GT1 (1996)'], a:0, e:'La 930, surnommée « veuve noire » pour son comportement limite.', mod:'Porsche'},
      {q:'Sur l\'écusson Porsche figure :', opts:['un cheval rampant','un taureau','un lion'], a:0, e:'Le cheval rampant de Stuttgart, sur les armes du Bade-Wurtemberg.', mod:'Porsche'},
      {q:'Le premier SUV Porsche est le :', opts:['Cayenne (2002)','Macan (2014)','Taycan (2019)'], a:0, e:'Le Cayenne, produit à Leipzig, sauva financièrement la marque.', mod:'Porsche'},
      {q:'La première Porsche 100 % électrique est la :', opts:['Taycan','918 Spyder','Mission E'], a:0, e:'La Taycan (2019) ; Mission E était le nom du concept-car.', mod:'Porsche'},
      {q:'Porsche détient le record de victoires :', opts:['aux 24 Heures du Mans','au rallye Monte-Carlo','en Formule 1'], a:0, e:'19 victoires au Mans, dont la 917 de 1970.', mod:'Porsche'}
    ]},
    {type:'fill', title:'À retenir', items:[
      {s:'La 356 entre en production en {réponse}', a:['1948'], e:'À Gmünd, en Autriche, dès l\'après-guerre.'},
      {s:'La 911 originelle porte le numéro de type {réponse}', a:['901'], e:'Devenu 911 à cause de Peugeot.'},
      {s:'Le flat-six de la 911 est refroidi par {réponse} jusqu\'à la 993', a:['air'], e:'Le refroidissement liquide arrive avec la 996, en 1998.'},
      {s:'Le siège et l\'usine historique sont à {réponse}, dans le Bade-Wurtemberg', a:['stuttgart'], e:'Stuttgart, « Stutengarten », d\'où le cheval de l\'écusson.'},
      {s:'La {réponse} (2002), premier SUV, fut produite à Leipzig', a:['cayenne'], e:'Un pari commercial gagnant qui sécurisa la marque.'},
      {s:'La supercar hybride de 2013, la {réponse}, précède la Taycan', a:['918', '918 spyder'], e:'La 918 Spyder : V8 + deux moteurs électriques.'}
    ]}
  ]}
};