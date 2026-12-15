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
      {s:'Une énergie {} se renouvelle rapidement (soleil, vent, eau)', a:['renouvelable'], e:'Soleil, vent, eau : renouvelables.'},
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


// ===== Ajout : fiches et leçons du cahier de vacances 6e « 6e vers 5e » (Institution Notre-Dame des Anges) =====
(function(){
  var push = function(sec, items){
    Object.keys(items).forEach(function(id){
      var arr = window.DATA6[sec][id] = window.DATA6[sec][id] || [];
      items[id].forEach(function(x){ arr.push(x); });
    });
  };
  push('fiches', {
    grammaire6: [
      '<h2>Fiche — les fonctions autour du verbe</h2>',
      '<p><b>COD</b> : verbe + qui/quoi ? (J’annonce une bonne nouvelle.) <b>COI</b> : verbe + à qui/à quoi/de qui ? (Il se plaint de son sort.) Un verbe peut avoir les deux (Tu confies tes pensées à ta sœur).</p>',
      '<p><b>Compléments circonstanciels</b> : lieu (à la cour), temps (pendant son voyage), manière (avec fougue), moyen (avec son arc).</p>',
      '<p><b>Types de phrases</b> : déclarative, interrogative, exclamative, injonctive (Tu vas à la gare → Va à la gare !). Négation : ne... pas, ne... jamais, ne... rien, ne... personne.</p>'
    ],
    lexique6: [
      '<h2>Fiche — homophones et lecture</h2>',
      '<p><b>a</b> (avoir) / <b>à</b> (préposition) ; <b>ou</b> (choix) / <b>où</b> (lieu) ; <b>sur</b> (préposition) / <b>sûr</b> (certain).</p>',
      '<p><b>Schéma narratif</b> : situation initiale → événement perturbateur → actions → situation finale.</p>',
      '<p>Dans un récit, repère : les <b>personnages</b> (qui ?), le <b>lieu</b> (où ?), le <b>temps</b> (quand ?), les <b>sentiments</b>.</p>'
    ],
    decimaux6: [
      '<h2>Fiche — calcul avec les décimaux et les fractions</h2>',
      '<p>Addition/soustraction : les virgules s’alignent. Multiplication posée : on ignore les virgules, puis on compte les chiffres après la virgule des deux nombres (14,53 × 7,2 = 104,616).</p>',
      '<p>× 10, × 100 : virgule à droite ; × 0,1 : virgule à gauche (45,6 × 0,1 = 4,56).</p>',
      '<p><b>Priorités</b> : 1) parenthèses ; 2) multiplications et divisions ; 3) additions et soustractions de gauche à droite. 5 + 2 × 6 = 17.</p>',
      '<p><b>Fractions</b> : 2/3 + 5/3 = 7/3 ; 16/5 = 3 + 1/5 ; 45 % de 20 € = 0,45 × 20 = 9 €.</p>'
    ],
    geometrie6: [
      '<h2>Fiche — angles, aires, volumes, durées</h2>',
      '<p><b>Angles</b> : droit (90°), aigu (moins de 90°), obtus (plus), plat (180°). Un angle a un <b>sommet</b> et deux <b>côtés</b>.</p>',
      '<p><b>Périmètre du cercle</b> = 2 × π × rayon ≈ 31,4 cm pour r = 5 cm. <b>Aire du disque</b> = π × r × r ≈ 78,5 cm². <b>Volume du pavé</b> = L × l × h.</p>',
      '<p><b>Unités</b> : 1 m² = 10 000 cm² ; 1 m³ = 1 000 dm³ = 1 000 L.</p>',
      '<p><b>Durées</b> : 1 min = 60 s ; 1 h = 60 min = 3 600 s ; 1 jour = 24 h ; 1 semaine = 7 jours. 438 min = 7 h 18 min.</p>'
    ],
    tobe6: [
      '<h2>Fiche — BE, do, can, have got, BE+ING</h2>',
      '<p><b>BE</b> : I am / you, we, they are / he, she, it is. Pour l’âge : How old are you ? I’m twelve.</p>',
      '<p><b>Do</b> est l’opérateur des autres verbes : Do you speak English ? I don’t speak Spanish. Yes, I do / No, I don’t. 3e personne : he speaks, Does he...?</p>',
      '<p><b>Can</b> (capacité) : I can surf but I can’t ride a horse. <b>Have got</b> (possession) : I’ve got two brothers ; he has got.</p>',
      '<p><b>Présent en BE+ING</b> (action en cours) : I am playing football. What are you doing ? He isn’t listening.</p>'
    ],
    classroom6: [
      '<h2>Fiche — vocabulaire et questions utiles</h2>',
      '<p><b>Ordres de classe</b> (impératif = verbe seul) : Come in ! Listen ! Stand up ! Sit down ! Open your books ! Be quiet !</p>',
      '<p><b>Questions</b> : Who ? (personne) ; What’s your name ? ; Where are you from ? (lieu) ; How many brothers have you got ? ; How much is it ? (prix) ; What is this ? It’s a pencil.</p>',
      '<p><b>Il y a</b> : There is a supermarket / There are two restaurants in my street. next to (à côté), opposite (en face), between (entre).</p>',
      '<p><b>Prépositions</b> : at + numéro (at 2 Downing Street) ; in + ville, pays, continent (in London, in England).</p>'
    ],
    antiquite6: [
      '<h2>Fiche — chronologie et faits religieux</h2>',
      '<p><b>Repères</b> : l’an 1 = naissance de Jésus ; avant = av. J.-C. 1 siècle = 100 ans ; 1 millénaire = 10 siècles. Invention de l’écriture : IIIe millénaire av. J.-C. (Mésopotamie) ; Rome fondée 753 av. J.-C. ; démocratie athénienne Ve siècle av. J.-C. ; Empire romain du Ier au Ve siècle.</p>',
      '<p><b>Polythéisme</b> (plusieurs dieux) : Grecs, Romains, Mésopotamie. <b>Monothéisme</b> (un seul Dieu) : Hébreux, chrétiens. Oracle, mythe, sanctuaire, concile, Messie, arche, prophète.</p>',
      '<p><b>Christianisme</b> : né à Jérusalem (Ier siècle), diffusé par Paul ; Constantin gagne la bataille du pont Milvius en 312.</p>'
    ],
    habiter6: [
      '<h2>Fiche — se repérer sur Terre, la population mondiale</h2>',
      '<p><b>Planisphère</b> : continents et océans à connaître. <b>Parallèles</b> = parallèles à l’équateur (latitude 0°) ; <b>méridiens</b> rejoignent les pôles (longitude).</p>',
      '<p><b>Population mondiale</b> : répartie de façon inégale. Trois foyers majeurs : Asie du Sud, Asie de l’Est, Europe. Les déserts (chauds, froids, humains) sont presque vides.</p>',
      '<p><b>Lire une carte</b> : un titre, une légende avec des figurés (couleurs, cercles, hachures).</p>'
    ]
  });
  push('lessons', {
    grammaire6: [
      '<h2>1. Les classes de mots</h2>',
      '<p>Nom, verbe, adjectif, déterminant, pronom, <b>préposition</b> (à, de, dans, chez), <b>adverbe</b> (souvent, bien), <b>conjonction de coordination</b> (et, ou, mais, car), <b>conjonction de subordination</b> (que, lorsque, parce que).</p>',
      '<h2>2. Pronoms</h2>',
      '<p>Pronoms personnels sujets (je, il, nous) et compléments (le, lui, en, y) : « Les enfants le connaissent » (le = Léo). Pronoms démonstratifs (celui-ci) et possessifs (le mien).</p>',
      '<h2>3. Propositions</h2>',
      '<p>Juxtaposées (séparées par une virgule ou un point-virgule), coordonnées (mais, donc, car), subordonnées (lorsque, que : elles dépendent d’une autre proposition).</p>',
      '<h2>4. Le groupe nominal</h2>',
      '<p>Nom-noyau + déterminant + adjectif épithète ou complément du nom : une allure princière → une allure de prince ; des tirs précis → des tirs de précision.</p>',
      '<h2>5. Conjugaison</h2>',
      '<p><b>Passé simple</b> : actions de premier plan (il se hissa, elle atteignit). <b>Plus-que-parfait</b> : imparfait de l’auxiliaire + participe passé (tu avais suivi, elle était venue, ils étaient partis). Participe passé masculin singulier : remis, conduit, cousu, prédit, enfoui, né.</p>'
    ],
    lexique6: [
      '<h2>1. Le schéma narratif complet</h2>',
      '<p>Situation initiale (les personnages et le décor) → événement perturbateur → péripéties → élément de résolution → situation finale. Dans « Deux avares » : deux avares veulent apprendre à économiser (initiale), ils partent acheter de quoi déjeuner (perturbateur), et finissent par ne rien acheter (finale).</p>',
      '<h2>2. Comprendre un texte</h2>',
      '<p>Repère : qui (personnages, sentiments), où (lieu), quand (temps). Cite toujours le texte entre guillemets pour justifier une réponse.</p>'
    ],
    decimaux6: [
      '<h2>1. Techniques opératoires</h2>',
      '<p>Addition/soustraction de décimaux : virgules alignées, unités sous unités. Multiplication : on pose sans les virgules, on multiplie, puis on place la virgule d’après le nombre total de chiffres après la virgule.</p>',
      '<h2>2. Calcul astucieux et priorités</h2>',
      '<p>On peut changer l’ordre dans une somme ou un produit : 8 + 4,3 + 2 + 5,7 = 20 ; 2 × 3,7 × 5 = 3,7 × 10 = 37. Priorités : parenthèses → × et ÷ → + et − de gauche à droite. 18,5 + 3 × (7 − 4,6) = 25,7.</p>',
      '<h2>3. Proportionnalité et pourcentages</h2>',
      '<p>Coefficient de proportionnalité : pour passer d’une ligne à l’autre, on multiplie toujours par le même nombre (mortier : 5 kg de ciment ↔ 18 kg de sable, coefficient 3,6). Une situation n’est pas proportionnelle si le coefficient change (2 tickets 8 €, 5 tickets 15 €).</p>',
      '<h2>4. Fractions</h2>',
      '<p>a/b est le quotient de a par b : 20/4 = 5. Additionner des fractions de même dénominateur : 2/3 + 5/3 = 7/3. Décomposer : 16/5 = 3 + 1/5 ; encadrer : 3 &lt; 16/5 &lt; 4. Placer une fraction sur une demi-droite graduée : on partage l’unité selon le dénominateur.</p>'
    ],
    geometrie6: [
      '<h2>1. Conversions de durées</h2>',
      '<p>5 min 17 s = 317 s ; 7 h 35 min 24 s = 27 324 s. Pour convertir des minutes en heures : division euclidienne par 60 (438 min = 7 h 18 min). Pour des heures en semaines/jours : divisions par 24 puis par 7 (609 h = 3 semaines, 4 jours, 9 h).</p>',
      '<h2>2. Mesurer et construire un angle</h2>',
      '<p>Un angle se note avec son sommet au milieu : l’angle OLA a pour sommet L. On le mesure au rapporteur en degrés. Angles complémentaires d’un angle plat ou droit : si xAz est plat (180°) et mesure 137° connue, l’autre vaut 180 − 137 = 43°.</p>',
      '<h2>3. Périmètres, aires, volumes</h2>',
      '<p>Périmètre = contour (carré : 4 × côté ; rectangle : 2 × (L + l) ; cercle : 2πr). Aire = surface (rectangle : L × l ; triangle : base × hauteur ÷ 2 ; disque : π × r²). Volume (pavé : L × l × h ; cube : côté³). Conversions : 5,4 m = 540 cm ; 300 dm² = 3 m² ; 3,5 dm³ = 3 500 cm³ ; 135 hL = 13 500 L = 675 verres de 20 cL.</p>'
    ],
    tobe6: [
      '<h2>1. BE, l’opérateur spécial</h2>',
      '<p>BE fonctionne tout seul : I am English, Are you French ? Yes, I am / No, I’m not. Il sert pour la nationalité, l’origine (I’m from Paris), l’âge (She is two) et la taille (How tall are you ?).</p>',
      '<h2>2. Do, l’opérateur des autres verbes</h2>',
      '<p>Question : Do you speak German ? Négation : I don’t speak Spanish. Réponse courte : Yes, I do / No, I don’t. À la 3e personne, le s passe du verbe (he speaks) à l’opérateur (Does he speak Italian ? He doesn’t speak).</p>',
      '<h2>3. Can et have got</h2>',
      '<p>Can exprime la capacité : Can you ski ? Yes, I can. Niveau : very well +++ / quite well ++ / a little + / not... at all −. Have got exprime la possession : Have you got a big brother ? James has got blond hair.</p>',
      '<h2>4. Présent simple ou BE+ING ?</h2>',
      '<p>Présent simple = généralités (I play tennis on Mondays). BE+ING = action en train de se dérouler (I am playing football now). L’opérateur BE porte la question et la négation : Are you studying ? John isn’t listening.</p>'
    ],
    classroom6: [
      '<h2>1. Les nombres et les couleurs</h2>',
      '<p>De 13 à 19 : -teen (thirteen, fourteen... teenager). Twenty one, thirty, forty, fifty... one hundred, one thousand. Les adjectifs de couleur sont <b>invariables</b> : a red car, two red cars.</p>',
      '<h2>2. Se présenter et présenter</h2>',
      '<p>Hello ! My name is Mary. This is John (proche) and that is Paul (loin). What’s your name ? What’s your nationality ? Where do you live ? I live at 2... in Nice, in France.</p>',
      '<h2>3. Décrire et demander</h2>',
      '<p>What is this ? It’s a pencil (singulier) ; What are these ? They’re scissors (pluriel). How much is this ? It’s £2 (pounds, pence). Téléphone : chiffre par chiffre, 33 = double three.</p>',
      '<h2>4. Like et les pronoms compléments</h2>',
      '<p>I like chocolate. Do you like it ? Pronoms : him (garçon), her (fille), it (objet), them (plusieurs).</p>'
    ],
    antiquite6: [
      '<h2>1. Se repérer dans le temps</h2>',
      '<p>Le calendrier prend la naissance de Jésus comme an 1 : avant → av. J.-C., après → apr. J.-C. Millénaire = 1 000 ans ; siècle = 100 ans. Repères : écriture (IIIe millénaire av. J.-C., Mésopotamie), cité d’Ur, démocratie athénienne (Ve s. av. J.-C.), Rome (753 av. J.-C.), Empire (Ier–Ve s.), mort de Jésus (Ier s.).</p>',
      '<h2>2. Grèce et Rome : repères clés</h2>',
      '<p>Marathon : victoire athénienne sur les Perses (490 av. J.-C., guerres médiques). L’Iliade et l’Odyssée : poèmes d’Homère (le retour d’Ulysse). SPQR : le Sénat dirige la République romaine. Auguste : premier empereur (27 av. J.-C.–14). Alésia : victoire de César (52 av. J.-C.). Concile de Nicée en 325.</p>',
      '<h2>3. Polythéismes et monothéismes</h2>',
      '<p>Polythéisme : mythes grecs (Zeus, Hadès, Apollon), religion romaine (temple de Jupiter), Mésopotamie (ziggourat d’Uruk). Monothéisme : religion hébraïque (la Bible, un Dieu unique, prophètes), christianisme (Jésus = Messie, Paul diffuse la religion, concile = assemblée des évêques).</p>',
      '<h2>4. Présenter un document</h2>',
      '<p>Toujours identifier : nature, auteur, date, sujet, contexte. Un document se critique : qui parle, quand, pourquoi ? Lactance (chrétien, vers 318) présente la victoire de Constantin comme une grâce divine ; l’historien Moreau montre qu’il soutient Constantin contre Licinius. La présentation permet de juger la fiabilité.</p>'
    ],
    habiter6: [
      '<h2>1. Latitude et longitude</h2>',
      '<p>Le quadrillage de la Terre sert à se repérer : les parallèles indiquent la latitude (0° = équateur ; hémisphères Nord et Sud), les méridiens la longitude. Un point se repère par ses deux coordonnées.</p>',
      '<h2>2. Où vivent les hommes ?</h2>',
      '<p>Plus de 8 milliards d’habitants (ONU, 2024), répartis de façon très inégale : grands foyers en Asie du Sud, Asie de l’Est et Europe ; très fortes densités dans les agglomérations (Tokyo, Delhi, São Paulo, Jakarta, delta de la Rivière des Perles). Les déserts (chauds, froids ou de contrainte humaine) sont presque vides.</p>',
      '<h2>3. Réaliser une carte</h2>',
      '<p>Un titre qui dit l’idée principale (La population mondiale est inégalement répartie), une légende avec des figurés (couleurs pour les densités, cercles pour les agglomérations), et les noms des espaces importants.</p>'
    ]
  });
})();
/* ===== Fiches de cours — 1 module et 1 fiche par matière ===== */
(function(){
  var D = window.DATA6;
  var push = function(sec, items){
    Object.keys(items).forEach(function(id){
      var arr = D[sec][id] = D[sec][id] || [];
      items[id].forEach(function(x){ if(arr.indexOf(x) === -1) arr.push(x); });
    });
  };
  if(!D.subjects.some(function(s){ return s.id === 'francais'; })) D.subjects.push({id:'francais', name:'Français', color:'#6366f1', ready:true});
  D.subjects.forEach(function(s){ if(s.id === 'francais') s.ready = true; });
  D.modules.francais = D.modules.francais || [];
  if(!D.modules.francais.some(function(mm){ return mm.id === 'prog6francais'; })) D.modules.francais.push({id:'prog6francais', title:'La phrase simple', desc:'Grammaire : La phrase simple — nature et fonction', ic:'F', color:'#6366f1'});
  if(!D.subjects.some(function(s){ return s.id === 'maths'; })) D.subjects.push({id:'maths', name:'Mathématiques', color:'#f59e0b', ready:true});
  D.subjects.forEach(function(s){ if(s.id === 'maths') s.ready = true; });
  D.modules.maths = D.modules.maths || [];
  if(!D.modules.maths.some(function(mm){ return mm.id === 'prog6maths'; })) D.modules.maths.push({id:'prog6maths', title:'Nombres entiers, décimaux et fractions', desc:'Nombres entiers, décimaux et fractions', ic:'M', color:'#f59e0b'});
  if(!D.subjects.some(function(s){ return s.id === 'histgeo'; })) D.subjects.push({id:'histgeo', name:'Histoire-Géographie', color:'#0ea5e9', ready:true});
  D.subjects.forEach(function(s){ if(s.id === 'histgeo') s.ready = true; });
  D.modules.histgeo = D.modules.histgeo || [];
  if(!D.modules.histgeo.some(function(mm){ return mm.id === 'prog6histgeo'; })) D.modules.histgeo.push({id:'prog6histgeo', title:'La Préhistoire et les premières civilisations', desc:'Histoire : La Préhistoire et les premières civilisations', ic:'H', color:'#0ea5e9'});
  if(!D.subjects.some(function(s){ return s.id === 'anglais'; })) D.subjects.push({id:'anglais', name:'Anglais', color:'#10b981', ready:true});
  D.subjects.forEach(function(s){ if(s.id === 'anglais') s.ready = true; });
  D.modules.anglais = D.modules.anglais || [];
  if(!D.modules.anglais.some(function(mm){ return mm.id === 'prog6anglais'; })) D.modules.anglais.push({id:'prog6anglais', title:'Be, have got et présent simple', desc:'Grammaire : Be, have got et présent simple', ic:'A', color:'#10b981'});
  if(!D.subjects.some(function(s){ return s.id === 'svt'; })) D.subjects.push({id:'svt', name:'SVT', color:'#84cc16', ready:true});
  D.subjects.forEach(function(s){ if(s.id === 'svt') s.ready = true; });
  D.modules.svt = D.modules.svt || [];
  if(!D.modules.svt.some(function(mm){ return mm.id === 'prog6svt'; })) D.modules.svt.push({id:'prog6svt', title:'La Terre', desc:'La Terre — Structure interne et dynamique', ic:'S', color:'#84cc16'});
  if(!D.subjects.some(function(s){ return s.id === 'phychim'; })) D.subjects.push({id:'phychim', name:'Physique-Chimie', color:'#a855f7', ready:true});
  D.subjects.forEach(function(s){ if(s.id === 'phychim') s.ready = true; });
  D.modules.phychim = D.modules.phychim || [];
  if(!D.modules.phychim.some(function(mm){ return mm.id === 'prog6phychim'; })) D.modules.phychim.push({id:'prog6phychim', title:'États de la matière', desc:'États de la matière — changements d’état', ic:'P', color:'#a855f7'});
  if(!D.subjects.some(function(s){ return s.id === 'emc'; })) D.subjects.push({id:'emc', name:'EMC', color:'#ec4899', ready:true});
  D.subjects.forEach(function(s){ if(s.id === 'emc') s.ready = true; });
  D.modules.emc = D.modules.emc || [];
  if(!D.modules.emc.some(function(mm){ return mm.id === 'prog6emc'; })) D.modules.emc.push({id:'prog6emc', title:'Élire des représentants', desc:'Élire des représentants — intérêt général', ic:'E', color:'#ec4899'});
  push('fiches', {
    prog6francais: ['<h2>Fiche — Grammaire : La phrase simple — nature et fonction</h2>', '<p>Types et formes de phrases (déclarative, interrogative, exclamative, impérative ; affirmative/négative). Les constituants de la phrase : sujet, prédicat (groupe verbal), complément de phrase.</p>', '<p>Classes grammaticales : noms, déterminants, adjectifs, pronoms, verbes, adverbes, prépositions, conjonctions. Identification des fonctions : sujet, COD, COI, CC de lieu/temps/manière.</p>'],
    prog6maths: ['<h2>Fiche — Nombres entiers, décimaux et fractions</h2>', '<p>Lecture, écriture et comparaison des entiers et décimaux. Fractions : représentation, simplification, encadrement.</p>', '<p>Fraction d’une quantité. Opérations : addition et soustraction de fractions.</p>', '<p>Passage fraction ↔ décimal. Pourcentages simples (50 %, 25 %, 10 %).</p>'],
    prog6histgeo: ['<h2>Fiche — Histoire : La Préhistoire et les premières civilisations</h2>', '<p>Hominisation : Homo habilis, Homo erectus, Homo sapiens. Outils lithiques.</p>', '<p>Néolithique : sédentarisation, agriculture, élevage, premiers villages. Premières civilisations : Mésopotamie (Sumer, Babylone), Égypte (pharaon, hiéroglyphes, pyramides).</p>', '<p>Écriture : cunéiforme, hiéroglyphes.</p>'],
    prog6anglais: ['<h2>Fiche — Grammaire : Be, have got et présent simple</h2>', '<p>Auxiliaire be (am/is/are) : identité, état, profession. Have got : possession, description physique.</p>', '<p>Présent simple : habitudes, vérités générales. -s à la 3e personne.</p>', '<p>Questions (yes/no et Wh-) et négations. Adverbes de fréquence (always, sometimes, never).</p>'],
    prog6svt: ['<h2>Fiche — La Terre — Structure interne et dynamique</h2>', '<p>Structure interne : croûte, manteau, noyau externe (liquide), noyau interne. Séismes : ondes P et S.</p>', '<p>Volcans : magma, lave, éruptions (effusives, explosives). Indices de la dynamique interne : tremblements de terre, chaînes de montagnes.</p>'],
    prog6phychim: ['<h2>Fiche — États de la matière — changements d’état</h2>', '<p>Physique-chimie 6e : états solide, liquide et gazeux, changements d’état, températures de fusion et d’ébullition de l’eau, palier, conducteurs et isolants, aimant, dégradation des matériaux.</p>'],
    prog6emc: ['<h2>Fiche — Élire des représentants — intérêt général</h2>', '<p>EMC 6e : représentants élus, vote libre et secret, rôle du délégué de classe, instances du collège, intérêt général et générations futures.</p>']
  });
  push('lessons', {
    prog6francais: ['<h2>Fiche — Grammaire : La phrase simple — nature et fonction</h2>', '<p>Types et formes de phrases (déclarative, interrogative, exclamative, impérative ; affirmative/négative). Les constituants de la phrase : sujet, prédicat (groupe verbal), complément de phrase.</p>', '<p>Classes grammaticales : noms, déterminants, adjectifs, pronoms, verbes, adverbes, prépositions, conjonctions. Identification des fonctions : sujet, COD, COI, CC de lieu/temps/manière.</p>'],
    prog6maths: ['<h2>Fiche — Nombres entiers, décimaux et fractions</h2>', '<p>Lecture, écriture et comparaison des entiers et décimaux. Fractions : représentation, simplification, encadrement.</p>', '<p>Fraction d’une quantité. Opérations : addition et soustraction de fractions.</p>', '<p>Passage fraction ↔ décimal. Pourcentages simples (50 %, 25 %, 10 %).</p>'],
    prog6histgeo: ['<h2>Fiche — Histoire : La Préhistoire et les premières civilisations</h2>', '<p>Hominisation : Homo habilis, Homo erectus, Homo sapiens. Outils lithiques.</p>', '<p>Néolithique : sédentarisation, agriculture, élevage, premiers villages. Premières civilisations : Mésopotamie (Sumer, Babylone), Égypte (pharaon, hiéroglyphes, pyramides).</p>', '<p>Écriture : cunéiforme, hiéroglyphes.</p>'],
    prog6anglais: ['<h2>Fiche — Grammaire : Be, have got et présent simple</h2>', '<p>Auxiliaire be (am/is/are) : identité, état, profession. Have got : possession, description physique.</p>', '<p>Présent simple : habitudes, vérités générales. -s à la 3e personne.</p>', '<p>Questions (yes/no et Wh-) et négations. Adverbes de fréquence (always, sometimes, never).</p>'],
    prog6svt: ['<h2>Fiche — La Terre — Structure interne et dynamique</h2>', '<p>Structure interne : croûte, manteau, noyau externe (liquide), noyau interne. Séismes : ondes P et S.</p>', '<p>Volcans : magma, lave, éruptions (effusives, explosives). Indices de la dynamique interne : tremblements de terre, chaînes de montagnes.</p>'],
    prog6phychim: ['<h2>Fiche — États de la matière — changements d’état</h2>', '<p>Physique-chimie 6e : états solide, liquide et gazeux, changements d’état, températures de fusion et d’ébullition de l’eau, palier, conducteurs et isolants, aimant, dégradation des matériaux.</p>'],
    prog6emc: ['<h2>Fiche — Élire des représentants — intérêt général</h2>', '<p>EMC 6e : représentants élus, vote libre et secret, rôle du délégué de classe, instances du collège, intérêt général et générations futures.</p>']
  });
})();

