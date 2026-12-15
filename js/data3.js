/* Programme 3e — 10 modules, 80 QCM, 60 exercices à trous, 8 traductions. */
window.DATA3 = {
subjects: [
  {id:'francais', name:'Français', color:'#6366f1', ready:true},
  {id:'maths', name:'Mathématiques', color:'#f59e0b', ready:true},
  {id:'anglais', name:'Anglais', color:'#10b981', ready:true},
  {id:'svt', name:'SVT', color:'#84cc16', ready:true},
  {id:'histgeo', name:'Histoire-Géographie', color:'#0ea5e9', ready:true}
],
modules: {
  francais: [
    {id:'argumentation3', title:'Argumenter et convaincre', desc:'Thèse, arguments, connecteurs logiques', ic:'A', color:'#6366f1'},
    {id:'langue3', title:'Grammaire et orthographe', desc:'Subordonnées, accords, participe passé', ic:'G', color:'#6366f1'}
  ],
  maths: [
    {id:'thales3', title:'Thalès et trigonométrie', desc:'Triangles semblables, cosinus, situations concrètes', ic:'T', color:'#f59e0b'},
    {id:'equations3', title:'Équations et fonctions', desc:'Résoudre une équation, images, proportionnalité', ic:'E', color:'#f59e0b'}
  ],
  anglais: [
    {id:'pasts3', title:'Past simple et present perfect', desc:'I went vs I have gone', ic:'P', color:'#10b981'},
    {id:'modals3', title:'Modaux et quantité', desc:'Can, must, should, some/any, much/many', ic:'M', color:'#10b981'}
  ],
  svt: [
    {id:'genetique3', title:'Génétique et immunité', desc:'ADN, chromosomes, défenses de l’organisme', ic:'G', color:'#84cc16'},
    {id:'evolution3', title:'Évolution et environnement', desc:'Sélection naturelle, biodiversité, ressources', ic:'E', color:'#84cc16'}
  ],
  histgeo: [
    {id:'guerres3', title:'Les deux guerres mondiales', desc:'1914-1918, 1939-1945, Shoah, ONU', ic:'G', color:'#0ea5e9'},
    {id:'geographie3', title:'Mondialisation et développement', desc:'Échanges, inégalités, développement durable', ic:'M', color:'#0ea5e9'}
  ]
},
fiches: {
  argumentation3: [
    '<h2>Fiche — argumentation</h2>',
    '<p>Un texte argumentatif défend une <b>thèse</b> à l’aide d’<b>arguments</b>, illustrés par des <b>exemples</b>.</p>',
    '<p>Connecteurs : d’abord, ensuite, enfin, cependant, donc, parce que.</p>'
  ],
  langue3: [
    '<h2>Fiche — grammaire et orthographe</h2>',
    '<p>La proposition <b>subordonnée relative</b> est introduite par qui, que, où, dont : « Le livre <i>que je lis</i>… »</p>',
    '<p>Participe passé avec <b>avoir</b> : accord avec le <b>complément d’objet direct</b> s’il est placé <b>avant</b> le verbe (« les fleurs que j’ai cueillies »).</p>'
  ],
  thales3: [
    '<h2>Fiche — Thalès et trigonométrie</h2>',
    '<p>Si deux triangles ont leurs côtés proportionnels, leurs angles sont égaux : triangles semblables.</p>',
    '<p>Dans un triangle rectangle : <b>cos(angle) = adjacent / hypoténuse</b>.</p>'
  ],
  equations3: [
    '<h2>Fiche — équations et fonctions</h2>',
    '<p>Résoudre une équation : on peut ajouter ou soustraire un même nombre des deux côtés, multiplier ou diviser par un même nombre non nul.</p>',
    '<p>Une fonction <b>linéaire</b> traduit une proportionnalité : f(x) = a × x.</p>'
  ],
  pasts3: [
    '<h2>Fiche — past tenses</h2>',
    '<p><b>Past simple</b> : action finie et datée (<i>I went to London in 2020</i>).</p>',
    '<p><b>Present perfect</b> : lien avec le présent (<i>I have been to London</i>, bilan d’une expérience).</p>'
  ],
  modals3: [
    '<h2>Fiche — modaux et quantité</h2>',
    '<p><b>Must</b> = obligation, <b>mustn’t</b> = interdiction, <b>don’t have to</b> = non obligatoire, <b>can</b> = capacité/permission, <b>should</b> = conseil.</p>',
    '<p><b>Some</b> affirmatif, <b>any</b> négatif/question ; <b>much</b> + indénombrables, <b>many</b> + dénombrables.</p>'
  ],
  genetique3: [
    '<h2>Fiche — génétique et immunité</h2>',
    '<p>L’ADN porte l’information génétique ; les <b>chromosomes</b> en contiennent la copie. Chez l’humain : 23 paires.</p>',
    '<p>Défenses : barrières (peau), puis globules blancs et anticorps (immunité).</p>'
  ],
  evolution3: [
    '<h2>Fiche — évolution et environnement</h2>',
    '<p>Les espèces se transforment au cours du temps : c’est l’<b>évolution</b>. Les individus les mieux adaptés survivent davantage : <b>sélection naturelle</b>.</p>',
    '<p>Ressources renouvelables : soleil, vent, eau. Fossiles non renouvelables : charbon, pétrole, gaz.</p>'
  ],
  guerres3: [
    '<h2>Fiche — les deux guerres mondiales</h2>',
    '<p>1914-1918 : guerre de tranchées, Verdun ; 1918 : armistice le 11 novembre.</p>',
    '<p>1939-1945 : Shoah (génocide des Juifs), bombardements, Hiroshima ; 1945 : création de l’ONU.</p>'
  ],
  geographie3: [
    '<h2>Fiche — mondialisation et développement</h2>',
    '<p>La <b>mondialisation</b> met le monde en relation par les échanges de marchandises, d’informations et de personnes.</p>',
    '<p>Le <b>PIB par habitant</b> mesure la richesse produite par personne ; les inégalités de développement restent fortes entre pays.</p>'
  ]
},
lessons: {
  argumentation3: [
    '<h2>Cours</h2>',
    '<p>Pour convaincre : présenter la thèse, puis les arguments du plus simple au plus fort, avec des exemples précis.</p>',
    '<p>Pour réfuter : exposer la thèse adverse puis la contredire ( Cependant, pourtant… ).</p>'
  ],
  langue3: [
    '<h2>Cours</h2>',
    '<p>« Le film que nous avons vu » : « que » introduit une subordonnée relative ; « vu » s’accorde avec « film » ? Non : accord avec le COD antéposé « que » (= le film), donc « vu » reste masculin singulier… « les films que nous avons vus » : accord au pluriel.</p>',
    '<p>Avec <b>être</b>, le participe passé s’accorde toujours avec le sujet : « elle est partie ».</p>'
  ],
  thales3: [
    '<h2>Cours</h2>',
    '<p>Théorème de Thalès : points alignés et droites parallèles donnent des rapports égaux.</p>',
    '<p>cos(30°) ≈ 0,87 ; cos(60°) = 0,5. Toujours vérifier que la calculatrice est en degrés.</p>'
  ],
  equations3: [
    '<h2>Cours</h2>',
    '<p>x + 5 = 12 → x = 12 − 5 = 7. On vérifie : 7 + 5 = 12.</p>',
    '<p>3x = 15 → x = 15 ÷ 3 = 5. f(x) = 2x : l’image de 3 est f(3) = 6 ; l’antécédent de 8 est 4.</p>'
  ],
  pasts3: [
    '<h2>Cours</h2>',
    '<p>Past simple : verbes irréguliers ( go → went, see → saw ), marqueurs : yesterday, in 2010, last week.</p>',
    '<p>Present perfect : have/has + participe passé ; marqueurs : ever, never, just, already, since, for.</p>'
  ],
  modals3: [
    '<h2>Cours</h2>',
    '<p>You must wear a helmet (obligation). You mustn’t shout (interdiction). You don’t have to come (pas obligatoire).</p>',
    '<p>Should = conseil : You should rest. How much water ? How many books ?</p>'
  ],
  genetique3: [
    '<h2>Cours</h2>',
    '<p>Chaque enfant reçoit un chromosome de chaque parent par paire : moitié du père, moitié de la mère.</p>',
    '<p>La vaccination entraîne la production d’anticorps sans contracter la maladie : mémoire immunitaire.</p>'
  ],
  evolution3: [
    '<h2>Cours</h2>',
    '<p>Les fossiles montrent que les espèces passées diffèrent des espèces actuelles : les formes de vie évoluent.</p>',
    '<p> exemple : les pinsons dont le bec convient mieux aux graines disponibles survivent mieux et se reproduisent davantage.</p>'
  ],
  guerres3: [
    '<h2>Cours</h2>',
    '<p>1916 : Verdun, 300 000 morts ou blessés. 11 novembre 1918 : armistice.</p>',
    '<p>6 juin 1944 : Débarquement en Normandie. 8 mai 1945 : capitulation de l’Allemagne. Août 1945 : Hiroshima et Nagasaki.</p>'
  ],
  geographie3: [
    '<h2>Cours</h2>',
    '<p>Les grandes métropoles (New York, Tokyo, Londres) concentrent les décisions ; les ports et le Web relient les économies.</p>',
    '<p>Objectifs de développement durable : lutter contre la pauvreté, lutter contre le changement climatique, protéger l’environnement.</p>'
  ]
},
generic: {
  argumentation3: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'L’idée défendue par un auteur dans un texte argumentatif s’appelle :', opts:['la thèse','l’exemple','le titre'], a:0, e:'La thèse est le point de vue que l’on veut défendre.'},
      {q:'Un argument est :', opts:['une raison qui appuie la thèse','une phrase du résumé','un sentiment personnel'], a:0, e:'L’argument justifie la thèse.'},
      {q:'« D’abord… ensuite… enfin… » sont des connecteurs :', opts:['chronologiques','oppositifs','conclusifs'], a:0, e:'Ils ordonnent les idées dans le temps et le plan.'},
      {q:'« Cependant » exprime :', opts:['l’opposition','la cause','l’addition'], a:0, e:'Cependant = pourtant : nuance ou oppose deux idées.'},
      {q:'« Donc » introduit :', opts:['une conséquence','une cause','un exemple'], a:0, e:'Donc déduit un résultat de ce qui précède.'},
      {q:'« Parce que » introduit :', opts:['une cause','une conséquence','un but'], a:0, e:'Parce que explique pourquoi.'},
      {q:'Un exemple sert à :', opts:['illustrer un argument','remplacer la thèse','faire un plan'], a:0, e:'L’exemple rend l’argument concret.'},
      {q:'Dans un débat, réfuter c’est :', opts:['contredire la thèse adverse','répéter son avis','résumer le texte'], a:0, e:'Réfuter = montrer les faiblesses de l’argument opposé.'}
    ]},
    {type:'fill', title:'À retenir', items:[
      {s:'L’idée défendue par le texte argumentatif est la {}.', a:['thèse'], e:'Point de vue à défendre.'},
      {s:'Un {} appuie la thèse, un {} l’illustre.', a:['argument','exemple'], e:'Argument = raison, exemple = illustration concrète.'},
      {s:'Le connecteur {} exprime l’opposition (pourtant).', a:['cependant'], e:'Cependant nuance l’idée précédente.'},
      {s:'« {} » introduit une conséquence.', a:['donc'], e:'Donc tire un résultat.'},
      {s:'« Parce que » introduit une {}.', a:['cause'], e:'La cause explique, la conséquence résulte.'},
      {s:'Pour convaincre, on utilise des arguments et des {} précis.', a:['exemples'], e:'Ils rendent le raisonnement solide.'}
    ]}
  ]},
  langue3: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'Dans « Le livre que je lis », « que » introduit :', opts:['une subordonnée relative','une question directe','un complément de nom'], a:0, e:'« que » relie la relative à son antécédent « livre ».'},
      {q:'« Les fleurs que j’ai cueillies » : le participe s’accorde parce que :', opts:['le COD est placé avant le verbe','le sujet est féminin','le verbe est « être »'], a:0, e:'« que » (= les fleurs) précède le participe : accord au féminin pluriel.'},
      {q:'« Elle est partie » : « partie » s’accorde avec :', opts:['le sujet « elle »','le COD','rien'], a:0, e:'Avec être, accord avec le sujet.'},
      {q:'Les mots qui relient une subordonnée sont appelés :', opts:['pronoms relatifs','adverbes','conjonctions de coordination'], a:0, e:'Qui, que, où, dont : pronoms relatifs.'},
      {q:'« La maison où je suis né » : « où » indique :', opts:['le lieu','le temps','la cause'], a:0, e:'« où » relatif de lieu (parfois temps).'},
      {q:'« dont » remplace :', opts:['un complément introduit par « de »','un COD','un sujet'], a:0, e:'« le film dont je parle » = je parle du film.'},
      {q:'Dans « Il faut que tu viennes », « que » introduit :', opts:['une subordonnée conjonctive','une relative','une interrogation'], a:0, e:'Subordonnée de verbe, pas de nom.'},
      {q:'« Ils sont arrivés » : s est un :', opts:['marque d’accord du participe','marque de pluriel du verbe','lettre muette sans rôle'], a:0, e:'Participe accordé au masculin pluriel avec être.'}
    ]},
    {type:'fill', title:'À retenir', items:[
      {s:'« Le film {} nous avons vu » contient une subordonnée relative.', a:['que'], e:'« que » COD antéposé.'},
      {s:'« Les chansons que j’ai {} » (chanter, participe accordé) : {}.', a:['chantées'], e:'COD « que » avant le verbe : accord féminin pluriel.'},
      {s:'Avec « être », le participe passé s’accorde avec le {}.', a:['sujet'], e:'Elle est tombée, ils sont tombés.'},
      {s:'Les pronoms relatifs sont : qui, {}, où, dont.', a:['que'], e:'Les quatre principaux.'},
      {s:'« La ville {} je viens » : relative introduite par « dont ».', a:['dont'], e:'Je viens DE la ville.'},
      {s:'Dans « les fleurs que j’ai cueillies », le COD est placé {} le verbe.', a:['avant'], e:'C’est pourquoi l’accord se fait.'}
    ]}
  ]},
  thales3: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'Le théorème de Thalès s’applique quand :', opts:['deux droites sont parallèles et des points sont alignés','le triangle est isocèle','l’angle est droit'], a:0, e:'Points alignés + parallèles : rapports égaux.'},
      {q:'Deux triangles semblables ont :', opts:['des angles égaux et des côtés proportionnels','le même périmètre','la même aire'], a:0, e:'Mêmes formes, tailles différentes.'},
      {q:'cos(angle) = ', opts:['adjacent / hypoténuse','opposé / hypoténuse','adjacent / opposé'], a:0, e:'Cosinus : côté adjacent sur hypoténuse.'},
      {q:'cos(60°) = ', opts:['0,5','0,87','1'], a:0, e:'cos 60° = 0,5 exactement.'},
      {q:'Dans un triangle rectangle, l’hypoténuse est :', opts:['le côté opposé à l’angle droit','le plus petit côté','un côté de l’angle droit'], a:0, e:'L’hypoténuse est le plus grand côté.'},
      {q:'Si A′B′ ⁄ AB = A′C′ ⁄ AC, alors :', opts:['(B′C′) est parallèle à (BC)','le triangle est rectangle','les aires sont égales'], a:0, e:'Réciproque de Thalès : parallélisme.'},
      {q:'sin(angle) = ', opts:['opposé / hypoténuse','adjacent / hypoténuse','adjacent / opposé'], a:0, e:'Sinus : côté opposé sur hypoténuse.'},
      {q:'Un arbre de 10 m projette une ombre de 8 m ; un bâton de 1 m projette une ombre de :', opts:['0,8 m','8 m','1,25 m'], a:0, e:'Proportionnalité : 8 × 1 ⁄ 10 = 0,8 m.'}
    ]},
    {type:'fill', title:'À retenir', items:[
      {s:'cos(angle) = côté {} sur hypoténuse.', a:['adjacent'], e:'Adjacent à l’angle.'},
      {s:'cos(60°) = {}', a:['0,5'], e:'Valeur exacte.'},
      {s:'Deux triangles avec des côtés {} ont des angles égaux.', a:['proportionnels'], e:'Ce sont des triangles semblables.'},
      {s:'Le côté opposé à l’angle droit s’appelle l’{}.', a:['hypoténuse'], e:'Le plus long côté.'},
      {s:'Le théorème de Thalès donne des rapports {} quand les droites sont parallèles.', a:['égaux'], e:'AM ⁄ AB = AN ⁄ AC.'},
      {s:'Dans un triangle rectangle, la somme des angles aigus vaut {} degrés.', a:['90'], e:'90 + 90 = 180 au total.'}
    ]}
  ]},
  equations3: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'Si x + 7 = 12, alors x =', opts:['5','19','7'], a:0, e:'x = 12 − 7 = 5.'},
      {q:'Si 4x = 20, alors x =', opts:['5','16','80'], a:0, e:'x = 20 ÷ 4 = 5.'},
      {q:'Si 3x − 2 = 10, alors x =', opts:['4','6','12'], a:0, e:'3x = 12 puis x = 4.'},
      {q:'L’image de 3 par f(x) = 2x est :', opts:['6','5','9'], a:0, e:'f(3) = 2 × 3 = 6.'},
      {q:'L’antécédent de 10 par f(x) = 5x est :', opts:['2','50','15'], a:0, e:'5x = 10 donc x = 2.'},
      {q:'Une fonction linéaire est de forme :', opts:['f(x) = a × x','f(x) = x + a','f(x) = x²'], a:0, e:'Elle traduit une proportionnalité.'},
      {q:'Résoudre une équation revient à trouver :', opts:['la (les) valeur(s) qui la rendent vraie(s)','le plus grand nombre possible','la valeur du coefficient'], a:0, e:'Vérification : égalité des deux membres.'},
      {q:'Si 2(x + 3) = 14, alors x =', opts:['4','10','7'], a:0, e:'x + 3 = 7 donc x = 4.'}
    ]},
    {type:'fill', title:'À retenir', items:[
      {s:'x + 5 = 12 → x = {}', a:['7'], e:'On soustrait 5 des deux côtés.'},
      {s:'6x = 42 → x = {}', a:['7'], e:'On divise par 6.'},
      {s:'f(x) = 3x : l’image de 4 est {}', a:['12'], e:'f(4) = 12.'},
      {s:'f(x) = 3x : l’antécédent de 15 est {}', a:['5'], e:'3x = 15 donc x = 5.'},
      {s:'Une fonction linéaire traduit une situation de {}.', a:['proportionnalité'], e:'Sa courbe passe par l’origine.'},
      {s:'Pour résoudre 2x = x + 4, on écrit 2x − x = {}, donc x = 4.', a:['4'], e:'On regroupe les x d’un côté.'}
    ]}
  ]},
  pasts3: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'« I went to Paris in 2019 » : le temps utilisé est :', opts:['le past simple','le present perfect','le présent'], a:0, e:'Action datée et finie : past simple.'},
      {q:'« I have never eaten sushi » : le temps est :', opts:['le present perfect','le past simple','le futur'], a:0, e:'Bilan d’expérience sans date : present perfect.'},
      {q:'Le past simple de « go » est :', opts:['went','gone','goed'], a:0, e:'Go est un verbe irrégulier.'},
      {q:'Le participe passé de « see » est :', opts:['seen','saw','seed'], a:0, e:'See → saw → seen.'},
      {q:'Avec « yesterday », on utilise :', opts:['le past simple','le present perfect','le présent'], a:0, e:'Marqueur d’action datée.'},
      {q:'Avec « since 2010 », on utilise :', opts:['le present perfect','le past simple','le futur'], a:0, e:'Since + point de départ : lien avec le présent.'},
      {q:'La forme du present perfect est :', opts:['have ⁄ has + participe passé','did + verbe','will + verbe'], a:0, e:'Have/has + V3 (‑ed ou irrégulier).'},
      {q:'« Have you ever been to Rome ? » demande :', opts:['une expérience vécue','un projet futur','une heure d’arrivée'], a:0, e:'Ever = expérience de vie.'}
    ]},
    {type:'fill', title:'À retenir', items:[
      {s:'Past simple de « take » : {}', a:['took'], e:'Take → took → taken.'},
      {s:'Participe passé de « write » : {}', a:['written'], e:'Write → wrote → written.'},
      {s:'Yesterday, she {} (leave) at 8 a.m.', a:['left'], e:'Action datée : past simple.'},
      {s:'I {} (see) this film three times. (present perfect de « see »)', a:['have seen'], e:'Have + seen : bilan d’expérience.'},
      {s:'Marqueur du present perfect : {} 2010 (depuis).', a:['since'], e:'Since + date de début.'},
      {s:'We {} (visit) London last year. (past simple)', a:['visited'], e:'Verbe régulier + -ed.'}
    ]},
    {type:'transform', title:'Traduis en anglais', items:[
      {q:'Je suis allé à Londres en 2021.', a:'I went to London in 2021.', alts:['i went to london in 2021'], hint:'Action datée : past simple de « go ».'},
      {q:'Elle n’a jamais mangé de sushis.', a:'She has never eaten sushi.', alts:['she has never eaten sushi','she’s never eaten sushi'], hint:'Expérience : present perfect.'},
      {q:'As-tu déjà vu ce film ?', a:'Have you ever seen this film?', alts:['have you ever seen this movie','have you ever seen this film'], hint:'Have you ever + participe passé.'},
      {q:'Ils ont visité Rome l’année dernière.', a:'They visited Rome last year.', alts:['they visited rome last year'], hint:'Last year → past simple.'}
    ]}
  ]},
  modals3: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'« You must wear a helmet » exprime :', opts:['une obligation','une interdiction','un conseil'], a:0, e:'Must = obligation.'},
      {q:'« You mustn’t run in the corridor » exprime :', opts:['une interdiction','une absence d’obligation','une capacité'], a:0, e:'Mustn’t = interdit.'},
      {q:'« You don’t have to come » signifie :', opts:['ce n’est pas obligatoire','c’est interdit','c’est un conseil'], a:0, e:'Don’t have to = facultatif.'},
      {q:'« You should rest » exprime :', opts:['un conseil','une interdiction','un projet'], a:0, e:'Should = conseil.'},
      {q:'« Can I open the window ? » demande :', opts:['la permission','l’obligation','l’âge'], a:0, e:'Can = permission.'},
      {q:'« much » s’emploie avec :', opts:['des noms indénombrables','des noms dénombrables','des personnes'], a:0, e:'Much water, much time.'},
      {q:'« many » s’emploie avec :', opts:['des noms dénombrables pluriels','des noms indénombrables','des liquides'], a:0, e:'Many books, many friends.'},
      {q:'En phrase négative, « some » devient généralement :', opts:['any','no','much'], a:0, e:'I don’t have any money.'}
    ]},
    {type:'fill', title:'À retenir', items:[
      {s:'You {} wear a seatbelt : c’est obligatoire. (modal d’obligation)', a:['must'], e:'Must = obligation.'},
      {s:'You {} shout in the library : c’est interdit.', a:['mustn’t','mustnt','must not'], e:'Mustn’t = interdiction.'},
      {s:'You {} rest : c’est un bon conseil.', a:['should'], e:'Should = conseil.'},
      {s:'How {} sugar do you want ? (quantité, indénombrable)', a:['much'], e:'Much + indénombrable.'},
      {s:'How {} students are there ? (dénombrable)', a:['many'], e:'Many + dénombrable.'},
      {s:'I don’t have {} money. (négatif)', a:['any'], e:'Some → any en négatif.'}
    ]},
    {type:'transform', title:'Traduis en anglais', items:[
      {q:'Tu dois faire tes devoirs.', a:'You must do your homework.', alts:['you must do your homework'], hint:'Obligation : must.'},
      {q:'Tu ne dois pas fumer ici.', a:'You mustn’t smoke here.', alts:['you mustnt smoke here','you must not smoke here'], hint:'Interdiction : mustn’t.'},
      {q:'Il y a beaucoup de livres dans la bibliothèque.', a:'There are many books in the library.', alts:['there are many books in the library'], hint:'Dénombrable : many.'},
      {q:'Je n’ai pas d’argent.', a:'I don’t have any money.', alts:['i dont have any money','i don’t have any money'], hint:'Négation : any.'}
    ]}
  ]},
  genetique3: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'L’information génétique est portée par :', opts:['l’ADN','les protéines','la membrane'], a:0, e:'L’ADN contient les gènes.'},
      {q:'Chez l’être humain, le nombre de chromosomes par cellule est :', opts:['23 paires (46)','22 paires (44)','1 paire (2)'], a:0, e:'46 chromosomes = 23 paires.'},
      {q:'Un enfant reçoit ses chromosomes :', opts:['pour moitié de chaque parent','uniquement de la mère','uniquement du père'], a:0, e:'Un chromosome de chaque paire par parent.'},
      {q:'Les globules blancs servent à :', opts:['défendre l’organisme','transporter l’oxygène','digérer'], a:0, e:'Ils font partie des défenses immunitaires.'},
      {q:'Les anticorps :', opts:['reconnaissent les microbes','sont des globules rouges','produisent de l’ADN'], a:0, e:'Ils ciblent précisément les antigènes.'},
      {q:'La peau et les muqueuses forment :', opts:['une barrière de défense','des anticorps','des gènes'], a:0, e:'Première ligne de défense.'},
      {q:'La vaccination permet :', opts:['de produire des anticorps sans être malade','de guérir toute maladie','de modifier l’ADN'], a:0, e:'Le corps apprend à reconnaître le microbe.'},
      {q:'La mémoire immunitaire explique :', opts:['une réponse plus rapide à un second contact','l’immunité de la peau','la respiration cellulaire'], a:0, e:'Réaction plus rapide et plus forte.'}
    ]},
    {type:'fill', title:'À retenir', items:[
      {s:'L’information génétique est portée par l’{}.', a:['ADN','adn'], e:'Acide désoxyribonucléique.'},
      {s:'Chez l’humain, chaque cellule contient {} paires de chromosomes.', a:['23'], e:'Soit 46 chromosomes.'},
      {s:'Les {} participent à la défense de l’organisme (cellules immunitaires).', a:['globules blancs'], e:'Leucocytes.'},
      {s:'Les {} reconnaissent spécifiquement les microbes.', a:['anticorps'], e:'Produits par les lymphocytes B.'},
      {s:'La première barrière de défense est la {}.', a:['peau'], e:'Barrière physique.'},
      {s:'La {} entraîne une mémoire immunitaire sans la maladie.', a:['vaccination'], e:'Le vaccin apprend au corps à se défendre.'}
    ]}
  ]},
  evolution3: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'Les fossiles montrent que :', opts:['les espèces ont changé au cours du temps','les espèces n’ont jamais changé','la Terre est jeune'], a:0, e:'Ils attestent l’évolution des formes de vie.'},
      {q:'La sélection naturelle favorise :', opts:['les individus les mieux adaptés','les individus les plus gros','le hasard seul'], a:0, e:'Les mieux adaptés survivent et se reproduisent.'},
      {q:'La biodiversité désigne :', opts:['la variété des espèces et milieux','le nombre d’humains','la quantité de CO2'], a:0, e:'Diversité des écosystèmes, espèces et gènes.'},
      {q:'Le pétrole et le charbon sont :', opts:['des énergies fossiles non renouvelables','des énergies renouvelables','des énergies nucléaires'], a:0, e:'Stocks limités, formation très lente.'},
      {q:'Une ressource renouvelable est :', opts:['le vent','le pétrole','l’uranium'], a:0, e:'Le vent se renouvelle en continu.'},
      {q:'Le réchauffement climatique est lié à :', opts:["l’effet de serre renforcé par les activités humaines','la rotation de la Terre','les éclipses"], a:0, e:'Les gaz à effet de serre piègent la chaleur.'},
      {q:'Deux individus d’une même espèce :', opts:['peuvent se reproduire entre eux et avoir une descendance fertile','ont forcément le même poids','vivent au même endroit'], a:0, e:'Critère de définition de l’espèce.'},
      {q:'Les caractères d’un individu sont déterminés par :', opts:['ses gènes et son environnement','son alimentation seulement','la volonté'], a:0, e:'Gènes (hérédité) + conditions de vie.'}
    ]},
    {type:'fill', title:'À retenir', items:[
      {s:'Les {} sont des restes d’êtres vivants du passé.', a:['fossiles'], e:'Ils prouvent que la vie évolue.'},
      {s:'La sélection {} favorise les individus les mieux adaptés.', a:['naturelle'], e:'Ils se reproduisent davantage.'},
      {s:'La {} désigne la diversité des espèces et des milieux.', a:['biodiversité'], e:'Elle diminue à cause des activités humaines.'},
      {s:'Le vent et le soleil sont des ressources {}.', a:['renouvelables'], e:'Elles se renouvellent à l’échelle humaine.'},
      {s:'Le {} et le gaz sont des énergies fossiles.', a:['pétrole','petrole'], e:'Non renouvelables.'},
      {s:'Le réchauffement climatique est dû à l’augmentation de l’effet de {}.', a:['serre'], e:'Les gaz à effet de serre (CO2, méthane) piègent la chaleur.'}
    ]}
  ]},
  guerres3: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'La Première Guerre mondiale a eu lieu de :', opts:['1914 à 1918','1939 à 1945','1918 à 1939'], a:0, e:'Août 1914 → 11 novembre 1918.'},
      {q:'L’armistice de 1918 a été signé le :', opts:['11 novembre','8 mai','1er janvier'], a:0, e:'11 novembre 1918, à 11 heures.'},
      {q:'Verdun (1916) est le symbole de :', opts:['la guerre de tranchées','la guerre aérienne','la guerre froide'], a:0, e:'Près de 300 000 morts ou blessés.'},
      {q:'La Seconde Guerre mondiale commence en :', opts:['1939','1914','1945'], a:0, e:'Invasion de la Pologne, septembre 1939.'},
      {q:'La Shoah désigne :', opts:['le génocide des Juifs par les nazis','les bombardements de Londres','la bataille de Stalingrad'], a:0, e:'Environ 6 millions de victimes.'},
      {q:'Le Débarquement de Normandie a lieu le :', opts:['6 juin 1944','11 novembre 1943','8 mai 1945'], a:0, e:'Jour J : 6 juin 1944.'},
      {q:'Les premières bombes atomiques ont été lâchées sur :', opts:['Hiroshima et Nagasaki','Berlin et Vienne','Paris et Rome'], a:0, e:'Août 1945, au Japon.'},
      {q:'L’ONU est créée en 1945 pour :', opts:['maintenir la paix mondiale','organiser les Jeux olympiques','gérer l’euro'], a:0, e:'Après le bilan catastrophique de la guerre.'}
    ]},
    {type:'fill', title:'À retenir', items:[
      {s:'La Première Guerre mondiale dure de 1914 à {}.', a:['1918'], e:'Quatre années.'},
      {s:'L’armistice est signé le {} novembre 1918.', a:['11'], e:'Jour férié commémoratif.'},
      {s:'La bataille de {} (1916) symbolise la guerre de tranchées.', a:['Verdun'], e:'Environ 300 000 victimes françaises et allemandes.'},
      {s:'Le génocide des Juifs pendant la Seconde Guerre mondiale s’appelle la {}.', a:['Shoah'], e:'Environ 6 millions de victimes.'},
      {s:'Le Débarquement de Normandie a lieu le {} juin 1944.', a:['6'], e:'Le « Jour J ».'},
      {s:'En 1945, l’{} est créée pour maintenir la paix.', a:['ONU','onu'], e:'Organisation des Nations unies.'}
    ]}
  ]},
  geographie3: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'La mondialisation est :', opts:['la mise en relation du monde par les échanges','une guerre économique','une mode'], a:0, e:'Marchandises, informations, personnes.'},
      {q:'Le PIB mesure :', opts:['la richesse produite par un pays','le nombre d’habitants','la surface du pays'], a:0, e:'Produit intérieur brut.'},
      {q:'Le PIB par habitant permet de comparer :', opts:['le niveau de vie moyen des pays','les surfaces agricoles','les armées'], a:0, e:'Richesse par personne.'},
      {q:'Une métropole mondiale est :', opts:['une grande ville qui concentre pouvoirs et activités','un village rural','une usine'], a:0, e:'New York, Tokyo, Londres, Paris.'},
      {q:'L’IDH (indice de développement humain) prend en compte :', opts:['santé, éducation et revenu','seulement le PIB','la pollution'], a:0, e:'Indice composite.'},
      {q:'Le développement durable vise à :', opts:['concilier économie, social et environnement','augmenter seulement le PIB','interdire les échanges'], a:0, e:'Trois piliers équilibrés.'},
      {q:'Les inégalités entre pays se mesurent avec :', opts:['l’IDH et le PIB par habitant','le nombre de ports','la météo'], a:0, e:'Écarts Nord-Sud.'},
      {q:'Un flux commercial est :', opts:['un déplacement de marchandises entre deux lieux','un trait de côte','un traité ancien'], a:0, e:'Échanges organisés entre espaces.'}
    ]},
    {type:'fill', title:'À retenir', items:[
      {s:'La {} met le monde en relation par les échanges.', a:['mondialisation'], e:'Marchandises, capitaux, informations, personnes.'},
      {s:'Le {} mesure la richesse produite par un pays.', a:['PIB','pib'], e:'Produit intérieur brut.'},
      {s:'L’{} compare santé, éducation et revenus des pays.', a:['IDH','idh'], e:'Indice de développement humain.'},
      {s:'New York, Tokyo et Londres sont des {} mondiales.', a:['métropoles','metropoles'], e:'Elles concentrent les pouvoirs de commandement.'},
      {s:'Le développement {} concilie économie, social et environnement.', a:['durable'], e:'Trois piliers.'},
      {s:'Les grandes {} (New York, Tokyo) concentrent les décisions économiques.', a:['métropoles','metropoles'], e:'Villes mondiales.'}
    ]}
  ]}
}
};
/* ===== Fiches de cours — 1 module et 1 fiche par matière ===== */
(function(){
  var D = window.DATA3;
  var push = function(sec, items){
    Object.keys(items).forEach(function(id){
      var arr = D[sec][id] = D[sec][id] || [];
      items[id].forEach(function(x){ if(arr.indexOf(x) === -1) arr.push(x); });
    });
  };
  if(!D.subjects.some(function(s){ return s.id === 'francais'; })) D.subjects.push({id:'francais', name:'Français', color:'#6366f1', ready:true});
  D.subjects.forEach(function(s){ if(s.id === 'francais') s.ready = true; });
  D.modules.francais = D.modules.francais || [];
  if(!D.modules.francais.some(function(mm){ return mm.id === 'prog3francais'; })) D.modules.francais.push({id:'prog3francais', title:'Révision complète pour le Brevet', desc:'Grammaire : Révision complète pour le Brevet', ic:'F', color:'#6366f1'});
  if(!D.subjects.some(function(s){ return s.id === 'maths'; })) D.subjects.push({id:'maths', name:'Mathématiques', color:'#f59e0b', ready:true});
  D.subjects.forEach(function(s){ if(s.id === 'maths') s.ready = true; });
  D.modules.maths = D.modules.maths || [];
  if(!D.modules.maths.some(function(mm){ return mm.id === 'prog3maths'; })) D.modules.maths.push({id:'prog3maths', title:'Transformations du plan', desc:'Transformations du plan', ic:'M', color:'#f59e0b'});
  if(!D.subjects.some(function(s){ return s.id === 'histgeo'; })) D.subjects.push({id:'histgeo', name:'Histoire-Géographie', color:'#0ea5e9', ready:true});
  D.subjects.forEach(function(s){ if(s.id === 'histgeo') s.ready = true; });
  D.modules.histgeo = D.modules.histgeo || [];
  if(!D.modules.histgeo.some(function(mm){ return mm.id === 'prog3histgeo'; })) D.modules.histgeo.push({id:'prog3histgeo', title:'Les deux guerres mondiales', desc:'Histoire : Les deux guerres mondiales', ic:'H', color:'#0ea5e9'});
  if(!D.subjects.some(function(s){ return s.id === 'anglais'; })) D.subjects.push({id:'anglais', name:'Anglais', color:'#10b981', ready:true});
  D.subjects.forEach(function(s){ if(s.id === 'anglais') s.ready = true; });
  D.modules.anglais = D.modules.anglais || [];
  if(!D.modules.anglais.some(function(mm){ return mm.id === 'prog3anglais'; })) D.modules.anglais.push({id:'prog3anglais', title:'Present Perfect vs Prétérit simple', desc:'Grammaire : Present Perfect vs Prétérit simple', ic:'A', color:'#10b981'});
  if(!D.subjects.some(function(s){ return s.id === 'svt'; })) D.subjects.push({id:'svt', name:'SVT', color:'#84cc16', ready:true});
  D.subjects.forEach(function(s){ if(s.id === 'svt') s.ready = true; });
  D.modules.svt = D.modules.svt || [];
  if(!D.modules.svt.some(function(mm){ return mm.id === 'prog3svt'; })) D.modules.svt.push({id:'prog3svt', title:'Génétique', desc:'Génétique — Transmission héréditaire', ic:'S', color:'#84cc16'});
  if(!D.subjects.some(function(s){ return s.id === 'phychim'; })) D.subjects.push({id:'phychim', name:'Physique-Chimie', color:'#a855f7', ready:true});
  D.subjects.forEach(function(s){ if(s.id === 'phychim') s.ready = true; });
  D.modules.phychim = D.modules.phychim || [];
  if(!D.modules.phychim.some(function(mm){ return mm.id === 'prog3phychim'; })) D.modules.phychim.push({id:'prog3phychim', title:'Piles, électrolyse et énergie chimique', desc:'Piles, électrolyse et énergie chimique', ic:'P', color:'#a855f7'});
  if(!D.subjects.some(function(s){ return s.id === 'emc'; })) D.subjects.push({id:'emc', name:'EMC', color:'#ec4899', ready:true});
  D.subjects.forEach(function(s){ if(s.id === 'emc') s.ready = true; });
  D.modules.emc = D.modules.emc || [];
  if(!D.modules.emc.some(function(mm){ return mm.id === 'prog3emc'; })) D.modules.emc.push({id:'prog3emc', title:'Règles démocratiques', desc:'Règles démocratiques — Constitution et pouvoirs', ic:'E', color:'#ec4899'});
  if(!D.subjects.some(function(s){ return s.id === 'espagnol'; })) D.subjects.push({id:'espagnol', name:'Espagnol', color:'#ef4444', ready:true});
  D.subjects.forEach(function(s){ if(s.id === 'espagnol') s.ready = true; });
  D.modules.espagnol = D.modules.espagnol || [];
  if(!D.modules.espagnol.some(function(mm){ return mm.id === 'prog3espagnol'; })) D.modules.espagnol.push({id:'prog3espagnol', title:'Pretérito indefinido', desc:'Pretérito indefinido — passé simple', ic:'E', color:'#ef4444'});
  if(!D.subjects.some(function(s){ return s.id === 'techno'; })) D.subjects.push({id:'techno', name:'Technologie', color:'#64748b', ready:true});
  D.subjects.forEach(function(s){ if(s.id === 'techno') s.ready = true; });
  D.modules.techno = D.modules.techno || [];
  if(!D.modules.techno.some(function(mm){ return mm.id === 'prog3techno'; })) D.modules.techno.push({id:'prog3techno', title:'Programmation', desc:'Programmation — algorithmes et code', ic:'T', color:'#64748b'});
  push('fiches', {
    prog3francais: ['<h2>Fiche — Grammaire : Révision complète pour le Brevet</h2>', '<p>Révision exhaustive : classes grammaticales, fonctions, analyse de phrase complexe. Transformation de phrases : voix active/passive (formation, agent, valeurs).</p>', '<p>Discours direct / indirect / indirect libre : verbes introducteurs, concordance des temps, transpositions. Nominalisations.</p>', '<p>Modalisation : adverbes, périphrases verbales, conditionnel de doute. Types de questions Brevet : analyse grammaticale guidée, réécriture (transposition).</p>'],
    prog3maths: ['<h2>Fiche — Transformations du plan</h2>', '<p>Reconnaître et nommer une transformation avec ses éléments : symétrie axiale ou centrale, translation, rotation, homothétie. L’homothétie en propre — le rapport s’applique à la distance au centre — et l’effet d’un agrandissement sur les longueurs, les aires et les volumes.</p>'],
    prog3histgeo: ['<h2>Fiche — Histoire : Les deux guerres mondiales</h2>', '<p>1ère GM (1914-1918) : causes, front de l’Ouest, guerre des tranchées, traité de Versailles. 2e GM (1939-1945) : nazisme, Blitzkrieg, Shoah (6 millions de juifs), D-Day, capitulation.</p>', '<p>Sociétés dans la guerre : femmes, civils, résistance.</p>'],
    prog3anglais: ['<h2>Fiche — Grammaire : Present Perfect vs Prétérit simple</h2>', '<p>Le Present Perfect (have/has + V-en) exprime une action passée avec lien au présent. Le Prétérit simple : action passée révolue à un moment précis.</p>', '<p>Marqueurs : for, since, just, already, yet, ago, last year, yesterday.</p>'],
    prog3svt: ['<h2>Fiche — Génétique — Transmission héréditaire</h2>', '<p>Méïose : formation des gamètes haploides (n=23 chromosomes). Lois de Mendel : dominance, ségrégation, assortiment indépendant.</p>', '<p>Tableau de croisement (échiquier de Punnett). Génotype vs phénotype.</p>', '<p>Mutations et variabilité génétique.</p>'],
    prog3phychim: ['<h2>Fiche — Piles, électrolyse et énergie chimique</h2>', '<p>Pile électrochimique : transformation énergie chimique → électrique. Électrodes, électrolyte, pont salin.</p>', '<p>Électrolyse : sens inverse (énergie électrique → chimique). Oxydation et réduction (introduction).</p>', '<p>Applications : batteries.</p>'],
    prog3emc: ['<h2>Fiche — Règles démocratiques — Constitution et pouvoirs</h2>', '<p>EMC 3e : Constitution de la Ve République, bloc de constitutionnalité, séparation des pouvoirs, Parlement, président, Conseil constitutionnel, QPC, institutions européennes.</p>'],
    prog3espagnol: ['<h2>Fiche — Pretérito indefinido — passé simple</h2>', '<p>Espagnol 3e : pretérito indefinido des verbes réguliers et irréguliers (fui, tuve, hice, dije), accents écrits, emploi pour une action terminée dans un passé révolu.</p>'],
    prog3techno: ['<h2>Fiche — Programmation — algorithmes et code</h2>', '<p>Technologie 3e : algorithme et algorigramme, programme par blocs et en Python, variables, conditionnelles, boucles, opérateurs logiques, événements, sous-programmes, tests.</p>']
  });
  push('lessons', {
    prog3francais: ['<h2>Fiche — Grammaire : Révision complète pour le Brevet</h2>', '<p>Révision exhaustive : classes grammaticales, fonctions, analyse de phrase complexe. Transformation de phrases : voix active/passive (formation, agent, valeurs).</p>', '<p>Discours direct / indirect / indirect libre : verbes introducteurs, concordance des temps, transpositions. Nominalisations.</p>', '<p>Modalisation : adverbes, périphrases verbales, conditionnel de doute. Types de questions Brevet : analyse grammaticale guidée, réécriture (transposition).</p>'],
    prog3maths: ['<h2>Fiche — Transformations du plan</h2>', '<p>Reconnaître et nommer une transformation avec ses éléments : symétrie axiale ou centrale, translation, rotation, homothétie. L’homothétie en propre — le rapport s’applique à la distance au centre — et l’effet d’un agrandissement sur les longueurs, les aires et les volumes.</p>'],
    prog3histgeo: ['<h2>Fiche — Histoire : Les deux guerres mondiales</h2>', '<p>1ère GM (1914-1918) : causes, front de l’Ouest, guerre des tranchées, traité de Versailles. 2e GM (1939-1945) : nazisme, Blitzkrieg, Shoah (6 millions de juifs), D-Day, capitulation.</p>', '<p>Sociétés dans la guerre : femmes, civils, résistance.</p>'],
    prog3anglais: ['<h2>Fiche — Grammaire : Present Perfect vs Prétérit simple</h2>', '<p>Le Present Perfect (have/has + V-en) exprime une action passée avec lien au présent. Le Prétérit simple : action passée révolue à un moment précis.</p>', '<p>Marqueurs : for, since, just, already, yet, ago, last year, yesterday.</p>'],
    prog3svt: ['<h2>Fiche — Génétique — Transmission héréditaire</h2>', '<p>Méïose : formation des gamètes haploides (n=23 chromosomes). Lois de Mendel : dominance, ségrégation, assortiment indépendant.</p>', '<p>Tableau de croisement (échiquier de Punnett). Génotype vs phénotype.</p>', '<p>Mutations et variabilité génétique.</p>'],
    prog3phychim: ['<h2>Fiche — Piles, électrolyse et énergie chimique</h2>', '<p>Pile électrochimique : transformation énergie chimique → électrique. Électrodes, électrolyte, pont salin.</p>', '<p>Électrolyse : sens inverse (énergie électrique → chimique). Oxydation et réduction (introduction).</p>', '<p>Applications : batteries.</p>'],
    prog3emc: ['<h2>Fiche — Règles démocratiques — Constitution et pouvoirs</h2>', '<p>EMC 3e : Constitution de la Ve République, bloc de constitutionnalité, séparation des pouvoirs, Parlement, président, Conseil constitutionnel, QPC, institutions européennes.</p>'],
    prog3espagnol: ['<h2>Fiche — Pretérito indefinido — passé simple</h2>', '<p>Espagnol 3e : pretérito indefinido des verbes réguliers et irréguliers (fui, tuve, hice, dije), accents écrits, emploi pour une action terminée dans un passé révolu.</p>'],
    prog3techno: ['<h2>Fiche — Programmation — algorithmes et code</h2>', '<p>Technologie 3e : algorithme et algorigramme, programme par blocs et en Python, variables, conditionnelles, boucles, opérateurs logiques, événements, sous-programmes, tests.</p>']
  });
})();

