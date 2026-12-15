window.DATA4 = {
subjects: [
  {id:'maths', name:'Mathématiques', color:'#f59e0b', ready:true},
  {id:'francais', name:'Français', color:'#6366f1', ready:true},
  {id:'anglais', name:'Anglais', color:'#10b981', ready:true},
  {id:'espagnol', name:'Espagnol', color:'#ef4444', ready:true},
  {id:'svt', name:'SVT', color:'#84cc16', ready:true},
  {id:'histgeo', name:'Histoire-Géographie', color:'#0ea5e9', ready:true}
],
modules: {
  maths: [
    {id:'pythagore', title:'Le théorème de Pythagore', desc:'Hypoténuse, calcul du troisième côté, réciproque', ic:'P', color:'#f59e0b'},
    {id:'puissances', title:'Les puissances', desc:'Définition, règles de calcul, puissances de 10', ic:'^', color:'#f59e0b'},
    {id:'fractions', title:'Fractions et calculs', desc:'Somme, différence, produit, quotient, inverse', ic:'F', color:'#f59e0b'}
  ],
  francais: [
    {id:'subordonnees', title:'Les propositions subordonnées', desc:'Relatives (qui, que, dont, où) et conjonctives', ic:'S', color:'#6366f1'},
    {id:'figures', title:'Les figures de style', desc:'Comparaison, métaphore, personnification, hyperbole', ic:'X', color:'#8b5cf6'}
  ],
  anglais: [
    {id:'london', title:'A visit to London', desc:'Comparatifs et superlatifs, vocabulaire de la ville', ic:'L', color:'#10b981'}
  ],
  espagnol: [
    {id:'familia', title:'La familia', desc:'Vocabulaire de la famille et possessifs', ic:'F', color:'#ef4444'},
    {id:'ciudad', title:'La ciudad', desc:'hay / está, vocabulaire de la ville et directions', ic:'C', color:'#ef4444'}
  ],
  svt: [
    {id:'digestion', title:'Le système digestif', desc:'Trajet des aliments, digestion, absorption', ic:'D', color:'#84cc16'}
  ],
  histgeo: [
    {id:'revolution', title:'La Révolution française', desc:'1789, la Bastille, la DDHC, la Terreur', ic:'R', color:'#0ea5e9'}
  ]
},
fiches: {
  pythagore: [
    '<h2>Fiche — Pythagore</h2>',
    '<p>Le théorème s’applique <b>uniquement aux triangles rectangles</b>. <b>Hypoténuse</b> = côté opposé à l’angle droit, c’est le plus long côté.</p>',
    '<p><b>BC² = AB² + AC²</b> si le triangle est rectangle en A. La réciproque sert à prouver qu’un triangle est rectangle.</p>'
  ],
  puissances: [
    '<h2>Fiche — puissances</h2>',
    '<p>aⁿ = produit de n facteurs égaux à a. a⁰ = 1. a⁻ⁿ est l’inverse de aⁿ.</p>',
    '<p>Même base : aᵐ × aⁿ = aᵐ⁺ⁿ et aᵐ ÷ aⁿ = aᵐ⁻ⁿ. Puissance de puissance : (aᵐ)ⁿ = aᵐⁿ.</p>',
    '<p>Écriture scientifique : a × 10ⁿ avec 1 ≤ a < 10.</p>'
  ],
  fractions: [
    '<h2>Fiche — fractions</h2>',
    '<p>Somme ou différence : même dénominateur, on additionne les numérateurs. Sinon, on réduit d’abord au même dénominateur.</p>',
    '<p>Produit : on multiplie numérateurs entre eux et dénominateurs entre eux. Diviser = multiplier par l’inverse.</p>'
  ],
  subordonnees: [
    '<h2>Fiche — propositions subordonnées</h2>',
    '<p><b>Relative</b> : qui, que, quoi, dont, où. Elle complète un <b>nom</b> et peut souvent être supprimée.</p>',
    '<p><b>Conjonctive</b> : que, si, quand, parce que... Elle complète un <b>verbe</b> et fait partie des subordonnées circonstancielles.</p>'
  ],
  figures: [
    '<h2>Fiche — figures de style</h2>',
    '<p><b>Comparaison</b> : avec un outil (comme, tel que). <b>Métaphore</b> : sans outil.</p>',
    '<p><b>Personnification</b> : une chose agit comme une personne. <b>Hyperbole</b> : exagération.</p>'
  ],
  london: [
    '<h2>Fiche — comparatives and superlatives</h2>',
    '<p><b>Comparatif</b> : adjective + -er + than (bigger than). Adjectifs longs : more interesting than.</p>',
    '<p><b>Superlatif</b> : the + adjective + -est (the tallest). Adjectifs longs : the most interesting.</p>'
  ],
  familia: [
    '<h2>Fiche — la familia</h2>',
    '<p>hermano = frère, hermana = sœur, padres = parents, abuelos = grands-parents, tío / tía = oncle / tante, primo / prima = cousin(e).</p>',
    '<p>Possessifs : mi / mis, tu / tus, su / sus, nuestro / nuestros. Ils s’accordent avec la chose possédée.</p>'
  ],
  ciudad: [
    '<h2>Fiche — la ciudad</h2>',
    '<p><b>hay</b> = il y a (existence, invariable). <b>está</b> = il / elle se trouve (localisation).</p>',
    '<p>Vocabulaire : la calle (rue), la plaza (place), la estación (gare), el museo (musée), a la derecha (à droite), a la izquierda (à gauche).</p>'
  ],
  digestion: [
    '<h2>Fiche — le système digestif</h2>',
    '<p>Trajet : bouche → œsophage → estomac → intestin grêle → gros intestin.</p>',
    '<p>La digestion est mécanique (dents, brassage) et chimique (enzymes). Les nutriments passent dans le sang au niveau de l’intestin grêle.</p>'
  ],
  revolution: [
    '<h2>Fiche — la Révolution française</h2>',
    '<p>1789 : prise de la Bastille (14 juillet), abolition des privilèges (4 août), Déclaration des droits de l’homme et du citoyen (26 août).</p>',
    '<p>1793 : exécution de Louis XVI, début de la Terreur. 1799 : Bonaparte prend le pouvoir.</p>'
  ]
},
lessons: {
  pythagore: [
    '<h2>1. Le théorème</h2>',
    '<p>Si un triangle ABC est <b>rectangle en A</b>, alors <b>BC² = AB² + AC²</b>. Le côté BC, opposé à l’angle droit, est l’<b>hypoténuse</b> : c’est toujours le plus long côté.</p>',
    '<h2>2. Calculer un côté</h2>',
    '<p>Exemple : AB = 6 cm, AC = 8 cm. BC² = 36 + 64 = 100, donc BC = √100 = <b>10 cm</b>. Si on cherche un côté de l’angle droit : AB² = BC² − AC².</p>',
    '<h2>3. La réciproque</h2>',
    '<p>Si BC² = AB² + AC², alors le triangle est <b>rectangle</b>. C’est la réciproque : elle sert à démontrer qu’un triangle est rectangle.</p>',
    '<h2>4. Les triplets connus</h2>',
    '<p>(3 ; 4 ; 5), (6 ; 8 ; 10), (5 ; 12 ; 13), (8 ; 15 ; 17), (7 ; 24 ; 25). Ils permettent de vérifier rapidement un calcul.</p>'
  ],
  puissances: [
    '<h2>1. Définition</h2>',
    '<p>Pour n entier positif : <b>aⁿ = a × a × ... × a</b> (n facteurs). Exemple : 2⁵ = 32. Par convention <b>a⁰ = 1</b>.</p>',
    '<h2>2. Les règles</h2>',
    '<p><b>aᵐ × aⁿ = aᵐ⁺ⁿ</b>. <b>aᵐ ÷ aⁿ = aᵐ⁻ⁿ</b>. <b>(aᵐ)ⁿ = aᵐⁿ</b>. Attention : (2 × 3)² = 36, pas 2² × 3.</p>',
    '<h2>3. Exposants négatifs</h2>',
    '<p><b>a⁻ⁿ = 1 / aⁿ</b>. Exemple : 2⁻³ = 1/8 = 0,125. Et 10⁻² = 0,01.</p>',
    '<h2>4. Puissances de 10 et écriture scientifique</h2>',
    '<p>10ⁿ = 1 suivi de n zéros. 10⁻ⁿ = 0,0...01. Écriture scientifique d’un nombre : <b>a × 10ⁿ</b> avec 1 ≤ a < 10. Exemple : 34 500 = 3,45 × 10⁴.</p>'
  ],
  fractions: [
    '<h2>1. Somme et différence</h2>',
    '<p>Si les dénominateurs sont égaux : on additionne les numérateurs. Sinon, on réduit au même dénominateur (souvent le PPCM). Exemple : 1/2 + 1/3 = 3/6 + 2/6 = <b>5/6</b>.</p>',
    '<h2>2. Produit</h2>',
    '<p>On multiplie les numérateurs entre eux et les dénominateurs entre eux : a/b × c/d = <b>ac / bd</b>. On simplifie avant de multiplier quand c’est possible.</p>',
    '<h2>3. Quotient</h2>',
    '<p>Diviser par une fraction, c’est multiplier par son inverse : a/b ÷ c/d = a/b × <b>d/c</b>. L’inverse de a/b est b/a.</p>',
    '<h2>4. Fraction irréductible</h2>',
    '<p>Une fraction est irréductible quand numérateur et dénominateur n’ont aucun diviseur commun autre que 1.</p>'
  ],
  subordonnees: [
    '<h2>1. Proposition relative</h2>',
    '<p>Introduite par <b>qui, que, quoi, dont, où</b>. Elle complète un <b>nom</b> (ou un pronom). Exemple : « Le livre <b>que</b> je lis est passionnant. » Elle peut souvent être supprimée.</p>',
    '<h2>2. Proposition conjonctive</h2>',
    '<p>Introduite par <b>que, si, quand, lorsque, parce que, bien que</b>... Elle complète un <b>verbe</b> : « Je pense <b>que</b> tu as raison. » « Il pleure <b>parce qu’il</b> a perdu. »</p>',
    '<h2>3. Reconnaître</h2>',
    '<p>Si on peut dire « lequel / laquelle », c’est une relative (qui ou que). « Dont » remplace « de qui / duquel ».</p>',
    '<h2>4. Ne pas confondre</h2>',
    '<p>« L’endroit <b>où</b> je travaille » (relative, complément du nom endroit). Devant « que » conjonctif, on ne met jamais de virgule.</p>'
  ],
  figures: [
    '<h2>1. La comparaison</h2>',
    '<p>Rapprocher deux éléments avec un <b>outil de comparaison</b> : comme, tel que, semblable à. « Il est fort <b>comme</b> un bœuf. »</p>',
    '<h2>2. La métaphore</h2>',
    '<p>Même principe, mais <b>sans outil de comparaison</b>. « Cette femme est un vrai lion. » « La vie est un long fleuve tranquille. »</p>',
    '<h2>3. La personnification</h2>',
    '<p>Faire agir une chose, un animal ou une idée comme une personne. « Le vent <b>chante</b> sous la porte. »</p>',
    '<h2>4. L’hyperbole</h2>',
    '<p>Exagérer pour frapper l’esprit. « Je te l’ai dit <b>mille fois</b> ! » « Il fait un froid de canard. »</p>'
  ],
  london: [
    '<h2>1. Comparative (plus que)</h2>',
    '<p>Adjectif court : <b>adjective + -er + than</b>. big → bigger than, easy → easier than (consonne doublée ou y devient i).</p>',
    '<h2>2. Superlative (le plus)</h2>',
    '<p>Adjectif court : <b>the + adjective + -est</b>. big → the biggest, happy → the happiest. Adjectif long : <b>the most + adjective</b>. the most famous monument in London.</p>',
    '<h2>3. Irregular adjectives</h2>',
    '<p>good → better → the best. bad → worse → the worst. far → further → the furthest.</p>',
    '<h2>4. London vocabulary</h2>',
    '<p>the Thames (la Tamise), a bridge (un pont), a wheel (une roue), the underground / the tube (le métro), a tower (une tour). « Big Ben is one of the most famous clocks in the world. »</p>'
  ],
  familia: [
    '<h2>1. El vocabulario</h2>',
    '<p>la madre (la mère), el padre (le père), el hermano (le frère), la hermana (la sœur), el abuelo / la abuela (le grand-père / la grand-mère), el tío / la tía (l’oncle / la tante), el primo / la prima (le cousin / la cousine), el hijo / la hija (le fils / la fille).</p>',
    '<h2>2. Los posesivos</h2>',
    '<p><b>mi / mis</b> (mon, ma / mes), <b>tu / tus</b> (ton, ta / tes), <b>su / sus</b> (son, sa / ses), <b>nuestro / nuestros, nuestra / nuestras</b> (notre / nos).</p>',
    '<h2>3. Attention</h2>',
    '<p>Le possessif s’accorde avec la <b>chose possédée</b>, pas avec le possesseur : « mis hermanas » = mes sœurs (pluriel), même si je suis un garçon.</p>'
  ],
  ciudad: [
    '<h2>1. hay / está</h2>',
    '<p><b>hay</b> = il y a (exprimer l’existence) : « En la plaza hay una fuente. » Il est invariable. <b>está / están</b> = se trouve(nt) (localiser) : « ¿Dónde está el museo ? — Está a la derecha. »</p>',
    '<h2>2. El vocabulario de la ciudad</h2>',
    '<p>la calle (la rue), la plaza (la place), la estación (la gare), el museo (le musée), el restaurante, la tienda (le magasin), el parque, el cine.</p>',
    '<h2>3. Las direcciones</h2>',
    '<p>a la derecha (à droite), a la izquierda (à gauche), todo recto (tout droit), cerca de (près de), lejos de (loin de), al lado de (à côté de), enfrente de (en face de).</p>'
  ],
  digestion: [
    '<h2>1. Le trajet des aliments</h2>',
    '<p>Bouche (dents, salive) → pharynx → <b>œsophage</b> → <b>estomac</b> (brassage, suc gastrique) → <b>intestin grêle</b> → gros intestin → anus.</p>',
    '<h2>2. La digestion</h2>',
    '<p>Transformation <b>mécanique</b> (dents, contractions de l’estomac) et <b>chimique</b> (enzymes digestives). Les grosses molécules des aliments sont découpées en petites molécules : les <b>nutriments</b> (glucose, acides aminés...).</p>',
    '<h2>3. L’absorption</h2>',
    '<p>Les nutriments traversent la paroi de l’<b>intestin grêle</b> (villosités qui augmentent la surface d’échange) et passent dans le sang. L’eau est absorbée dans le gros intestin.</p>',
    '<h2>4. Le rôle de la bile</h2>',
    '<p>Produite par le <b>foie</b>, stockée dans la vésicule biliaire, elle émulsionne les lipides pour faciliter leur digestion.</p>'
  ],
  revolution: [
    '<h2>1. 1789 : le tournant</h2>',
    '<p>Crise financière, Louis XVI convoque les états généraux. Le tiers état se proclame <b>Assemblée nationale</b> (serment du jeu de paume), puis le <b>14 juillet 1789</b> : prise de la <b>Bastille</b>.</p>',
    '<h2>2. L’été 1789</h2>',
    '<p><b>Nuit du 4 août</b> : abolition des privilèges et des droits féodaux. <b>26 août</b> : <b>Déclaration des droits de l’homme et du citoyen</b> : liberté, égalité, propriété, souveraineté nationale.</p>',
    '<h2>3. La République et la Terreur</h2>',
    '<p>1792 : proclamation de la Première République. <b>21 janvier 1793</b> : exécution de <b>Louis XVI</b>. Le Comité de salut public (Robespierre) installe la <b>Terreur</b> (1793-1794).</p>',
    '<h2>4. La fin de la Révolution</h2>',
    '<p>1794 : chute de Robespierre. <b>1799</b> : le coup d’État de <b>Bonaparte</b> met fin à la Révolution.</p>'
  ]
},
generic: {
  pythagore: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'L’hypoténuse d’un triangle rectangle est :', opts:['le côté opposé à l’angle droit','le plus court côté','un côté de l’angle droit'], a:0, e:'L’hypoténuse fait face à l’angle droit, c’est le plus long côté.'},
      {q:'Le théorème de Pythagore s’applique :', opts:['à tout triangle','seulement aux triangles rectangles','seulement aux triangles équilatéraux'], a:1, e:'Il est réservé aux triangles rectangles.'},
      {q:'ABC est rectangle en A avec AB = 3 et AC = 4. BC vaut :', opts:['5','7','12'], a:0, e:'BC² = 9 + 16 = 25, donc BC = 5.'},
      {q:'À quoi sert la réciproque du théorème ?', opts:['À calculer un angle','À démontrer qu’un triangle est rectangle','À tracer un cercle'], a:1, e:'Si BC² = AB² + AC², le triangle est rectangle.'},
      {q:'Si BC² est différent de AB² + AC², le triangle est :', opts:['rectangle','non rectangle','équilatéral'], a:1, e:'L’égalité de Pythagore n’est pas vérifiée : pas d’angle droit.'},
      {q:'Dans un triangle rectangle, l’hypoténuse est :', opts:['un côté de l’angle droit','le plus long côté','une médiane'], a:1, e:'Elle est opposée à l’angle droit, donc plus longue que les deux autres côtés.'}
    ]},
    {type:'fill', title:'Calcule', items:[
      {s:'Triangle rectangle en A, AB = 6 cm, AC = 8 cm. BC = {réponse en cm} cm.', a:['10'], e:'BC² = 36 + 64 = 100, donc BC = 10.'},
      {s:'Triangle rectangle en A, AB = 5 cm, AC = 12 cm. BC = {réponse en cm} cm.', a:['13'], e:'25 + 144 = 169, et √169 = 13.'},
      {s:'BC = 13, AC = 5, triangle rectangle en A. AB = {réponse en cm} cm.', a:['12'], e:'AB² = 169 − 25 = 144, donc AB = 12.'},
      {s:'Triangle rectangle en A, AB = 9 cm, AC = 12 cm. BC = {réponse en cm} cm.', a:['15'], e:'81 + 144 = 225, et √225 = 15 (triplet 3-4-5 multiplié par 3).'},
      {s:'BC = 25, AB = 7, triangle rectangle en A. AC = {réponse en cm} cm.', a:['24'], e:'AC² = 625 − 49 = 576, donc AC = 24 (triplet 7-24-25).'}
    ]}
  ]},
  puissances: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'aⁿ signifie :', opts:['a × n','le produit de n facteurs égaux à a','a + a + ... + a'], a:1, e:'aⁿ = a × a × ... × a, n fois.'},
      {q:'aᵐ × aⁿ = ?', opts:['aᵐⁿ','aᵐ⁺ⁿ','aᵐ⁻ⁿ'], a:1, e:'On additionne les exposants.'},
      {q:'aᵐ ÷ aⁿ = ?', opts:['aᵐ⁺ⁿ','aᵐ⁻ⁿ','aᵐⁿ'], a:1, e:'On soustrait les exposants.'},
      {q:'(aᵐ)ⁿ = ?', opts:['aᵐ⁺ⁿ','aᵐⁿ','aᵐ⁻ⁿ'], a:1, e:'On multiplie les exposants.'},
      {q:'10³ = ?', opts:['100','1 000','10 000'], a:1, e:'10³ = 10 × 10 × 10 = 1 000.'},
      {q:'a⁰ = ?', opts:['0','1','a'], a:1, e:'Par convention, tout nombre non nul puissance 0 vaut 1.'}
    ]},
    {type:'fill', title:'Calcule', items:[
      {s:'2³ = {réponse}', a:['8'], e:'2 × 2 × 2 = 8.'},
      {s:'5² = {réponse}', a:['25'], e:'5 × 5 = 25.'},
      {s:'10⁻² = {réponse décimale}', a:['0.01','0,01'], e:'10⁻² = 1/100 = 0,01.'},
      {s:'2⁵ = {réponse}', a:['32'], e:'2 × 2 × 2 × 2 × 2 = 32.'},
      {s:'3² × 3³ = 3 puissance {exposant}', a:['5'], e:'On additionne : 2 + 3 = 5, donc 3⁵ = 243.'},
      {s:'34 500 en écriture scientifique : 3,45 × 10 puissance {exposant}', a:['4'], e:'34 500 = 3,45 × 10⁴.'}
    ]}
  ]},
  fractions: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'Pour additionner deux fractions :', opts:['on additionne tout : numérateurs et dénominateurs','on réduit au même dénominateur, puis on additionne les numérateurs','on les multiplie'], a:1, e:'Même dénominateur obligatoire : on additionne seulement les numérateurs.'},
      {q:'a/b × c/d = ?', opts:['ac / bd','a+d / b+c','ac / b+d'], a:0, e:'On multiplie numérateurs entre eux et dénominateurs entre eux.'},
      {q:'L’inverse de 3/4 est :', opts:['4/3','−3/4','3/−4'], a:0, e:'On échange numérateur et dénominateur.'},
      {q:'Diviser par une fraction, c’est :', opts:['diviser par son inverse','multiplier par son inverse','multiplier par son opposé'], a:1, e:'a/b ÷ c/d = a/b × d/c.'},
      {q:'1/2 + 1/3 = ?', opts:['2/5','5/6','1/5'], a:1, e:'3/6 + 2/6 = 5/6.'},
      {q:'Une fraction est irréductible quand :', opts:['le numérateur est plus grand que le dénominateur','numérateur et dénominateur n’ont aucun diviseur commun sauf 1','son dénominateur vaut 10'], a:1, e:'On ne peut plus la simplifier.'}
    ]},
    {type:'fill', title:'Calcule', items:[
      {s:'1/4 + 2/4 = {fraction}', a:['3/4'], e:'Même dénominateur : 1 + 2 = 3.'},
      {s:'2/3 × 4/5 = {fraction}', a:['8/15'], e:'2 × 4 = 8 et 3 × 5 = 15.'},
      {s:'3/4 ÷ 1/2 = {fraction}', a:['3/2','1.5','1,5','6/4'], e:'3/4 × 2/1 = 6/4 = 3/2.'},
      {s:'5/6 − 1/6 = {fraction}', a:['4/6','2/3'], e:'5 − 1 = 4, soit 4/6 = 2/3.'},
      {s:'L’inverse de 2/5 est {fraction}', a:['5/2'], e:'On échange numérateur et dénominateur.'}
    ]}
  ]},
  subordonnees: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'Les pronoms relatifs sont :', opts:['que, si, quand','qui, que, quoi, dont, où','mais, ou, donc, or'], a:1, e:'La relative est introduite par qui, que, quoi, dont, où.'},
      {q:'La proposition relative complète :', opts:['un verbe','un nom','un adverbe'], a:1, e:'Elle complète toujours un nom (ou un pronom).'},
      {q:'« Je pense que tu as raison. » : « que » introduit une subordonnée :', opts:['relative','conjonctive'], a:1, e:'« Que » complète le verbe penser : proposition conjonctive.'},
      {q:'« Parce que » exprime :', opts:['la cause','le but','la conséquence'], a:0, e:'Parce que introduit une subordonnée de cause.'},
      {q:'Devant « que » conjonctif, on met :', opts:['une virgule','jamais de virgule','un point'], a:1, e:'Pas de virgule devant que, si, quand conjonctifs.'},
      {q:'La proposition qui peut exister seule est :', opts:['la subordonnée','la principale','la relative'], a:1, e:'La principale a du sens toute seule ; la subordonnée en dépend.'}
    ]},
    {type:'fill', title:'Complète', items:[
      {s:'« C’est le prof {qui / que} explique le mieux. » Écris qui ou que :', a:['qui'], e:'Le professeur fait l’action : sujet, donc « qui ».'},
      {s:'« La fille {qui / que} j’ai vue... » Écris qui ou que :', a:['que'], e:'La fille subit l’action : complément, donc « que ».'},
      {s:'« Le dossier {dont / que} je parle... » Écris dont ou que :', a:['dont'], e:'Parler DE quelque chose : dont = de qui, duquel.'},
      {s:'« La ville {où / que} je suis né... » Écris où ou que :', a:['où'], e:'Lieu : pronom relatif « où ».'},
      {s:'Vrai ou faux : on peut souvent supprimer une subordonnée relative. {vrai / faux}', a:['vrai'], e:'Elle n’est pas indispensable à la phrase : elle ajoute une précision.'}
    ]}
  ]},
  figures: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'La comparaison utilise :', opts:['un outil de comparaison (comme, tel que)','aucun outil','une majuscule'], a:0, e:'« Fort comme un lion » : l’outil est « comme ».'},
      {q:'La métaphore est :', opts:['une comparaison avec outil','une comparaison sans outil','une exagération'], a:1, e:'« Cette femme est un lion » : pas de mot outil.'},
      {q:'« Le vent chante sous la porte » est une :', opts:['personnification','hyperbole','comparaison'], a:0, e:'Le vent agit comme une personne : personnification.'},
      {q:'« Je te l’ai dit mille fois ! » est une :', opts:['métaphore','hyperbole','personnification'], a:1, e:'Exagération : hyperbole.'},
      {q:'« Il est rapide comme l’éclair » : figure ?', opts:['comparaison','métaphore','hyperbole'], a:0, e:'Outil « comme » : comparaison.'},
      {q:'« La vie est un long fleuve tranquille » : figure ?', opts:['comparaison','métaphore','personnification'], a:1, e:'Sans outil : métaphore.'}
    ]},
    {type:'fill', title:'Complète', items:[
      {s:'« Il est fort comme un bœuf » : {figure de style}', a:['comparaison','la comparaison','une comparaison'], e:'Outil « comme » : comparaison.'},
      {s:'« Cette peur qui me ronge » : {figure de style}', a:['personnification','la personnification','une personnification'], e:'La peur agit comme une personne.'},
      {s:'« J’ai mille fois raison » : {figure de style}', a:['hyperbole','l’hyperbole','une hyperbole'], e:'Exagération : hyperbole.'},
      {s:'« La vie est un long fleuve tranquille » : {figure de style}', a:['metaphore','métaphore','la metaphore','la métaphore','une metaphore','une métaphore'], e:'Sans outil : métaphore.'},
      {s:'L’outil de comparaison le plus fréquent est le mot : {mot}', a:['comme'], e:'« Fort comme un lion ».'}
    ]}
  ]},
  london: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'Comparatif de « big » :', opts:['more big','bigger','biggest'], a:1, e:'big → bigger than (consonne doublée).'},
      {q:'Superlatif de « famous » :', opts:['the famousest','the most famous','the more famous'], a:1, e:'Adjectif long : the most famous.'},
      {q:'Structure du comparatif court :', opts:['adjective + -est','adjective + -er + than','more + adjective'], a:1, e:'Exemple : taller than.'},
      {q:'Comparatif de « good » :', opts:['gooder','better','more good'], a:1, e:'good → better → the best (irrégulier).'},
      {q:'« The Thames » est :', opts:['un pont','un fleuve','un musée'], a:1, e:'La Tamise traverse Londres.'},
      {q:'« The underground » (ou the tube) désigne :', opts:['le métro','l’aéroport','le tunnel sous la Manche'], a:0, e:'C’est le métro de Londres.'}
    ]},
    {type:'fill', title:'Complète', items:[
      {s:'big → comparatif : {mot anglais}', a:['bigger'], e:'Consonne finale doublée : bigger than.'},
      {s:'interesting → superlatif : {réponse complète}', a:['the most interesting'], e:'Adjectif long : the most interesting.'},
      {s:'London is ___ than New York. (old) {mot}', a:['older'], e:'old → older : « London is older than New York. »'},
      {s:'happy → comparatif : {mot anglais}', a:['happier'], e:'Le y devient i : happier than.'},
      {s:'bad → superlatif : {réponse avec the}', a:['the worst','worst'], e:'bad → worse → the worst.'}
    ]}
  ]},
  familia: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'« hermano » signifie :', opts:['sœur','frère','cousin'], a:1, e:'hermana = sœur, primo = cousin.'},
      {q:'« abuelo » signifie :', opts:['oncle','grand-père','père'], a:1, e:'abuela = grand-mère.'},
      {q:'Le possessif « mis » signifie :', opts:['mon / ma','mes','son / sa'], a:1, e:'mi (singulier) / mis (pluriel) = mon, ma / mes.'},
      {q:'« tía » signifie :', opts:['tante','nièce','fille'], a:0, e:'tío = oncle.'},
      {q:'Le possessif s’accorde avec :', opts:['le possesseur','la chose possédée','le verbe'], a:1, e:'« mis hermanas » : mes sœurs (pluriel de la chose possédée).'},
      {q:'« padres » signifie :', opts:['pères au singulier','parents','parrains'], a:1, e:'los padres = les parents.'}
    ]},
    {type:'fill', title:'Traduis', items:[
      {s:'frère = {mot espagnol}', a:['el hermano','hermano'], e:'el hermano.'},
      {s:'grand-mère = {mot espagnol}', a:['la abuela','abuela'], e:'la abuela.'},
      {s:'« {possessif} hermanos » (mes frères) :', a:['mis'], e:'Pluriel : mis hermanos.'},
      {s:'tante = {mot espagnol}', a:['la tia','la tía','tia','tía'], e:'la tía.'},
      {s:'famille = {mot espagnol}', a:['la familia','familia'], e:'la familia.'}
    ]}
  ]},
  ciudad: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'« hay » signifie :', opts:['il y a','il se trouve','il est'], a:0, e:'Hay exprime l’existence : « hay un museo » = il y a un musée.'},
      {q:'Pour localiser, on utilise :', opts:['hay','está','ser'], a:1, e:'¿Dónde está el museo ? — Está aquí.'},
      {q:'« hay » est :', opts:['variable (hay / han)','invariable','un verbe au futur'], a:1, e:'Hay est invariable, même au pluriel : « hay dos parques ».'},
      {q:'« a la derecha » signifie :', opts:['à gauche','à droite','tout droit'], a:1, e:'a la izquierda = à gauche, todo recto = tout droit.'},
      {q:'« la estación » est :', opts:['la gare','la rue','la place'], a:0, e:'la calle = la rue, la plaza = la place.'},
      {q:'« al lado de » signifie :', opts:['loin de','à côté de','en face de'], a:1, e:'al lado de la plaza = à côté de la place.'}
    ]},
    {type:'fill', title:'Complète', items:[
      {s:'il y a = {mot espagnol}', a:['hay'], e:'« En la plaza hay una fuente ».'},
      {s:'la gare = {mots espagnols}', a:['la estacion','la estación','estacion','estación'], e:'la estación.'},
      {s:'la rue = {mots espagnols}', a:['la calle','calle'], e:'la calle.'},
      {s:'« ¿Dónde {verbe} el museo ? » (hay / está) :', a:['está','esta'], e:'On localise : está.'},
      {s:'à droite = {mots espagnols}', a:['a la derecha'], e:'a la derecha.'}
    ]}
  ]},
  digestion: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'Le trajet correct des aliments est :', opts:['bouche → estomac → œsophage → intestin','bouche → œsophage → estomac → intestin grêle','estomac → bouche → intestin'], a:1, e:'Bouche, œsophage, estomac, intestin grêle, gros intestin.'},
      {q:'La digestion est :', opts:['uniquement mécanique','uniquement chimique','mécanique et chimique'], a:2, e:'Dents (mécanique) et enzymes (chimique).'},
      {q:'Les aliments sont transformés en :', opts:['nutriments','vitamines','déchets'], a:0, e:'Les nutriments (glucose, acides aminés...) passent dans le sang.'},
      {q:'L’absorption des nutriments a lieu dans :', opts:['l’estomac','l’intestin grêle','le gros intestin'], a:1, e:'Les villosités de l’intestin grêle augmentent la surface d’échange.'},
      {q:'La bile est produite par :', opts:['le foie','l’estomac','le pancréas'], a:0, e:'Le foie la produit, la vésicule biliaire la stocke.'},
      {q:'Le rôle des dents est :', opts:['chimique','mécanique : broyer les aliments','absorber les nutriments'], a:1, e:'Elles découpent et broient : action mécanique.'}
    ]},
    {type:'fill', title:'Complète', items:[
      {s:'Les nutriments passent dans le sang au niveau de {organe}', a:['l’intestin grêle','lintestin grele','intestin grele','intestin grêle'], e:'L’intestin grêle, grâce à ses villosités.'},
      {s:'Quel organe produit la bile ? {organe}', a:['le foie','foie'], e:'Le foie produit la bile.'},
      {s:'Les grosses molécules des aliments sont découpées en {mot}', a:['nutriments','les nutriments','nutriment'], e:'Les nutriments.'},
      {s:'La bile est stockée dans {organe}', a:['la vésicule','la vésicule biliaire','vesicule','vésicule'], e:'La vésicule biliaire.'},
      {s:'Premier organe du trajet digestif : {organe}', a:['la bouche','bouche'], e:'La bouche, avec les dents et la salive.'}
    ]}
  ]},
  revolution: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'La Bastille est prise le :', opts:['14 juillet 1789','4 août 1789','26 août 1789'], a:0, e:'Le 14 juillet 1789, jour férié aujourd’hui.'},
      {q:'La Déclaration des droits de l’homme et du citoyen date du :', opts:['14 juillet 1789','26 août 1789','21 janvier 1793'], a:1, e:'Le 26 août 1789.'},
      {q:'La nuit du 4 août 1789 abolit :', opts:['la monarchie','les privilèges et droits féodaux','la Terreur'], a:1, e:'Fin des privilèges de la noblesse et du clergé.'},
      {q:'Louis XVI est exécuté en :', opts:['1789','1792','1793'], a:2, e:'Le 21 janvier 1793, place de la Révolution.'},
      {q:'La Terreur (1793-1794) est dirigée par :', opts:['Louis XVI','Robespierre','Bonaparte'], a:1, e:'Robespierre et le Comité de salut public.'},
      {q:'La Révolution s’achève en 1799 avec :', opts:['le sacre de Napoléon','le coup d’État de Bonaparte','la chute de la Bastille'], a:1, e:'Le coup d’État du 18 Brumaire (Bonaparte).'}
    ]},
    {type:'fill', title:'Complète', items:[
      {s:'La Révolution commence en {année}', a:['1789'], e:'1789 : états généraux, Bastille, DDHC.'},
      {s:'Louis XVI est exécuté en {année}', a:['1793'], e:'Le 21 janvier 1793.'},
      {s:'Le roi exécuté en 1793 est {nom}', a:['louis xvi','louis 16','louisxvi','louis xvi de france'], e:'Louis XVI.'},
      {s:'La Déclaration des droits de l’homme et du citoyen est proclamée le {date}', a:['26 aout 1789','26 août 1789'], e:'Le 26 août 1789.'},
      {s:'Le général qui prend le pouvoir en 1799 : {nom}', a:['bonaparte','napoleon','napoléon','napoleon bonaparte','napoléon bonaparte'], e:'Napoléon Bonaparte, coup d’État du 18 Brumaire.'}
    ]}
  ]}
},
daily: { bonus: 2, items: [
  {q:'Dans un triangle rectangle, le côté opposé à l’angle droit s’appelle :', opts:['la médiane','l’hypoténuse','la hauteur'], a:1, e:'L’hypoténuse : c’est le plus long côté.', mod:'Maths'},
  {q:'2³ = ?', opts:['6','8','9'], a:1, e:'2 × 2 × 2 = 8.', mod:'Maths'},
  {q:'1/2 + 1/4 = ?', opts:['3/4','2/6','1/6'], a:0, e:'2/4 + 1/4 = 3/4.', mod:'Maths'},
  {q:'« Le livre que je lis » : « que » introduit une subordonnée :', opts:['relative','conjonctive'], a:0, e:'Elle complète le nom « livre » : relative.', mod:'Français'},
  {q:'« Il est rapide comme l’éclair » est une :', opts:['métaphore','comparaison'], a:1, e:'Outil « comme » : comparaison.', mod:'Français'},
  {q:'La mère de ma mère est :', opts:['la abuela','la tía','la hermana'], a:0, e:'la abuela = la grand-mère.', mod:'Espagnol'},
  {q:'¿Dónde ___ el museo ?', opts:['hay','está','es'], a:1, e:'Pour localiser : está.', mod:'Espagnol'},
  {q:'big → superlative :', opts:['the biggest','the most big','the bigger'], a:0, e:'the biggest (the tallest pour tall).', mod:'Anglais'},
  {q:'Les nutriments sont absorbés dans :', opts:['l’estomac','l’intestin grêle','la bouche'], a:1, e:'Les villosités de l’intestin grêle.', mod:'SVT'},
  {q:'La Bastille est prise en :', opts:['1776','1789','1804'], a:1, e:'Le 14 juillet 1789.', mod:'Histoire'}
]}
};
/* ===== Fiches de cours — 1 module et 1 fiche par matière ===== */
(function(){
  var D = window.DATA4;
  var push = function(sec, items){
    Object.keys(items).forEach(function(id){
      var arr = D[sec][id] = D[sec][id] || [];
      items[id].forEach(function(x){ if(arr.indexOf(x) === -1) arr.push(x); });
    });
  };
  if(!D.subjects.some(function(s){ return s.id === 'francais'; })) D.subjects.push({id:'francais', name:'Français', color:'#6366f1', ready:true});
  D.subjects.forEach(function(s){ if(s.id === 'francais') s.ready = true; });
  D.modules.francais = D.modules.francais || [];
  if(!D.modules.francais.some(function(mm){ return mm.id === 'prog4francais'; })) D.modules.francais.push({id:'prog4francais', title:'Valeurs des modes et des temps', desc:'Grammaire : Valeurs des modes et des temps', ic:'F', color:'#6366f1'});
  if(!D.subjects.some(function(s){ return s.id === 'maths'; })) D.subjects.push({id:'maths', name:'Mathématiques', color:'#f59e0b', ready:true});
  D.subjects.forEach(function(s){ if(s.id === 'maths') s.ready = true; });
  D.modules.maths = D.modules.maths || [];
  if(!D.modules.maths.some(function(mm){ return mm.id === 'prog4maths'; })) D.modules.maths.push({id:'prog4maths', title:'Calcul littéral', desc:'Calcul littéral — Développement et factorisation', ic:'M', color:'#f59e0b'});
  if(!D.subjects.some(function(s){ return s.id === 'histgeo'; })) D.subjects.push({id:'histgeo', name:'Histoire-Géographie', color:'#0ea5e9', ready:true});
  D.subjects.forEach(function(s){ if(s.id === 'histgeo') s.ready = true; });
  D.modules.histgeo = D.modules.histgeo || [];
  if(!D.modules.histgeo.some(function(mm){ return mm.id === 'prog4histgeo'; })) D.modules.histgeo.push({id:'prog4histgeo', title:'Révolutions et Lumières (XVIIIe siècle)', desc:'Histoire : Révolutions et Lumières (XVIIIe siècle)', ic:'H', color:'#0ea5e9'});
  if(!D.subjects.some(function(s){ return s.id === 'anglais'; })) D.subjects.push({id:'anglais', name:'Anglais', color:'#10b981', ready:true});
  D.subjects.forEach(function(s){ if(s.id === 'anglais') s.ready = true; });
  D.modules.anglais = D.modules.anglais || [];
  if(!D.modules.anglais.some(function(mm){ return mm.id === 'prog4anglais'; })) D.modules.anglais.push({id:'prog4anglais', title:'Present Perfect', desc:'Grammaire : Present Perfect — Expériences et bilan', ic:'A', color:'#10b981'});
  if(!D.subjects.some(function(s){ return s.id === 'svt'; })) D.subjects.push({id:'svt', name:'SVT', color:'#84cc16', ready:true});
  D.subjects.forEach(function(s){ if(s.id === 'svt') s.ready = true; });
  D.modules.svt = D.modules.svt || [];
  if(!D.modules.svt.some(function(mm){ return mm.id === 'prog4svt'; })) D.modules.svt.push({id:'prog4svt', title:'Génétique', desc:'Génétique — ADN, gènes et chromosomes', ic:'S', color:'#84cc16'});
  if(!D.subjects.some(function(s){ return s.id === 'phychim'; })) D.subjects.push({id:'phychim', name:'Physique-Chimie', color:'#a855f7', ready:true});
  D.subjects.forEach(function(s){ if(s.id === 'phychim') s.ready = true; });
  D.modules.phychim = D.modules.phychim || [];
  if(!D.modules.phychim.some(function(mm){ return mm.id === 'prog4phychim'; })) D.modules.phychim.push({id:'prog4phychim', title:'Atomes, molécules et modèle particulaire', desc:'Atomes, molécules et modèle particulaire', ic:'P', color:'#a855f7'});
  if(!D.subjects.some(function(s){ return s.id === 'emc'; })) D.subjects.push({id:'emc', name:'EMC', color:'#ec4899', ready:true});
  D.subjects.forEach(function(s){ if(s.id === 'emc') s.ready = true; });
  D.modules.emc = D.modules.emc || [];
  if(!D.modules.emc.some(function(mm){ return mm.id === 'prog4emc'; })) D.modules.emc.push({id:'prog4emc', title:'État de droit et libertés', desc:'État de droit et libertés', ic:'E', color:'#ec4899'});
  if(!D.subjects.some(function(s){ return s.id === 'espagnol'; })) D.subjects.push({id:'espagnol', name:'Espagnol', color:'#ef4444', ready:true});
  D.subjects.forEach(function(s){ if(s.id === 'espagnol') s.ready = true; });
  D.modules.espagnol = D.modules.espagnol || [];
  if(!D.modules.espagnol.some(function(mm){ return mm.id === 'prog4espagnol'; })) D.modules.espagnol.push({id:'prog4espagnol', title:'Présent irrégulier', desc:'Présent irrégulier — diphtongues, -go, -zco', ic:'E', color:'#ef4444'});
  if(!D.subjects.some(function(s){ return s.id === 'techno'; })) D.subjects.push({id:'techno', name:'Technologie', color:'#64748b', ready:true});
  D.subjects.forEach(function(s){ if(s.id === 'techno') s.ready = true; });
  D.modules.techno = D.modules.techno || [];
  if(!D.modules.techno.some(function(mm){ return mm.id === 'prog4techno'; })) D.modules.techno.push({id:'prog4techno', title:'Chaîne d’énergie', desc:'Chaîne d’énergie — alimenter, convertir', ic:'T', color:'#64748b'});
  push('fiches', {
    prog4francais: ['<h2>Fiche — Grammaire : Valeurs des modes et des temps</h2>', '<p>Conditionnel présent et passé : valeur hypothétique, politesse, fait non avéré. Subjonctif imparfait : littérature classique, concordance des temps.</p>', '<p>Impératif : valeurs (ordre, conseil, souhait, interdiction). Infinitif : emplois (sujet, COD, proposition infinitive).</p>', '<p>Participe présent vs adjectif verbal : orthographe (fabricant/fabriquant). Gérondif : simultanéité, manière, condition.</p>'],
    prog4maths: ['<h2>Fiche — Calcul littéral — Développement et factorisation</h2>', '<p>Développement : double distributivité (a+b)(c+d). Identités remarquables : (a+b)² = a²+2ab+b², (a-b)² = a²-2ab+b², (a+b)(a-b) = a²-b².</p>', '<p>Factorisation : facteur commun, identités remarquables. Résolution d’équations.</p>'],
    prog4histgeo: ['<h2>Fiche — Histoire : Révolutions et Lumières (XVIIIe siècle)</h2>', '<p>Philosophes des Lumières : Voltaire, Rousseau, Montesquieu, Diderot. Révolution française (1789) : causes, DDHC, abolition de la féodalité, 1ère République.</p>', '<p>Révolution américaine (1775-1783) : Declaration of Independence, Constitution. Napoléon : Empire, Code civil, diffusion des idées révolutionnaires.</p>'],
    prog4anglais: ['<h2>Fiche — Grammaire : Present Perfect — Expériences et bilan</h2>', '<p>Formation : have/has + participe passé. Emplois : expérience de vie (ever/never), résultat présent (just, already, yet), durée (for/since).</p>', '<p>Distinction avec le prétérit (action révolue).</p>'],
    prog4svt: ['<h2>Fiche — Génétique — ADN, gènes et chromosomes</h2>', '<p>ADN : double hélice, nucléotides (A-T, G-C). Gène : séquence de nucléotides.</p>', '<p>Chromosomes : 46 chez l’humain (23 paires). Caryotype.</p>', '<p>Réplication de l’ADN. Mitose : division cellulaire conforme.</p>'],
    prog4phychim: ['<h2>Fiche — Atomes, molécules et modèle particulaire</h2>', '<p>Structure de l’atome : protons, neutrons, électrons. Numéro atomique Z, masse A.</p>', '<p>Modèle de Lewis. Formule brute et développée des molécules.</p>', '<p>Ions : cations et anions. Tableau périodique (premières périodes).</p>'],
    prog4emc: ['<h2>Fiche — État de droit et libertés</h2>', '<p>EMC 4e : libertés individuelles et collectives, limites et ordre public, État de droit, hiérarchie des normes, Conseil constitutionnel, ordres de juridiction, CEDH.</p>'],
    prog4espagnol: ['<h2>Fiche — Présent irrégulier — diphtongues, -go, -zco</h2>', '<p>Espagnol 4e : verbes à diphtongue e → ie et o → ue, affaiblissement e → i, première personne en -go et -zco, verbes ir, ser, saber, dar.</p>'],
    prog4techno: ['<h2>Fiche — Chaîne d’énergie — alimenter, convertir</h2>', '<p>Technologie 4e : chaîne d’énergie, fonctions alimenter, distribuer, convertir, transmettre, convertisseurs, rendement, engrenages et rapport de transmission, schéma bloc.</p>']
  });
  push('lessons', {
    prog4francais: ['<h2>Fiche — Grammaire : Valeurs des modes et des temps</h2>', '<p>Conditionnel présent et passé : valeur hypothétique, politesse, fait non avéré. Subjonctif imparfait : littérature classique, concordance des temps.</p>', '<p>Impératif : valeurs (ordre, conseil, souhait, interdiction). Infinitif : emplois (sujet, COD, proposition infinitive).</p>', '<p>Participe présent vs adjectif verbal : orthographe (fabricant/fabriquant). Gérondif : simultanéité, manière, condition.</p>'],
    prog4maths: ['<h2>Fiche — Calcul littéral — Développement et factorisation</h2>', '<p>Développement : double distributivité (a+b)(c+d). Identités remarquables : (a+b)² = a²+2ab+b², (a-b)² = a²-2ab+b², (a+b)(a-b) = a²-b².</p>', '<p>Factorisation : facteur commun, identités remarquables. Résolution d’équations.</p>'],
    prog4histgeo: ['<h2>Fiche — Histoire : Révolutions et Lumières (XVIIIe siècle)</h2>', '<p>Philosophes des Lumières : Voltaire, Rousseau, Montesquieu, Diderot. Révolution française (1789) : causes, DDHC, abolition de la féodalité, 1ère République.</p>', '<p>Révolution américaine (1775-1783) : Declaration of Independence, Constitution. Napoléon : Empire, Code civil, diffusion des idées révolutionnaires.</p>'],
    prog4anglais: ['<h2>Fiche — Grammaire : Present Perfect — Expériences et bilan</h2>', '<p>Formation : have/has + participe passé. Emplois : expérience de vie (ever/never), résultat présent (just, already, yet), durée (for/since).</p>', '<p>Distinction avec le prétérit (action révolue).</p>'],
    prog4svt: ['<h2>Fiche — Génétique — ADN, gènes et chromosomes</h2>', '<p>ADN : double hélice, nucléotides (A-T, G-C). Gène : séquence de nucléotides.</p>', '<p>Chromosomes : 46 chez l’humain (23 paires). Caryotype.</p>', '<p>Réplication de l’ADN. Mitose : division cellulaire conforme.</p>'],
    prog4phychim: ['<h2>Fiche — Atomes, molécules et modèle particulaire</h2>', '<p>Structure de l’atome : protons, neutrons, électrons. Numéro atomique Z, masse A.</p>', '<p>Modèle de Lewis. Formule brute et développée des molécules.</p>', '<p>Ions : cations et anions. Tableau périodique (premières périodes).</p>'],
    prog4emc: ['<h2>Fiche — État de droit et libertés</h2>', '<p>EMC 4e : libertés individuelles et collectives, limites et ordre public, État de droit, hiérarchie des normes, Conseil constitutionnel, ordres de juridiction, CEDH.</p>'],
    prog4espagnol: ['<h2>Fiche — Présent irrégulier — diphtongues, -go, -zco</h2>', '<p>Espagnol 4e : verbes à diphtongue e → ie et o → ue, affaiblissement e → i, première personne en -go et -zco, verbes ir, ser, saber, dar.</p>'],
    prog4techno: ['<h2>Fiche — Chaîne d’énergie — alimenter, convertir</h2>', '<p>Technologie 4e : chaîne d’énergie, fonctions alimenter, distribuer, convertir, transmettre, convertisseurs, rendement, engrenages et rapport de transmission, schéma bloc.</p>']
  });
})();