/* ===== Exercices — 5 QCM + 5 champs à trous par fiche ===== */
(function(){
  var D = window.DATA6;
  D.generic = D.generic || {};
  var add = function(items){ Object.keys(items).forEach(function(id){ if(!D.generic[id]) D.generic[id] = items[id]; }); };
  add(
{
  "prog6francais": {
    "lists": [
      {
        "type": "choice",
        "title": "Question de cours",
        "items": [
          {
            "q": "« Ferme la porte ! » est une phrase :",
            "opts": [
              "injonctive",
              "interrogative",
              "déclarative"
            ],
            "a": 0,
            "e": "Elle exprime un ordre."
          },
          {
            "q": "Dans « Le chat dort », le sujet est :",
            "opts": [
              "Le chat",
              "dort",
              "la porte"
            ],
            "a": 0,
            "e": "Le sujet répond à « qui est-ce qui dort ? »."
          },
          {
            "q": "Dans « Elle lit un livre », « un livre » est :",
            "opts": [
              "le COD",
              "le sujet",
              "un complément circonstanciel"
            ],
            "a": 0,
            "e": "Il répond à « lit quoi ? » : COD."
          },
          {
            "q": "« doucement » est :",
            "opts": [
              "un adverbe",
              "un adjectif",
              "un nom"
            ],
            "a": 0,
            "e": "Les mots en -ment sont souvent des adverbes."
          },
          {
            "q": "« hier » est un complément circonstanciel de :",
            "opts": [
              "temps",
              "lieu",
              "manière"
            ],
            "a": 0,
            "e": "Hier indique quand."
          }
        ]
      },
      {
        "type": "fill",
        "title": "À retenir",
        "items": [
          {
            "s": "« Ferme la porte ! » est une phrase {}.",
            "a": [
              "injonctive",
              "injonctif"
            ],
            "e": "Elle donne un ordre."
          },
          {
            "s": "Le {} répond à « qui est-ce qui + verbe ? ».",
            "a": [
              "sujet"
            ],
            "e": "On le trouve avec cette question."
          },
          {
            "s": "Le COD répond à la question « {} + quoi ? » sans préposition.",
            "a": [
              "qui"
            ],
            "e": "Verbe + qui/quoi = COD."
          },
          {
            "s": "« Le chat dort paisiblement » : « paisiblement » est un {}.",
            "a": [
              "adverbe"
            ],
            "e": "Il indique la manière."
          },
          {
            "s": "« à Paris » est un complément circonstanciel de {}.",
            "a": [
              "lieu",
              "endroit"
            ],
            "e": "Il répond à « où ? »."
          }
        ]
      }
    ]
  },
  "prog6maths": {
    "lists": [
      {
        "type": "choice",
        "title": "Question de cours",
        "items": [
          {
            "q": "Quel est le plus grand : 4,5 ou 4,45 ?",
            "opts": [
              "4,5",
              "4,45",
              "ils sont égaux"
            ],
            "a": 0,
            "e": "4,5 = 4,50 et 50 centièmes > 45 centièmes : 4,5 > 4,45."
          },
          {
            "q": "La moitié de 1, c'est :",
            "opts": [
              "0,5",
              "0,25",
              "2"
            ],
            "a": 0,
            "e": "1 ÷ 2 = 0,5."
          },
          {
            "q": "50 % de 20, c'est :",
            "opts": [
              "10",
              "5",
              "40"
            ],
            "a": 0,
            "e": "La moitié de 20."
          },
          {
            "q": "1/4 est égal à :",
            "opts": [
              "0,25",
              "0,4",
              "2,5"
            ],
            "a": 0,
            "e": "1 divisé par 4 = 0,25."
          },
          {
            "q": "Dans 7,128 le chiffre 2 est le chiffre des :",
            "opts": [
              "centièmes",
              "dizaines",
              "millièmes"
            ],
            "a": 0,
            "e": "7 unités, 1 dixième, 2 centièmes, 8 millièmes."
          }
        ]
      },
      {
        "type": "fill",
        "title": "À retenir",
        "items": [
          {
            "s": "La moitié s'écrit {} ou 1/2.",
            "a": [
              "0,5",
              "0.5",
              "un demi"
            ],
            "e": "1 ÷ 2."
          },
          {
            "s": "Le quart s'écrit {} ou 1/4.",
            "a": [
              "0,25",
              "0.25"
            ],
            "e": "1 ÷ 4."
          },
          {
            "s": "{} % correspond à la moitié.",
            "a": [
              "50"
            ],
            "e": "50 pour cent = 1/2."
          },
          {
            "s": "10 % de 50 égale {}.",
            "a": [
              "5"
            ],
            "e": "Un dixième de 50."
          },
          {
            "s": "Pour comparer 4,5 et 4,45 on écrit 4,50 et 4,{} : le plus grand est 4,50.",
            "a": [
              "45"
            ],
            "e": "Ajouter un zéro aide à comparer."
          }
        ]
      }
    ]
  },
  "prog6histgeo": {
    "lists": [
      {
        "type": "choice",
        "title": "Question de cours",
        "items": [
          {
            "q": "Le Néolithique est marqué par :",
            "opts": [
              "l'agriculture et l'élevage",
              "l'invention de l'écriture",
              "les villes romaines"
            ],
            "a": 0,
            "e": "Sédentarisation, premières cultures et troupeaux."
          },
          {
            "q": "Les premières écriture et cités apparaissent en :",
            "opts": [
              "Mésopotamie",
              "Gaule",
              "Égypte uniquement"
            ],
            "a": 0,
            "e": "Sumériens, cunéiforme, cités comme Ur."
          },
          {
            "q": "Les hiéroglyphes sont l'écriture :",
            "opts": [
              "égyptienne",
              "grecque",
              "romaine"
            ],
            "a": 0,
            "e": "Utilisée par les scribes du pharaon."
          },
          {
            "q": "Homo sapiens apparaît il y a environ :",
            "opts": [
              "300 000 ans",
              "5 000 ans",
              "65 millions d'années"
            ],
            "a": 0,
            "e": "Notre espèce, puis elle se répand sur la Terre."
          },
          {
            "q": "Habilis, erectus, sapiens : ces noms désignent :",
            "opts": [
              "des espèces d'hominidés",
              "des rois mésopotamiens",
              "des dieux égyptiens"
            ],
            "a": 0,
            "e": "La lignée humaine au fil de l'évolution."
          }
        ]
      },
      {
        "type": "fill",
        "title": "À retenir",
        "items": [
          {
            "s": "Au {}, les humains se sédentarisent et cultivent la terre.",
            "a": [
              "Néolithique",
              "neolithique"
            ],
            "e": "Révolution agricole."
          },
          {
            "s": "L'écriture mésopotamienne s'appelle le {}.",
            "a": [
              "cunéiforme",
              "cuneiforme"
            ],
            "e": "Des traits en forme de coins sur l'argile."
          },
          {
            "s": "Les pyramides ont été construites en {}.",
            "a": [
              "Égypte",
              "Egypte"
            ],
            "e": "Tombeaux des pharaons."
          },
          {
            "s": "Le passage du nomade au sédentaire s'appelle la {}.",
            "a": [
              "sédentarisation",
              "sedentarisation"
            ],
            "e": "On se fixe à un endroit."
          },
          {
            "s": "Homo {} est notre espèce.",
            "a": [
              "sapiens"
            ],
            "e": "L'homme « sage »."
          }
        ]
      }
    ]
  },
  "prog6anglais": {
    "lists": [
      {
        "type": "choice",
        "title": "Question de cours",
        "items": [
          {
            "q": "I ___ English.",
            "opts": [
              "am",
              "is",
              "are"
            ],
            "a": 0,
            "e": "I am toujours."
          },
          {
            "q": "___ you French ? — Yes, I am.",
            "opts": [
              "Are",
              "Is",
              "Am"
            ],
            "a": 0,
            "e": "You are → Are you ?"
          },
          {
            "q": "He ___ got blond hair.",
            "opts": [
              "has",
              "have",
              "is"
            ],
            "a": 0,
            "e": "Has à la 3e personne."
          },
          {
            "q": "La forme négative de « she speaks » est :",
            "opts": [
              "she doesn't speak",
              "she don't speak",
              "she not speaks"
            ],
            "a": 0,
            "e": "Doesn't + base verbale."
          },
          {
            "q": "« always » signifie :",
            "opts": [
              "toujours",
              "parfois",
              "jamais"
            ],
            "a": 0,
            "e": "Adverbe de fréquence."
          }
        ]
      },
      {
        "type": "fill",
        "title": "À retenir",
        "items": [
          {
            "s": "I am, you {}, he is.",
            "a": [
              "are"
            ],
            "e": "You are."
          },
          {
            "s": "Have you got a brother ? — Yes, I {}.",
            "a": [
              "have"
            ],
            "e": "Réponse courte."
          },
          {
            "s": "À la 3e personne, le présent simple prend un {} : he speaks.",
            "a": [
              "s"
            ],
            "e": "He speakS."
          },
          {
            "s": "La négation du présent simple utilise {} + base verbale (sauf be).",
            "a": [
              "don't",
              "dont",
              "do not"
            ],
            "e": "I don't like."
          },
          {
            "s": "{} = jamais, sometimes = parfois, always = toujours.",
            "a": [
              "never"
            ],
            "e": "Adverbes de fréquence."
          }
        ]
      }
    ]
  },
  "prog6svt": {
    "lists": [
      {
        "type": "choice",
        "title": "Question de cours",
        "items": [
          {
            "q": "La couche externe solide de la Terre s'appelle :",
            "opts": [
              "la croûte",
              "le manteau",
              "le noyau"
            ],
            "a": 0,
            "e": "Surface sur laquelle nous vivons."
          },
          {
            "q": "Le noyau externe est :",
            "opts": [
              "liquide",
              "solide",
              "gazeux"
            ],
            "a": 0,
            "e": "Fer et nickel en fusion."
          },
          {
            "q": "Un séisme libère de l'énergie sous forme d':",
            "opts": [
              "ondes",
              "ondes P et S",
              "pluie"
            ],
            "a": 1,
            "e": "Ondes sismiques qui secouent le sol."
          },
          {
            "q": "Une éruption effusive produit surtout :",
            "opts": [
              "des coulées de lave",
              "des explosions",
              "rien"
            ],
            "a": 0,
            "e": "Lave fluide qui coule."
          },
          {
            "q": "Le magma est :",
            "opts": [
              "une roche fondue",
              "un gaz froid",
              "une plante"
            ],
            "a": 0,
            "e": "Roche liquide à haute température."
          }
        ]
      },
      {
        "type": "fill",
        "title": "À retenir",
        "items": [
          {
            "s": "De la surface au centre : croûte, {}, noyau.",
            "a": [
              "manteau"
            ],
            "e": "Couche intermédiaire."
          },
          {
            "s": "Les séismes produisent des ondes {} et S.",
            "a": [
              "P"
            ],
            "e": "Ondes sismiques."
          },
          {
            "s": "La {} est de la roche en fusion qui coule d'un volcan.",
            "a": [
              "lave"
            ],
            "e": "Magma sorti à la surface."
          },
          {
            "s": "Les chaînes de montagnes se forment quand deux {} se rencontrent.",
            "a": [
              "plaques"
            ],
            "e": "Collision des plaques tectoniques."
          },
          {
            "s": "Le noyau {} est liquide.",
            "a": [
              "externe"
            ],
            "e": "Le noyau interne est solide."
          }
        ]
      }
    ]
  },
  "prog6phychim": {
    "lists": [
      {
        "type": "choice",
        "title": "Question de cours",
        "items": [
          {
            "q": "Le passage de solide à liquide s'appelle :",
            "opts": [
              "la fusion",
              "la vaporisation",
              "la solidification"
            ],
            "a": 0,
            "e": "La glace fond."
          },
          {
            "q": "L'eau bout à :",
            "opts": [
              "100 °C",
              "0 °C",
              "50 °C"
            ],
            "a": 0,
            "e": "Au niveau de la mer."
          },
          {
            "q": "La vaporisation est le passage :",
            "opts": [
              "liquide → gaz",
              "solide → liquide",
              "gaz → liquide"
            ],
            "a": 0,
            "e": "L'eau devient vapeur."
          },
          {
            "q": "Un métal est plutôt :",
            "opts": [
              "conducteur",
              "isolant",
              "ni l'un ni l'autre"
            ],
            "a": 0,
            "e": "Il conduit l'électricité et la chaleur."
          },
          {
            "q": "Pendant un changement d'état, la masse :",
            "opts": [
              "se conserve",
              "augmente",
              "disparaît"
            ],
            "a": 0,
            "e": "Rien ne se perd."
          }
        ]
      },
      {
        "type": "fill",
        "title": "À retenir",
        "items": [
          {
            "s": "Solide → liquide : la {}.",
            "a": [
              "fusion"
            ],
            "e": "La glace devient eau."
          },
          {
            "s": "Liquide → gaz : la {}.",
            "a": [
              "vaporisation"
            ],
            "e": "L'eau devient vapeur."
          },
          {
            "s": "Gaz → liquide : la {}.",
            "a": [
              "liquéfaction"
            ],
            "e": "La vapeur redevient liquide."
          },
          {
            "s": "Un {} attire le fer.",
            "a": [
              "aimant"
            ],
            "e": "Objet magnétique."
          },
          {
            "s": "Les {} ne conduisent pas l'électricité (bois, plastique).",
            "a": [
              "isolants"
            ],
            "e": "Contrairement aux conducteurs."
          }
        ]
      }
    ]
  },
  "prog6emc": {
    "lists": [
      {
        "type": "choice",
        "title": "Question de cours",
        "items": [
          {
            "q": "En France, le vote est :",
            "opts": [
              "libre et secret",
              "public et obligatoire pour les mineurs",
              "interdit"
            ],
            "a": 0,
            "e": "Personne ne connaît ton choix."
          },
          {
            "q": "Les délégués de classe sont :",
            "opts": [
              "élus par les élèves",
              "choisis par le principal",
              "désignés au hasard"
            ],
            "a": 0,
            "e": "Élection en début d'année."
          },
          {
            "q": "L'intérêt général, c'est :",
            "opts": [
              "ce qui est bon pour le plus grand nombre",
              "l'avis du plus fort",
              "son intérêt personnel"
            ],
            "a": 0,
            "e": "On dépasse ses intérêts privés."
          },
          {
            "q": "Le conseil de la vie collégienne (CVC) sert à :",
            "opts": [
              "améliorer la vie au collège",
              "juger les élèves",
              "gérer l'argent des familles"
            ],
            "a": 0,
            "e": "Instance de participation."
          },
          {
            "q": "Les générations futures désignent :",
            "opts": [
              "ceux qui viendront après nous",
              "nos parents",
              "les adultes d'aujourd'hui"
            ],
            "a": 0,
            "e": "Nos choix les concernent aussi."
          }
        ]
      },
      {
        "type": "fill",
        "title": "À retenir",
        "items": [
          {
            "s": "Le vote est libre et {} : personne ne voit ton bulletin.",
            "a": [
              "secret"
            ],
            "e": "Isoloir et enveloppe."
          },
          {
            "s": "Les {} de classe représentent les élèves.",
            "a": [
              "délégués",
              "delegues"
            ],
            "e": "Élus démocratiquement."
          },
          {
            "s": "Agir pour l'{} général, c'est penser aux autres.",
            "a": [
              "intérêt",
              "interet"
            ],
            "e": "Au-delà de soi."
          },
          {
            "s": "Le {} est le chef d'établissement.",
            "a": [
              "principal"
            ],
            "e": "Il dirige le collège."
          },
          {
            "s": "Les générations {} hériteront de nos décisions.",
            "a": [
              "futures"
            ],
            "e": "Demain."
          }
        ]
      }
    ]
  }
}
  );
})();