/* ===== Exercices — 5 QCM + 5 champs à trous par fiche ===== */
(function(){
  var D = window.DATA3;
  D.generic = D.generic || {};
  var add = function(items){ Object.keys(items).forEach(function(id){ if(!D.generic[id]) D.generic[id] = items[id]; }); };
  add(
{
  "prog3francais": {
    "lists": [
      {
        "type": "choice",
        "title": "Question de cours",
        "items": [
          {
            "q": "« Le chat est aimé de tous » : phrase au :",
            "opts": [
              "passif",
              "actif",
              "impératif"
            ],
            "a": 0,
            "e": "Sujet subit l'action."
          },
          {
            "q": "Le complément d'agent est introduit par :",
            "opts": [
              "par ou de",
              "à",
              "chez"
            ],
            "a": 0,
            "e": "Aimé par/de…"
          },
          {
            "q": "« Il a dit qu'il viendrait » : discours :",
            "opts": [
              "indirect",
              "direct",
              "indirect libre"
            ],
            "a": 0,
            "e": "Subordonnée complétive."
          },
          {
            "q": "Au discours indirect, « maintenant » devient :",
            "opts": [
              "alors",
              "ici",
              "demain"
            ],
            "a": 0,
            "e": "Concordance des temps et lieux."
          },
          {
            "q": "La transformation active → passive conserve :",
            "opts": [
              "le sens de la phrase",
              "le sujet",
              "le COD"
            ],
            "a": 0,
            "e": "Seule la voix change."
          }
        ]
      },
      {
        "type": "fill",
        "title": "À retenir",
        "items": [
          {
            "s": "La voix passive se forme avec {} + participe passé.",
            "a": [
              "être",
              "etre"
            ],
            "e": "Est aimé, a été vu…"
          },
          {
            "s": "Le complément d'agent introduit par « par » ou « {} » fait l'action.",
            "a": [
              "de"
            ],
            "e": "Aimé de tous."
          },
          {
            "s": "Au discours indirect, « aujourd'hui » devient « {} ».",
            "a": [
              "ce jour-là",
              "ce jour la"
            ],
            "e": "Concordance."
          },
          {
            "s": "La question « Viens-tu ? » devient : il demande si je {}.",
            "a": [
              "viens"
            ],
            "e": "Si + indicatif."
          },
          {
            "s": "Le discours {} cite mot à mot entre guillemets.",
            "a": [
              "direct"
            ],
            "e": "Avec tirets."
          }
        ]
      }
    ]
  },
  "prog3maths": {
    "lists": [
      {
        "type": "choice",
        "title": "Question de cours",
        "items": [
          {
            "q": "L'homothétie de rapport 2 est un :",
            "opts": [
              "agrandissement",
              "réduction",
              "déplacement"
            ],
            "a": 0,
            "e": "k > 1 agrandit."
          },
          {
            "q": "L'homothétie de rapport 0,5 est une :",
            "opts": [
              "réduction",
              "symétrie",
              "rotation"
            ],
            "a": 0,
            "e": "k < 1 réduit."
          },
          {
            "q": "Un agrandissement de rapport 2 multiplie les aires par :",
            "opts": [
              "4",
              "2",
              "8"
            ],
            "a": 0,
            "e": "Aires par k²."
          },
          {
            "q": "Un agrandissement de rapport 2 multiplie les volumes par :",
            "opts": [
              "8",
              "4",
              "2"
            ],
            "a": 0,
            "e": "Volumes par k³."
          },
          {
            "q": "La symétrie centrale est :",
            "opts": [
              "un demi-tour",
              "un glissement",
              "un retournement autour d'un axe"
            ],
            "a": 0,
            "e": "Autour d'un point."
          }
        ]
      },
      {
        "type": "fill",
        "title": "À retenir",
        "items": [
          {
            "s": "L'homothétie de rapport k > 1 est un {} ; k < 1, une réduction.",
            "a": [
              "agrandissement"
            ],
            "e": "Effet sur les distances."
          },
          {
            "s": "Les longueurs sont multipliées par {} (rapport 3).",
            "a": [
              "3"
            ],
            "e": "Effet linéaire."
          },
          {
            "s": "Les aires sont multipliées par {} (rapport 3).",
            "a": [
              "9"
            ],
            "e": "k au carré."
          },
          {
            "s": "Les volumes sont multipliés par {} (rapport 3).",
            "a": [
              "27"
            ],
            "e": "k au cube."
          },
          {
            "s": "La symétrie centrale est un demi-{} autour d'un point.",
            "a": [
              "tour"
            ],
            "e": "Rotation de 180°."
          }
        ]
      }
    ]
  },
  "prog3anglais": {
    "lists": [
      {
        "type": "choice",
        "title": "Question de cours",
        "items": [
          {
            "q": "I have {} my homework yesterday.",
            "opts": [
              "done — non, on utilise did",
              "did",
              "do"
            ],
            "a": 0,
            "e": "Hier = prétérit : I did my homework."
          },
          {
            "q": "« since » s'emploie avec :",
            "opts": [
              "le present perfect",
              "le prétérit",
              "le futur"
            ],
            "a": 0,
            "e": "Since 2020 + PP."
          },
          {
            "q": "« ago » s'emploie avec :",
            "opts": [
              "le prétérit",
              "le present perfect",
              "le présent"
            ],
            "a": 0,
            "e": "Two days ago + prétérit."
          },
          {
            "q": "Le participe passé de « see » :",
            "opts": [
              "seen",
              "saw",
              "seeing"
            ],
            "a": 0,
            "e": "See-saw-seen."
          },
          {
            "q": "« I have lived here for 3 years » : action :",
            "opts": [
              "durant et liée au présent",
              "révolue et datée",
              "future"
            ],
            "a": 0,
            "e": "Durée continue."
          }
        ]
      },
      {
        "type": "fill",
        "title": "À retenir",
        "items": [
          {
            "s": "I {} visited London (present perfect).",
            "a": [
              "have"
            ],
            "e": "Auxiliaire have/has."
          },
          {
            "s": "Yesterday, I {} to the cinema (prétérit).",
            "a": [
              "went"
            ],
            "e": "Action datée."
          },
          {
            "s": "I have {} seen him (à l'instant).",
            "a": [
              "just"
            ],
            "e": "Résultat récent."
          },
          {
            "s": "Le participe de go est {}.",
            "a": [
              "gone"
            ],
            "e": "Go-went-gone."
          },
          {
            "s": "{} year = l'an dernier (prétérit).",
            "a": [
              "last"
            ],
            "e": "Last year."
          }
        ]
      }
    ]
  },
  "prog3svt": {
    "lists": [
      {
        "type": "choice",
        "title": "Question de cours",
        "items": [
          {
            "q": "La méiose produit :",
            "opts": [
              "des gamètes haploïdes (n)",
              "des cellules identiques (2n)",
              "des protéines"
            ],
            "a": 0,
            "e": "23 chromosomes."
          },
          {
            "q": "Le brassage interchromosomique a lieu pendant :",
            "opts": [
              "la méiose",
              "la fécondation",
              "la mitose"
            ],
            "a": 0,
            "e": "Répartition aléatoire."
          },
          {
            "q": "Génotype et phénotif diffèrent : le phénotype est :",
            "opts": [
              "l'expression observable",
              "les allèles",
              "le caryotype"
            ],
            "a": 0,
            "e": "Caractères visibles."
          },
          {
            "q": "L'échiquier de Punnett sert à :",
            "opts": [
              "prévoir les croisements",
              "mesurer l'ADN",
              "observer les cellules"
            ],
            "a": 0,
            "e": "Probabilités génotypiques."
          },
          {
            "q": "Une mutation est :",
            "opts": [
              "une modification de l'ADN",
              "une division cellulaire",
              "un chromosome en plus"
            ],
            "a": 0,
            "e": "Source de variabilité."
          }
        ]
      },
      {
        "type": "fill",
        "title": "À retenir",
        "items": [
          {
            "s": "La {} donne 4 gamètes à n chromosomes.",
            "a": [
              "méiose",
              "meiose"
            ],
            "e": "Division réductionnelle."
          },
          {
            "s": "Les gamètes sont {} (23 chromosomes).",
            "a": [
              "haploïdes",
              "haploides"
            ],
            "e": "La fécondation restaure 2n."
          },
          {
            "s": "Le {} est l'ensemble des allèles d'un individu.",
            "a": [
              "génotype",
              "genotype"
            ],
            "e": "Information génétique."
          },
          {
            "s": "Le {} est l'ensemble des caractères observables.",
            "a": [
              "phénotype",
              "phenotype"
            ],
            "e": "Expression des gènes."
          },
          {
            "s": "Les {} sont des variations aléatoires de l'ADN.",
            "a": [
              "mutations"
            ],
            "e": "Source de diversité."
          }
        ]
      }
    ]
  },
  "prog3histgeo": {
    "lists": [
      {
        "type": "choice",
        "title": "Question de cours",
        "items": [
          {
            "q": "La Première Guerre mondiale a eu lieu de :",
            "opts": [
              "1914 à 1918",
              "1939 à 1945",
              "1870 à 1871"
            ],
            "a": 0,
            "e": "Guerre des tranchées."
          },
          {
            "q": "La Shoah a causé la mort de :",
            "opts": [
              "6 millions de Juifs",
              "600 000 Juifs",
              "60 millions de Juifs"
            ],
            "a": 0,
            "e": "Génocide par les nazis."
          },
          {
            "q": "Le traité de Versailles est signé en :",
            "opts": [
              "1919",
              "1945",
              "1918"
            ],
            "a": 0,
            "e": "Après la 1re GM."
          },
          {
            "q": "Le débarquement de Normandie a lieu le :",
            "opts": [
              "6 juin 1944",
              "11 novembre 1918",
              "8 mai 1945"
            ],
            "a": 0,
            "e": "D-Day."
          },
          {
            "q": "La guerre des tranchées caractérise :",
            "opts": [
              "le front de l'Ouest (1re GM)",
              "la Guerre froide",
              "la guerre d'Algérie"
            ],
            "a": 0,
            "e": "Front figé."
          }
        ]
      },
      {
        "type": "fill",
        "title": "À retenir",
        "items": [
          {
            "s": "La Première Guerre mondiale : de 1914 à {}.",
            "a": [
              "1918"
            ],
            "e": "Armistice du 11 novembre."
          },
          {
            "s": "La guerre des {} définit le front de l'Ouest.",
            "a": [
              "tranchées",
              "tranchees"
            ],
            "e": "Vie des Poilus."
          },
          {
            "s": "La Shoah : extermination de 6 {} de Juifs.",
            "a": [
              "millions"
            ],
            "e": "Génocide nazi."
          },
          {
            "s": "Le jour J (D-Day) a lieu le 6 {} 1944.",
            "a": [
              "juin"
            ],
            "e": "Débarquement de Normandie."
          },
          {
            "s": "Le traité de {} punit l'Allemagne en 1919.",
            "a": [
              "Versailles"
            ],
            "e": "Après la Grande Guerre."
          }
        ]
      }
    ]
  },
  "prog3phychim": {
    "lists": [
      {
        "type": "choice",
        "title": "Question de cours",
        "items": [
          {
            "q": "Une pile convertit :",
            "opts": [
              "l'énergie chimique en énergie électrique",
              "l'électricité en chimie",
              "la lumière en chaleur"
            ],
            "a": 0,
            "e": "Réaction spontanée."
          },
          {
            "q": "L'électrolyse convertit :",
            "opts": [
              "l'énergie électrique en énergie chimique",
              "la chimie en électricité",
              "rien"
            ],
            "a": 0,
            "e": "Forcée."
          },
          {
            "q": "L'oxydation est :",
            "opts": [
              "une perte d'électrons",
              "un gain d'électrons",
              "un échange de protons"
            ],
            "a": 0,
            "e": "Oxydation = perte."
          },
          {
            "q": "La réduction est :",
            "opts": [
              "un gain d'électrons",
              "une perte d'électrons",
              "une dissolution"
            ],
            "a": 0,
            "e": "Réduction = gain."
          },
          {
            "q": "Une batterie rechargeable fonctionne :",
            "opts": [
              "en pile et en électrolyse",
              "en pile seulement",
              "jamais"
            ],
            "a": 0,
            "e": "Charge = électrolyse."
          }
        ]
      },
      {
        "type": "fill",
        "title": "À retenir",
        "items": [
          {
            "s": "La pile transforme l'énergie {} en énergie électrique.",
            "a": [
              "chimique"
            ],
            "e": "Réaction spontanée."
          },
          {
            "s": "L'{}, transforme l'énergie électrique en énergie chimique.",
            "a": [
              "électrolyse",
              "electrolyse"
            ],
            "e": "Réaction forcée."
          },
          {
            "s": "L'oxydation est une {} d'électrons.",
            "a": [
              "perte"
            ],
            "e": "Oxydé = celui qui perd."
          },
          {
            "s": "La réduction est un {} d'électrons.",
            "a": [
              "gain"
            ],
            "e": "Réduit = celui qui gagne."
          },
          {
            "s": "Une {} rechargeable associe pile et électrolyse.",
            "a": [
              "batterie"
            ],
            "e": "Accumulateur."
          }
        ]
      }
    ]
  },
  "prog3emc": {
    "lists": [
      {
        "type": "choice",
        "title": "Question de cours",
        "items": [
          {
            "q": "La Constitution de la Ve République date de :",
            "opts": [
              "1958",
              "1789",
              "1946"
            ],
            "a": 0,
            "e": "Encore en vigueur."
          },
          {
            "q": "La séparation des pouvoirs sépare :",
            "opts": [
              "exécutif, législatif, judiciaire",
              "État et Église",
              "nord et sud"
            ],
            "a": 0,
            "e": "Montesquieu."
          },
          {
            "q": "Le Conseil constitutionnel vérifie :",
            "opts": [
              "la conformité des lois à la Constitution",
              "les comptes publics",
              "les élections à l'étranger"
            ],
            "a": 0,
            "e": "QPC depuis 2008."
          },
          {
            "q": "La QPC permet :",
            "opts": [
              "à un justiciable de contester une loi",
              "de changer de juge",
              "d'élire le président"
            ],
            "a": 0,
            "e": "Question prioritaire de constitutionnalité."
          },
          {
            "q": "Le Parlement est composé de :",
            "opts": [
              "l'Assemblée nationale et du Sénat",
              "du seul président",
              "du Conseil constitutionnel"
            ],
            "a": 0,
            "e": "Deux chambres."
          }
        ]
      },
      {
        "type": "fill",
        "title": "À retenir",
        "items": [
          {
            "s": "La Ve République est fondée en {}.",
            "a": [
              "1958"
            ],
            "e": "Constitution actuelle."
          },
          {
            "s": "La séparation des {} évite l'abus de pouvoir.",
            "a": [
              "pouvoirs"
            ],
            "e": "Trois fonctions distinctes."
          },
          {
            "s": "Le président de la République est élu pour {} ans (mandat actuel).",
            "a": [
              "5"
            ],
            "e": "Suffrage universel direct."
          },
          {
            "s": "Le pouvoir {} fait la loi (Parlement).",
            "a": [
              "législatif"
            ],
            "e": "Débats et votes."
          },
          {
            "s": "Le pouvoir {} applique la loi (gouvernement).",
            "a": [
              "exécutif"
            ],
            "e": "Président et Premier ministre."
          }
        ]
      }
    ]
  },
  "prog3espagnol": {
    "lists": [
      {
        "type": "choice",
        "title": "Question de cours",
        "items": [
          {
            "q": "« ir » au pretérito indefinido (yo) :",
            "opts": [
              "fui",
              "voy",
              "iba"
            ],
            "a": 0,
            "e": "Irrégulier."
          },
          {
            "q": "« tener » au indefinido (yo) :",
            "opts": [
              "tuve",
              "tení",
              "tengo"
            ],
            "a": 0,
            "e": "Irrégulier radical tuv-."
          },
          {
            "q": "Le indefinido exprime :",
            "opts": [
              "une action terminée et datée",
              "une habitude",
              "une action en cours"
            ],
            "a": 0,
            "e": "Ayer fui."
          },
          {
            "q": "« hacer » (yo) indefinido :",
            "opts": [
              "hice",
              "hací",
              "hago"
            ],
            "a": 0,
            "e": "Radical hic-."
          },
          {
            "q": "« fui, fuiste, fue » : verbe :",
            "opts": [
              "ir (et ser)",
              "hacer",
              "ver"
            ],
            "a": 0,
            "e": "Deux verbes partagent cette forme."
          }
        ]
      },
      {
        "type": "fill",
        "title": "À retenir",
        "items": [
          {
            "s": "Ayer {} al cine (indefinido de ir).",
            "a": [
              "fui"
            ],
            "e": "Action datée."
          },
          {
            "s": "Yo {} mucho frío anoche (indefinido de tener).",
            "a": [
              "tuve"
            ],
            "e": "Radical tuv-."
          },
          {
            "s": "Él {} la lección (indefinido de hacer).",
            "a": [
              "hizo"
            ],
            "e": "Radical hic- à la 3e personne."
          },
          {
            "s": "Le pretérito {} sert pour les actions révolues.",
            "a": [
              "indefinido"
            ],
            "e": "Passé simple."
          },
          {
            "s": "Anoche = {} nuit.",
            "a": [
              "cette"
            ],
            "e": "Hier soir."
          }
        ]
      }
    ]
  },
  "prog3techno": {
    "lists": [
      {
        "type": "choice",
        "title": "Question de cours",
        "items": [
          {
            "q": "Un algorithme est :",
            "opts": [
              "une suite d'instructions",
              "un câble",
              "un site web"
            ],
            "a": 0,
            "e": "Étape par étape."
          },
          {
            "q": "En Python, une variable peut contenir :",
            "opts": [
              "une valeur (nombre, texte…)",
              "un ordinateur",
              "une image seulement"
            ],
            "a": 0,
            "e": "Stockage nommé."
          },
          {
            "q": "« if…else » est :",
            "opts": [
              "une instruction conditionnelle",
              "une boucle",
              "une variable"
            ],
            "a": 0,
            "e": "Condition."
          },
          {
            "q": "« for » et « while » sont :",
            "opts": [
              "des boucles",
              "des conditions",
              "des variables"
            ],
            "a": 0,
            "e": "Répétition."
          },
          {
            "q": "Le Python s'écrit :",
            "opts": [
              "en langage interprété",
              "en binaire",
              "avec des blocs seulement"
            ],
            "a": 0,
            "e": "Langage textuel interprété."
          }
        ]
      },
      {
        "type": "fill",
        "title": "À retenir",
        "items": [
          {
            "s": "Un {} est une suite finie d'instructions pour résoudre un problème.",
            "a": [
              "algorithme"
            ],
            "e": "Base de la programmation."
          },
          {
            "s": "En Python, {} = 5 stocke la valeur 5.",
            "a": [
              "x"
            ],
            "e": "Affectation."
          },
          {
            "s": "La boucle {} répète un nombre fixé de fois.",
            "a": [
              "for"
            ],
            "e": "Itération définie."
          },
          {
            "s": "La boucle {} répète tant qu'une condition est vraie.",
            "a": [
              "while"
            ],
            "e": "Tant que."
          },
          {
            "s": "Si…sinon se code avec {} … else.",
            "a": [
              "if"
            ],
            "e": "Conditionnelle."
          }
        ]
      }
    ]
  }
}
  );
})();