/* ===== Exercices — 5 QCM + 5 champs à trous par fiche ===== */
(function(){
  var D = window.DATA4;
  D.generic = D.generic || {};
  var add = function(items){ Object.keys(items).forEach(function(id){ if(!D.generic[id]) D.generic[id] = items[id]; }); };
  add(
{
  "prog4maths": {
    "lists": [
      {
        "type": "choice",
        "title": "Question de cours",
        "items": [
          {
            "q": "(a+b)(c+d) développé donne :",
            "opts": [
              "ac+ad+bc+bd",
              "ac+bd",
              "a+b+c+d"
            ],
            "a": 0,
            "e": "Double distributivité."
          },
          {
            "q": "(a+b)² est égal à :",
            "opts": [
              "a²+2ab+b²",
              "a²+b²",
              "a²+b²+2"
            ],
            "a": 0,
            "e": "Identité remarquable."
          },
          {
            "q": "(a-b)(a+b) est égal à :",
            "opts": [
              "a²-b²",
              "a²+b²",
              "a²-2ab+b²"
            ],
            "a": 0,
            "e": "Différence de carrés."
          },
          {
            "q": "Factoriser x² + 5x : ",
            "opts": [
              "x(x+5)",
              "(x+5)²",
              "x²(5x)"
            ],
            "a": 0,
            "e": "Facteur commun x."
          },
          {
            "q": "Factoriser 4x² - 9 : ",
            "opts": [
              "(2x-3)(2x+3)",
              "(4x-9)(4x+9)",
              "(2x-3)²"
            ],
            "a": 0,
            "e": "a²-b² avec a=2x, b=3."
          }
        ]
      },
      {
        "type": "fill",
        "title": "À retenir",
        "items": [
          {
            "s": "(a+b)² = a² + {} + b².",
            "a": [
              "2ab"
            ],
            "e": "Le double produit."
          },
          {
            "s": "(a-b)² = a² - 2ab + {}.",
            "a": [
              "b²",
              "b2"
            ],
            "e": "Identité remarquable."
          },
          {
            "s": "(a-b)(a+b) = a² - {}.",
            "a": [
              "b²",
              "b2"
            ],
            "e": "Différence de deux carrés."
          },
          {
            "s": "Pour factoriser x² + 7x, on cherche le facteur commun {}.",
            "a": [
              "x"
            ],
            "e": "x(x+7)."
          },
          {
            "s": "Factoriser 9x² - 16 : (3x - {})(3x + 4).",
            "a": [
              "4"
            ],
            "e": "Car 16 = 4²."
          }
        ]
      }
    ]
  },
  "prog4francais": {
    "lists": [
      {
        "type": "choice",
        "title": "Question de cours",
        "items": [
          {
            "q": "Le conditionnel exprime notamment :",
            "opts": [
              "l'hypothèse, la politesse",
              "l'ordre direct",
              "le passé lointain"
            ],
            "a": 0,
            "e": "Valeurs du conditionnel."
          },
          {
            "q": "« Que tu viennes » : « viennes » est au :",
            "opts": [
              "subjonctif",
              "indicatif",
              "impératif"
            ],
            "a": 0,
            "e": "Subjonctif présent."
          },
          {
            "q": "L'impératif n'a pas :",
            "opts": [
              "de sujet exprimé",
              "de verbe",
              "de négation possible"
            ],
            "a": 0,
            "e": "Sous-entendu."
          },
          {
            "q": "Le gérondif se forme avec :",
            "opts": [
              "en + participe présent",
              "à + infinitif",
              "que + subjonctif"
            ],
            "a": 0,
            "e": "En courant."
          },
          {
            "q": "« Il faut que je parte » : subjonctif après :",
            "opts": [
              "un verbe de volonté",
              "une certitude",
              "un récit au passé"
            ],
            "a": 0,
            "e": "Falloir impose le subjonctif."
          }
        ]
      },
      {
        "type": "fill",
        "title": "À retenir",
        "items": [
          {
            "s": "Le conditionnel sert à exprimer une {} ou un souhait poli.",
            "a": [
              "hypothèse"
            ],
            "e": "Je voudrais…"
          },
          {
            "s": "Le {} s'emploie après « bien que », « pour que », « il faut que ».",
            "a": [
              "subjonctif"
            ],
            "e": "Emplois classiques."
          },
          {
            "s": "L'{}, présent donne des ordres : Mange !",
            "a": [
              "impératif",
              "imperatif"
            ],
            "e": "Sans sujet."
          },
          {
            "s": "Le participe présent se termine en -{} : « chantant ».",
            "a": [
              "ant"
            ],
            "e": "En -ant."
          },
          {
            "s": "Le {} présent se forme avec « en » + participe présent.",
            "a": [
              "gérondif",
              "gerondif"
            ],
            "e": "En chantant."
          }
        ]
      }
    ]
  },
  "prog4anglais": {
    "lists": [
      {
        "type": "choice",
        "title": "Question de cours",
        "items": [
          {
            "q": "I ___ never been to London.",
            "opts": [
              "have",
              "has",
              "am"
            ],
            "a": 0,
            "e": "Have + participe passé."
          },
          {
            "q": "« yet » signifie, dans une question :",
            "opts": [
              "déjà / enfin",
              "jamais",
              "toujours"
            ],
            "a": 0,
            "e": "Have you finished yet ?"
          },
          {
            "q": "Le present perfect se forme avec :",
            "opts": [
              "have/has + participe passé",
              "did + base verbale",
              "will + base verbale"
            ],
            "a": 0,
            "e": "Auxiliaire have."
          },
          {
            "q": "« since 2020 » indique :",
            "opts": [
              "le point de départ d'une durée",
              "une durée totale",
              "le futur"
            ],
            "a": 0,
            "e": "Depuis 2020."
          },
          {
            "q": "Le prétérit s'emploie pour une action :",
            "opts": [
              "datée et révolue",
              "liée au présent",
              "future"
            ],
            "a": 0,
            "e": "Yesterday, last year."
          }
        ]
      },
      {
        "type": "fill",
        "title": "À retenir",
        "items": [
          {
            "s": "She {} gone to school. (present perfect)",
            "a": [
              "has"
            ],
            "e": "3e personne : has."
          },
          {
            "s": "{} = jamais (dans « I have never… »).",
            "a": [
              "never"
            ],
            "e": "Expérience de vie."
          },
          {
            "s": "Have you finished {} ? (pas encore)",
            "a": [
              "yet"
            ],
            "e": "Enfin, déjà pas."
          },
          {
            "s": "I have lived here {} ten years.",
            "a": [
              "for"
            ],
            "e": "Durée : for."
          },
          {
            "s": "I have lived here {} 2010.",
            "a": [
              "since"
            ],
            "e": "Point de départ : since."
          }
        ]
      }
    ]
  },
  "prog4svt": {
    "lists": [
      {
        "type": "choice",
        "title": "Question de cours",
        "items": [
          {
            "q": "L'ADN a la forme d'une :",
            "opts": [
              "double hélice",
              "simple hélice",
              "sphère"
            ],
            "a": 0,
            "e": "Découverte de Watson et Crick."
          },
          {
            "q": "Dans l'ADN, A s'apparie avec :",
            "opts": [
              "T",
              "G",
              "C"
            ],
            "a": 0,
            "e": "Adénine-thymine."
          },
          {
            "q": "L'humain possède {} paires de chromosomes.",
            "opts": [
              "23",
              "46",
              "12"
            ],
            "a": 0,
            "e": "46 chromosomes = 23 paires."
          },
          {
            "q": "La mitose est une division :",
            "opts": [
              "conforme (2 cellules identiques)",
              "réductive",
              "sexuée"
            ],
            "a": 0,
            "e": "Copie identique."
          },
          {
            "q": "Un gène est :",
            "opts": [
              "une séquence d'ADN qui code une protéine",
              "une cellule",
              "un chromosome entier"
            ],
            "a": 0,
            "e": "Portion d'ADN."
          }
        ]
      },
      {
        "type": "fill",
        "title": "À retenir",
        "items": [
          {
            "s": "L'ADN est une molécule en {} hélice.",
            "a": [
              "double"
            ],
            "e": "Deux brins."
          },
          {
            "s": "Les {} s'apparient : A-T et G-C.",
            "a": [
              "bases"
            ],
            "e": "Quatre bases azotées."
          },
          {
            "s": "Les chromosomes sont dans le {} de la cellule.",
            "a": [
              "noyau"
            ],
            "e": "Ils portent l'information génétique."
          },
          {
            "s": "La {} produit deux cellules identiques.",
            "a": [
              "mitose"
            ],
            "e": "Division cellulaire."
          },
          {
            "s": "L'ensemble des chromosomes d'un individu s'appelle le {}.",
            "a": [
              "caryotype"
            ],
            "e": "Photo des chromosomes."
          }
        ]
      }
    ]
  },
  "prog4espagnol": {
    "lists": [
      {
        "type": "choice",
        "title": "Question de cours",
        "items": [
          {
            "q": "« querer » au présent (yo) donne :",
            "opts": [
              "quiero",
              "queremos",
              "quero"
            ],
            "a": 0,
            "e": "Diphtongue e→ie."
          },
          {
            "q": "« poder » (yo) :",
            "opts": [
              "puedo",
              "podo",
              "puedos"
            ],
            "a": 0,
            "e": "Diphtongue o→ue."
          },
          {
            "q": "« tener » (yo) :",
            "opts": [
              "tengo",
              "teno",
              "tiene"
            ],
            "a": 0,
            "e": "1re personne en -go."
          },
          {
            "q": "Les verbes à diphtongue changent :",
            "opts": [
              "à la racine",
              "à la terminaison",
              "jamais"
            ],
            "a": 0,
            "e": "e→ie, o→ue."
          },
          {
            "q": "« hacer » (yo) :",
            "opts": [
              "hago",
              "haco",
              "hace"
            ],
            "a": 0,
            "e": "Irrégulier en -go."
          }
        ]
      },
      {
        "type": "fill",
        "title": "À retenir",
        "items": [
          {
            "s": "Quer(o) → qu{} : diphtongue e→ie.",
            "a": [
              "iero"
            ],
            "e": "Yo quiero."
          },
          {
            "s": "Pod(o) → p{} : diphtongue o→ue.",
            "a": [
              "uedo"
            ],
            "e": "Yo puedo."
          },
          {
            "s": "Tener → t{} (yo) : 1re personne en -go.",
            "a": [
              "engo"
            ],
            "e": "Yo tengo."
          },
          {
            "s": "Hacer → h{} : irrégulier en -go.",
            "a": [
              "ago"
            ],
            "e": "Yo hago."
          },
          {
            "s": "Les verbes en -{} du type « conocer » font « conozco ».",
            "a": [
              "cer"
            ],
            "e": "Première personne en -zco."
          }
        ]
      }
    ]
  },
  "prog4histgeo": {
    "lists": [
      {
        "type": "choice",
        "title": "Question de cours",
        "items": [
          {
            "q": "Montesquieu défend :",
            "opts": [
              "la séparation des pouvoirs",
              "la monarchie absolue",
              "l'esclavage"
            ],
            "a": 0,
            "e": "Exécutif, législatif, judiciaire."
          },
          {
            "q": "La DDHC est adoptée en :",
            "opts": [
              "1789",
              "1799",
              "1776"
            ],
            "a": 0,
            "e": "26 août 1789."
          },
          {
            "q": "« Contrat social » est écrit par :",
            "opts": [
              "Rousseau",
              "Voltaire",
              "Diderot"
            ],
            "a": 0,
            "e": "Souveraineté du peuple."
          },
          {
            "q": "La Révolution américaine commence en :",
            "opts": [
              "1775",
              "1789",
              "1815"
            ],
            "a": 0,
            "e": "Indépendance en 1783."
          },
          {
            "q": "Le Code civil est l'œuvre de :",
            "opts": [
              "Napoléon",
              "Louis XIV",
              "Robespierre"
            ],
            "a": 0,
            "e": "1804."
          }
        ]
      },
      {
        "type": "fill",
        "title": "À retenir",
        "items": [
          {
            "s": "Les philosophes des {} critiquent l'absolutisme.",
            "a": [
              "Lumières",
              "Lumieres"
            ],
            "e": "XVIIIe siècle."
          },
          {
            "s": "La Déclaration des droits de l'homme et du citoyen date de {}.",
            "a": [
              "1789"
            ],
            "e": "Base de la citoyenneté moderne."
          },
          {
            "s": "Rousseau écrit Du contrat {}.",
            "a": [
              "social"
            ],
            "e": "Le peuple est souverain."
          },
          {
            "s": "En 1776, les colonies américaines déclarent leur {}.",
            "a": [
              "indépendance",
              "independance"
            ],
            "e": "Face à l'Angleterre."
          },
          {
            "s": "Napoléon fait rédiger le Code {} en 1804.",
            "a": [
              "civil"
            ],
            "e": "Égalité civile."
          }
        ]
      }
    ]
  },
  "prog4phychim": {
    "lists": [
      {
        "type": "choice",
        "title": "Question de cours",
        "items": [
          {
            "q": "Le noyau d'un atome contient :",
            "opts": [
              "des protons et des neutrons",
              "des électrons",
              "des ions"
            ],
            "a": 0,
            "e": "Nucléons."
          },
          {
            "q": "Le numéro atomique Z correspond :",
            "opts": [
              "au nombre de protons",
              "au nombre de neutrons",
              "à la masse"
            ],
            "a": 0,
            "e": "Il définit l'élément."
          },
          {
            "q": "Un ion positif est :",
            "opts": [
              "un cation",
              "un anion",
              "un neutron"
            ],
            "a": 0,
            "e": "Perte d'électrons."
          },
          {
            "q": "Les électrons se trouvent :",
            "opts": [
              "autour du noyau",
              "dans le noyau",
              "nulle part"
            ],
            "a": 0,
            "e": "Sur des couches."
          },
          {
            "q": "La formule H₂O est :",
            "opts": [
              "une formule brute",
              "une formule développée"
            ],
            "a": 0,
            "e": "Symboles et indices."
          }
        ]
      },
      {
        "type": "fill",
        "title": "À retenir",
        "items": [
          {
            "s": "L'atome est fait d'un {} et d'électrons.",
            "a": [
              "noyau"
            ],
            "e": "Protons et neutrons dedans."
          },
          {
            "s": "Un ion négatif s'appelle un {}.",
            "a": [
              "anion"
            ],
            "e": "Gain d'électrons."
          },
          {
            "s": "Un ion positif s'appelle un {}.",
            "a": [
              "cation"
            ],
            "e": "Perte d'électrons."
          },
          {
            "s": "La formule {} représente l'eau.",
            "a": [
              "H₂O",
              "H2O"
            ],
            "e": "Deux H, un O."
          },
          {
            "s": "Les électrons se répartissent sur des {} (K, L, M).",
            "a": [
              "couches"
            ],
            "e": "Structure électronique."
          }
        ]
      }
    ]
  },
  "prog4emc": {
    "lists": [
      {
        "type": "choice",
        "title": "Question de cours",
        "items": [
          {
            "q": "Un État de droit signifie :",
            "opts": [
              "tous sont soumis à la loi, y compris l'État",
              "l'État est au-dessus des lois",
              "les juges élus gouvernent"
            ],
            "a": 0,
            "e": "Pouvoirs limités par le droit."
          },
          {
            "q": "Au sommet de la hiérarchie des normes se trouve :",
            "opts": [
              "la Constitution",
              "le règlement du collège",
              "un arrêté municipal"
            ],
            "a": 0,
            "e": "Bloc de constitutionnalité."
          },
          {
            "q": "Le Conseil constitutionnel :",
            "opts": [
              "vérifie la conformité des lois à la Constitution",
              "juge les vols",
              "gouverne le pays"
            ],
            "a": 0,
            "e": "Contrôle a posteriori (QPC)."
          },
          {
            "q": "La CEDH protège :",
            "opts": [
              "les droits de l'homme en Europe",
              "le commerce",
              "l'environnement"
            ],
            "a": 0,
            "e": "Cour européenne des droits de l'homme."
          },
          {
            "q": "Une liberté peut être limitée :",
            "opts": [
              "par la loi, pour l'ordre public",
              "par un particulier",
              "jamais"
            ],
            "a": 0,
            "e": "Limites légales."
          }
        ]
      },
      {
        "type": "fill",
        "title": "À retenir",
        "items": [
          {
            "s": "Dans un État de {}, même l'État obéit à la loi.",
            "a": [
              "droit"
            ],
            "e": "Primauté du droit."
          },
          {
            "s": "La {} est au sommet de la hiérarchie des normes.",
            "a": [
              "Constitution",
              "constitution"
            ],
            "e": "Texte suprême."
          },
          {
            "s": "Le Conseil {} vérifie les lois.",
            "a": [
              "constitutionnel"
            ],
            "e": "Saisine par QPC."
          },
          {
            "s": "Les {} individuelles sont garanties (aller, venir, s'exprimer).",
            "a": [
              "libertés",
              "libertes"
            ],
            "e": "Sous réserve de la loi."
          },
          {
            "s": "La CEDH siège à {}.",
            "a": [
              "Strasbourg"
            ],
            "e": "Cour européenne."
          }
        ]
      }
    ]
  },
  "prog4techno": {
    "lists": [
      {
        "type": "choice",
        "title": "Question de cours",
        "items": [
          {
            "q": "La chaîne d'énergie commence par la fonction :",
            "opts": [
              "alimenter",
              "distribuer",
              "communiquer"
            ],
            "a": 0,
            "e": "Source d'énergie."
          },
          {
            "q": "La fonction « convertir » transforme :",
            "opts": [
              "l'énergie en une autre forme",
              "l'information en énergie",
              "rien"
            ],
            "a": 0,
            "e": "Ex : moteur."
          },
          {
            "q": "Le rendement d'un convertisseur est :",
            "opts": [
              "l'énergie utile / énergie absorbée",
              "l'énergie perdue",
              "la puissance"
            ],
            "a": 0,
            "e": "Toujours < 1."
          },
          {
            "q": "Un engrenage sert à :",
            "opts": [
              "transmettre et transformer un mouvement",
              "stocker l'énergie",
              "acquérir une information"
            ],
            "a": 0,
            "e": "Transmission."
          },
          {
            "q": "La chaîne d'information n'est pas :",
            "opts": [
              "alimenter",
              "acquérir",
              "communiquer"
            ],
            "a": 0,
            "e": "Alimenter appartient à la chaîne d'énergie."
          }
        ]
      },
      {
        "type": "fill",
        "title": "À retenir",
        "items": [
          {
            "s": "Les fonctions de la chaîne d'énergie : alimenter, distribuer, {}, transmettre.",
            "a": [
              "convertir"
            ],
            "e": "Transformation."
          },
          {
            "s": "Le {} = énergie utile / énergie absorbée.",
            "a": [
              "rendement"
            ],
            "e": "Toujours inférieur à 1."
          },
          {
            "s": "Les engrenages font partie de la fonction {}.",
            "a": [
              "transmettre"
            ],
            "e": "Transmission du mouvement."
          },
          {
            "s": "La chaîne d'information : acquérir, {}, communiquer.",
            "a": [
              "traiter"
            ],
            "e": "Le microcontrôleur traite."
          },
          {
            "s": "Dans un schéma bloc, chaque fonction est représentée par un {}.",
            "a": [
              "rectangle"
            ],
            "e": "Blocs reliés."
          }
        ]
      }
    ]
  }
}
  );
})();


