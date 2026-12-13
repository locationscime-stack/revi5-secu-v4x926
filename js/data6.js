window.DATA6 = {
subjects: [
  {id:'francais', name:'Français', color:'#6366f1', ready:true},
  {id:'maths', name:'Mathématiques', color:'#f59e0b', ready:true},
  {id:'anglais', name:'Anglais', color:'#10b981', ready:true},
  {id:'svt', name:'SVT', color:'#84cc16', ready:true},
  {id:'histgeo', name:'Histoire-Géographie', color:'#0ea5e9', ready:true}
],
modules: {
  francais: [
    {id:'grammaire6', title:'La phrase : sujet et verbe', desc:'Types de phrases, sujet, verbe, ponctuation', ic:'G', color:'#6366f1'},
    {id:'lexique6', title:'Le lexique : familles et sens', desc:'Familles de mots, synonymes, contraires, sens propre et figuré', ic:'L', color:'#6366f1'}
  ],
  maths: [
    {id:'decimaux6', title:'Nombres décimaux et fractions', desc:'Lecture, comparaison, demi et quart, opérations', ic:'D', color:'#f59e0b'},
    {id:'geometrie6', title:'Figures et mesures', desc:'Triangles, cercle, angles, périmètre et aire', ic:'F', color:'#f59e0b'}
  ],
  anglais: [
    {id:'tobe6', title:'To be et présent simple', desc:'I am, he is, questions et réponses courtes, traduction', ic:'B', color:'#10b981'},
    {id:'classroom6', title:'La classe et les nombres', desc:'Vocabulaire de la salle de classe, chiffres, jours', ic:'C', color:'#10b981'}
  ],
  svt: [
    {id:'vivant6', title:'Le vivant et son environnement', desc:'Caractères du vivant, chaînes alimentaires, régimes', ic:'V', color:'#84cc16'},
    {id:'terre6', title:'La planète et les ressources', desc:'Énergies renouvelables, risques, développement durable', ic:'T', color:'#84cc16'}
  ],
  histgeo: [
    {id:'antiquite6', title:'Grèce et Rome antiques', desc:'Démocratie athénienne, Empire romain, christianisme', ic:'A', color:'#0ea5e9'},
    {id:'habiter6', title:'Habiter une métropole', desc:'Métropoles, espaces ruraux, densité', ic:'M', color:'#0ea5e9'}
  ]
},
fiches: {
  grammaire6: [
    '<h2>Fiche — la phrase</h2>',
    '<p>Une phrase correcte commence par une <b>majuscule</b> et se termine par un point, un point d’exclamation ou d’interrogation.</p>',
    '<p>Le <b>verbe</b> est le mot qui indique l’action ou l’état ; le <b>sujet</b> répond à la question « qui est-ce qui ? ».</p>'
  ],
  lexique6: [
    '<h2>Fiche — le lexique</h2>',
    '<p>Une <b>famille de mots</b> partage une même racine : jardin, jardiner, jardinier, jardinage.</p>',
    '<p>Un <b>synonyme</b> a un sens proche (content = heureux) ; un <b>contraire</b> un sens opposé (ancien ≠ moderne).</p>',
    '<p>Le <b>sens figuré</b> détourne les mots : « perdre la tête » = devenir fou.</p>'
  ],
  decimaux6: [
    '<h2>Fiche — décimaux et fractions</h2>',
    '<p>Un nombre décimal s’écrit avec une virgule : 3,5 se lit « trois virgule cinq ».</p>',
    '<p>Comparer : 0,7 < 1,2. Une moitié = 0,5 = 1/2 ; un quart = 0,25 = 1/4.</p>'
  ],
  geometrie6: [
    '<h2>Fiche — figures et mesures</h2>',
    '<p><b>Périmètre</b> = longueur du contour ; <b>aire</b> = mesure de la surface.</p>',
    '<p>Rectangle : périmètre = 2 × (L + l) ; aire = L × l. Cercle : le rayon joint le centre au cercle, le diamètre vaut deux rayons.</p>',
    '<p>Un angle droit mesure 90°, un angle plat 180°.</p>'
  ],
  tobe6: [
    '<h2>Fiche — to be</h2>',
    '<p><b>I am, you are, he/she is, we are, they are.</b></p>',
    '<p>Questions : <i>Are you ready? Is he tall?</i> Réponses courtes : <i>Yes, I am. No, he isn’t.</i></p>'
  ],
  classroom6: [
    '<h2>Fiche — la classe en anglais</h2>',
    '<p>Un cahier : <i>a notebook</i> ; un stylo : <i>a pen</i> ; une trousse : <i>a pencil case</i> ; une gomme : <i>an eraser</i>.</p>',
    '<p>Chiffres : seven (7), twelve (12), twenty (20). Jours : <i>Monday, Tuesday, Wednesday, Thursday, Friday</i>.</p>'
  ],
  vivant6: [
    '<h2>Fiche — le vivant</h2>',
    '<p>Un être vivant naît, grandit, se nourrit, se reproduit et meurt.</p>',
    '<p>Dans une chaîne alimentaire : producteur (herbe) → consommateur (sauterelle) → prédateur (oiseau).</p>'
  ],
  terre6: [
    '<h2>Fiche — la planète et les ressources</h2>',
    '<p>Énergies <b>renouvelables</b> : soleil, vent, eau. Énergies <b>fossiles</b> non renouvelables : charbon, pétrole, gaz.</p>',
    '<p>Les trois R du développement durable : <b>réduire, réutiliser, recycler</b>.</p>'
  ],
  antiquite6: [
    '<h2>Fiche — l’Antiquité</h2>',
    '<p>Athènes (Ve siècle av. J.-C.) invente la <b>démocratie</b> : les citoyens votent les lois.</p>',
    '<p>Rome : l’Empire s’étend autour de la Méditerranée ; le latin est sa langue.</p>'
  ],
  habiter6: [
    '<h2>Fiche — habiter une métropole</h2>',
    '<p>Une <b>métropole</b> est une grande agglomération de plusieurs millions d’habitants.</p>',
    '<p>La <b>densité</b> = population ÷ surface (habitants au km²).</p>',
    '<p>Un habitant d’une métropole est un <b>citadin</b> ; les espaces ruraux sont peu densément peuplés.</p>'
  ]
},
lessons: {
  grammaire6: [
    '<h2>Cours</h2>',
    '<p>Il y a trois types de phrases : déclarative (.), interrogative (?), exclamative (!).</p>',
    '<p>Pour trouver le sujet, encadre « qui est-ce qui + verbe » : <i>Le chat dort.</i> → <b>Le chat</b> est le sujet de <i>dort</i>.</p>'
  ],
  lexique6: [
    '<h2>Cours</h2>',
    '<p>Formation des mots : préfixe + radical + suffixe (dé-fleur-ir). Le radical porte le sens de la famille.</p>',
    '<p>Sens propre = sens premier (« le pied de la table ») ; sens figuré = sens détourné (« perdre la tête »).</p>'
  ],
  decimaux6: [
    '<h2>Cours</h2>',
    '<p>Position des chiffres : 12,34 = 1 dizaine + 2 unités + 3 dixièmes + 4 centièmes.</p>',
    '<p>1/2 = 0,5 ; 1/4 = 0,25 ; 3/4 = 0,75. Ranger du plus petit au plus grand : 0,25 < 0,5 < 0,75.</p>',
    '<p>Addition décimale : on aligne les virgules. 5,4 + 2,3 = 7,7.</p>'
  ],
  geometrie6: [
    '<h2>Cours</h2>',
    '<p>Triangles : équilatéral (3 côtés égaux), isocèle (2 côtés égaux), rectangle (1 angle droit).</p>',
    '<p>Périmètre du rectangle = 2 × (L + l) ; aire = L × l ; aire du carré = c × c.</p>',
    '<p>Cercle : diamètre = 2 × rayon. Un angle droit = 90°.</p>'
  ],
  tobe6: [
    '<h2>Cours</h2>',
    '<p>Négation : <i>I am not, he isn’t, we aren’t.</i></p>',
    '<p>Présent simple des autres verbes : <i>I play, he plays</i> (s à la 3e personne).</p>'
  ],
  classroom6: [
    '<h2>Cours</h2>',
    '<p>Consignes de classe : <i>Open your books</i> (ouvrez vos livres), <i>Listen!</i> (écoutez), <i>How are you? — I’m fine, thanks.</i></p>',
    '<p>Nombres : seven = 7, twelve = 12, twenty = 20, one hundred = 100.</p>'
  ],
  vivant6: [
    '<h2>Cours</h2>',
    '<p>Respiration, alimentation et reproduction distinguent le vivant du non-vivant.</p>',
    '<p>Équilibre : si un maillon de la chaîne alimentaire disparaît, toute la chaîne est perturbée.</p>'
  ],
  terre6: [
    '<h2>Cours</h2>',
    '<p>Les séismes sont mesurés par des sismographes ; les consignes de sécurité sauvent des vies.</p>',
    '<p>L’effet de serre réchauffe l’atmosphère ; les activités humaines le renforcent (gaz, énergies fossiles).</p>'
  ],
  antiquite6: [
    '<h2>Cours</h2>',
    '<p>Guerres médiques : les Grecs (Athènes et Sparte) repoussent les Perses (Marathon, 490 av. J.-C.).</p>',
    '<p>César conquiert la Gaule (52 av. J.-C., Alésia) ; l’Empire romain durera des siècles.</p>',
    '<p>Le christianisme apparaît en Judée au Ier siècle puis se diffuse dans l’Empire romain.</p>'
  ],
  habiter6: [
    '<h2>Cours</h2>',
    '<p>Une métropole concentre population, activités et pouvoirs de décision (Paris : plus de 10 millions d’habitants).</p>',
    '<p>L’espace rural se transforme : périurbanisation autour des métropoles, villages qui grandissent.</p>'
  ]
},
generic: {
  grammaire6: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'Dans « Le chat dort. », le sujet est :', opts:['Le chat','dort','Le'], a:0, e:'« Qui est-ce qui dort ? » Le chat.'},
      {q:'Une phrase interrogative se termine par :', opts:['un point','un point d’interrogation','une virgule'], a:1, e:'Le point d’interrogation (?) annonce une question.'},
      {q:'Le verbe de « Nous jouons dehors. » est :', opts:['Nous','jouons','dehors'], a:1, e:'Jouons indique l’action.'},
      {q:'« Es-tu prêt ? » est une phrase :', opts:['déclarative','interrogative','exclamative'], a:1, e:'Le ? l’indique.'},
      {q:'« Quelle belle journée ! » est une phrase :', opts:['déclarative','exclamative','interrogative'], a:1, e:'Le ! annonce l’exclamation.'},
      {q:'Dans « Mes cousins arrivent demain. », le verbe est :', opts:['cousins','arrivent','demain'], a:1, e:'Arrivent indique l’action.'},
      {q:'Le sujet répond à la question :', opts:['« qui est-ce qui ? »','« quand ? »','« pourquoi ? »'], a:0, e:'On cherche qui fait l’action.'},
      {q:'Une phrase déclarative se termine par :', opts:['un point','une virgule','un point d’exclamation'], a:0, e:'Le point clôt une phrase qui déclare.'}
    ]},
    {type:'fill', title:'À retenir', items:[
      {s:'La phrase commence par une {} et se termine par un point.', a:['majuscule'], e:'Toujours une majuscule en début de phrase.'},
      {s:'Le {} indique l’action ou l’état.', a:['verbe'], e:'Le verbe est le cœur de la phrase.'},
      {s:'Pour poser une question, la phrase se termine par un point d’{}.', a:['interrogation'], e:'Le point d’interrogation.'},
      {s:'« Nous jouons dehors. » : le sujet est {}', a:['Nous'], e:'Qui est-ce qui joue ? Nous.'},
      {s:'Une phrase {} exprime une émotion forte (!).', a:['exclamative'], e:'Exclamative : elle s’exclame !'},
      {s:'Le sujet se trouve généralement {} le verbe (avant/après)', a:['avant'], e:'Sujet puis verbe : « Le chat dort ».'}
    ]}
  ]},
  lexique6: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'Quels mots forment la famille de « jardin » ?', opts:['jardinier, jardiner, jardinage','fleur, plante, terre','pelle, sable, eau'], a:0, e:'Ils partagent la racine « jardin ».'},
      {q:'Un synonyme de « content » est :', opts:['heureux','triste','grand'], a:0, e:'Content et heureux ont un sens proche.'},
      {q:'Le contraire de « ancien » est :', opts:['moderne','âgé','vieux'], a:0, e:'Ancien ≠ moderne.'},
      {q:'« Il a perdu la tête » est au sens :', opts:['propre','figuré','littéral'], a:1, e:'Il est devenu fou : sens figuré.'},
      {q:'Un mot de la même famille que « école » est :', opts:['écolier','cahier','maître'], a:0, e:'École, écolier, scolaire : même racine.'},
      {q:'Le contraire de « monter » est :', opts:['descendre','partir','sauter'], a:0, e:'Monter ≠ descendre.'},
      {q:'« Cette voiture coûte les yeux de la tête » est au sens :', opts:['propre','figuré','grammatical'], a:1, e:'Expression imagée : sens figuré.'},
      {q:'« Rapide » et « vif » sont des :', opts:['synonymes','contraires','homonymes'], a:0, e:'Sens proche : synonymes.'}
    ]},
    {type:'fill', title:'À retenir', items:[
      {s:'Un {} est un mot de sens presque identique à un autre.', a:['synonyme'], e:'Ex. : content et heureux.'},
      {s:'Les mots de la même {} partagent une racine commune.', a:['famille'], e:'Jardin, jardiner, jardinier.'},
      {s:'« Avoir la tête dans les nuages » est une expression au sens {}', a:['figuré'], e:'Être distrait : sens figuré.'},
      {s:'« Vélo » et « bicyclette » sont des {}', a:['synonymes'], e:'Deux mots, un même sens.'},
      {s:'Le {} est la partie du mot qui porte le sens (radical).', a:['radical'], e:'Ex. : « fleur » dans « défleurir ».'},
      {s:'Le contraire de « début » est la {}', a:['fin'], e:'Début ≠ fin.'}
    ]}
  ]},
  decimaux6: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'0,7 se lit :', opts:['zéro sept','zéro virgule sept','sept dixièmes'], a:1, e:'On lit « zéro virgule sept ».'},
      {q:'Quel est le plus grand ?', opts:['0,25','0,5','0,75'], a:2, e:'0,75 > 0,5 > 0,25.'},
      {q:'1/2 = ', opts:['0,25','0,5','2'], a:1, e:'Un demi = 0,5.'},
      {q:'3/4 = ', opts:['0,75','0,34','0,43'], a:0, e:'Trois quarts = 0,75.'},
      {q:'Quelle fraction vaut 0,5 ?', opts:['1/2','1/4','1/5'], a:0, e:'0,5 = un demi = 1/2.'},
      {q:'5,4 + 2,3 = ', opts:['7,7','8,7','7,4'], a:0, e:'On aligne les virgules : 5,4 + 2,3 = 7,7.'},
      {q:'Combien de dixièmes dans 2,7 ?', opts:['27','7','70'], a:1, e:'Le chiffre après la virgule donne les dixièmes : 7.'},
      {q:'Quel nombre est entre 1,2 et 1,5 ?', opts:['1,1','1,3','1,6'], a:1, e:'1,2 < 1,3 < 1,5.'}
    ]},
    {type:'fill', title:'À retenir', items:[
      {s:'12,34 : le chiffre 3 est le chiffre des {}', a:['dixièmes'], e:'3 est le premier chiffre après la virgule : dixièmes.'},
      {s:'0,25 = un {}', a:['quart'], e:'Un quart = 0,25.'},
      {s:'Range : 0,5 {} 0,75 (signe < ou >)', a:['<'], e:'0,5 est plus petit que 0,75.'},
      {s:'Un dixième s’écrit {}', a:['0,1','0.1'], e:'1/10 = 0,1.'},
      {s:'3,8 = 3 unités et 8 {}', a:['dixièmes'], e:'Le 8 est le chiffre des dixièmes.'},
      {s:'Écris en chiffres : deux virgule cinq = {}', a:['2,5','2.5'], e:'Deux unités et cinq dixièmes.'}
    ]}
  ]},
  geometrie6: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'Le périmètre d’un rectangle de 5 cm sur 3 cm vaut :', opts:['16 cm','15 cm²','8 cm'], a:0, e:'2 × (5 + 3) = 16 cm.'},
      {q:'Un triangle équilatéral a :', opts:['3 côtés égaux','2 côtés égaux','un angle droit'], a:0, e:'Équilatéral : trois côtés de même longueur.'},
      {q:'Un angle droit mesure :', opts:['45°','90°','180°'], a:1, e:'L’angle droit mesure 90°.'},
      {q:'Le segment qui joint le centre du cercle au cercle est :', opts:['le diamètre','le rayon','la corde'], a:1, e:'C’est le rayon.'},
      {q:'L’aire d’un rectangle de 5 cm sur 2 cm vaut :', opts:['10 cm²','7 cm','14 cm'], a:0, e:'5 × 2 = 10 cm².'},
      {q:'Le diamètre vaut :', opts:['le double du rayon','la moitié du rayon','le rayon'], a:0, e:'Diamètre = 2 × rayon.'},
      {q:'L’unité d’aire est :', opts:['le cm','le cm²','le cm³'], a:1, e:'On mesure une surface en cm².'},
      {q:'La moitié d’un angle plat mesure :', opts:['45°','90°','60°'], a:1, e:'180 ÷ 2 = 90° : un angle droit.'}
    ]},
    {type:'fill', title:'À retenir', items:[
      {s:'Le périmètre d’un carré de côté 4 cm vaut {} cm', a:['16'], e:'4 × 4 = 16 cm.'},
      {s:'Un angle droit mesure {}°', a:['90'], e:'90 degrés.'},
      {s:'Le {} joint le centre du cercle à un point du cercle', a:['rayon'], e:'Le rayon.'},
      {s:'L’aire d’un rectangle de 5 cm sur 2 cm vaut {} cm²', a:['10'], e:'5 × 2 = 10.'},
      {s:'Le diamètre vaut deux fois le {}', a:['rayon'], e:'Diamètre = 2 rayons.'},
      {s:'Un triangle avec deux côtés égaux est {}', a:['isocèle'], e:'Isocèle : deux côtés égaux.'}
    ]}
  ]},
  tobe6: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'I ___ a pupil.', opts:['am','is','are'], a:0, e:'I am.'},
      {q:'He ___ my brother.', opts:['am','is','are'], a:1, e:'He is.'},
      {q:'They ___ happy.', opts:['is','am','are'], a:2, e:'They are.'},
      {q:'___ you ready?', opts:['Is','Are','Am'], a:1, e:'Are you ready?'},
      {q:'___ she your sister?', opts:['Is','Are','Am'], a:0, e:'Is she your sister?'},
      {q:'La forme contractée de « are not » est :', opts:['aren’t','isn’t','amn’t'], a:0, e:'Are not → aren’t.'},
      {q:'« He plays » : pourquoi le s ?', opts:['parce que « he » est la 3e personne du singulier','parce que play finit par y','par hasard'], a:0, e:'Au présent simple, la 3e personne prend un s.'},
      {q:'___ they at school?', opts:['Is','Are','Do'], a:1, e:'They are → Are they at school?'}
    ]},
    {type:'fill', title:'À retenir', items:[
      {s:'She {} from London. (être)', a:['is'], e:'She is from London.'},
      {s:'We {} not tired. (être)', a:['are'], e:'We are not tired = we aren’t tired.'},
      {s:'Réponse courte : Yes, I {}', a:['am'], e:'Yes, I am.'},
      {s:'He isn’t = he {} not', a:['is'], e:'Contraction de is not.'},
      {s:'You {} my best friend. (être)', a:['are'], e:'You are my best friend.'},
      {s:'It {} cold today. (être)', a:['is'], e:'It is cold.'}
    ]},
    {type:'transform', title:'Traduis en anglais', items:[
      {q:'Je suis content.', a:'I am happy.', hint:'happy = content'},
      {q:'Elle est ma sœur.', a:'She is my sister.', hint:'sister'},
      {q:'Nous ne sommes pas fatigués.', a:'We are not tired.', alts:['We aren’t tired.'], hint:'aren’t'},
      {q:'Sont-ils prêts ?', a:'Are they ready?', hint:'inversion sujet-verbe'},
      {q:'Oui, je le suis.', a:'Yes, I am.', hint:'réponse courte'},
      {q:'Il n’est pas mon frère.', a:'He is not my brother.', alts:['He isn’t my brother.'], hint:'isn’t'}
    ]}
  ]},
  classroom6: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'« Un cahier » en anglais :', opts:['a notebook','a book','a pencil'], a:0, e:'Notebook = cahier.'},
      {q:'« The teacher » signifie :', opts:['l’élève','le professeur','le tableau'], a:1, e:'Teacher = professeur.'},
      {q:'« Twelve » est le nombre :', opts:['2','12','20'], a:1, e:'Twelve = 12.'},
      {q:'« Wednesday » est :', opts:['lundi','mercredi','vendredi'], a:1, e:'Wednesday = mercredi.'},
      {q:'« Open your books » veut dire :', opts:['fermez vos livres','ouvrez vos livres','posez vos stylos'], a:1, e:'Ouvrir = open.'},
      {q:'« An eraser » est :', opts:['une gomme','une règle','un feutre'], a:0, e:'Eraser = gomme.'},
      {q:'« Friday » est :', opts:['jeudi','vendredi','samedi'], a:1, e:'Friday = vendredi.'},
      {q:'Comment répondre à « How are you? » ?', opts:['I’m fine, thanks.','I’m ten.','Yes, I am.'], a:0, e:'On répond par son état : I’m fine, thanks.'}
    ]},
    {type:'fill', title:'À retenir', items:[
      {s:'Le stylo : the {}', a:['pen'], e:'A pen = un stylo.'},
      {s:'Le livre : the {}', a:['book'], e:'A book = un livre.'},
      {s:'La trousse : the {} {}', a:['pencil case'], e:'Pencil case = trousse.'},
      {s:'« Thank you » = {}', a:['merci'], e:'Merci !'},
      {s:'Sept : {}', a:['seven'], e:'Seven = 7.'},
      {s:'Vingt : {}', a:['twenty'], e:'Twenty = 20.'}
    ]}
  ]},
  vivant6: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'Un être vivant :', opts:['respire et se nourrit','ne bouge jamais','ne grandit pas'], a:0, e:'Il naît, grandit, se nourrit, se reproduit, meurt.'},
      {q:'Dans « herbe → sauterelle → oiseau », l’oiseau est :', opts:['producteur','consommateur','décomposeur'], a:1, e:'Il mange la sauterelle : consommateur prédateur.'},
      {q:'L’herbe est un :', opts:['producteur','prédateur','consommateur'], a:0, e:'Les plantes produisent leur matière.'},
      {q:'Le vivant se caractérise par :', opts:['la reproduction','la rouille','le courant'], a:0, e:'Se reproduire est propre au vivant.'},
      {q:'Le champignon qui décompose les feuilles mortes est :', opts:['producteur','prédateur','décomposeur'], a:2, e:'Il décompose la matière morte.'},
      {q:'Si l’oiseau disparaît de la chaîne, les sauterelles :', opts:['se multiplient','disparaissent','dorment'], a:0, e:'Sans prédateur, les proies augmentent.'},
      {q:'Les animaux qui mangent des plantes sont :', opts:['des herbivores','des carnivores','des décomposeurs'], a:0, e:'Herbivores = mangeurs de plantes.'},
      {q:'Un carnivore mange :', opts:['des plantes','des animaux','du sable'], a:1, e:'Carnivore = mangeur de viande.'}
    ]},
    {type:'fill', title:'À retenir', items:[
      {s:'La chaîne alimentaire : herbe → sauterelle → {}', a:['oiseau'], e:'Le prédateur est souvent l’oiseau.'},
      {s:'Les {} produisent leur propre matière (plantes).', a:['producteurs'], e:'Producteurs = végétaux.'},
      {s:'Un être vivant se {} pour grandir.', a:['nourrit'], e:'Se nourrir : besoin d’énergie.'},
      {s:'Naître, grandir, se reproduire puis {} : le cycle de la vie.', a:['mourir'], e:'Tout être vivant meurt.'},
      {s:'Les êtres qui décomposent la matière morte sont des {}', a:['décomposeurs'], e:'Champignons, bactéries…'},
      {s:'Un être qui mange de tout est un {}', a:['omnivore'], e:'Omni = tout.'}
    ]}
  ]},
  terre6: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'Une énergie renouvelable est :', opts:['le solaire','le charbon','le pétrole'], a:0, e:'Le soleil se renouvelle sans fin à notre échelle.'},
      {q:'Une énergie fossile non renouvelable est :', opts:['le vent','le pétrole','l’eau'], a:1, e:'Le pétrole s’épuise.'},
      {q:'Les séismes sont enregistrés par :', opts:['un sismographe','un baromètre','une girouette'], a:0, e:'Le sismographe mesure les secousses.'},
      {q:'Les trois R du développement durable :', opts:['réduire, réutiliser, recycler','rouler, ranger, rire','rêver, raisonner, retenir'], a:0, e:'Réduire, réutiliser, recycler.'},
      {q:'L’effet de serre est renforcé par :', opts:['les gaz des activités humaines','la pluie','la Lune'], a:0, e:'CO₂ et autres gaz réchauffent l’atmosphère.'},
      {q:'Une éolienne transforme :', opts:['le vent en électricité','l’eau en pain','le soleil en vent'], a:0, e:'Le vent fait tourner les pales.'},
      {q:'Face à un séisme, on doit :', opts:['respecter les consignes de sécurité','courir vers l’ascenseur','crier très fort'], a:0, e:'Les consignes sauvent des vies.'},
      {q:'L’eau potable est une ressource :', opts:['précieuse et à préserver','infinie','éternelle'], a:0, e:'L’eau douce est rare : on l’économise.'}
    ]},
    {type:'fill', title:'À retenir', items:[
      {s:'Une énergie {} se renouvelle rapidement (solde... soleil, vent, eau)', a:['renouvelable'], e:'Soleil, vent, eau : renouvelables.'},
      {s:'Le {} est une énergie fossile non renouvelable', a:['charbon'], e:'Charbon, pétrole, gaz : fossiles.'},
      {s:'Un {} mesure les séismes', a:['sismographe'], e:'Sismo = secousse.'},
      {s:'Les trois R : réduire, réutiliser, {}', a:['recycler'], e:'Recycler les déchets.'},
      {s:'L’effet de {} réchauffe l’atmosphère', a:['serre'], e:'L’effet de serre.'},
      {s:'L’eau de pluie s’infiltre et alimente les {} souterraines', a:['nappes'], e:'Les nappes phréatiques.'}
    ]}
  ]},
  antiquite6: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'La démocratie est née à :', opts:['Athènes','Rome','Paris'], a:0, e:'Athènes, Ve siècle av. J.-C.'},
      {q:'La bataille de Marathon oppose Grecs et :', opts:['Romains','Perses','Égyptiens'], a:1, e:'Les Perses, en 490 av. J.-C.'},
      {q:'La langue de Rome est :', opts:['le grec','le latin','l’italien'], a:1, e:'Le latin, ancêtre du français.'},
      {q:'Alésia (52 av. J.-C.) : César défait :', opts:['Vercingétorix','Cléopâtre','Hannibal'], a:0, e:'Vercingétorix, chef gaulois.'},
      {q:'Les Jeux olympiques sont célébrés en l’honneur de :', opts:['Zeus','Romulus','Ulysse'], a:0, e:'Ils honorent Zeus, à Olympie.'},
      {q:'Le christianisme se diffuse dans l’Empire romain à partir du :', opts:['Ier siècle','XVe siècle','XVIIIe siècle'], a:0, e:'Dès le Ier siècle, en Judée puis dans l’Empire.'},
      {q:'Alexandre le Grand a conquis :', opts:['un empire jusqu’en Asie','seulement la Gaule','l’Amérique'], a:0, e:'De la Grèce jusqu’en Inde.'},
      {q:'Les aqueducs romains servaient à :', opts:['transporter l’eau','compter les soldats','tracer les routes'], a:0, e:'Ils amènent l’eau aux villes.'}
    ]},
    {type:'fill', title:'À retenir', items:[
      {s:'La démocratie athénienne : les {} votent les lois.', a:['citoyens'], e:'Citoyens : hommes libres nés de parents athéniens.'},
      {s:'L’Empire romain s’étend autour de la mer {}', a:['Méditerranée'], e:'« Mare nostrum », notre mer.'},
      {s:'La langue des Romains est le {}', a:['latin'], e:'Le latin.'},
      {s:'Vercingétorix se rend à {} à Alésia.', a:['César'], e:'Jules César, en 52 av. J.-C.'},
      {s:'Les Romains construisent des {} pour transporter l’eau', a:['aqueducs'], e:'Aqueduc = conduit d’eau.'},
      {s:'La religion romaine croit en plusieurs {} : elle est polythéiste', a:['dieux'], e:'Jupiter, Mars, Vénus…'}
    ]}
  ]},
  habiter6: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'Une métropole est :', opts:['une grande agglomération de plusieurs millions d’habitants','un village de 200 habitants','une zone désertique'], a:0, e:'Métropole = très grande ville.'},
      {q:'La plus grande métropole française est :', opts:['Paris','Lyon','Bordeaux'], a:0, e:'Paris : plus de 10 millions d’habitants.'},
      {q:'Un espace rural est :', opts:['peu densément peuplé','très urbanisé','un quartier d’affaires'], a:0, e:'Campagnes et villages : faible densité.'},
      {q:'Un habitant d’une métropole est un :', opts:['citadin','rural','nomade'], a:0, e:'Citadin = de la ville.'},
      {q:'La densité se calcule :', opts:['population ÷ surface','surface ÷ population','population × surface'], a:0, e:'Habitants par km².'},
      {q:'La banlieue est :', opts:['l’espace autour du centre-ville','le sommet d’une tour','une zone agricole lointaine'], a:0, e:'Elle entoure le centre urbain.'},
      {q:'L’unité de densité est :', opts:['habitants au km²','km² par ville','mètres carrés'], a:0, e:'On compte les habitants au km².'},
      {q:'Les espaces ruraux proches des villes :', opts:['gagnent des habitants','se vident toujours','restent identiques'], a:0, e:'La périurbanisation les fait grandir.'}
    ]},
    {type:'fill', title:'À retenir', items:[
      {s:'Un habitant d’une métropole est un {}', a:['citadin'], e:'Citadin : de la cité.'},
      {s:'La {} mesure le nombre d’habitants au km²', a:['densité'], e:'Densité = population ÷ surface.'},
      {s:'Les espaces ruraux sont peu {} peuplés', a:['densément'], e:'Faible densité à la campagne.'},
      {s:'Une grande agglomération de millions d’habitants est une {}', a:['métropole'], e:'Métropole : grande ville.'},
      {s:'Les campagnes se vident ou gagnent des habitants : l’espace rural se {}', a:['transforme'], e:'L’espace rural évolue.'},
      {s:'Paris est la plus grande {} française', a:['métropole'], e:'Plus de 10 millions d’habitants.'}
    ]}
  ]}
}
};