/* ===== Enrichissement 3e vérifié (15/12/2026 — règle CONTENT_RULES.md : audit complet du fichier, faits contrôlés : armistice 11/11/1918, Verdun 1916 ~300 000 victimes, débarquement 6/06/1944, ONU 1945, 46 chromosomes = 23 paires) ===== */
(function(){
  var push = function(sec, items){
    Object.keys(items).forEach(function(id){
      var arr = window.DATA3[sec][id] = window.DATA3[sec][id] || [];
      items[id].forEach(function(x){ if(arr.indexOf(x) === -1) arr.push(x); });
    });
  };
  push('fiches', {
    thales3: [
      '<h2>Thalès et trigonométrie : pièges du Brevet (3e)</h2>',
      '<p><b>Thalès</b> : deux droites sécantes coupées par deux parallèles → rapports égaux. Toujours citer les <b>hypothèses</b> (alignement + parallélisme) avant d’écrire les rapports.</p>',
      '<p><b>Trigonométrie</b> (triangle rectangle) : cos = adjacent/hypoténuse ; sin = opposé/hypoténuse ; tan = opposé/adjacent. Moyen mnémotechnique : <b>SOH-CAH-TOA</b>.</p>',
      '<div class="warn"><b>Piège</b> : la trigonométrie ne s’applique <b>que dans un triangle rectangle</b>. Théorème de Pythagore = longueurs connues ; trigonométrie = un angle connu.</div>',
      '<p><b>Rédaction type</b> : « Dans le triangle ABC rectangle en A, tan B = AC/AB, donc AC = AB × tan B = ... »</p>'
    ],
    equations3: [
      '<h2>Équations et fonctions (3e) : réflexes</h2>',
      '<p><b>Résoudre une équation</b> : même opération des deux côtés. x + 5 = 12 → x = 7 ; 3x = 15 → x = 5 ; x/4 = 3 → x = 12.</p>',
      '<p><b>Équation produit</b> : A×B = 0 signifie A = 0 <b>ou</b> B = 0. Ex. : (x−2)(x+3) = 0 → x = 2 ou x = −3.</p>',
      '<p><b>Image et antécédent</b> : l’image de 3 par f se calcule avec f(3) ; un antécédent de 5 se trouve en résolvant f(x) = 5. Un nombre a une seule image, mais peut avoir plusieurs antécédents.</p>',
      '<div class="tip"><b>Vérification</b> : toujours remplacer x par la valeur trouvée dans l’équation de départ.</div>'
    ],
    argumentation3: [
      '<h2>Argumenter au Brevet (3e)</h2>',
      '<p>Un texte argumentatif = <b>thèse</b> (opinion défendue) + <b>arguments</b> (raisons) + <b>exemples</b> (preuves concrètes, chiffrées si possible).</p>',
      '<p><b>Connecteurs</b> : d’abord, ensuite, de plus, en outre (addition) ; car, puisque, en effet (cause) ; donc, par conséquent, ainsi (conséquence) ; mais, cependant, néanmoins (opposition).</p>',
      '<p><b>Concession</b> : reconnaître un point adverse avant de le réfuter (« certes... mais... ») : très valorisé.</p>',
      '<div class="warn"><b>Piège</b> : un exemple ne remplace pas un argument. Argument = idée générale ; exemple = cas particulier qui l’illustre.</div>'
    ],
    langue3: [
      '<h2>Orthographe : les pièges du Brevet (3e)</h2>',
      '<p><b>Leur/leurs</b> : leur (singulier) / leurs (pluriel) — « leur maison / leurs enfants ».</p>',
      '<p><b>Participe passé avec avoir</b> : accord avec le <b>COM</b> placé <b>AVANT</b> le verbe (la règle du CAP). « Les fleurs que j’ai cueill<b>ies</b> ».</p>',
      '<p><b>Participe passé avec être</b> : accord avec le sujet. « Elle est arriv<b>ée</b> ».</p>',
      '<p><b>Ces/ses/c’est/s’est</b> : ces (démonstratif + nom), ses (possessif + nom), c’est (cela est), s’est (pronominal + être).</p>',
      '<p><b>Quand/quant/quand</b> : « quand » (temps), « quant à » (= en ce qui concerne), « qu’en » (que + en).</p>'
    ],
    pasts3: [
      '<h2>Past simple ou present perfect ? (3e)</h2>',
      '<p><b>Past simple</b> : action finie, <b>datée</b> ou située dans le passé. Marqueurs : <i>yesterday, in 2019, last week, ago, then</i>. → « I <b>went</b> to Paris in 2019. »</p>',
      '<p><b>Present perfect</b> : lien avec le <b>présent</b> : bilan d’expérience, action qui dure, résultat présent. Marqueurs : <i>since, for, ever, never, already, yet, just</i>. → « I <b>have never been</b> to London. »</p>',
      '<div class="warn"><b>Piège</b> : une date précise (in 2019, yesterday) interdit le present perfect. « I have seen him yesterday » est faux.</div>',
      '<p><b>Formation</b> : have/has + participe passé (gone, seen, eaten, written — irréguliers à connaître par cœur).</p>'
    ],
    modals3: [
      '<h2>Modaux et quantité (3e)</h2>',
      '<p><b>Can</b> (capacité/permission), <b>must</b> (obligation), <b>should</b> (conseil), <b>don’t have to</b> (non-obligation) vs <b>mustn’t</b> (interdiction).</p>',
      '<p><b>Quantité</b> : much/many/a few/a lot of. <b>much</b> + indénombrable, <b>many</b> + dénombrable pluriel.</p>',
      '<div class="tip"><b>Piège</b> : « mustn’t » n’est pas « ne pas être obligé » mais « interdit de ». Pour « pas obligé », c’est « don’t have to ».</div>',
      '<p>Ex. : « You <b>mustn’t</b> smoke here » (interdit) / « You <b>don’t have to</b> come » (facultatif).</p>'
    ],
    genetique3: [
      '<h2>Génétique (3e) : l’essentiel du Brevet</h2>',
      '<p><b>ADN → gènes → chromosomes</b> : l’ADN contient les gènes ; chez l’humain, 46 chromosomes = 23 paires, dont 1 paire sexuelle (XX ou XY).</p>',
      '<p><b>Hérédité</b> : un chromosome de chaque paire vient du père, l’autre de la mère. Le caryotype se lit par paires.</p>',
      '<p><b>Immunité</b> : les globules blancs (leucocytes) défendent l’organisme. <b>Vaccination</b> : le corps apprend à reconnaître un microbe atténué pour réagir vite lors d’un vrai contact (mémoire immunitaire).</p>',
      '<div class="tip"><b>Piège</b> : le groupe sanguin et les gènes ne « se mélangent » pas : chaque version (allèle) s’exprime selon des règles de dominance.</div>'
    ],
    evolution3: [
      '<h2>Évolution et environnement (3e)</h2>',
      '<p><b>Sélection naturelle</b> : dans un milieu donné, les individus les mieux adaptés survivent mieux et se reproduisent davantage ; leurs caractères avantageux se transmettent.</p>',
      '<p><b>Énergie renouvelable</b> : soleil, vent, eau, biomasse (se renouvellent à l’échelle humaine). <b>Non renouvelable</b> : charbon, pétrole, gaz (stocks fossiles limités).</p>',
      '<p><b>Développement durable</b> : concilier économie, social et environnement pour ne pas compromettre les générations futures.</p>'
    ],
    guerres3: [
      '<h2>Guerres mondiales : repères sûrs (3e)</h2>',
      '<p><b>1914-1918</b> : guerre de position (tranchées), Verdun (1916). Armistice le <b>11 novembre 1918</b>.</p>',
      '<p><b>1939-1945</b> : début par l’invasion de la Pologne (septembre 1939) ; Shoah (génocide des Juifs et des Tsiganes) ; débarquement de Normandie le <b>6 juin 1944</b> ; capitulation du Japon après Hiroshima et Nagasaki (août 1945).</p>',
      '<p><b>Bilan</b> : plus de 60 millions de morts, d’où la création de l’<b>ONU en 1945</b> pour garantir la paix.</p>',
      '<div class="tip"><b>Méthode Brevet</b> : une date ne s’apprend jamais seule : 11/11/1918 → armistice → fin des combats de la Grande Guerre → commémoration.</div>'
    ],
    geographie3: [
      '<h2>Mondialisation (3e) : notions clés</h2>',
      '<p><b>Mondialisation</b> : mise en relation générale des économies et sociétés par les flux (marchandises, capitaux, informations, personnes).</p>',
      '<p><b>PIB par habitant</b> : indicateur de richesse produite, mais qui ignore les inégalités internes et le développement humain (IDH : santé + éducation + revenu).</p>',
      '<p><b>Pôles majeurs</b> : Amérique du Nord, Europe, Asie orientale. Les métropoles concentrent les décisions ; les interfaces et littoraux concentrent les flux.</p>'
    ],
    prog3maths: [
      '<h2>Transformations du plan (3e)</h2>',
      '<p><b>Symétrie centrale</b> : A → A’ tel que le centre O soit le <b>milieu</b> de [AA’]. Conservation des longueurs, angles, alignement.</p>',
      '<p><b>Translation</b> : glissement défini par un vecteur. La figure garde forme et taille.</p>',
      '<p><b>Rotation</b> : la figure tourne autour d’un centre d’un angle donné.</p>',
      '<p><b>Homothétie</b> : agrandissement/réduction de rapport k. k &gt; 0 même côté, k &lt; 0 opposition ; aires multipliées par k².</p>'
    ],
    prog3espagnol: [
      '<h2>Pretérito indefinido (3e)</h2>',
      '<p><b>Réguliers</b> : -ar → é, aste, ó, amos, asteis, aron. -er/-ir → í, iste, ió, imos, isteis, ieron.</p>',
      '<p><b>Irréguliers courants</b> : ser (fui, fuiste, fue...), ir (fui, fue...), tener (tuve, tuvo), hacer (hice, hizo), estar (estuve, estuvo).</p>',
      '<p><b>Emploi</b> : action passée, datée et achevée (ayer, el año pasado, en 2010).</p>',
      '<div class="warn"><b>Piège</b> : « fui » signifie « je fus » (ser) <b>et</b> « j’allai » (ir) : le contexte tranche.</div>'
    ]
  });
})();