/* ===== Enrichissement 4e vérifié (15/12/2026 — règle CONTENT_RULES.md : audit complet du fichier, faits contrôlés : Louis XVI exécuté le 21/01/1793, Terreur Robespierre 1793-1794, coup d’État du 18 Brumaire 1799, DDHC 26/08/1789, triplets pythagoriciens recalculés) ===== */
(function(){
  var push = function(sec, items){
    Object.keys(items).forEach(function(id){
      var arr = window.DATA4[sec][id] = window.DATA4[sec][id] || [];
      items[id].forEach(function(x){ if(arr.indexOf(x) === -1) arr.push(x); });
    });
  };
  push('fiches', {
    pythagore: [
      '<h2>Pièges Pythagore (4e)</h2>',
      '<p><b>Réciproque</b> : si BC² = AB² + AC², alors le triangle est rectangle. C’est ainsi qu’on <b>prouve</b> qu’un triangle est rectangle (jamais avec le simple théorème).</p>',
      '<p><b>Triplets à connaître</b> : 3-4-5, 5-12-13, 7-24-25, 8-15-17, 9-40-41 (et leurs multiples : 6-8-10, 9-12-15...).</p>',
      '<div class="warn"><b>Attention :</b> l’hypoténuse est le côté <b>opposé à l’angle droit</b>, donc le plus grand. Si le triangle est rectangle en A, l’hypoténuse est BC, jamais AB ou AC.</div>',
      '<p><b>Rédaction type</b> : « ABC est rectangle en A, donc d’après le théorème de Pythagore : BC² = AB² + AC² = ... = ... ; donc BC = √... = ... cm. »</p>'
    ],
    puissances: [
      '<h2>Puissances : les règles et les pièges (4e)</h2>',
      '<p><b>a<sup>m</sup> × a<sup>n</sup> = a<sup>m+n</sup></b> (on additionne les exposants) ; <b>a<sup>m</sup> / a<sup>n</sup> = a<sup>m−n</sup></b> ; <b>(a<sup>m</sup>)<sup>n</sup> = a<sup>m×n</sup></b>.</p>',
      '<p><b>Puissances de 10</b> : 10<sup>n</sup> = 1 suivi de n zéros ; 10<sup>−n</sup> = 0,000...01 (n chiffres après la virgule). Multiplier par 10<sup>3</sup> décale la virgule de 3 rangs vers la droite.</p>',
      '<div class="warn"><b>Piège classique</b> : 2<sup>3</sup> × 2<sup>2</sup> = 2<sup>5</sup> = 32, <b>pas</b> 4<sup>5</sup>. Et 2<sup>3</sup> + 2<sup>2</sup> ne se simplifie pas : 8 + 4 = 12.</div>',
      '<p><b>Écriture scientifique</b> : a × 10<sup>n</sup> avec 1 ≤ a &lt; 10. Ex. : 45 000 = 4,5 × 10<sup>4</sup> ; 0,0027 = 2,7 × 10<sup>−3</sup>.</p>'
    ],
    fractions: [
      '<h2>Fractions : les quatre opérations (4e)</h2>',
      '<p><b>Addition/soustraction</b> : même dénominateur obligatoire. a/b + c/d = (ad + cb)/(bd) ou via un dénominateur commun plus petit.</p>',
      '<p><b>Multiplication</b> : on multiplie haut avec haut, bas avec bas : a/b × c/d = ac/bd. Pas besoin de même dénominateur. Simplifier <b>avant</b> de multiplier.</p>',
      '<p><b>Division</b> : multiplier par l’<b>inverse</b> : a/b ÷ c/d = a/b × d/c.</p>',
      '<div class="warn"><b>Piège</b> : 1/2 + 1/3 = 5/6 (dénominateur commun 6), <b>pas</b> 2/5. Ne jamais additionner les numérateurs et dénominateurs entre eux.</div>'
    ],
    subordonnees: [
      '<h2>Propositions subordonnées (4e)</h2>',
      '<p><b>Subordonnée relative</b> : introduite par un pronom relatif (qui, que, quoi, dont, où). Ex. : « Le livre <b>que je lis</b> est passionnant. » Elle complète un nom.</p>',
      '<p><b>Subordonnée conjonctive</b> : introduite par une conjonction (que, quand, parce que, si...). Ex. : « Je pense <b>que tu as raison</b>. »</p>',
      '<p><b>Subordonnée interrogative indirecte</b> : « Je me demande <b>si tu viendras</b>. »</p>',
      '<div class="tip"><b>Méthode</b> : une subordonnée ne peut pas être déplacée seule ; elle dépend d’une proposition principale. Le verbe conjugué de la subordonnée a son propre sujet.</div>'
    ],
    figures: [
      '<h2>Figures de style (4e) : les reconnaître</h2>',
      '<p><b>Comparaison</b> : avec un outil (comme, tel que, semblable à). « Rapide <b>comme</b> l’éclair. »</p>',
      '<p><b>Métaphore</b> : sans outil. « Cet homme est un renard. »</p>',
      '<p><b>Personnification</b> : attribuer des traits humains. « Le vent <b>chante</b> sous la porte. »</p>',
      '<p><b>Hyperbole</b> : exagération. « Je te l’ai dit mille fois. » <b>Anaphore</b> : répétition en début de phrase.</p>',
      '<div class="tip"><b>Réflexe</b> : chercher d’abord un outil de comparaison → comparaison ; s’il n’y en a pas mais qu’un sens figuré rapproche deux réalités → métaphore.</div>'
    ],
    london: [
      '<h2>London : comparatifs et superlatifs (4e)</h2>',
      '<p><b>Courts</b> : tall → taller → the tallest. <b>Longs</b> : famous → more famous → the most famous.</p>',
      '<p><b>Irréguliers</b> : good → better → the best ; bad → worse → the worst ; far → further → the furthest.</p>',
      '<p><b>Pièges d’orthographe</b> : big → bi<b>gg</b>er (consonne doublée) ; easy → eas<b>i</b>er (y → i).</p>',
      '<p><b>Than</b> accompagne le comparatif (bigger than), <b>the</b> accompagne le superlatif (the biggest).</p>'
    ],
    familia: [
      '<h2>La familia : possessifs et vocabulaire (4e)</h2>',
      '<p><b>Possessifs</b> : mi/mis (mon/mes), tu/tus, su/sus, nuestro/a/os/as, vuestro/a/os/as. Accord avec la <b>chose possédée</b> : mis padres, mi madre.</p>',
      '<p><b>Vocabulaire</b> : el padre, la madre, el hermano, la hermana, el abuelo, la abuela, el tío, la tía, el primo, la prima.</p>',
      '<div class="warn"><b>Attention :</b> en espagnol, « hermana » s’écrit avec <b>h</b> muette ; « los padres » peut signifier « les parents » (père + mère).</div>'
    ],
    ciudad: [
      '<h2>La ciudad : il y a / négation (4e)</h2>',
      '<p><b>Hay</b> (= il y a) est invariable : « En mi ciudad <b>hay</b> un museo ». Négation : « <b>No hay</b> ningún parque ».</p>',
      '<p><b>Vocabulaire</b> : la calle (la rue), la plaza, el museo, el parque, la biblioteca, el hospital, la estación de tren, el ayuntamiento (la mairie).</p>',
      '<p><b>Où ?</b> : « ¿Dónde está...? » → « Está en la calle... ». Estar (pas ser) pour la localisation.</p>'
    ],
    digestion: [
      '<h2>Système digestif (4e) : l’essentiel</h2>',
      '<p><b>Trajet</b> : bouche → pharynx → œsophage → estomac → intestin grêle → gros intestin → anus.</p>',
      '<p><b>Deux types de transformation</b> : mécanique (dents, brassage de l’estomac) et chimique (enzymes digestives qui découpent les grosses molécules en nutriments).</p>',
      '<p><b>Absorption</b> : les nutriments (glucose, acides aminés...) passent dans le sang au niveau de l’<b>intestin grêle</b>, grâce aux villosités qui augmentent la surface d’échange.</p>',
      '<p><b>Rôle du gros intestin</b> : réabsorber l’eau et former les selles.</p>'
    ],
    revolution: [
      '<h2>Révolution française : repères sûrs (4e)</h2>',
      '<p><b>1789</b> : états généraux (5 mai), prise de la Bastille (14 juillet), abolition des privilèges (nuit du 4 août), Déclaration des droits de l’homme et du citoyen (26 août).</p>',
      '<p><b>1792</b> : proclamation de la Première République (21 septembre). <b>1793</b> : exécution de Louis XVI (21 janvier) ; début de la Terreur (Robespierre et le Comité de salut public, jusqu’en juillet 1794).</p>',
      '<p><b>1799</b> : coup d’État du 18 Brumaire (Bonaparte) : fin de la Révolution.</p>',
      '<div class="tip"><b>Méthode</b> : relier chaque date à un acteur et une conséquence (14/07/1789 → le peuple parisien → symbole de la fin de l’arbitraire royal, jour férié depuis 1880).</div>'
    ]
  });
})();