/* ===== Enrichissement 6e vérifié (15/12/2026 — règle CONTENT_RULES.md) ===== */
(function(){
  var push = function(sec, items){
    Object.keys(items).forEach(function(id){
      var arr = window.DATA6[sec][id] = window.DATA6[sec][id] || [];
      items[id].forEach(function(x){ if(arr.indexOf(x) === -1) arr.push(x); });
    });
  };
  push('fiches', {
    grammaire6: [
      '<h2>Fiche — les pièges de la phrase</h2>',
      '<p><b>Injonctive ou déclarative ?</b> « Tu vas à la gare » déclare ; « Va à la gare ! » ordonne (impératif, sans sujet).</p>',
      '<p><b>CC ou COD ?</b> Le complément circonstanciel peut être supprimé : « Le chat dort sur le canapé » → « Le chat dort » reste correct. Le COD, non : « Elle lit un livre » → « Elle lit » change le sens.</p>',
      '<p><b>Accord sujet-verbe</b> : le verbe s\'accorde toujours avec son sujet. « Les enfants (pluriel) jouent ». Piège : « Le tableau noir et la craie » = deux sujets → pluriel.</p>'
    ],
    decimaux6: [
      '<h2>Fiche — réflexes de calcul</h2>',
      '<p>Multiplier par 10, 100, 1 000 : la virgule part à droite (0,75 × 100 = 75). Diviser : à gauche (75 ÷ 100 = 0,75).</p>',
      '<p>Multiplier par 0,5 = prendre la moitié (24 × 0,5 = 12). Multiplier par 0,1 = diviser par 10.</p>',
      '<p><b>Encadrer</b> un décimal entre deux entiers : 3 &lt; 3,7 &lt; 4. Le nombre juste après la virgule dit quel entier est le plus proche (7 &gt; 5 → 4).</p>'
    ],
    tobe6: [
      '<h2>Fiche — contractions et questions</h2>',
      '<p>Formes contractées : I\'m, you\'re, he\'s, she\'s, it\'s, we\'re, they\'re. À l\'écrit, on préfère les formes contractées dans une phrase courante.</p>',
      '<p>Questions avec mot interrogatif : <i>What is your name? Where are you from? How old are you? Who is she?</i> Réponse : jamais de contraction dans « Yes, I am » (jamais « Yes, I\'m »).</p>'
    ],
    vivant6: [
      '<h2>Fiche — du réseau à la chaîne</h2>',
      '<p>Un même animal mange souvent plusieurs proies et a plusieurs prédateurs : les chaînes alimentaires se croisent et forment un <b>réseau alimentaire</b>.</p>',
      '<p><b>Régimes</b> : herbivore (plantes), carnivore (animaux), omnivore (les deux). Le décomposeur (champignons, bactéries) recycle la matière morte et referme le cycle.</p>'
    ],
    antiquite6: [
      '<h2>Fiche — la démocratie athénienne, en vrai</h2>',
      '<p>À Athènes (Ve siècle av. J.-C.), seuls les <b>citoyens</b> votent : des hommes adultes nés de parents athéniens. Femmes, esclaves et étrangers (métèques) en sont exclus : c\'est une démocratie limitée.</p>',
      '<p>Les citoyens se réunissent sur l\'<b>Ecclésia</b> (colline de la Pnyx) pour voter les lois à main levée. Un tribunal et des tirages au sort complètent le système.</p>'
    ],
    prog6phychim: [
      '<h2>Fiche — l\'eau et ses états</h2>',
      '<p>À 0 °C, la glace fond (fusion) et l\'eau gèle (solidification). À 100 °C (au niveau de la mer), l\'eau bout (vaporisation) et la vapeur se refroidit en pluie (liquéfaction).</p>',
      '<p><b>Conservation</b> : pendant un changement d\'état, la masse ne change pas (1 kg de glace donne 1 kg d\'eau). Seul le volume varie : la glace prend plus de place.</p>'
    ],
    prog6emc: [
      '<h2>Fiche — voter, c\'est quoi ?</h2>',
      '<p>Une élection se déroule en several étapes : candidatures, campagne, vote à bulletin secret, dépouillement et proclamation des résultats.</p>',
      '<p>Le délégué de classe représente les élèves au conseil de classe et porte leurs idées : il agit pour l\'intérêt général, pas pour son avantage personnel.</p>'
    ]
  });
})();
