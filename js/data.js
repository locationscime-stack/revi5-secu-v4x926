window.DATA = {
subjects: [
  {id:'maths', name:'Mathématiques', color:'#f59e0b', ready:true},
  {id:'francais', name:'Français', color:'#6366f1', ready:true},
  {id:'anglais', name:'Anglais', color:'#10b981', ready:true},
  {id:'espagnol', name:'Espagnol', color:'#ef4444', ready:true},
  {id:'svt', name:'SVT', color:'#84cc16', ready:true},
  {id:'histgeo', name:'Histoire-Géographie', color:'#0ea5e9', ready:false}
],
modules: {
  maths: [
    {id:'triangles', title:'Les triangles', desc:'Somme des angles, types de triangles, inégalité triangulaire', ic:'T', color:'#f59e0b'},
    {id:'unites', title:'Unités et conversions', desc:'Longueurs, masses, capacités, aires, durées', ic:'U', color:'#f59e0b'},
    {id:'angles', title:'Les angles', desc:'Aigus, obtus, complémentaires, supplémentaires, bissectrice', ic:'A', color:'#f59e0b'},
    {id:'geometrie', title:'Géométrie : droites, angles, triangles', desc:'Notations, constructions, inégalité triangulaire, calculs d’angles', ic:'G', color:'#f59e0b'},
    {id:'relatifs5', title:'Nombres relatifs et repérage', desc:'Opposés, droite graduée, additions et soustractions, repère du plan', ic:'R', color:'#f59e0b'},
    {id:'propor5', title:'Proportionnalité et pourcentages', desc:'Quatrième proportionnelle, pourcentages, échelles, moyenne', ic:'P', color:'#f59e0b'},
    {id:'calcul5', title:'Calcul : priorités, division, fractions', desc:'Enchaînements d’opérations, division euclidienne, multiples, diviseurs, fractions', ic:'C', color:'#f59e0b'}
  ],
  espagnol: [
    {id:'colores', title:'Los colores', desc:'Vocabulaire des couleurs et accord avec le nom', ic:'C', color:'#ef4444'},
    {id:'presente', title:'Le présent de l’indicatif', desc:'Verbes en -ar, -er, -ir et irréguliers fréquents', ic:'P', color:'#ef4444'}
  ],
  anglais: [
    {id:'thanksgiving', title:'Thanksgiving et les verbes', desc:'La fête, le vocabulaire du repas et les verbes essentiels', ic:'T', color:'#10b981'}
  ],
  svt: [
    {id:'volcanes', title:'Volcans, séismes et tectonique', desc:'Éruptions, séismes, plaques et dérive des continents', ic:'V', color:'#84cc16'},
    {id:'geopheno', title:'Phénomènes géologiques', desc:'Tremblements de terre, échelles Richter et MSK, deux types d’éruptions, répartition mondiale', ic:'G', color:'#84cc16'}
  ],
  francais: [
    {id:'discours', title:'Discours direct et indirect', desc:'Cours complet + transformations de phrases dans les deux sens', ic:'D', color:'#6366f1'},
    {id:'conjugaison', title:'Passé simple / imparfait', desc:'Quand utiliser quel temps, conjugaison, 3 séries d’exercices', ic:'T', color:'#8b5cf6'}
  ]
},
fiches: {
  discours: [
    '<h2>Fiche — discours direct / indirect</h2>',
    '<p><b>Direct</b> : paroles exactes entre guillemets « », après deux points. <b>Indirect</b> : sans guillemets, avec <b>que</b> ou <b>si</b>.</p>',
    '<p>Verbe introducteur au passé : présent devient imparfait, passé composé devient plus-que-parfait, futur devient conditionnel. Et : hier devient la veille, demain devient le lendemain, aujourd’hui devient ce jour-là, ici devient là.</p>'
  ],
  conjugaison: [
    '<h2>Fiche — passé simple / imparfait</h2>',
    '<p><b>Imparfait</b> = décor, habitude, action qui dure : -ais, -ais, -ait, -ions, -iez, -aient.</p>',
    '<p><b>Passé simple</b> = action ponctuelle ou datée : il fut, il eut, il fit, il prit, il vint, il vit.</p>'
  ],
  triangles: [
    '<h2>Fiche — les triangles</h2>',
    '<p>Somme des angles = <b>180°</b>. Équilatéral : 3 côtés égaux, angles de 60°. Isocèle : 2 côtés égaux, 2 angles égaux. Rectangle : 1 angle droit.</p>',
    '<p>Chaque côté est plus petit que la somme des deux autres, sinon le triangle n’existe pas.</p>'
  ],
  unites: [
    '<h2>Fiche — unités</h2>',
    '<p>kilo × 1 000 · hecto × 100 · déca × 10 · déci ÷ 10 · centi ÷ 100 · milli ÷ 1 000.</p>',
    '<p>1 h = 60 min = 3 600 s · 1 m² = 100 dm² · 1 kg = 1 000 g · 1 L = 1 000 mL.</p>'
  ],
  angles: [
    '<h2>Fiche — les angles</h2>',
    '<p>Aigu : moins de 90° · droit : 90° · obtus : entre 90° et 180° · plat : 180°.</p>',
    '<p>Complémentaires : somme 90° · supplémentaires : somme 180° · bissectrice : coupe l’angle en deux parties égales.</p>'
  ],
  geometrie: [
    '<h2>Fiche — géométrie 5e</h2>',
    '<p><b>Notations</b> : droite (AB) · segment [AB] · demi-droite [Ax) · longueur AB. Milieu M de [AB] : MA = MB et AB = 2 × MA.</p>',
    '<p><b>Droites</b> : sécantes (un point commun), perpendiculaires ⊥ (angle droit), parallèles ∥ (jamais sécantes). Parallèle par un point : perpendiculaire à la perpendiculaire.</p>',
    '<p><b>Angles</b> : aigu < 90° · droit 90° · obtus 90-180° · plat 180°. Complémentaires = 90° · supplémentaires = 180° · opposés par le sommet = égaux · bissectrice = partage en deux angles égaux.</p>',
    '<p><b>Triangles</b> : somme des angles = <b>180°</b>. Inégalité triangulaire : chaque côté < somme des deux autres (sinon impossible). Équilatéral 3×60° · isocèle : 2 angles de base égaux · rectangle : 2 aigus complémentaires · rectangle-isocèle : 45° chacun.</p>'
  ],
  colores: [
    '<h2>Fiche — los colores</h2>',
    '<p>rojo (rouge) · azul (bleu) · verde (vert) · amarillo (jaune) · negro (noir) · blanco (blanc) · naranja (orange) · morado (violet) · rosa (rose) · gris · marrón.</p>',
    '<p>La couleur se place <b>après le nom</b> et s’accorde : un gato negro, una casa blanca.</p>'
  ],
  presente: [
    '<h2>Fiche — presente de indicativo</h2>',
    '<p>-ar : o, as, a, amos, áis, an · -er : o, es, e, emos, éis, en · -ir : o, es, e, imos, ís, en.</p>',
    '<p>Irréguliers : soy (ser) · voy (ir) · tengo (tener) · estoy (estar).</p>'
  ],
  geopheno: [
    '<h2>Fiche — phénomènes géologiques</h2>',
    '<p><b>Séisme</b> : phénomène violent, bref et localisé ; secousses du sol, dégâts et parfois pertes humaines. <b>Richter</b> mesure la puissance (énergie libérée) ; <b>MSK</b> évalue les dégâts et le ressenti (courbes isoséistes).</p>',
    '<p><b>Volcans</b> : éruption <b>effusive</b> = lave fluide en coulées (Piton de la Fournaise) ; éruption <b>explosive</b> = gaz, cendres, nuées ardentes, dôme de lave visqueuse (Lewotobi Laki-Laki).</p>',
    '<p><b>Répartition</b> : séismes et volcans alignés aux mêmes endroits (milieu des océans, pourtour du Pacifique, montagnes) ; des zones stables sont limitées par des zones très actives.</p>'
  ],
  volcanes: [
    '<h2>Fiche — volcans, séismes, tectonique</h2>',
    '<p><b>Volcans</b> : magma sous terre, lave à la surface. Effusif = lave fluide, calme ; explosif = cendres et projectiles.</p>',
    '<p><b>Séismes</b> : le <b>foyer</b> est en profondeur, l<b>épicentre</b> à la surface au-dessus. On mesure la magnitude avec l<b>échelle de Richter</b> ; le sismographe enregistre les ondes.</p>',
    '<p><b>Tectonique</b> : la <b>lithosphère</b> est découpée en <b>plaques</b> qui bougent de quelques cm par an. Dorsale = plaques qui s’écartent ; fosse / subduction = une plaque plonge sous l’autre. Volcans et séismes se concentrent le long des frontières de plaques.</p>'
  ],
  thanksgiving: [
    '<h2>Fiche — Thanksgiving</h2>',
    '<p>4e jeudi de novembre. Repas : turkey, pumpkin pie, cranberries, corn. Histoire : Pilgrims, Plymouth, 1621.</p>',
    '<p>Verbes : to gather, to be thankful, to celebrate, to cook, to share. Le lendemain : Black Friday.</p>'
  ]
},
lessons: {
  triangles: [
    '<h2>1. La somme des angles</h2>',
    '<p>Dans tout triangle, la somme des trois angles vaut <b>180°</b>. Exemple : si deux angles mesurent 50° et 60°, le troisième mesure 180 − 110 = <b>70°</b>.</p>',
    '<h2>2. Les types de triangles</h2>',
    '<p><b>Équilatéral</b> : trois côtés égaux, trois angles de 60°. <b>Isocèle</b> : deux côtés égaux, et les deux angles opposés à ces côtés sont égaux. <b>Rectangle</b> : un angle droit ; le côté opposé à l’angle droit s’appelle l’<b>hypoténuse</b>.</p>',
    '<h2>3. L’inégalité triangulaire</h2>',
    '<p>Un triangle n’existe que si <b>chaque côté est plus petit que la somme des deux autres</b>. Exemple : 3 cm, 4 cm et 8 cm : 3 + 4 = 7, donc plus petit que 8 : impossible.</p>',
    '<h2>4. La droite des milieux</h2>',
    '<p>Dans un triangle, le segment qui joint les milieux de deux côtés mesure la <b>moitié</b> du troisième côté et lui est <b>parallèle</b>. Exemple : triangle équilatéral de 6 cm, segment des milieux = 3 cm.</p>',
    '<div class="tip"><b>Astuce</b> : pour trouver un angle manquant, fais 180° moins la somme des deux autres.</div>'
  ],
  unites: [
    '<h2>1. Les préfixes</h2>',
    '<p>kilo (× 1 000), hecto (× 100), déca (× 10), déci (÷ 10), centi (÷ 100), milli (÷ 1 000). On convertit en déplaçant la virgule ou avec le tableau de conversion.</p>',
    '<h2>2. Exemples commentés</h2>',
    '<ul>',
    '<li>3 m = 300 cm (× 100) ; 5 km = 5 000 m (× 1 000) ; 700 mm = 70 cm (÷ 10).</li>',
    '<li>2,5 kg = 2 500 g ; 2 t = 2 000 kg.</li>',
    '<li>1,5 L = 1 500 mL.</li>',
    '<li>Durées : 1 h 30 min = 90 min ; 45 min = 2 700 s (45 × 60).</li>',
    '</ul>',
    '<h2>3. Les unités d’aire</h2>',
    '<p>1 m² = 100 dm² et 1 dm² = 100 cm². Attention : on passe de m² à cm² en multipliant par 10 000 (100 × 100).</p>',
    '<div class="warn"><b>Attention</b> : les durées ne vont pas de 10 en 10. 1 h = 60 min, 1 min = 60 s.</div>'
  ],
  angles: [
    '<h2>1. Nature d’un angle</h2>',
    '<p><b>Aigu</b> : moins de 90°. <b>Droit</b> : 90°. <b>Obtus</b> : entre 90° et 180°. <b>Plat</b> : 180°.</p>',
    '<h2>2. Angles particuliers</h2>',
    '<p><b>Complémentaires</b> : leur somme vaut 90° (exemple : 35° et 55°). <b>Supplémentaires</b> : leur somme vaut 180° (exemple : 75° et 105°). <b>Opposés par le sommet</b> : deux angles qui ont le même sommet et des côtés dans le prolongement l’un de l’autre : ils sont <b>égaux</b>.</p>',
    '<h2>3. La bissectrice</h2>',
    '<p>La <b>bissectrice</b> d’un angle est la demi-droite qui le partage en deux angles de même mesure. Exemple : la bissectrice d’un angle de 80° forme deux angles de 40°.</p>',
    '<div class="tip"><b>Astuce</b> : complémentaires = 90° (un angle droit) ; supplémentaires = 180° (un angle plat).</div>'
  ],
  geometrie: [
    '<h2>1. Figures de base : droites, segments, points</h2>',
    '<p><b>Point</b> : noté par une lettre majuscule (A, B, C...), sans dimension. <b>Droite</b> : ligne illimitée des deux côtés, notée (AB) ou (d). <b>Demi-droite</b> : limitée d’un seul côté, notée [Ax) (origine A). <b>Segment</b> : limité par deux extrémités, noté [AB] ; sa longueur se note AB sans crochet ni parenthèse.</p>',
    '<p><b>Milieu</b> d’un segment : point à égale distance des extrémités. Si M est le milieu de [AB], alors MA = MB et AB = 2 × MA.</p>',
    '<h2>2. Positions de deux droites et constructions</h2>',
    '<ul>',
    '<li><b>Sécantes</b> : elles se coupent en un point (point d’intersection).</li>',
    '<li><b>Perpendiculaires</b> (⊥) : sécantes sous un angle droit (90°).</li>',
    '<li><b>Parallèles</b> (∥) : elles ne se coupent jamais.</li>',
    '</ul>',
    '<p><b>Constructions</b> : perpendiculaire à une droite passant par un point (équerre glissée sur la droite). Parallèle à une droite passant par un point : tracer la perpendiculaire à la droite par le point, puis la perpendiculaire à cette perpendiculaire. Reporter une longueur au compas : pointe sur A, crayon sur B, on garde l’écartement.</p>',
    '<h2>3. Angles : définition, mesure, types</h2>',
    '<p>Un angle est formé de <b>deux demi-droites de même origine</b> (le sommet). L’angle de sommet O formé par [Ox) et [Oy) se note xÔy. Il se mesure en <b>degrés (°)</b> au <b>rapporteur</b> : centre sur le sommet, graduation 0 alignée sur un côté, on lit sur la bonne graduation.</p>',
    '<table><tr><th>Type</th><th>Mesure</th></tr>',
    '<tr><td>Nul</td><td>0°</td></tr>',
    '<tr><td>Aigu</td><td>entre 0° et 90°</td></tr>',
    '<tr><td>Droit</td><td>90°</td></tr>',
    '<tr><td>Obtus</td><td>entre 90° et 180°</td></tr>',
    '<tr><td>Plat</td><td>180°</td></tr></table>',
    '<p><b>Propriétés</b> : angles <b>complémentaires</b> = somme 90° ; <b>supplémentaires</b> = somme 180° ; deux angles <b>opposés par le sommet</b> (même sommet, côtés dans le prolongement l’un de l’autre) sont <b>égaux</b> ; la <b>bissectrice</b> partage un angle en deux angles égaux (construction au compas : arcs qui se croisent).</p>',
    '<h2>4. Triangles : définition, inégalité triangulaire</h2>',
    '<p>Un triangle est un polygone à trois côtés. La <b>somme des angles d’un triangle vaut toujours 180°</b>.</p>',
    '<p><b>Inégalité triangulaire</b> : dans un triangle, chaque côté est <b>inférieur</b> à la somme des deux autres. On ne peut construire un triangle que si la somme des deux plus petites longueurs est <b>strictement supérieure</b> à la plus grande. Exemple : US = 4,7 ; SB = 9,5 ; UB = 3,6 : or 4,7 + 3,6 = 8,3 < 9,5, le triangle USB n’existe pas. Si les points sont alignés, on a l’égalité AB = AC + CB.</p>',
    '<h2>5. Constructions de triangles</h2>',
    '<ul>',
    '<li><b>Trois longueurs</b> (règle + compas) : tracer le plus grand côté [JR] (5 cm), arc de cercle de centre R écarté à 6 cm, arc de centre J écarté à 7,5 cm ; les arcs se coupent en A.</li>',
    '<li><b>Deux longueurs et un angle</b> (PIS : PI = 4,5 cm, PS = 6 cm, IPS = 50°) : tracer [PI], l’angle au rapporteur, marquer S à 6 cm sur la demi-droite.</li>',
    '<li><b>Un côté et deux angles</b> (SUV : US = 5,5 cm, SUV = 45°, SVU = 65°) : tracer [US], les deux angles aux extrémités ; les demi-droites se coupent en V.</li>',
    '</ul>',
    '<h2>6. Triangles particuliers et calculs d’angles</h2>',
    '<table><tr><th>Triangle</th><th>Caractéristique</th><th>Angles</th></tr>',
    '<tr><td>Isocèle</td><td>2 côtés de même longueur</td><td>2 angles de la base égaux</td></tr>',
    '<tr><td>Équilatéral</td><td>3 côtés de même longueur</td><td>60° chacun</td></tr>',
    '<tr><td>Rectangle</td><td>1 angle droit</td><td>2 aigus complémentaires (somme 90°)</td></tr>',
    '<tr><td>Rectangle et isocèle</td><td>1 angle droit + 2 côtés égaux</td><td>45° chacun</td></tr></table>',
    '<p><b>Méthode</b> : angle manquant = 180° − (somme des deux autres). Exemple : BOC avec OBC = 37° et OCB = 55° : BOC = 180 − 92 = 88°. Exemple : MSN avec SNM = 35° et NSM = 55° : 35 + 55 = 90 donc SMN = 90°, rectangle en M. Exemple : ABC avec BAC = 32° et ABC = 73° : BCA = 75° ; si A, C, D alignés, BCD = 180 − 75 = 105° (supplémentaires).</p>',
    '<div class="tip"><b>Astuce</b> : je cherche un angle d’un triangle → 180° ; deux angles supplémentaires (points alignés) → 180° ; deux complémentaires (angle droit) → 90° ; triangle isocèle → les deux angles de la base sont égaux.</div>'
  ],
  colores: [
    '<h2>1. La position de l’adjectif</h2>',
    '<p>En espagnol, l’adjectif de couleur se place <b>après le nom</b>, comme en anglais : un gato negro (un chat noir), una casa blanca.</p>',
    '<h2>2. L’accord</h2>',
    '<p>L’adjectif s’accorde en genre et en nombre avec le nom : rojo devient roja, amarillo devient amarilla, negro devient negras. Certaines couleurs sont <b>invariables</b> : azul, verde, gris, rosa, naranja.</p>',
    '<h2>3. Exemples</h2>',
    '<ul>',
    '<li>un coche rojo : une voiture rouge.</li>',
    '<li>unas flores amarillas : des fleurs jaunes.</li>',
    '<li>el cielo azul : le ciel bleu.</li>',
    '</ul>',
    '<div class="tip"><b>Astuce</b> : nom d’abord, couleur ensuite.</div>'
  ],
  presente: [
    '<h2>1. Les trois groupes</h2>',
    '<p>Les verbes espagnols se classent en trois groupes selon leur infinitif : <b>-ar</b> (hablar), <b>-er</b> (comer), <b>-ir</b> (vivir). On prend le radical et on ajoute la terminaison.</p>',
    '<table><tr><th>Pronom</th><th>-ar</th><th>-er</th><th>-ir</th></tr>',
    '<tr><td>yo</td><td>-o</td><td>-o</td><td>-o</td></tr>',
    '<tr><td>tú</td><td>-as</td><td>-es</td><td>-es</td></tr>',
    '<tr><td>él / elle</td><td>-a</td><td>-e</td><td>-e</td></tr>',
    '<tr><td>nosotros</td><td>-amos</td><td>-emos</td><td>-imos</td></tr>',
    '<tr><td>vosotros</td><td>-áis</td><td>-éis</td><td>-ís</td></tr>',
    '<tr><td>ellos / ellas</td><td>-an</td><td>-en</td><td>-en</td></tr></table>',
    '<p>Remarque : -er et -ir ne diffèrent qu’aux personnes <b>nosotros</b> (-emos / -imos) et <b>vosotros</b> (-éis / -ís).</p>',
    '<h2>2. Les irréguliers à connaître</h2>',
    '<p><b>ser</b> : soy, eres, es, somos, sois, son. <b>ir</b> : voy, vas, va, vamos, vais, van. <b>tener</b> : tengo, tienes, tiene, tenemos, tenéis, tienen. <b>estar</b> : estoy, estás, está, estamos, estáis, están.</p>',
    '<div class="tip"><b>Astuce</b> : récite les terminaisons en rythme : o, as, a, amos, áis, an.</div>'
  ],
  geopheno: [
    '<h2>1. Les tremblements de terre : le séisme du Myanmar</h2>',
    '<p>Le 28 mars 2025, un violent séisme de <b>magnitude 7,7</b> (échelle de Richter) a secoué le centre du <b>Myanmar</b> (Birmanie), à seulement <b>10 km de profondeur</b>. L’épicentre était situé à 16 km au nord-ouest de <b>Sagaing</b>, près de Mandalay. Une <b>réplique</b> de magnitude 6,4 a suivi. La secousse a été ressentie jusqu’à <b>Bangkok</b> (Thaïlande, plus de 800 km), où un immeuble s’est effondré. Bilan provisoire : au moins 5 000 morts et plus de 11 000 blessés ; le pays a déclaré l’état d’urgence.</p>',
    '<p><b>Définition</b> : un séisme est un phénomène <b>violent, bref et localisé</b>. Il se caractérise par des <b>secousses du sol</b> ; il provoque des dégâts et parfois des pertes humaines.</p>',
    '<h2>2. Les deux échelles de mesure d’un séisme</h2>',
    '<ul>',
    '<li><b>Échelle de Richter</b> : mesure la <b>puissance</b> du séisme, c’est-à-dire l’énergie libérée. Une magnitude de 7,7 correspond à l’énergie d’environ 1 000 bombes atomiques.</li>',
    '<li><b>Échelle MSK</b> (échelle des intensités) : évalue les <b>dégâts et le ressenti</b> en différents lieux. Les scientifiques recueillent les ressentis des habitants, reportent les valeurs sur une carte et relient les points de même intensité : on obtient des <b>courbes isoséistes</b>.</li>',
    '</ul>',
    '<p>Degrés MSK : <b>I</b> = seuls les sismographes enregistrent ; <b>V</b> = ressenti en plein air ; <b>VIII</b> = les cheminées tombent ; <b>IX</b> = les maisons s’écroulent ; <b>X</b> = destruction des ponts et des digues.</p>',
    '<h2>3. Les volcans : deux types d’éruptions</h2>',
    '<table><tr><th></th><th>Lewotobi Laki-Laki (Indonésie, île de Flores)</th><th>Piton de la Fournaise (France, La Réunion)</th></tr>',
    '<tr><td>Lave</td><td>visqueuse, rouge-jaune, 800 à 1 000 °C</td><td>fluide, 1 100 à 1 200 °C</td></tr>',
    '<tr><td>Projections</td><td>gaz, cendres</td><td>lave, gaz, cendres, scories, bombes volcaniques</td></tr>',
    '<tr><td>Éruption</td><td><b>explosive</b></td><td><b>effusive</b></td></tr>',
    '<tr><td>Dégâts</td><td>importants et morts</td><td>matériels (routes)</td></tr></table>',
    '<p><b>Éruption effusive</b> : petites projections (bombes, scories) et coulées de lave fluide. <b>Éruption explosive</b> : projection violente de grandes quantités de gaz et de cendres formant des <b>nuées ardentes</b> ; la lave très visqueuse forme un <b>dôme</b>.</p>',
    '<h2>4. La répartition des séismes et des volcans</h2>',
    '<p>Les séismes ne sont pas répartis au hasard : on les trouve <b>alignés au milieu des océans</b> (ex. océan Atlantique), <b>au bord des continents tout autour de l’océan Pacifique</b> et <b>au niveau des montagnes</b>. Les volcans se trouvent souvent aux mêmes endroits, notamment au niveau des îles alignées. En superposant les cartes, séismes et volcans se situent aux mêmes endroits.</p>',
    '<p><b>Je retiens</b> : la répartition des séismes et des volcans fait apparaître des <b>zones stables</b> (sans séismes ni volcans) limitées par des <b>zones très actives</b> où séismes et volcans sont fréquents.</p>',
    '<div class="tip"><b>Astuce</b> : Richter = puissance (une seule valeur par séisme) ; MSK = dégâts (une valeur par lieu, d’où les isoséistes). Effusif = la lave fluide coule ; explosif = gaz et cendres explosent.</div>'
  ],
  volcanes: [
    '<h2>1. Qu’est-ce qu’un volcan ?</h2>',
    '<p>Un volcan est une <b>ouverture de la croûte terrestre</b> par laquelle du magma remonte. Le <b>magma</b> est la roche en fusion située en profondeur, dans la <b>chambre magmatique</b> ; il monte par la <b>cheminée volcanique</b> et sort par le <b>cratère</b>. Hors du volcan, le magma s’appelle la <b>lave</b>.</p>',
    '<h2>2. Deux types d’éruptions</h2>',
    '<p><b>Éruption effusive</b> : lave très fluide qui s’écoule calmement. Exemple : le <b>Piton de la Fournaise</b> (La Réunion).</p>',
    '<p><b>Éruption explosive</b> : lave visqueuse qui bouche la cheminée ; la pression provoque des explosions de cendres et de projectiles. Exemple : le <b>Mont Saint Helens</b> (États-Unis), le <b>Merapi</b> (Indonésie).</p>',
    '<h2>3. Les roches volcaniques</h2>',
    '<ul>',
    '<li>le <b>basalte</b> : roche noire issue de lave fluide ;</li>',
    '<li>la <b>pierre ponce</b> : légère, pleine de pores de gaz, elle <b>flotte</b> ;</li>',
    '<li>l’<b>obsidienne</b> : verre volcanique noir ;</li>',
    '<li>les <b>cendres</b> et les <b>projections</b> : fragments expulsés lors des éruptions explosives.</li>',
    '</ul>',
    '<h2>4. Un exemple historique</h2>',
    '<p>En <b>79 après J.-C.</b>, l’éruption du <b>Vésuve</b> (Italie) a enseveli les villes de <b>Pompéi</b> et d’<b>Herculanum</b> sous les cendres.</p>',
    '<h2>5. Les séismes</h2>',
    '<p>Un <b>séisme</b> est une secousse brutale du sol causée par la rupture des roches en profondeur. Le point de départ de la rupture, en profondeur, est le <b>foyer</b> (ou hypocentre) ; le point de la surface situé à sa verticale est l<b>épicentre</b>. Les secousses se propagent sous forme d<b>ondes sismiques</b>, enregistrées par le <b>sismographe</b>.</p>',
    '<p>La force d’un séisme se mesure par sa <b>magnitude</b> (échelle de <b>Richter</b>, ou magnitude de moment) : elle ne dépend pas du lieu d’observation. L<b>intensité</b>, elle, décrit les effets ressentis en un endroit donné.</p>',
    '<p>Après un grand séisme, il y a souvent des <b>répliques</b>. Un séisme sous-marin violent peut déclencher un <b>tsunami</b>. Dans les zones à risque, on construit des bâtiments <b>parasismiques</b>.</p>',
    '<h2>6. La tectonique des plaques</h2>',
    '<p>La surface de la Terre n’est pas d’un seul bloc : la partie rigide externe, la <b>lithosphère</b>, est découpée en une quinzaine de grandes <b>plaques</b> qui se déplacent de quelques <b>centimètres par an</b>, portées par les mouvements du manteau (convection).</p>',
    '<p>Aux <b>dorsales océaniques</b>, deux plaques s’écartent : de la croûte nouvelle s’y crée, avec un volcanisme effusif. Au niveau des <b>fosses</b>, une plaque plonge sous une autre : c’est la <b>subduction</b>, source de séismes profonds et de volcans explosifs.</p>',
    '<p>Quand deux continents se percutent, ils se plissent : la <b>collision</b> crée les montagnes (l’<b>Himalaya</b> naît de la collision Inde / Eurasie).</p>',
    '<h2>7. La dérive des continents</h2>',
    '<p>Au début du XXe siècle, <b>Alfred Wegener</b> propose que les continents dérivent : ils formaient autrefois un supercontinent unique, la <b>Pangée</b>, qui s’est fragmenté. Des indices le prouvent : fossiles identiques sur des continents séparés par un océan, mêmes chaînes de montagnes de part et d’autre de l’Atlantique.</p>',
    '<h2>8. Tout se joue aux frontières de plaques</h2>',
    '<p>Les séismes et les volcans ne sont pas répartis au hasard : ils s’alignent le long des <b>frontières de plaques</b> (dorsales, fosses, failles). Le pourtour de l’océan Pacifique concentre la majorité des volcans actifs : c’est la <b>ceinture de feu</b>.</p>',
    '<div class="tip"><b>Astuce</b> : magma sous terre, lave à la surface ; foyer en profondeur, épicentre au-dessus ; dorsale on s’écarte, fosse on plonge.</div>'
  ],
  thanksgiving: [
    '<h2>1. L’histoire</h2>',
    '<p>En <b>1620</b>, les <b>Pilgrims</b> (Pèlerins) débarquent du Mayflower en Amérique, à <b>Plymouth</b>. Après une première récolte difficile, ils célèbrent en <b>1621</b> un grand repas d’actions de grâce avec les Amérindiens <b>Wampanoag</b>, qui les avaient aidés à cultiver le maïs.</p>',
    '<h2>2. Thanksgiving aujourd’hui</h2>',
    '<p>Le <b>quatrième jeudi de novembre</b>, les familles américaines <b>gather</b> (se réunissent) autour d’une <b>turkey</b> (dinde) farcie, avec du <b>stuffing</b>, de la <b>cranberry sauce</b>, du <b>corn</b> et une <b>pumpkin pie</b>. On dit <b>to be thankful</b> : être reconnaissant pour l’année écoulée.</p>',
    '<h2>3. Vocabulaire et verbes essentiels</h2>',
    '<table><tr><th>Français</th><th>Anglais</th></tr>',
    '<tr><td>une dinde</td><td>a turkey</td></tr>',
    '<tr><td>une tarte à la citrouille</td><td>a pumpkin pie</td></tr>',
    '<tr><td>des canneberges</td><td>cranberries</td></tr>',
    '<tr><td>le maïs</td><td>corn</td></tr>',
    '<tr><td>les Pèlerins</td><td>the Pilgrims</td></tr>',
    '<tr><td>se réunir</td><td>to gather</td></tr>',
    '<tr><td>être reconnaissant</td><td>to be thankful</td></tr>',
    '<tr><td>célébrer</td><td>to celebrate</td></tr>',
    '<tr><td>cuisiner</td><td>to cook</td></tr>',
    '<tr><td>partager</td><td>to share</td></tr></table>',
    '<div class="tip"><b>Black Friday</b> : le vendredi qui suit Thanksgiving, première grande journée de promotions de Noël.</div>'
  ],
  discours: [
    '<h2>1. Quest-ce que le discours direct ?</h2>',
    '<p>Au <b>discours direct</b>, on rapporte les paroles <b>exactement</b> comme elles ont été dites. Les paroles sont encadrées par des guillemets français « » et introduites par un <b>verbe de parole</b> (dire, demander, répondre, crier, murmurer, annoncer...) suivi de <b>deux points</b>.</p>',
    '<p>Exemple : <i>Paul affirma : « Je suis fatigué. »</i></p>',
    '<div class="tip"><b>À retenir :</b> verbe de parole + <b>deux points</b> + <b>guillemets « »</b> + paroles exactes. Si la phrase continue après les guillemets, on n’oublie pas la ponctuation finale avant de les fermer.</div>',
    '<h2>2. Quest-ce que le discours indirect ?</h2>',
    '<p>Au <b>discours indirect</b>, on rapporte les paroles <b>après les avoir transformées</b>. Il n’y a plus de guillemets : la proposition est introduite par <b>que</b> (affirmation) ou <b>si</b> (question), et elle dépend du verbe de parole.</p>',
    '<p>Exemple : <i>Paul affirma qu’il était fatigué.</i></p>',
    '<h2>3. Les 4 transformations à connaître</h2>',
    '<h3>a) Les mots de liaison</h3>',
    '<table><tr><th>Phrase directe</th><th>Phrase indirecte</th></tr>',
    '<tr><td>deux points « ... »</td><td><b>que</b> (affirmation) ou <b>si</b> (question)</td></tr>',
    '<tr><td>« Es-tu prêt ? »</td><td>Il demanda <b>si</b> j’étais prêt.</td></tr></table>',
    '<h3>b) Les pronoms personnels</h3>',
    '<p>Les pronoms changent de point de vue : on ne parle plus à la 1re ou 2e personne, tout est ramené à la 3e personne.</p>',
    '<table><tr><th>Direct</th><th>Indirect</th></tr>',
    '<tr><td>je, tu, nous, vous</td><td>il / elle, ils / elles</td></tr>',
    '<tr><td>me, te</td><td>lui</td></tr>',
    '<tr><td>mon, ton, notre</td><td>son, leur</td></tr></table>',
    '<h3>c) La concordance des temps</h3>',
    '<p>Quand le verbe introducteur est au passé (il affirma, elle demanda...), les temps de la phrase directe reculent dun cran :</p>',
    '<table><tr><th>Temps au direct</th><th>Temps à l’indirect</th></tr>',
    '<tr><td>présent</td><td><b>imparfait</b></td></tr>',
    '<tr><td>passé composé</td><td><b>plus-que-parfait</b></td></tr>',
    '<tr><td>futur simple</td><td><b>conditionnel présent</b></td></tr></table>',
    '<h3>d) Les indicateurs de temps et de lieu</h3>',
    '<table><tr><th>Direct</th><th>Indirect</th></tr>',
    '<tr><td>aujourd’hui</td><td>ce jour-là</td></tr>',
    '<tr><td>hier</td><td>la veille</td></tr>',
    '<tr><td>demain</td><td>le lendemain</td></tr>',
    '<tr><td>maintenant</td><td>alors</td></tr>',
    '<tr><td>ici</td><td>là</td></tr>',
    '<tr><td>la semaine prochaine</td><td>la semaine suivante</td></tr>',
    '<tr><td>le prochain match</td><td>le match suivant</td></tr></table>',
    '<div class="warn"><b>Attention :</b> si le verbe introducteur est au présent (Elle dit que...), les temps ne changent généralement pas. C’est quand il est au passé quil faut tout reculer dun cran.</div>',
    '<div class="tip"><b>Méthode en 5 étapes :</b> 1) supprimer guillemets et deux points, 2) ajouter que ou si, 3) changer les pronoms, 4) reculer les temps dun cran, 5) transformer les indicateurs de temps et de lieu. Et pour passer de l’indirect au direct : linverse, étape par étape !</div>'
  ],
  conjugaison: [
    '<h2>1. Les deux temps du récit au passé</h2>',
    '<p>Le <b>passé simple</b> et l<b>imparfait</b> sont les deux temps du récit écrit au passé (contes, romans, textes d’histoire).</p>',
    '<h3>L’imparfait : le décor, larrière-plan</h3>',
    '<ul>',
    '<li>une <b>description</b> : <i>Le soleil brillait, les oiseaux chantaient.</i></li>',
    '<li>une <b>action qui dure</b> ou se répète (habitude) : <i>Chaque été, nous allions à la plage.</i></li>',
    '<li>une action <b>en cours</b> quand autre chose se produit : <i>Je dormais quand le téléphone sonna.</i></li>',
    '</ul>',
    '<h3>Le passé simple : les événements</h3>',
    '<ul>',
    '<li>une action <b>ponctuelle</b> (brève, achevée) : <i>Soudain, la porte s ouvrit.</i></li>',
    '<li>des actions <b>successives</b> qui font avancer le récit : <i>Le voleur prit le sac et s enfuit.</i></li>',
    '<li>un <b>événement daté</b> : <i>En 1515, les Français remportèrent la bataille de Marignan.</i></li>',
    '</ul>',
    '<div class="tip"><b>Astuce images :</b> imparfait = la pelouse, le décor, le ciel (tout ce qui dure) ; passé simple = les buts du match (les actions qui comptent). Si tu supprimes le verbe et que la phrase continue davancer, c’était du décor (imparfait).</div>',
    '<h2>2. Former l’imparfait</h2>',
    '<p>Radical de la 1re personne du pluriel au présent (nous) + terminaisons <b>-ais, -ais, -ait, -ions, -iez, -aient</b> (les mêmes pour tous les groupes).</p>',
    '<table><tr><th>chanter (nous chant<b>ons</b>)</th><th>finir (nous fin<b>iss</b>ons)</th></tr>',
    '<tr><td>je chant<b>ais</b></td><td>je fin<b>issais</b></td></tr>',
    '<tr><td>tu chant<b>ais</b></td><td>tu fin<b>issais</b></td></tr>',
    '<tr><td>il chant<b>ait</b></td><td>il fin<b>issait</b></td></tr>',
    '<tr><td>nous chant<b>ions</b></td><td>nous fin<b>issions</b></td></tr>',
    '<tr><td>vous chant<b>iez</b></td><td>vous fin<b>issiez</b></td></tr>',
    '<tr><td>ils chant<b>aient</b></td><td>ils fin<b>issaient</b></td></tr></table>',
    '<h2>3. Former le passé simple</h2>',
    '<table><tr><th>Groupe</th><th>Terminaisons</th><th>Exemple</th></tr>',
    '<tr><td>1er (-er)</td><td>-ai, -as, -a, -âmes, -âtes, -èrent</td><td>il chant<b>a</b>, ils chant<b>èrent</b></td></tr>',
    '<tr><td>2e (-ir)</td><td>-is, -is, -it, -îmes, -îtes, -irent</td><td>il fin<b>it</b>, ils fin<b>irent</b></td></tr>',
    '<tr><td>3e</td><td>-is / -us / -ins (selon le verbe)</td><td>il pr<b>it</b>, il v<b>int</b>, il p<b>ut</b></td></tr></table>',
    '<h3>Les irréguliers à connaître par cœur</h3>',
    '<table><tr><th>Verbe</th><th>Passé simple (il / ils)</th></tr>',
    '<tr><td>être</td><td>il <b>fut</b> / ils <b>furent</b></td></tr>',
    '<tr><td>avoir</td><td>il <b>eut</b> / ils <b>eurent</b></td></tr>',
    '<tr><td>faire</td><td>il <b>fit</b> / ils <b>firent</b></td></tr>',
    '<tr><td>prendre</td><td>il <b>prit</b> / ils <b>prirent</b></td></tr>',
    '<tr><td>venir</td><td>il <b>vint</b> / ils <b>vinrent</b></td></tr>',
    '<tr><td>pouvoir</td><td>il <b>put</b> / ils <b>purent</b></td></tr>',
    '<tr><td>voir</td><td>il <b>vit</b> / ils <b>virent</b></td></tr>',
    '<tr><td>dire</td><td>il <b>dit</b> / ils <b>dirent</b></td></tr></table>',
    '<div class="warn"><b>Attention :</b> le passé simple est un temps exclusivement <b>écrit</b> (récits). À l’oral, on utilise le passé composé à sa place.</div>'
  ]
},
exos: {
  discours: {
    ddi: [
      {q:'Paul affirma : « Je suis fatigué. »', a:"Paul affirma qu’il était fatigué.", alts:["Paul affirma qu’il était fatigué."], hint:'présent à imparfait, je à il'},
      {q:"Marie annonça : « J’ai perdu mes clés. »", a:"Marie annonça qu’elle avait perdu ses clés.", hint:'passé composé à plus-que-parfait'},
      {q:'Le narrateur précisa : « Il pleuvra demain. »', a:'Le narrateur précisa qu’il pleuvrait le lendemain.', hint:'futur à conditionnel, demain à le lendemain'},
      {q:"Le guide expliqua : « Nous avons visité ce château hier. »", a:'Le guide expliqua qu’ils avaient visité ce château la veille.', hint:'nous à ils, hier à la veille'},
      {q:"Luc s’écria : « Je viendrai ici demain ! »", a:"Luc s’écria qu’il viendrait là le lendemain.", hint:'ici à là'},
      {q:"La voisine murmura : « Je t’apporte le livre aujourd’hui. »", a:"La voisine murmura qu’elle lui apportait le livre ce jour-là.", hint:"t’à lui, aujourd’hui à ce jour-là"},
      {q:'Le coach lança : « Vous jouerez mieux au prochain match. »', a:'Le coach lança qu’ils joueraient mieux au match suivant.', hint:'vous à ils, prochain à suivant'},
      {q:'Anna confia : « Je fais mes devoirs maintenant. »', a:'Anna confia qu’elle faisait ses devoirs alors.', hint:'maintenant à alors'},
      {q:"Le médecin répondit : « Ton frère va mieux. »", a:'Le médecin répondit que son frère allait mieux.', hint:'ton à son'},
      {q:'Elle demanda : « Es-tu prêt’pour l’examen ? »', a:'Elle demanda si j’étais prêt’pour l’examen.', alts:["Elle demanda si tu étais prêt’pour l’examen."], hint:'question avec si, présent à imparfait'}
    ],
    type: [
      {s:'Le maître dit : « Vous êtes en retard. »', a:'direct', alts:['discours direct','le discours direct','discours directe','le discours directe'], e:'Guillemets, deux points, paroles exactes : discours direct.'},
      {s:'Paul affirma qu’il était fatigué.', a:'indirect', alts:['discours indirect','le discours indirect','discours indirecte','le discours indirecte'], e:'Introduit par que, sans guillemets, paroles transformées : discours indirect.'},
      {s:'Anna confia : « Je fais mes devoirs maintenant. »', a:'direct', alts:['discours direct','le discours direct','discours directe','le discours directe'], e:'Guillemets et verbe introducteur suivi de deux points : discours direct.'},
      {s:'Le guide expliqua qu’ils avaient visité ce château la veille.', a:'indirect', alts:['discours indirect','le discours indirect','discours indirecte','le discours indirecte'], e:'Paroles rapportées avec que et la veille : discours indirect.'},
      {s:'Elle demanda : « Es-tu prêt pour l’examen ? »', a:'direct', alts:['discours direct','le discours direct','discours directe','le discours directe'], e:'Question exacte entre guillemets : discours direct.'},
      {s:'Le médecin répondit que son frère allait mieux.', a:'indirect', alts:['discours indirect','le discours indirect','discours indirecte','le discours indirecte'], e:'que + paroles transformées, plus de guillemets : discours indirect.'}
    ],
    idd: [
      {q:'Lucas affirma qu’il était malade.', a:'Lucas affirma : « Je suis malade. »', hint:'imparfait à présent, il à je'},
      {q:'Julie annonça qu’elle avait gagné le concours.', a:'Julie annonça : « J’ai gagné le concours. »', hint:'plus-que-parfait à passé composé'},
      {q:'Le pilote prévint que l’avion arriverait le lendemain.', a:'Le pilote prévint : « L’avion arrivera demain. »', hint:'conditionnel à futur, le lendemain à demain'},
      {q:'Elle demanda si la bibliothèque fermait à dix-huit heures.', a:'Elle demanda : « Est-ce que la bibliothèque ferme à dix-huit heures ? »', alts:['Elle demanda : « La bibliothèque ferme-t-elle à dix-huit heures ? »'], hint:'imparfait à présent, si à deux points guillemets'},
      {q:'Le père rappela qu’ils partaient ce jour-là.', a:'Le père rappela : « Nous partons aujourd’hui. »', hint:'ils à nous, ce jour-là à aujourd’hui'},
      {q:'La voisine raconta que sa fille était née la veille.', a:'La voisine raconta : « Ma fille est née hier. »', hint:'plus-que-parfait à passé composé, la veille à hier'}
    ]
  },
  conjugaison: {
    choix: [
      {s:'Le soleil se couchait doucement sur la mer.', t:'imparfait', e:'Description du décor : une action qui dure (le coucher de soleil).'},
      {s:'Soudain, la porte s ouvrit.', t:'passé simple', e:'« Soudain » signale une action brève et ponctuelle qui fait avancer le récit.'},
      {s:'Chaque été, nous allions chez notre grand-mère.', t:'imparfait', e:'« Chaque été » signale une habitude qui se répète.'},
      {s:'Le voleur prit le sac et s enfuit.', t:'passé simple', e:'Deux actions ponctuelles successives qui font avancer l’histoire.'},
      {s:'Elle portait une robe rouge et chantait gaiement.', t:'imparfait', e:'Description : elle explique comment était la personne pendant le récit.'},
      {s:'En 1515, les Français remportèrent la bataille de Marignan.', t:'passé simple', e:'Événement historique daté et achevé.'}
    ],
    fill: [
      {s:'Quand nous {être} petits, nous jouions tous les jours au parc.', a:['étions'], e:'Arrière-plan de l’enfance (quand... : description), imparfait.'},
      {s:'L’artisan {terminer} son chef-d’œuvre en trois jours.', a:['termina'], e:'Action ponctuelle et achevée (en trois jours, c’est un événement).'},
      {s:'Pendant que maman préparait le dîner, je {faire} mes devoirs.', a:['faisais'], e:'Action en cours pendant une autre action : imparfait.'},
      {s:'Louis XIV {régner} longuement sur la France.', a:['régna'], e:'Événement daté, achevé, du récit historique : passé simple.'},
      {s:'Tous les hivers, il {neiger} abondamment dans les Vosges.', a:['neigeait'], e:'« Tous les hivers » : habitude répétée, imparfait.'},
      {s:'Le magicien agita sa baguette et les enfants {disparaître}.', a:['disparurent'], e:'Action ponctuelle, conséquence immédiate : passé simple.'},
      {s:'Elle {vouloir} sortir, mais la porte {être} fermée.', a:['voulait','était'], e:'Arrière-plan : deux états qui durent (imparfait) quand le récit commence.'},
      {s:'Nous {arriver} au sommet à midi précis.', a:['arrivâmes'], e:'Action ponctuelle datée : passé simple.'}
    ],
    verbs: {
      imparfait: {
        'être': ['étais','étais','était','étions','étiez','étaient'],
        'avoir': ['avais','avais','avait','avions','aviez','avaient'],
        'chanter': ['chantais','chantais','chantait','chantions','chantiez','chantaient'],
        'finir': ['finissais','finissais','finissait','finissions','finissiez','finissaient'],
        'aller': ['allais','allais','allait','allions','alliez','allaient'],
        'faire': ['faisais','faisais','faisait','faisions','faisiez','faisaient'],
        'prendre': ['prenais','prenais','prenait','prenions','preniez','prenaient'],
        'venir': ['venais','venais','venait','venions','veniez','venaient'],
        'pouvoir': ['pouvais','pouvais','pouvait','pouvions','pouviez','pouvaient'],
        'voir': ['voyais','voyais','voyait','voyions','voyiez','voyaient'],
        'dire': ['disais','disais','disait','disions','disiez','disaient']
      },
      'passe simple': {
        'être': ['fus','fus','fut','fûmes','fûtes','furent'],
        'avoir': ['eus','eus','eut','eûmes','eûtes','eurent'],
        'chanter': ['chantai','chantas','chanta','chantâmes','chantâtes','chantèrent'],
        'finir': ['finis','finis','finit','finîmes','finîtes','finirent'],
        'aller': ['allai','allas','alla','allâmes','allâtes','allèrent'],
        'faire': ['fis','fis','fit','fîmes','fîtes','firent'],
        'prendre': ['pris','pris','prit','prîmes','prîtes','prirent'],
        'venir': ['vins','vins','vint','vînmes','vîntes','vinrent'],
        'pouvoir': ['pus','pus','put','pûmes','pûtes','purent'],
        'voir': ['vis','vis','vit','vîmes','vîtes','virent'],
        'dire': ['dis','dis','dit','dîmes','dîtes','dirent']
      }
    }
  }
}
,
eggs: [
  {q:'Combien font 7 × 8 + 4 × 5 ?', opts:['76','56','96'], a:0, e:'7×8 = 56, 4×5 = 20, 56 + 20 = 76. Multiplications avant additions !'},
  {q:'Quel est le périmètre d’un rectangle de 7 cm sur 4 cm ?', opts:['28 cm','22 cm','11 cm'], a:1, e:'2 × (7 + 4) = 22 cm.'},
],
daily: { bonus: 2, items: [
    {q:'Que vaut la somme des angles d’un triangle ?', opts:['90°','180°','360°'], a:1, e:'Toujours 180°.', mod:'Maths'},
    {q:'« Le maître dit : « Vous êtes en retard. » » est du discours :', opts:['direct','indirect'], a:0, e:'Guillemets et paroles exactes : discours direct.', mod:'Français'},
    {q:'Comment dit-on « rouge » en espagnol ?', opts:['rosso','rojo','rossa'], a:1, e:'rojo (roja au féminin).', mod:'Espagnol'},
    {q:'« Une dinde » en anglais :', opts:['a turkey','a chicken','a duck'], a:0, e:'a turkey, le plat de Thanksgiving.', mod:'Anglais'},
    {q:'La roche en fusion sous la surface s’appelle :', opts:['la lave','le magma','la cendre'], a:1, e:'Sous terre : magma. À la surface : lave.', mod:'SVT'},
    {q:'« Soudain, la porte s’ouvrit. » Le temps employé est :', opts:['imparfait','passé simple'], a:1, e:'Action brève : passé simple.', mod:'Français'},
    {q:'5 km = ?', opts:['500 m','5 000 m','50 m'], a:1, e:'1 km = 1 000 m.', mod:'Maths'},
    {q:'Yo hablar, au présent :', opts:['hablo','hablas','hablan'], a:0, e:'-ar avec yo : -o.', mod:'Espagnol'},
    {q:'Le complémentaire d’un angle de 35° mesure :', opts:['55°','65°','45°'], a:0, e:'90 − 35 = 55°.', mod:'Maths'},
    {q:'« to be thankful » signifie :', opts:['être fatigué','être reconnaissant','être en retard'], a:1, e:'Thanksgiving : être reconnaissant.', mod:'Anglais'}
  ]},
generic: {
  triangles: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'Que vaut la somme des angles d’un triangle ?', opts:['90°','180°','360°'], a:1, e:'Dans tout triangle, la somme des trois angles vaut 180°.'},
      {q:'Chaque angle d’un triangle équilatéral mesure :', opts:['30°','60°','90°'], a:1, e:'3 × 60° = 180°.'},
      {q:'Un triangle isocèle possède :', opts:['trois côtés égaux','deux côtés de même longueur','un angle droit'], a:1, e:'Isocèle : deux côtés égaux, et deux angles égaux.'},
      {q:'Un triangle peut-il avoir deux angles droits ?', opts:['Oui','Non','Seulement les triangles plats'], a:1, e:'Deux angles droits = 180°, il resterait 0° pour le troisième.'},
      {q:'Dans un triangle ABC isocèle en A, les angles :', opts:['B et C sont égaux','A et B sont égaux','sont tous différents'], a:0, e:'Les angles opposés aux côtés égaux sont égaux.'},
      {q:'Un triangle rectangle possède :', opts:['trois angles droits','deux angles aigus et un angle droit','un angle obtus'], a:1, e:'Un angle droit (90°) et deux angles aigus (somme 90°).'}
    ]},
    {type:'fill', title:'Calcule', items:[
      {s:'Dans un triangle, deux angles mesurent 50° et 60°. Le troisième mesure {réponse en °}°.', a:['70'], e:'180 − (50 + 60) = 70°.'},
      {s:'Un triangle équilatéral a des côtés de 6 cm. Le segment qui joint les milieux de deux côtés mesure {réponse en cm} cm.', a:['3'], e:'Droite des milieux : la moitié du troisième côté, 6 ÷ 2 = 3 cm.'},
      {s:'Un triangle a pour côtés 3 cm, 4 cm et 8 cm. Ce triangle est-il possible ? Écris oui ou non : {oui / non}', a:['non'], e:'3 + 4 = 7, plus petit que 8 : l’inégalité triangulaire n’est pas respectée.'},
      {s:'Un triangle possède un angle droit et un angle de 35°. Le troisième angle mesure {réponse en °}°.', a:['55'], e:'180 − (90 + 35) = 55°.'}
    ]}
  ]},
  unites: { lists: [
    {type:'fill', title:'Convertis', items:[
      {s:'3 m = {en cm} cm', a:['300'], e:'1 m = 100 cm.'},
      {s:'5 km = {en m} m', a:['5000'], e:'1 km = 1 000 m.'},
      {s:'2,5 kg = {en g} g', a:['2500'], e:'1 kg = 1 000 g.'},
      {s:'700 mm = {en cm} cm', a:['70'], e:'1 cm = 10 mm.'},
      {s:'1,5 L = {en mL} mL', a:['1500'], e:'1 L = 1 000 mL.'},
      {s:'45 min = {en s} s', a:['2700'], e:'45 × 60 = 2 700 s.'},
      {s:'3 m² = {en dm²} dm²', a:['300'], e:'1 m² = 100 dm².'},
      {s:'2 t = {en kg} kg', a:['2000'], e:'1 tonne = 1 000 kg.'}
    ]},
    {type:'choice', title:'Question de cours', items:[
      {q:'1 hm correspond à :', opts:['10 m','100 m','1 000 m'], a:1, e:'hecto = × 100, donc 1 hm = 100 m.'},
      {q:'L’unité de longueur du Système international est :', opts:['le kilomètre','le mètre','le centimètre'], a:1, e:'Toutes les autres unités en découlent.'},
      {q:'1 h 30 min correspond à :', opts:['80 min','90 min','130 min'], a:1, e:'1 h = 60 min, donc 60 + 30 = 90 min.'}
    ]}
  ]},
  angles: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'Un angle aigu mesure :', opts:['moins de 90°','plus de 90°','exactement 90°'], a:0, e:'Aigu : moins de 90°.'},
      {q:'Deux angles complémentaires ont une somme de :', opts:['90°','180°','360°'], a:0, e:'Complémentaires = 90° (ils forment un angle droit).'},
      {q:'Deux angles supplémentaires ont une somme de :', opts:['90°','180°','360°'], a:1, e:'Supplémentaires = 180° (un angle plat).'},
      {q:'La bissectrice d’un angle :', opts:['le partage en deux angles égaux','double sa mesure','le prolonge'], a:0, e:'Deux angles de même mesure.'},
      {q:'Deux angles opposés par le sommet sont :', opts:['complémentaires','égaux','supplémentaires'], a:1, e:'Ils sont toujours de même mesure.'},
      {q:'Un angle obtus mesure :', opts:['moins de 90°','entre 90° et 180°','exactement 180°'], a:1, e:'Obtus : entre 90° et 180°. À 180°, c’est un angle plat.'}
    ]},
    {type:'fill', title:'Calcule', items:[
      {s:'Le complémentaire d’un angle de 35° mesure {réponse en °}°.', a:['55'], e:'90 − 35 = 55°.'},
      {s:'Le supplémentaire d’un angle de 75° mesure {réponse en °}°.', a:['105'], e:'180 − 75 = 105°.'}
    ]}
  ]},
  geometrie: { lists: [
    {type:'choice', title:'QCM — figures, angles et triangles', items:[
      {q:'Une droite est :', opts:['illimitée des deux côtés','limitée par deux extrémités','limitée d’un seul côté'], a:0, e:'Une droite (AB) est infinie des deux côtés ; un segment [AB] est limité, une demi-droite [Ax) est limitée d’un seul côté.'},
      {q:'La notation [AB] désigne :', opts:['un segment','une droite','une demi-droite'], a:0, e:'Les crochets délimitent les extrémités du segment.'},
      {q:'La notation (AB) désigne :', opts:['la droite passant par A et B','le segment d’extrémités A et B','la demi-droite d’origine A'], a:0, e:'Les parenthèses désignent une droite, illimitée des deux côtés.'},
      {q:'La notation [Ax) désigne :', opts:['une demi-droite d’origine A','un segment','une droite'], a:0, e:'Crochet côté origine A (limité), parenthèse de l’autre côté (illimité).'},
      {q:'La longueur du segment [AB] se note :', opts:['AB, sans crochet ni parenthèse','[AB]','(AB)'], a:0, e:'La longueur AB est un nombre ; [AB] est le segment, (AB) la droite.'},
      {q:'Si M est le milieu de [AB], alors :', opts:['MA = MB et AB = 2 × MA','MA = 2 × MB','M est hors du segment'], a:0, e:'Le milieu est à égale distance des extrémités : MA = MB = AB ÷ 2.'},
      {q:'Deux droites parallèles :', opts:['ne se coupent jamais','se coupent en un angle droit','se coupent toujours'], a:0, e:'Parallèles = jamais sécantes, noté (AB) ∥ (CD).'},
      {q:'Deux droites perpendiculaires forment :', opts:['un angle droit (90°)','un angle aigu','aucun angle'], a:0, e:'Perpendiculaires = sécantes sous un angle droit, noté (AB) ⊥ (CD).'},
      {q:'Pour tracer la parallèle à une droite (d) passant par un point M, on trace :', opts:['une perpendiculaire à (d) par M, puis la perpendiculaire à cette perpendiculaire','directement avec le rapporteur','deux cercles'], a:0, e:'Deux droites perpendiculaires à une même droite sont parallèles.'},
      {q:'Un angle est formé :', opts:['de deux demi-droites de même origine','de deux segments parallèles','d’une seule droite'], a:0, e:'L’origine commune est le sommet ; l’angle xÔy a pour sommet O.'},
      {q:'Un angle aigu mesure :', opts:['entre 0° et 90°','entre 90° et 180°','exactement 180°'], a:0, e:'Aigu < 90° ; droit = 90° ; obtus entre 90° et 180° ; plat = 180°.'},
      {q:'Un angle plat mesure :', opts:['180°','90°','0°'], a:0, e:'Angle plat : les deux demi-droites sont dans le prolongement l’une de l’autre.'},
      {q:'Deux angles complémentaires ont une somme de :', opts:['90°','180°','360°'], a:0, e:'Complémentaires = 90° (ils forment un angle droit).'},
      {q:'Deux angles supplémentaires ont une somme de :', opts:['180°','90°','45°'], a:0, e:'Supplémentaires = 180° (ils forment un angle plat).'},
      {q:'Deux angles opposés par le sommet sont :', opts:['égaux','supplémentaires','toujours droits'], a:0, e:'Même sommet, côtés dans le prolongement l’un de l’autre : mêmes mesures.'},
      {q:'La bissectrice d’un angle :', opts:['le partage en deux angles égaux','double sa mesure','le trace à 90°'], a:0, e:'Bissectrice de 110° : deux angles de 55° ; construction au compas par arcs qui se croisent.'},
      {q:'La somme des angles d’un triangle vaut :', opts:['180°','90°','360°'], a:0, e:'Toujours 180° : c’est la base de tous les calculs d’angles.'},
      {q:'L’inégalité triangulaire dit que chaque côté est :', opts:['inférieur à la somme des deux autres','supérieur à la somme des deux autres','égal aux deux autres'], a:0, e:'Sinon le triangle n’existe pas (ou les points sont alignés).'},
      {q:'Peut-on construire un triangle de 4,7 cm ; 9,5 cm ; 3,6 cm ?', opts:['Non : 4,7 + 3,6 = 8,3 < 9,5','Oui, les trois longueurs suffisent','Non : 9,5 est trop grand pour la règle'], a:0, e:'La somme des deux plus petites (8,3) doit être strictement supérieure à la plus grande (9,5).'},
      {q:'Peut-on construire un triangle de 8 cm ; 3 cm ; 5 cm ?', opts:['Non : 3 + 5 = 8, les points seraient alignés','Oui','On ne peut pas savoir'], a:0, e:'Il faut une somme strictement supérieure : ici égalité, donc triangle aplati.'},
      {q:'Un triangle a deux côtés de 4 cm et 9 cm. Le troisième côté peut varier entre :', opts:['5 cm et 13 cm','1 cm et 13 cm','4 cm et 9 cm'], a:0, e:'x doit vérifier x < 4 + 9 = 13 et x > 9 − 4 = 5 (strictement).'},
      {q:'Dans un triangle équilatéral, chaque angle mesure :', opts:['60°','90°','45°'], a:0, e:'180 ÷ 3 = 60°.'},
      {q:'Dans un triangle isocèle :', opts:['les deux angles de la base sont égaux','les trois angles diffèrent','il y a un angle droit'], a:0, e:'Isocèle : 2 côtés égaux, donc 2 angles de la base égaux.'},
      {q:'Dans un triangle rectangle, les deux angles aigus sont :', opts:['complémentaires (somme 90°)','supplémentaires (somme 180°)','égaux'], a:0, e:'180 − 90 = 90° pour les deux aigus restants.'},
      {q:'Dans un triangle rectangle et isocèle, les deux angles aigus mesurent :', opts:['45° chacun','60° chacun','30° chacun'], a:0, e:'90° restants partagés en deux angles égaux : 45°.'},
      {q:'Triangle isocèle de sommet principal A avec Â = 40° : les angles de la base mesurent :', opts:['70° chacun','40° chacun','100° chacun'], a:0, e:'(180 − 40) ÷ 2 = 70° : la base est isocèle, ses deux angles sont égaux.'},
      {q:'Triangle ABC : Â = 32° et B̂ = 73°. Ĉ vaut :', opts:['75°','65°','105°'], a:0, e:'180 − (32 + 73) = 75°.'},
      {q:'Si A, C, D sont alignés avec BCA = 75°, alors BCD vaut :', opts:['105°','75°','85°'], a:0, e:'BCA et BCD sont supplémentaires : 180 − 75 = 105°.'}
    ]},
    {type:'fill', title:'Calcule (rédige le raisonnement : 180°, 90°, isocèle...)', items:[
      {s:'R, S, T alignés dans cet ordre, RS = 4 cm et ST = 6 cm. RT = {réponse en cm} cm.', a:['10'], e:'RT = RS + ST = 4 + 6 = 10 cm.'},
      {s:'R, T, S alignés dans cet ordre, RS = 4 cm et ST = 6 cm. RT = {réponse en cm} cm.', a:['2'], e:'T est entre R et S : RT = RS − TS = 6 − 4 = 2 cm (ST = TS).'},
      {s:'C est un point de [AB] avec AC = 5 cm et CB = 3 cm. AB = {réponse en cm} cm.', a:['8'], e:'AB = AC + CB = 5 + 3 = 8 cm. C n’est pas le milieu car AC ≠ CB.'},
      {s:'AÔB = 47° et AÔC = 90° (angles adjacents). BÔC = {réponse en °}°.', a:['43'], e:'BÔC = 90 − 47 = 43°.'},
      {s:'Deux angles supplémentaires : l’un mesure 74°. L’autre mesure {réponse en °}°.', a:['106'], e:'180 − 74 = 106°.'},
      {s:'xÔy et yÔz sont opposés par le sommet avec xÔy = 63°. yÔz = {réponse en °}°.', a:['63'], e:'Des angles opposés par le sommet sont égaux.'},
      {s:'Triangle BOC : OBC = 37° et OCB = 55°. BÔC = {réponse en °}°.', a:['88'], e:'180 − (37 + 55) = 180 − 92 = 88°.'},
      {s:'Triangle rectangle en R : l’angle K mesure 28°. L’angle P mesure {réponse en °}°.', a:['62'], e:'Les deux aigus sont complémentaires : 90 − 28 = 62°.'},
      {s:'Triangle MSN : SNM = 35° et NSM = 55°. SMN = {réponse en °}°.', a:['90'], e:'180 − (35 + 55) = 90° : le triangle est rectangle en M.'},
      {s:'Triangle ABF avec AB = AF et BAF = 40°. ABF = {réponse en °}°.', a:['70'], e:'Isocèle en A : les deux angles de la base sont égaux : (180 − 40) ÷ 2 = 70°.'},
      {s:'Triangle équilatéral : chaque angle mesure {réponse en °}°.', a:['60'], e:'180 ÷ 3 = 60°.'},
      {s:'Triangle rectangle et isocèle : chaque angle aigu mesure {réponse en °}°.', a:['45'], e:'(180 − 90) ÷ 2 = 45°.'},
      {s:'Triangle ABC : BAC = 32° et ABC = 73°. BCA = {réponse en °}°.', a:['75'], e:'180 − (32 + 73) = 75°.'},
      {s:'D est sur la demi-droite [CA) (C entre A et D), avec BCA = 75°. BCD = {réponse en °}°.', a:['105'], e:'BCA et BCD sont supplémentaires : 180 − 75 = 105°.'},
      {s:'La droite (BE) est perpendiculaire à (CD) avec BCD = 105°. CBE = {réponse en °}°.', a:['15'], e:'Dans le triangle BCE rectangle en E : CBE = 180 − 90 − 75 = 15°.'},
      {s:'Un triangle a les angles Â et B̂ égaux et Ĉ = 56°. Â = {réponse en °}° (triangle isocèle en C).', a:['62'], e:'(180 − 56) ÷ 2 = 62° : deux angles égaux = triangle isocèle (en C).'},
      {s:'Triangle RST isocèle en R avec RS = RT et SRT = 70°. RST = {réponse en °}°.', a:['55'], e:'(180 − 70) ÷ 2 = 55° ; RST = STR = 55°.'},
      {s:'Triangle EFG : EF = 3 cm, FG = 4 cm, EG = 8 cm. 3 + 4 = 7 : ce triangle {existe-t-il ? oui / non}…', a:['non'], e:'7 < 8 : l’inégalité triangulaire n’est pas respectée, le triangle n’existe pas.'}
    ]}
  ]},
  colores: { lists: [
    {type:'transform', title:'Traduis en espagnol', items:[
      {q:'rouge', a:'rojo', hint:'deux syllabes, ro-'},
      {q:'bleu', a:'azul'},
      {q:'vert', a:'verde'},
      {q:'jaune', a:'amarillo', hint:'commence par ama-'},
      {q:'noir', a:'negro'},
      {q:'blanc', a:'blanco'},
      {q:'orange', a:'naranja', hint:'comme le fruit'},
      {q:'violet', a:'morado'},
      {q:'rose', a:'rosa'},
      {q:'gris', a:'gris'},
      {q:'marron', a:'marrón'}
    ]},
    {type:'transform', title:'Traduis les groupes de mots', items:[
      {q:'un chat noir', a:'un gato negro', hint:'l’adjectif se place après le nom'},
      {q:'une maison blanche', a:'una casa blanca', hint:'la couleur s’accorde au féminin'},
      {q:'une voiture rouge', a:'un coche rojo'},
      {q:'des fleurs jaunes', a:'unas flores amarillas', hint:'attention au pluriel et au féminin'}
    ]}
  ]},
  presente: { lists: [
    {type:'fill', title:'Conjugue au présent de l’indicatif', items:[
      {s:'Yo {hablar} español.', a:['hablo'], e:'-ar avec yo : -o.'},
      {s:'Tú {comer} una manzana.', a:['comes'], e:'-er avec tú : -es.'},
      {s:'Nosotros {vivir} en Madrid.', a:['vivimos'], e:'-ir avec nosotros : -imos.'},
      {s:'Ellos {estudiar} mucho.', a:['estudian'], e:'-ar avec ellos : -an.'},
      {s:'Yo {ser} alto.', a:['soy'], e:'ser est irrégulier : soy, eres, es...'},
      {s:'Nosotros {ir} al cine.', a:['vamos'], e:'ir est irrégulier : voy, vas, va, vamos...'}
    ]},
    {type:'choice', title:'Les terminaisons', items:[
      {q:'La terminaison de nosotros pour un verbe en -er :', opts:['-amos','-emos','-imos'], a:1, e:'comer : comemos.'},
      {q:'Yo avec un verbe en -ir :', opts:['vivo','vive','viva'], a:0, e:'vivir : vivo.'},
      {q:'Le présent de tener avec yo :', opts:['teno','tengo','ten'], a:1, e:'tener est irrégulier : tengo, tienes, tiene...'},
      {q:'La terminaison de ellos pour un verbe en -ar :', opts:['-an','-en','-on'], a:0, e:'hablar : hablan.'}
    ]}
  ]},
  volcanes: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'La roche en fusion située sous la surface s’appelle :', opts:['la lave','le magma','la cendre'], a:1, e:'Sous terre : magma. Sortie à la surface : lave.'},
      {q:'Un volcan effusif émet :', opts:['une lave fluide, éruptions calmes','des explosions de cendres','uniquement des gaz'], a:0, e:'Exemple : le Piton de la Fournaise (La Réunion).'},
      {q:'Un volcan explosif se caractérise par :', opts:['une lave très fluide','des cendres et des projectiles','des éruptions silencieuses'], a:1, e:'Lave visqueuse qui bouche la cheminée : explosions violentes (Mont Saint Helens).'},
      {q:'La pierre ponce flotte parce que :', opts:['elle est pleine de pores de gaz','elle est très petite','elle contient du sel'], a:0, e:'Les gaz piégés au refroidissement créent des pores : la roche est très légère.'},
      {q:'Le Vésuve est célèbre pour avoir détruit :', opts:['Pompéi en 79 après J.-C.','Paris en 1789','la Martinique en 1902'], a:0, e:'L’éruption de 79 a enseveli Pompéi et Herculanum.'},
      {q:'La structure qui relie la chambre magmatique au cratère est :', opts:['la cheminée volcanique','le dôme','la fissure'], a:0, e:'Le magma monte par la cheminée volcanique.'}
    ]},
    {type:'fill', title:'Complète avec le mot juste', items:[
      {s:'Le réservoir de magma situé en profondeur s’appelle la chambre {mot attendu}.', a:['magmatique'], e:'La chambre magmatique alimente la cheminée.'},
      {s:'L’ouverture du volcan au sommet s’appelle le {mot attendu}.', a:['cratère'], e:'Le cratère est l’ouverture du volcan au sommet.'},
      {s:'Le point de départ d’un séisme, en profondeur, s’appelle le {mot attendu}.', a:['foyer','hypocentre'], e:'Le foyer (ou hypocentre) est le point de rupture en profondeur.'},
      {s:'Le point de la surface situé à la verticale du foyer s’appelle l’{mot attendu}.', a:['epicentre','épicentre'], e:'L’épicentre est à la surface, à la verticale du foyer.'},
      {s:'L’appareil qui enregistre les ondes sismiques s’appelle le {mot attendu}.', a:['sismographe','sismometre','sismomètre','seismographe','séismographe'], e:'Le sismographe enregistre les ondes sismiques.'},
      {s:'La lithosphère est découpée en {mot attendu}.', a:['plaques'], e:'Une quinzaine de grandes plaques lithosphériques.'},
      {s:'Les continents dérivent selon la théorie d’Alfred {nom}.', a:['wegener'], e:'Alfred Wegener, et le supercontinent s’appelle la Pangée.'},
      {s:'Les plaques se déplacent de quelques {mot attendu} par an.', a:['centimetres','centimètres','cm','cms'], e:'Quelques centimètres par an, portées par la convection du manteau.'}
    ]},
    {type:'choice', title:'Séismes et tectonique', items:[
      {q:'Le point de départ d’un séisme, en profondeur, s’appelle :', opts:['l’épicentre','le foyer (hypocentre)','le cratère'], a:1, e:'Le foyer est en profondeur ; l’épicentre est à la surface au-dessus.'},
      {q:'L’appareil qui enregistre les séismes :', opts:['le sismographe','le baromètre','le voltmètre'], a:0, e:'Le sismographe (ou sismomètre) trace les ondes sismiques.'},
      {q:'La force d’un séisme se mesure en :', opts:['degrés Celsius','magnitude (échelle de Richter)','kilomètres'], a:1, e:'La magnitude mesure l’énergie libérée au foyer.'},
      {q:'La lithosphère est découpée en :', opts:['une dizaine de plaques rigides','un seul bloc fixe','des continents flottants sur l’eau'], a:0, e:'Une quinzaine de plaques qui se déplacent de quelques cm par an.'},
      {q:'À une dorsale océanique, les plaques :', opts:['se percutent','s’écartent, créant de la croûte nouvelle','restent immobiles'], a:1, e:'Écartement = création de croûte et volcanisme effusif.'},
      {q:'La subduction, c’est quand :', opts:['une plaque plonge sous une autre','deux plaques s’écartent','une plaque dérive toute seule'], a:0, e:'Au niveau des fosses, une plaque passe sous l’autre : séismes profonds et volcans explosifs.'},
      {q:'L’Himalaya s’est formé par :', opts:['éruption volcanique','collision entre la plaque indienne et l’eurasienne','érosion du désert'], a:1, e:'La collision des deux continents plisse et soulève les roches.'},
      {q:'La ceinture de feu du Pacifique est une zone :', opts:['sans aucun volcan','qui concentre la majorité des volcans actifs','recouverte de glace'], a:1, e:'Le pourtour du Pacifique aligne volcans et séismes, car ce sont des frontières de plaques.'},
      {q:'Un très grand séisme sous-marin peut déclencher :', opts:['un tsunami','un arc-en-ciel','une éclipse'], a:0, e:'Le déplacement brutal du fond marin crée une vague géante : un tsunami.'},
      {q:'Le supercontinent unique d’autrefois s’appelait :', opts:['la Pangée','l’Atlantide','l’Amazonie'], a:0, e:'La Pangée s’est fragmentée : c’est la dérive des continents de Wegener.'}
    ]}
  ]},
  geopheno: { lists: [
    {type:'choice', title:'QCM — l’activité de la Terre (30 questions)', items:[
      {q:'Un séisme est un phénomène :', opts:['violent, bref et localisé','durable et étendu','invisible et silencieux'], a:0, e:'Un séisme est violent, bref et localisé ; il se traduit par des secousses du sol.'},
      {q:'Un séisme se manifeste par :', opts:['des secousses du sol','une montée des eaux','un refroidissement brutal'], a:0, e:'Il se caractérise par des secousses du sol, avec dégâts et parfois pertes humaines.'},
      {q:'Le séisme du Myanmar (28 mars 2025) avait une magnitude de :', opts:['7,7','6,4','10'], a:0, e:'Magnitude 7,7 selon l’USGS, suivie d’une réplique de 6,4.'},
      {q:'La réplique du séisme du Myanmar avait une magnitude de :', opts:['6,4','7,7','5,0'], a:0, e:'La secousse principale a été suivie d’une réplique de magnitude 6,4.'},
      {q:'À quelle profondeur s’est produit le séisme du Myanmar ?', opts:['10 km','100 km','1 000 km'], a:0, e:'Une profondeur de seulement 10 km : séisme superficiel, donc très destructeur en surface.'},
      {q:'L’épicentre du séisme du Myanmar était situé près de :', opts:['Sagaing, près de Mandalay','Bangkok','Pékin'], a:0, e:'À 16 km au nord-ouest de Sagaing, près de Mandalay, deuxième ville du pays.'},
      {q:'Où un immeuble s’est-il totalement effondré lors du séisme du Myanmar ?', opts:['À Bangkok, en Thaïlande','À Paris','En Australie'], a:0, e:'La secousse a été ressentie jusqu’aux pays voisins : à Bangkok, un immeuble s’est effondré.'},
      {q:'L’échelle de Richter mesure :', opts:['la puissance du séisme (énergie libérée)','les dégâts causés','la profondeur du foyer'], a:0, e:'Richter mesure la puissance, c’est-à-dire l’énergie libérée par le séisme.'},
      {q:'L’échelle MSK évalue :', opts:['les dégâts et le ressenti en différents lieux','la puissance du séisme','la vitesse des ondes'], a:0, e:'L’échelle des intensités (MSK) décrit les dégâts et le ressenti en chaque lieu.'},
      {q:'Les courbes qui relient les points de même intensité s’appellent :', opts:['des isoséistes','des isobares','des isothermes'], a:0, e:'On reporte les ressentis sur une carte et on relie les points de même intensité : les isoséistes.'},
      {q:'Au degré I de l’échelle MSK :', opts:['seuls les sismographes enregistrent','les maisons s’écroulent','tout le monde ressent la secousse'], a:0, e:'Degré I : personne ne ressent rien, seuls les sismographes enregistrent.'},
      {q:'Au degré V de l’échelle MSK, le séisme est :', opts:['ressenti en plein air','destructeur pour les ponts','invisible'], a:0, e:'Degré V : la secousse est ressentie même en plein air.'},
      {q:'Au degré VIII de l’échelle MSK :', opts:['les cheminées tombent','les digues sont détruites','rien n’est ressenti'], a:0, e:'Degré VIII : les cheminées tombent. La destruction des ponts et des digues, c’est le degré X.'},
      {q:'Au degré IX de l’échelle MSK :', opts:['les maisons s’écroulent','les sismographes enregistrent seuls','la secousse est ressentie en plein air'], a:0, e:'Degré IX : les maisons s’écroulent.'},
      {q:'Au degré X de l’échelle MSK, on observe :', opts:['la destruction des ponts et des digues','la chute des cheminées','aucun dégât'], a:0, e:'Degré X : destruction des ponts et des digues.'},
      {q:'Une éruption effusive se caractérise par :', opts:['des coulées de lave fluide et de petites projections','des nuées ardentes','un dôme de lave visqueuse'], a:0, e:'Effusive : lave fluide en coulées et petites projections (bombes, scories). Exemple : Piton de la Fournaise.'},
      {q:'Une éruption explosive se caractérise par :', opts:['de grandes quantités de gaz et de cendres, des nuées ardentes','de longues coulées calmes','de la lave très fluide'], a:0, e:'Explosive : projection violente de gaz et de cendres ; la lave très visqueuse forme un dôme.'},
      {q:'Le Piton de la Fournaise (La Réunion) est un volcan :', opts:['effusif, à lave fluide','explosif, à nuées ardentes','éteint'], a:0, e:'Lave fluide de 1 100 à 1 200 °C, éruption effusive, dégâts surtout matériels (routes).'},
      {q:'Le Lewotobi Laki-Laki (Indonésie) est un volcan :', opts:['explosif, à lave visqueuse','effusif, à lave fluide','sous-marin'], a:0, e:'Lave visqueuse de 800 à 1 000 °C, éruption explosive : dégâts importants et morts.'},
      {q:'La lave du Piton de la Fournaise a une température d’environ :', opts:['1 100 à 1 200 °C','800 à 1 000 °C','100 à 200 °C'], a:0, e:'Lave fluide très chaude : 1 100 à 1 200 °C.'},
      {q:'Dans une éruption explosive, la lave très visqueuse forme :', opts:['un dôme','une longue coulée','un lac'], a:0, e:'La lave visqueuse s’accumule et forme un dôme, ce qui bouche la cheminée du volcan.'},
      {q:'Une éruption volcanique correspond à :', opts:['l’émission de lave et de gaz à la surface de la Terre','la fonte des glaciers','un glissement de terrain'], a:0, e:'Éruption = émission de lave et de gaz à la surface de la Terre.'},
      {q:'Où trouve-t-on des séismes alignés en pleine mer ?', opts:['au milieu des océans, comme l’Atlantique','uniquement au pôle Nord','nulle part'], a:0, e:'Ils s’alignent au milieu des océans, au bord des continents autour du Pacifique et au niveau des montagnes.'},
      {q:'Les volcans se trouvent souvent :', opts:['aux mêmes endroits que les séismes, notamment les îles alignées','uniquement en Europe','au hasard'], a:0, e:'En superposant les cartes, séismes et volcans se situent aux mêmes endroits.'},
      {q:'Les zones stables de la surface terrestre sont :', opts:['sans séismes ni volcans','les plus sismiques du globe','couvertes de volcans actifs'], a:0, e:'Zones stables = sans séismes ni volcans, limitées par des zones très actives.'},
      {q:'Le séisme du Myanmar a été ressenti jusqu’à :', opts:['la Thaïlande, à plus de 800 km','l’Australie','l’Amérique du Sud'], a:0, e:'Ressenti dans tout le pays et jusqu’aux pays voisins, dont Bangkok en Thaïlande.'},
      {q:'Quelle échelle utilise-t-on pour comparer la puissance de deux séismes ?', opts:['l’échelle de Richter','l’échelle MSK','le thermomètre'], a:0, e:'Richter mesure l’énergie libérée : elle permet de comparer la puissance de deux séismes.'},
      {q:'Pour établir une carte d’intensités (MSK), les scientifiques recueillent :', opts:['les ressentis des habitants','des photos de volcans','la température de la lave'], a:0, e:'Ils interrogent les habitants, reportent les valeurs et tracent les isoséistes.'},
      {q:'Un séisme de magnitude 7,7 libère une énergie comparable à :', opts:['environ 1 000 bombes atomiques','une bougie','un éclair'], a:0, e:'Le séisme du Myanmar correspondait à l’énergie d’environ 1 000 bombes atomiques.'},
      {q:'Après la secousse principale du Myanmar, le pays a :', opts:['déclaré l’état d’urgence','organisé une fête','évacué toute l’Asie'], a:0, e:'État d’urgence déclaré ; bilan provisoire : au moins 5 000 morts et plus de 11 000 blessés.'}
    ]}
  ]},
  thanksgiving: { lists: [
    {type:'transform', title:'Traduis en anglais', items:[
      {q:'une dinde', a:'a turkey', alts:['turkey']},
      {q:'une tarte à la citrouille', a:'a pumpkin pie', alts:['pumpkin pie']},
      {q:'des canneberges', a:'cranberries', alts:['des canneberges']},
      {q:'le maïs', a:'corn', alts:['maïs']},
      {q:'les Pèlerins', a:'the pilgrims', alts:['the Pilgrims','pilgrims','Pilgrims']},
      {q:'être reconnaissant', a:'to be thankful', alts:['be thankful']},
      {q:'se réunir', a:'to gather', alts:['to gather together']},
      {q:'célébrer', a:'to celebrate', alts:['celebrate']}
    ]},
    {type:'choice', title:'Question de cours', items:[
      {q:'Thanksgiving est célébré aux États-Unis :', opts:['le 4 juillet','le quatrième jeudi de novembre','le premier lundi de septembre'], a:1, e:'Toujours le quatrième jeudi de novembre.'},
      {q:'En 1621, les Pèlerins fêtent la première récolte à :', opts:['Plymouth','New York','Boston'], a:0, e:'La colonie de Plymouth, avec les Amérindiens Wampanoag.'},
      {q:'Le plat traditionnel principal est :', opts:['le poulet','la dinde','le poisson'], a:1, e:'The turkey, souvent farci avec du stuffing.'},
      {q:'Le vendredi qui suit Thanksgiving s’appelle :', opts:['Black Friday','Cyber Monday','Boxing Day'], a:0, e:'C’est la première grande journée de promotions de Noël.'}
    ]}
  ]}
}
};

// ===== Ajout : fiches et leçons du cahier de vacances 5e (académie de Lille) =====
(function(){
  var push = function(sec, items){
    Object.keys(items).forEach(function(id){
      var arr = window.DATA[sec][id] = window.DATA[sec][id] || [];
      items[id].forEach(function(x){ arr.push(x); });
    });
  };
  push('fiches', {
    relatifs5: [
      '<h2>Fiche — nombres relatifs</h2>',
      '<p>Un nombre relatif a un <b>signe</b> (+ ou −) et une <b>distance à zéro</b>. −9,4 est négatif ; +2 = 2.</p>',
      '<p>Deux nombres sont <b>opposés</b> s’ils ont des signes contraires et la même distance à zéro : 3 et −3. Leur somme vaut 0.</p>',
      '<p><b>Addition</b> : même signe → on ajoute les distances à zéro et on garde le signe ((−5) + (−2) = −7). Signes différents → on soustrait les distances à zéro et on garde le signe du plus grand (−2 + 5 = 3).</p>',
      '<p><b>Soustraction</b> : soustraire un nombre, c’est ajouter son opposé : 5 − (+13) = −8 ; −3 − (−5) = 2. Simplifications : a + (−b) = a − b ; a − (−b) = a + b.</p>'
    ],
    propor5: [
      '<h2>Fiche — proportionnalité</h2>',
      '<p>Deux grandeurs sont <b>proportionnelles</b> si on passe de l’une à l’autre en multipliant par un même nombre : le <b>coefficient de proportionnalité</b> (1 kg d’oranges = 4,50 €).</p>',
      '<p>Calculer une <b>quatrième proportionnelle</b> : coefficient, passage par l’unité (règle de trois) ou additivité. 4 min → 12 L, donc 6 min → 18 L.</p>',
      '<p><b>Pourcentages</b> : appliquer p % = multiplier par p/100 (18 % de 350 = 63). Soldes : 25 € à −15 % → 25 − 3,75 = 21,25 €.</p>',
      '<p><b>Échelle</b> = longueur sur le plan ÷ longueur réelle. Au 1/100 : 1 cm sur le plan = 100 cm en réalité.</p>',
      '<p><b>Moyenne</b> = somme des données ÷ effectif total. Une valeur extrême fait varier la moyenne.</p>'
    ],
    calcul5: [
      '<h2>Fiche — calcul et fractions</h2>',
      '<p><b>Priorités</b> : 1) parenthèses (les plus emboîtées d’abord) ; 2) multiplications et divisions ; 3) additions et soustractions de gauche à droite. 100 − [4 × (3 + 7)] = 60.</p>',
      '<p><b>Division euclidienne</b> : dividende = diviseur × quotient + reste, avec reste &lt; diviseur. 458 = 7 × 65 + 3.</p>',
      '<p><b>Multiples et diviseurs</b> : 42 est multiple de 3 (42 = 3 × 14) ; les diviseurs de 12 : 1, 2, 3, 4, 6, 12. <b>Nombres premiers</b> : 2, 3, 5, 7, 11, 13, 17, 19, 23, 29 (1 n’est pas premier).</p>',
      '<p><b>Fractions</b> : même dénominateur → on ajoute/soustrait les numérateurs (6/5 + 3/5 = 9/5). Dénominateurs multiples → on réduit au même dénominateur : 2/3 + 7/6 = 11/6 ; 5 − 1/3 = 14/3.</p>'
    ],
    triangles: [
      '<h2>Fiche — somme des angles d’un triangle</h2>',
      '<p>La somme des mesures des angles d’un triangle est égale à <b>180°</b>. Un triangle n’existe que si la somme vaut exactement 180° (27° + 122° + 32° = 181° → impossible).</p>',
      '<p><b>Triangle rectangle</b> : les deux angles aigus sont complémentaires (somme 90°). <b>Rectangle isocèle</b> : deux angles de 45°.</p>',
      '<p><b>Triangle isocèle</b> : deux angles de même mesure (ceux de la base). <b>Équilatéral</b> : trois angles de 60°.</p>',
      '<p>Trois points alignés forment un <b>angle plat</b> de 180°.</p>'
    ]
  });
  push('lessons', {
    relatifs5: [
      '<h2>1. Repérage sur une droite graduée</h2>',
      '<p>Une droite graduée a une <b>origine</b> (O), une unité de longueur et un <b>sens</b>. Chaque point est repéré par son <b>abscisse</b> : A(−2), B(3), C(−3,5). Deux points d’abscisses opposées sont symétriques par rapport à l’origine.</p>',
      '<h2>2. Additionner des relatifs</h2>',
      '<p>Même signe : (−5) + (−2) = −7. Signes différents : −2 + 5 = 3 ; 3 + (−8) = −5 (on soustrait les distances à zéro, signe du plus grand). Somme de plusieurs termes : (−75) + 25 + 50 + (−25) = −25.</p>',
      '<h2>3. Soustraire des relatifs</h2>',
      '<p>Soustraire = ajouter l’opposé : (−12) − (−2) = (−12) + 2 = −10 ; 6,5 − 13,5 = −7. Écritures simplifiées : −3 + (−4) = −3 − 4 ; 7 − (−4) = 7 + 4.</p>',
      '<h2>4. Repère orthogonal du plan</h2>',
      '<p>Deux droites graduées perpendiculaires de même origine : l’axe horizontal des <b>abscisses</b> et le vertical des <b>ordonnées</b>. Un point est repéré par un couple : A(3; 1) — abscisse 3, ordonnée 1. On note toujours (abscisse; ordonnée).</p>'
    ],
    propor5: [
      '<h2>1. Reconnaître la proportionnalité</h2>',
      '<p>On compare les quotients : 2 kg → 9 €, 3 kg → 13,50 €, 4 kg → 18 € : 9/2 = 13,5/3 = 18/4 = 4,5 → proportionnel. Âge et taille ne sont pas proportionnels (100/5 = 20 ≠ 130/10 = 13).</p>',
      '<h2>2. Quatrième proportionnelle</h2>',
      '<p>Trois méthodes : le coefficient (12 ÷ 4 = 3 L/min) ; le passage à l’unité (règle de trois) ; l’additivité (4 min + 6 min → 12 L + 18 L = 30 L en 10 min).</p>',
      '<h2>3. Pourcentages</h2>',
      '<p>Appliquer : 18 % de 350 → 350 × 18/100 = 63. Calculer un pourcentage : 6 joueurs sur 20 → 6/20 = 30/100 = 30 %. Soldes : réduction puis soustraction (25 € à −15 % → 21,25 €).</p>',
      '<h2>4. Échelles</h2>',
      '<p>Échelle = distance sur le plan ÷ distance réelle. Au 1/200 000, 65 km réels → 65 000 × 1/200 000 = 0,325 m soit 32,5 cm. Un cheveu de 0,0075 cm dessiné en 3 cm est à l’échelle 400.</p>',
      '<h2>5. Moyenne</h2>',
      '<p>Moyenne = somme ÷ effectif. (12 + 13 + 7 + 8 + 9 + 20 + 15 + 10 + 9 + 13) ÷ 10 = 11,6. Avec effectifs : (11×12 + 12×32 + 13×43 + 14×31 + 15×7) ÷ 125. Une valeur extrême (4 200 € de salaire) tire la moyenne vers le haut.</p>'
    ],
    calcul5: [
      '<h2>1. Enchaînement d’opérations</h2>',
      '<p>Priorités : parenthèses → × et ÷ → + et −, puis de gauche à droite. 12 + 7 − 7 + 3 = 15 ; 4 × 5 ÷ 10 × 2 ÷ 5 = 0,8 ; 100 − [4 × (3 + 7)] = 60. Une fraction cache des parenthèses : (7 × 3 + 4)/(2 + 8) = 2,5.</p>',
      '<h2>2. Traduire un programme de calcul</h2>',
      '<p>Choisir un nombre, ajouter 2,5, multiplier par 0,1, soustraire 1 : avec 10 → (10 + 2,5) × 0,1 − 1 = 0,25. Les parenthèses traduisent l’ordre des étapes.</p>',
      '<h2>3. Division euclidienne, multiples, diviseurs</h2>',
      '<p>458 = 7 × 65 + 3 (quotient 65, reste 3). a est multiple de b si le reste est 0. Diviseurs de 90 : 1, 2, 3, 5, 6, 9, 10, 15, 18, 30, 45, 90. Diviseurs communs à 90 et 150 : 1, 2, 3, 5, 6, 10, 15, 30 — le plus grand est 30 (PGCD) : 30 sachets de 3 pains et 5 croissants.</p>',
      '<h2>4. Nombres premiers</h2>',
      '<p>Un nombre premier a exactement deux diviseurs : 1 et lui-même. Liste jusqu’à 30 : 2, 3, 5, 7, 11, 13, 17, 19, 23, 29. 33 = 3 × 11 n’est pas premier ; le plus petit premier après 33 est 37.</p>',
      '<h2>5. Addition et soustraction de fractions</h2>',
      '<p>Même dénominateur : 6/5 + 3/5 = 9/5 ; (−13)/3 − (−10)/3 = −3/3 = −1. Simplifier : (4,5 − 8,5)/6 = −4/6 = −2/3. Dénominateurs multiples : on transforme la fraction au plus petit dénominateur : 2/3 + 7/6 = 4/6 + 7/6 = 11/6 ; 5 − 1/3 = 15/3 − 1/3 = 14/3. Problème : 2/3 + 1/6 = 5/6 mangés, il reste 1/6.</p>'
    ],
    triangles: [
      '<h2>1. Calculer un angle manquant</h2>',
      '<p>Dans BCD : B = 85° et D = 37° → C = 180 − (85 + 37) = 58°. Méthode : additionner les angles connus, soustraire de 180°.</p>',
      '<h2>2. Triangles particuliers</h2>',
      '<p>Rectangle : les deux angles aigus sont complémentaires (somme 90°). Rectangle isocèle : 45° + 45°. Isocèle : les angles de la base sont égaux. Équilatéral : 3 × 60°.</p>',
      '<h2>3. Angles et points alignés</h2>',
      '<p>Si A, C et B sont alignés, l’angle ACB est plat : 180°. On s’en sert pour calculer des angles dans des figures composées.</p>'
    ]
  });
})();
/* ===== Fiches de cours — 1 module et 1 fiche par matière ===== */
(function(){
  var D = window.DATA;
  var push = function(sec, items){
    Object.keys(items).forEach(function(id){
      var arr = D[sec][id] = D[sec][id] || [];
      items[id].forEach(function(x){ if(arr.indexOf(x) === -1) arr.push(x); });
    });
  };
  if(!D.subjects.some(function(s){ return s.id === 'francais'; })) D.subjects.push({id:'francais', name:'Français', color:'#6366f1', ready:true});
  D.subjects.forEach(function(s){ if(s.id === 'francais') s.ready = true; });
  D.modules.francais = D.modules.francais || [];
  if(!D.modules.francais.some(function(mm){ return mm.id === 'prog5francais'; })) D.modules.francais.push({id:'prog5francais', title:'La phrase complexe', desc:'Grammaire : La phrase complexe — coordination et subordination', ic:'F', color:'#6366f1'});
  if(!D.subjects.some(function(s){ return s.id === 'maths'; })) D.subjects.push({id:'maths', name:'Mathématiques', color:'#f59e0b', ready:true});
  D.subjects.forEach(function(s){ if(s.id === 'maths') s.ready = true; });
  D.modules.maths = D.modules.maths || [];
  if(!D.modules.maths.some(function(mm){ return mm.id === 'prog5maths'; })) D.modules.maths.push({id:'prog5maths', title:'Nombres relatifs', desc:'Nombres relatifs — Addition, soustraction, multiplication', ic:'M', color:'#f59e0b'});
  if(!D.subjects.some(function(s){ return s.id === 'histgeo'; })) D.subjects.push({id:'histgeo', name:'Histoire-Géographie', color:'#0ea5e9', ready:true});
  D.subjects.forEach(function(s){ if(s.id === 'histgeo') s.ready = true; });
  D.modules.histgeo = D.modules.histgeo || [];
  if(!D.modules.histgeo.some(function(mm){ return mm.id === 'prog5histgeo'; })) D.modules.histgeo.push({id:'prog5histgeo', title:'Le Moyen Âge', desc:'Histoire : Le Moyen Âge — Christianisme et féodalité', ic:'H', color:'#0ea5e9'});
  if(!D.subjects.some(function(s){ return s.id === 'anglais'; })) D.subjects.push({id:'anglais', name:'Anglais', color:'#10b981', ready:true});
  D.subjects.forEach(function(s){ if(s.id === 'anglais') s.ready = true; });
  D.modules.anglais = D.modules.anglais || [];
  if(!D.modules.anglais.some(function(mm){ return mm.id === 'prog5anglais'; })) D.modules.anglais.push({id:'prog5anglais', title:'Prétérit simple', desc:'Grammaire : Prétérit simple — Réguliers et irréguliers', ic:'A', color:'#10b981'});
  if(!D.subjects.some(function(s){ return s.id === 'svt'; })) D.subjects.push({id:'svt', name:'SVT', color:'#84cc16', ready:true});
  D.subjects.forEach(function(s){ if(s.id === 'svt') s.ready = true; });
  D.modules.svt = D.modules.svt || [];
  if(!D.modules.svt.some(function(mm){ return mm.id === 'prog5svt'; })) D.modules.svt.push({id:'prog5svt', title:'Tectonique des plaques', desc:'Tectonique des plaques', ic:'S', color:'#84cc16'});
  if(!D.subjects.some(function(s){ return s.id === 'phychim'; })) D.subjects.push({id:'phychim', name:'Physique-Chimie', color:'#a855f7', ready:true});
  D.subjects.forEach(function(s){ if(s.id === 'phychim') s.ready = true; });
  D.modules.phychim = D.modules.phychim || [];
  if(!D.modules.phychim.some(function(mm){ return mm.id === 'prog5phychim'; })) D.modules.phychim.push({id:'prog5phychim', title:'La matière', desc:'La matière — États et changements d’état', ic:'P', color:'#a855f7'});
  if(!D.modules.phychim.some(function(mm){ return mm.id === 'prog5phychim2'; })) D.modules.phychim.push({id:'prog5phychim2', title:'L’eau et les solutions', desc:'Chapitre 4 — Test de l’eau, dissolution, conservation de la masse, gaz des boissons', ic:'E', color:'#a855f7'});
  if(!D.subjects.some(function(s){ return s.id === 'emc'; })) D.subjects.push({id:'emc', name:'EMC', color:'#ec4899', ready:true});
  D.subjects.forEach(function(s){ if(s.id === 'emc') s.ready = true; });
  D.modules.emc = D.modules.emc || [];
  if(!D.modules.emc.some(function(mm){ return mm.id === 'prog5emc'; })) D.modules.emc.push({id:'prog5emc', title:'Égalité et discriminations', desc:'Égalité et discriminations', ic:'E', color:'#ec4899'});
  if(!D.subjects.some(function(s){ return s.id === 'espagnol'; })) D.subjects.push({id:'espagnol', name:'Espagnol', color:'#ef4444', ready:true});
  D.subjects.forEach(function(s){ if(s.id === 'espagnol') s.ready = true; });
  D.modules.espagnol = D.modules.espagnol || [];
  if(!D.modules.espagnol.some(function(mm){ return mm.id === 'prog5espagnol'; })) D.modules.espagnol.push({id:'prog5espagnol', title:'Présent de l’indicatif', desc:'Présent de l’indicatif — verbes réguliers', ic:'E', color:'#ef4444'});
  if(!D.modules.espagnol.some(function(mm){ return mm.id === 'prog5espagnol2'; })) D.modules.espagnol.push({id:'prog5espagnol2', title:'El Día de los Muertos', desc:'La fête des morts au Mexique — tradición, altar, Catrines y Catrinas, verbes llevar / vestir / pintarse', ic:'M', color:'#ef4444'});
  if(!D.subjects.some(function(s){ return s.id === 'techno'; })) D.subjects.push({id:'techno', name:'Technologie', color:'#64748b', ready:true});
  D.subjects.forEach(function(s){ if(s.id === 'techno') s.ready = true; });
  D.modules.techno = D.modules.techno || [];
  if(!D.modules.techno.some(function(mm){ return mm.id === 'prog5techno'; })) D.modules.techno.push({id:'prog5techno', title:'Objets techniques', desc:'Objets techniques — besoin, fonction, évolution', ic:'T', color:'#64748b'});
  push('fiches', {
    prog5francais: ['<h2>Fiche — Grammaire : La phrase complexe — coordination et subordination</h2>', '<p>Proposition principale et propositions subordonnées. Subordination relative : qui, que, dont, où — fonctions (épithète, attribut).</p>', '<p>Subordination conjonctive complétive (que + subjonctif ou indicatif). Coordination : conjonctions de coordination (mais, ou, et, donc, or, ni, car).</p>', '<p>Juxtaposition. Analyse syntaxique de phrases complexes.</p>'],
    prog5maths: ['<h2>Fiche — Nombres relatifs — Addition, soustraction, multiplication</h2>', '<p>Nombres relatifs : opposé, valeur absolue, repérage sur une droite graduée, comparaison. Addition et soustraction de relatifs, rôle des parenthèses.</p>', '<p>Problèmes en contexte (température, altitude, solde).</p>'],
    prog5histgeo: ['<h2>Fiche — Histoire : Le Moyen Âge — Christianisme et féodalité</h2>', '<p>Chute de l’Empire romain d’Occident (476). Église : pape, cathédrale, croisades, clergé séculier/régulier.</p>', '<p>Féodalité : seigneur, vassal, serf, château fort. Charlemagne et l’Empire carolingien.</p>'],
    prog5anglais: ['<h2>Fiche — Grammaire : Prétérit simple — Réguliers et irréguliers</h2>', '<p>Formation régulière : V + -ed. Doublement de la consonne finale.</p>', '<p>Irréguliers fréquents (go/went, see/saw, have/had, do/did, come/came). Questions (did + base) et négations (didn’t).</p>', '<p>Marqueurs : yesterday, last week, ago.</p>'],
    prog5svt: ['<h2>Fiche — Tectonique des plaques</h2>', '<p>Plaques lithosphériques : mouvement (5-10 cm/an). Dorsales (expansion océanique), fosses de subduction, zones de collision.</p>', '<p>Preuve : fossiles, mesures GPS, symétrie magnétique. Formation des chaînes de montagnes (Alpes, Himalayas).</p>'],
    prog5phychim: ['<h2>Chapitre 3 — États et changements d’état</h2>', '<p><b>Les trois états</b> : solide, liquide, gazeux. Les six changements d’état : <b>fusion</b> (solide → liquide), <b>solidification</b> (liquide → solide), <b>vaporisation</b> (liquide → gaz), <b>liquéfaction</b> (gaz → liquide), <b>sublimation</b> (solide → gaz), <b>condensation</b> (gaz → solide). La masse se conserve toujours ; seul l’état change.</p>', '<p><b>Prévoir l’état d’une substance</b> : on compare la température T à sa température de <b>fusion</b> (Tf) et de <b>vaporisation</b> (Tv). Si T &lt; Tf : solide. Si Tf &lt; T &lt; Tv : liquide. Si T &gt; Tv : gazeux.</p>', '<p><b>Exemples</b> : l’eau pure fond à <b>0 °C</b> et bout à <b>100 °C</b> (pression normale) : à −20 °C elle est solide (glace), à 25 °C liquide, à 120 °C gazeuse. L’éthanol fond à <b>−114 °C</b> et bout à <b>78 °C</b> : à 25 °C il est liquide, à 90 °C gazeux. Le fer fond à 1538 °C : à 25 °C il est solide.</p>', '<p><b>Le palier de température</b> : pendant le changement d’état d’une substance <b>pure</b>, la température ne varie pas même si on continue de chauffer : l’énergie reçue sert à désorganiser (ou réorganiser) les particules, pas à les agiter davantage. Sur le graphique T en fonction du temps, le palier est un segment <b>horizontal</b> : c’est la signature du changement d’état, il dure tant que tout l’échantillon n’a pas changé d’état.</p>', '<p><b>Pourquoi parfois pas de palier ?</b> Si la substance n’est pas pure (mélange, impuretés) ou si le chauffage n’est pas régulier, la température monte de façon continue, sans palier net : un mélange change d’état sur une plage de températures.</p>', '<p><b>Décrire un graphique (méthode du cours)</b> : 1) donner le <b>titre</b> ; 2) nommer les axes avec leurs <b>grandeurs et unités</b> (ex. température en °C, temps en min) ; 3) repérer <b>origine et échelle</b> ; 4) décrire chaque phase : montée, descente, <b>palier horizontal</b> ; 5) lire les valeurs remarquables : pour l’eau pure, palier à 0 °C (fusion) ou 100 °C (vaporisation).</p>', '<p><b>Espèce chimique</b> : une substance formée de <b>molécules identiques</b>, définie par ses <b>températures de changement d’état</b>. Exemples : eau (fusion <b>0 °C</b>, vaporisation <b>100 °C</b>), huile de tournesol (<b>−17 °C</b> / <b>232 °C</b>), éthanol (<b>−117 °C</b> / <b>78 °C</b>), fer (<b>1535 °C</b> / <b>2750 °C</b>), dioxygène (<b>−219 °C</b> / <b>−183 °C</b>).</p>', '<p><b>Applications</b> : à 20 °C, l’eau, l’huile et l’éthanol sont liquides, le fer est solide, le dioxygène gazeux. Au congélateur (−17 °C) : l’eau est solide (glace), l’huile est à sa température de fusion (solide + liquide), l’éthanol reste liquide, le dioxygène reste gazeux. Au four (200 °C) : eau et éthanol gazeux, huile liquide (200 &lt; 232), fer solide.</p>', '<p><b>Mélange vs corps pur</b> : le <b>sel abaisse la température de fusion de l’eau</b>, l’eau salée reste liquide en dessous de 0 °C (d’où le salage des routes en hiver). Le <b>palier de température n’existe que pour un corps pur</b> : un mélange change d’état sans palier net, la température monte de façon continue.</p>', '<div class="tip"><b>Piège du contrôle</b> : à 100 °C l’eau peut être liquide, gazeuse, ou les deux à la fois : pendant le palier, les deux états coexistent. Un segment horizontal n’est pas une « pause » du chauffage, c’est le changement d’état lui-même.</div>'],
    prog5phychim2: ['<h2>Chapitre 4 — L’eau et les solutions</h2>', '<p><b>Test d’identification de l’eau</b> : le <b>sulfate de cuivre anhydre</b> est <b>blanc</b>. Au contact de l’eau, il devient <b>bleu</b> : le test prouve la <b>présence</b> d’eau. S’il reste blanc, la substance ne contient pas d’eau.</p>', '<p><b>Définitions</b> : <b>dissoudre</b> = mélanger un soluté dans un solvant jusqu’à obtenir un mélange homogène (le soluté devient invisible mais reste présent). <b>Solvant</b> = le liquide qui dissout (souvent l’eau). <b>Soluté</b> = la substance dissoute (sel, sucre…). <b>Solution</b> = solvant + soluté, mélange homogène : on ne distingue plus ses constituants à l’œil nu.</p>', '<p><b>Conservation de la masse</b> : lors d’une dissolution, la masse se conserve : <b>masse de la solution = masse du solvant + masse du soluté</b>. Exemple : 150 g d’eau + 10 g de sel → 160 g de solution saline. Calcul inverse : une solution de 260 g contenant 15 g de sucre a été faite avec 245 g d’eau.</p>', '<p><b>Extraire le gaz d’une boisson pétillante</b> : le gaz dissous est le <b>dioxyde de carbone (CO₂)</b>. Protocole : boisson dans un flacon fermé par un bouchon hermétique traversé d’un tube coudé, relié à un flacon <b>retourné plein d’eau</b> au-dessus d’un cristallisoir : le gaz s’échappe, se collecte par <b>déplacement d’eau</b> et repousse l’eau du flacon retourné. On accélère l’extraction en <b>agitant</b> ou en <b>chauffant</b> légèrement : le CO₂, moins soluble à chaud, part en bulles. <b>Test du CO₂</b> : l’eau de chaux devient <b>trouble</b>.</p>', '<p><b>Solution aqueuse</b> : une solution dont le <b>solvant est l’eau</b>. Exemple : café sucré → soluté = sucre, solvant = eau du café, solution = café sucré.</p>', '<p><b>Saturation</b> : on ne peut pas dissoudre une quantité <b>illimitée</b> de soluté. Quand le solvant ne peut plus tout dissoudre, la solution est <b>saturée</b> : l’excès de soluté reste au fond du tube (on voit les grains). Agiter ou chauffer légèrement aide à dissoudre davantage.</p>', '<p><b>Tests d’identification à connaître</b> : <b>eau</b> → le sulfate de cuivre anhydre blanc devient <b>bleu</b> ; <b>dioxygène</b> → une bûchette incandescente <b>se rallume</b> ; <b>dioxyde de carbone</b> → l’eau de chaux devient <b>trouble</b>.</p>', '<p><b>Collecte du gaz par déplacement d’eau (schéma du cours)</b> : erlenmeyer fermé par un <b>bouchon percé</b> + <b>tube souple</b> plongeant dans une <b>cuve d’eau</b> sous un <b>tube à essai plein d’eau retourné</b>. On agite la boisson : le gaz monte en bulles, s’accumule en haut du tube à essai et repousse l’eau. Ce gaz trouble l’eau de chaux → c’est du <b>dioxyde de carbone (CO₂)</b>.</p>', '<div class="tip"><b>Schéma à savoir refaire</b> : bouchon hermétique, tube descendant dans la boisson puis remontant vers le flacon retourné plein d’eau, bulles qui montent et chassent l’eau. Chaque bulle emporte une portion du gaz dissous : le volume recueilli mesure le gaz extrait.</div>'],
    prog5emc: ['<h2>Fiche — Égalité et discriminations</h2>', '<p>EMC 5e : égalité en droits, égalité femmes-hommes et parité, discriminations, racisme et antisémitisme, harcèlement scolaire, Défenseur des droits, inclusion.</p>'],
    prog5espagnol: ['<h2>Fiche — Présent de l’indicatif — verbes réguliers</h2>', '<p>Espagnol 5e : présent des verbes réguliers en -ar, -er, -ir, terminaisons, pronoms sujets, vouvoiement avec usted et ustedes.</p>'],
    prog5espagnol2: ['<h2>El Día de los Muertos</h2>', '<p><b>Los hechos</b> : se celebra el <b>1 y el 2 de noviembre</b> en México. Es una tradición <b>precolombina</b> : los mexicanos creen en la existencia del espíritu después de la muerte. <b>No es una fiesta triste, sino alegre</b>.</p>', '<p><b>¿Qué hacen los mexicanos?</b> <b>decoran</b> las tumbas con flores, globos, guirnaldas, fotos, velas y bebidas ; <b>se maquillan</b> y <b>se disfrazan</b> de esqueleto ; <b>tocan</b> música, <b>cantan</b> y <b>bailan</b>.</p>', '<p><b>El altar</b> : el <b>copal</b> (encens), el <b>papel picado</b> (papier découpé), la <b>vela</b> (bougie), la <b>flor de muerto</b> o cempasúchil (œillet d’Inde), la <b>calavera de azúcar</b> (crâne en sucre), la <b>ofrenda</b> (offrande : comida, fotos, bebidas).</p>', '<p><b>Los Catrines y las Catrinas</b> : La Catrina es el personaje femenino emblemático. El Catrín lleva un <b>traje formal</b> oscuro : pantalón, <b>camisa blanca</b>, chaqueta, <b>sombrero</b> y <b>bastón</b>. La Catrina lleva un <b>vestido largo y vistoso</b>, sombrero, <b>guantes largos</b> y <b>joyería</b>. <b>Ambos</b> se <b>pintan el rostro</b> imitando una calavera.</p>', '<p><b>Gramática</b> : <b>llevar</b> → lleva, llevan (porter) ; <b>lucir</b> → luce, lucen (arborer) ; <b>vestir</b> (e→i) → <b>visten</b> trajes formales ; <b>pintarse</b> → se pintan el rostro. Phrases : « La Catrina lleva... », « Ambos llevan sombrero », « Los dos se disfrazan de esqueleto ».</p>', '<div class="tip"><b>Piège</b> : Día de los Muertos ≠ Halloween. Es una fiesta mexicana, alegre, para recordar a los difuntos : no se dice « la fiesta de los muertos es triste ».</div>'],
    prog5techno: ['<h2>Fiche — Objets techniques — besoin, fonction, évolution</h2>', '<p>Technologie 5e : objet et système technique, besoin, fonction d’usage, principe technique, familles et lignées, invention et innovation, critères de choix, indice de réparabilité.</p>']
  });
  push('lessons', {
    prog5francais: ['<h2>Fiche — Grammaire : La phrase complexe — coordination et subordination</h2>', '<p>Proposition principale et propositions subordonnées. Subordination relative : qui, que, dont, où — fonctions (épithète, attribut).</p>', '<p>Subordination conjonctive complétive (que + subjonctif ou indicatif). Coordination : conjonctions de coordination (mais, ou, et, donc, or, ni, car).</p>', '<p>Juxtaposition. Analyse syntaxique de phrases complexes.</p>'],
    prog5maths: ['<h2>Fiche — Nombres relatifs — Addition, soustraction, multiplication</h2>', '<p>Nombres relatifs : opposé, valeur absolue, repérage sur une droite graduée, comparaison. Addition et soustraction de relatifs, rôle des parenthèses.</p>', '<p>Problèmes en contexte (température, altitude, solde).</p>'],
    prog5histgeo: ['<h2>Fiche — Histoire : Le Moyen Âge — Christianisme et féodalité</h2>', '<p>Chute de l’Empire romain d’Occident (476). Église : pape, cathédrale, croisades, clergé séculier/régulier.</p>', '<p>Féodalité : seigneur, vassal, serf, château fort. Charlemagne et l’Empire carolingien.</p>'],
    prog5anglais: ['<h2>Fiche — Grammaire : Prétérit simple — Réguliers et irréguliers</h2>', '<p>Formation régulière : V + -ed. Doublement de la consonne finale.</p>', '<p>Irréguliers fréquents (go/went, see/saw, have/had, do/did, come/came). Questions (did + base) et négations (didn’t).</p>', '<p>Marqueurs : yesterday, last week, ago.</p>'],
    prog5svt: ['<h2>Fiche — Tectonique des plaques</h2>', '<p>Plaques lithosphériques : mouvement (5-10 cm/an). Dorsales (expansion océanique), fosses de subduction, zones de collision.</p>', '<p>Preuve : fossiles, mesures GPS, symétrie magnétique. Formation des chaînes de montagnes (Alpes, Himalayas).</p>'],
    prog5phychim: ['<h2>Chapitre 3 — États et changements d’état</h2>', '<p><b>Les trois états</b> : solide, liquide, gazeux. Les six changements d’état : <b>fusion</b> (solide → liquide), <b>solidification</b> (liquide → solide), <b>vaporisation</b> (liquide → gaz), <b>liquéfaction</b> (gaz → liquide), <b>sublimation</b> (solide → gaz), <b>condensation</b> (gaz → solide). La masse se conserve toujours ; seul l’état change.</p>', '<p><b>Prévoir l’état d’une substance</b> : on compare la température T à sa température de <b>fusion</b> (Tf) et de <b>vaporisation</b> (Tv). Si T &lt; Tf : solide. Si Tf &lt; T &lt; Tv : liquide. Si T &gt; Tv : gazeux.</p>', '<p><b>Exemples</b> : l’eau pure fond à <b>0 °C</b> et bout à <b>100 °C</b> (pression normale) : à −20 °C elle est solide (glace), à 25 °C liquide, à 120 °C gazeuse. L’éthanol fond à <b>−114 °C</b> et bout à <b>78 °C</b> : à 25 °C il est liquide, à 90 °C gazeux. Le fer fond à 1538 °C : à 25 °C il est solide.</p>', '<p><b>Le palier de température</b> : pendant le changement d’état d’une substance <b>pure</b>, la température ne varie pas même si on continue de chauffer : l’énergie reçue sert à désorganiser (ou réorganiser) les particules, pas à les agiter davantage. Sur le graphique T en fonction du temps, le palier est un segment <b>horizontal</b> : c’est la signature du changement d’état, il dure tant que tout l’échantillon n’a pas changé d’état.</p>', '<p><b>Pourquoi parfois pas de palier ?</b> Si la substance n’est pas pure (mélange, impuretés) ou si le chauffage n’est pas régulier, la température monte de façon continue, sans palier net : un mélange change d’état sur une plage de températures.</p>', '<p><b>Décrire un graphique (méthode du cours)</b> : 1) donner le <b>titre</b> ; 2) nommer les axes avec leurs <b>grandeurs et unités</b> (ex. température en °C, temps en min) ; 3) repérer <b>origine et échelle</b> ; 4) décrire chaque phase : montée, descente, <b>palier horizontal</b> ; 5) lire les valeurs remarquables : pour l’eau pure, palier à 0 °C (fusion) ou 100 °C (vaporisation).</p>', '<p><b>Espèce chimique</b> : une substance formée de <b>molécules identiques</b>, définie par ses <b>températures de changement d’état</b>. Exemples : eau (fusion <b>0 °C</b>, vaporisation <b>100 °C</b>), huile de tournesol (<b>−17 °C</b> / <b>232 °C</b>), éthanol (<b>−117 °C</b> / <b>78 °C</b>), fer (<b>1535 °C</b> / <b>2750 °C</b>), dioxygène (<b>−219 °C</b> / <b>−183 °C</b>).</p>', '<p><b>Applications</b> : à 20 °C, l’eau, l’huile et l’éthanol sont liquides, le fer est solide, le dioxygène gazeux. Au congélateur (−17 °C) : l’eau est solide (glace), l’huile est à sa température de fusion (solide + liquide), l’éthanol reste liquide, le dioxygène reste gazeux. Au four (200 °C) : eau et éthanol gazeux, huile liquide (200 &lt; 232), fer solide.</p>', '<p><b>Mélange vs corps pur</b> : le <b>sel abaisse la température de fusion de l’eau</b>, l’eau salée reste liquide en dessous de 0 °C (d’où le salage des routes en hiver). Le <b>palier de température n’existe que pour un corps pur</b> : un mélange change d’état sans palier net, la température monte de façon continue.</p>', '<div class="tip"><b>Piège du contrôle</b> : à 100 °C l’eau peut être liquide, gazeuse, ou les deux à la fois : pendant le palier, les deux états coexistent. Un segment horizontal n’est pas une « pause » du chauffage, c’est le changement d’état lui-même.</div>'],
    prog5phychim2: ['<h2>Chapitre 4 — L’eau et les solutions</h2>', '<p><b>Test d’identification de l’eau</b> : le <b>sulfate de cuivre anhydre</b> est <b>blanc</b>. Au contact de l’eau, il devient <b>bleu</b> : le test prouve la <b>présence</b> d’eau. S’il reste blanc, la substance ne contient pas d’eau.</p>', '<p><b>Définitions</b> : <b>dissoudre</b> = mélanger un soluté dans un solvant jusqu’à obtenir un mélange homogène (le soluté devient invisible mais reste présent). <b>Solvant</b> = le liquide qui dissout (souvent l’eau). <b>Soluté</b> = la substance dissoute (sel, sucre…). <b>Solution</b> = solvant + soluté, mélange homogène : on ne distingue plus ses constituants à l’œil nu.</p>', '<p><b>Conservation de la masse</b> : lors d’une dissolution, la masse se conserve : <b>masse de la solution = masse du solvant + masse du soluté</b>. Exemple : 150 g d’eau + 10 g de sel → 160 g de solution saline. Calcul inverse : une solution de 260 g contenant 15 g de sucre a été faite avec 245 g d’eau.</p>', '<p><b>Extraire le gaz d’une boisson pétillante</b> : le gaz dissous est le <b>dioxyde de carbone (CO₂)</b>. Protocole : boisson dans un flacon fermé par un bouchon hermétique traversé d’un tube coudé, relié à un flacon <b>retourné plein d’eau</b> au-dessus d’un cristallisoir : le gaz s’échappe, se collecte par <b>déplacement d’eau</b> et repousse l’eau du flacon retourné. On accélère l’extraction en <b>agitant</b> ou en <b>chauffant</b> légèrement : le CO₂, moins soluble à chaud, part en bulles. <b>Test du CO₂</b> : l’eau de chaux devient <b>trouble</b>.</p>', '<p><b>Solution aqueuse</b> : une solution dont le <b>solvant est l’eau</b>. Exemple : café sucré → soluté = sucre, solvant = eau du café, solution = café sucré.</p>', '<p><b>Saturation</b> : on ne peut pas dissoudre une quantité <b>illimitée</b> de soluté. Quand le solvant ne peut plus tout dissoudre, la solution est <b>saturée</b> : l’excès de soluté reste au fond du tube (on voit les grains). Agiter ou chauffer légèrement aide à dissoudre davantage.</p>', '<p><b>Tests d’identification à connaître</b> : <b>eau</b> → le sulfate de cuivre anhydre blanc devient <b>bleu</b> ; <b>dioxygène</b> → une bûchette incandescente <b>se rallume</b> ; <b>dioxyde de carbone</b> → l’eau de chaux devient <b>trouble</b>.</p>', '<p><b>Collecte du gaz par déplacement d’eau (schéma du cours)</b> : erlenmeyer fermé par un <b>bouchon percé</b> + <b>tube souple</b> plongeant dans une <b>cuve d’eau</b> sous un <b>tube à essai plein d’eau retourné</b>. On agite la boisson : le gaz monte en bulles, s’accumule en haut du tube à essai et repousse l’eau. Ce gaz trouble l’eau de chaux → c’est du <b>dioxyde de carbone (CO₂)</b>.</p>', '<div class="tip"><b>Schéma à savoir refaire</b> : bouchon hermétique, tube descendant dans la boisson puis remontant vers le flacon retourné plein d’eau, bulles qui montent et chassent l’eau. Chaque bulle emporte une portion du gaz dissous : le volume recueilli mesure le gaz extrait.</div>'],
    prog5emc: ['<h2>Fiche — Égalité et discriminations</h2>', '<p>EMC 5e : égalité en droits, égalité femmes-hommes et parité, discriminations, racisme et antisémitisme, harcèlement scolaire, Défenseur des droits, inclusion.</p>'],
    prog5espagnol: ['<h2>Fiche — Présent de l’indicatif — verbes réguliers</h2>', '<p>Espagnol 5e : présent des verbes réguliers en -ar, -er, -ir, terminaisons, pronoms sujets, vouvoiement avec usted et ustedes.</p>'],
    prog5espagnol2: ['<h2>El Día de los Muertos</h2>', '<p><b>Los hechos</b> : se celebra el <b>1 y el 2 de noviembre</b> en México. Es una tradición <b>precolombina</b> : los mexicanos creen en la existencia del espíritu después de la muerte. <b>No es una fiesta triste, sino alegre</b>.</p>', '<p><b>¿Qué hacen los mexicanos?</b> <b>decoran</b> las tumbas con flores, globos, guirnaldas, fotos, velas y bebidas ; <b>se maquillan</b> y <b>se disfrazan</b> de esqueleto ; <b>tocan</b> música, <b>cantan</b> y <b>bailan</b>.</p>', '<p><b>El altar</b> : el <b>copal</b> (encens), el <b>papel picado</b> (papier découpé), la <b>vela</b> (bougie), la <b>flor de muerto</b> o cempasúchil (œillet d’Inde), la <b>calavera de azúcar</b> (crâne en sucre), la <b>ofrenda</b> (offrande : comida, fotos, bebidas).</p>', '<p><b>Los Catrines y las Catrinas</b> : La Catrina es el personaje femenino emblemático. El Catrín lleva un <b>traje formal</b> oscuro : pantalón, <b>camisa blanca</b>, chaqueta, <b>sombrero</b> y <b>bastón</b>. La Catrina lleva un <b>vestido largo y vistoso</b>, sombrero, <b>guantes largos</b> y <b>joyería</b>. <b>Ambos</b> se <b>pintan el rostro</b> imitando una calavera.</p>', '<p><b>Gramática</b> : <b>llevar</b> → lleva, llevan (porter) ; <b>lucir</b> → luce, lucen (arborer) ; <b>vestir</b> (e→i) → <b>visten</b> trajes formales ; <b>pintarse</b> → se pintan el rostro. Phrases : « La Catrina lleva... », « Ambos llevan sombrero », « Los dos se disfrazan de esqueleto ».</p>', '<div class="tip"><b>Piège</b> : Día de los Muertos ≠ Halloween. Es una fiesta mexicana, alegre, para recordar a los difuntos : no se dice « la fiesta de los muertos es triste ».</div>'],
    prog5techno: ['<h2>Fiche — Objets techniques — besoin, fonction, évolution</h2>', '<p>Technologie 5e : objet et système technique, besoin, fonction d’usage, principe technique, familles et lignées, invention et innovation, critères de choix, indice de réparabilité.</p>']
  });
})();

/* ===== Exercices — 5 QCM + 5 champs à trous par fiche ===== */
(function(){
  var D = window.DATA;
  D.generic = D.generic || {};
  var add = function(items){ Object.keys(items).forEach(function(id){ if(!D.generic[id]) D.generic[id] = items[id]; }); };
  add(
{
  "prog5maths": {
    "lists": [
      {
        "type": "choice",
        "title": "Question de cours",
        "items": [
          {
            "q": "L'opposé de +7 est :",
            "opts": [
              "-7",
              "7",
              "1/7"
            ],
            "a": 0,
            "e": "Même distance à zéro, signe contraire."
          },
          {
            "q": "(+3) + (-8) = ?",
            "opts": [
              "-5",
              "+5",
              "-11"
            ],
            "a": 0,
            "e": "Le plus fort l'emporte : 8 - 3 = 5, signe -."
          },
          {
            "q": "(-4) + (-6) = ?",
            "opts": [
              "-10",
              "+10",
              "-2"
            ],
            "a": 0,
            "e": "Deux négatifs : on ajoute les distances."
          },
          {
            "q": "(-5) - (-3) = ?",
            "opts": [
              "-2",
              "-8",
              "+2"
            ],
            "a": 0,
            "e": "Soustraire, c'est additionner l'opposé : -5 + 3."
          },
          {
            "q": "La température passe de 2 °C à -3 °C : elle a :",
            "opts": [
              "baissé de 5 °C",
              "baissé de 3 °C",
              "monté de 5 °C"
            ],
            "a": 0,
            "e": "2 - (-3) = 5 degrés d'écart."
          }
        ]
      },
      {
        "type": "fill",
        "title": "À retenir",
        "items": [
          {
            "s": "L'{} de +7 est -7.",
            "a": [
              "opposé",
              "oppose"
            ],
            "e": "Même valeur absolue."
          },
          {
            "s": "(+3) + (-8) = {}.",
            "a": [
              "-5"
            ],
            "e": "Différence 8 - 3, signe du plus fort."
          },
          {
            "s": "Soustraire un nombre, c'est ajouter son {} : (-5) - (-3) = -5 + 3.",
            "a": [
              "opposé",
              "oppose"
            ],
            "e": "Règle de la soustraction."
          },
          {
            "s": "La {} absolue de -9 est 9.",
            "a": [
              "valeur"
            ],
            "e": "Distance à zéro."
          },
          {
            "s": "Un solde de -15 € signifie une {} de 15 €.",
            "a": [
              "dette"
            ],
            "e": "Le compte est négatif."
          }
        ]
      }
    ]
  },
  "prog5francais": {
    "lists": [
      {
        "type": "choice",
        "title": "Question de cours",
        "items": [
          {
            "q": "« Le livre que je lis » : « que » introduit une subordonnée :",
            "opts": [
              "relative",
              "complétive",
              "circonstancielle"
            ],
            "a": 0,
            "e": "Elle complète « livre » (antécédent)."
          },
          {
            "q": "« Je crois que tu as raison » : « que » introduit :",
            "opts": [
              "une complétive",
              "une relative",
              "une question"
            ],
            "a": 0,
            "e": "Complète le verbe « crois »."
          },
          {
            "q": "Mais, ou, et, donc, or, ni, car sont :",
            "opts": [
              "des conjonctions de coordination",
              "des pronoms relatifs",
              "des adverbes"
            ],
            "a": 0,
            "e": "Elles relient des mots de même nature."
          },
          {
            "q": "« Il pleut, donc je reste » : phrase",
            "opts": [
              "complexe par coordination",
              "simple",
              "complexe par juxtaposition"
            ],
            "a": 0,
            "e": "Deux propositions reliées par « donc »."
          },
          {
            "q": "« qui », « que », « dont », « où » sont :",
            "opts": [
              "des pronoms relatifs",
              "des conjonctions",
              "des déterminants"
            ],
            "a": 0,
            "e": "Ils introduisent des relatives."
          }
        ]
      },
      {
        "type": "fill",
        "title": "À retenir",
        "items": [
          {
            "s": "Une phrase {} contient plusieurs propositions.",
            "a": [
              "complexe"
            ],
            "e": "Au moins deux verbes conjugués."
          },
          {
            "s": "Les conjonctions de coordination : mais, {}, et, donc, or, ni, car.",
            "a": [
              "ou"
            ],
            "e": "Mnemonic « Mais où est donc Ornicar »."
          },
          {
            "s": "« Je pense {} tu as raison » : complétive avec « que ».",
            "a": [
              "que"
            ],
            "e": "Après les verbes d'opinion."
          },
          {
            "s": "« dont » remplace un complément introduit par « {} ».",
            "a": [
              "de"
            ],
            "e": "Le livre dont je parle = je parle du livre."
          },
          {
            "s": "Deux phrases simply séparées par une virgule sont {}.",
            "a": [
              "juxtaposées",
              "juxtaposees"
            ],
            "e": "Sans mot de liaison."
          }
        ]
      }
    ]
  },
  "prog5anglais": {
    "lists": [
      {
        "type": "choice",
        "title": "Question de cours",
        "items": [
          {
            "q": "Le prétérit de « go » est :",
            "opts": [
              "went",
              "goed",
              "gone"
            ],
            "a": 0,
            "e": "Verbe irrégulier."
          },
          {
            "q": "La forme régulière du prétérit se termine par :",
            "opts": [
              "-ed",
              "-ing",
              "-s"
            ],
            "a": 0,
            "e": "I played."
          },
          {
            "q": "La question au prétérit utilise :",
            "opts": [
              "Did + base verbale",
              "Do + base verbale",
              "Will + base verbale"
            ],
            "a": 0,
            "e": "Did you go ?"
          },
          {
            "q": "La négation : « I ___ go ».",
            "opts": [
              "didn't",
              "don't",
              "not"
            ],
            "a": 0,
            "e": "I didn't go."
          },
          {
            "q": "« last week » signifie :",
            "opts": [
              "la semaine dernière",
              "la semaine prochaine",
              "cette semaine"
            ],
            "a": 0,
            "e": "Marqueur de temps passé."
          }
        ]
      },
      {
        "type": "fill",
        "title": "À retenir",
        "items": [
          {
            "s": "Le marqueur {} week = la semaine dernière (avec le prétérit).",
            "a": [
              "last"
            ],
            "e": "Last year, last month."
          },
          {
            "s": "Question : {} you see the film ? — Yes, I did.",
            "a": [
              "did"
            ],
            "e": "Auxiliaire du prétérit."
          },
          {
            "s": "Négation : I {} like the film.",
            "a": [
              "didn't",
              "didnt",
              "did not"
            ],
            "e": "Did + not + base verbale."
          },
          {
            "s": "See → {}, have → had, come → came.",
            "a": [
              "saw"
            ],
            "e": "Trois irréguliers fréquents."
          },
          {
            "s": "{} = il y a (durée écoulée) : two days ago.",
            "a": [
              "ago"
            ],
            "e": "Ily a deux jours."
          }
        ]
      }
    ]
  },
  "prog5svt": {
    "lists": [
      {
        "type": "choice",
        "title": "Question de cours",
        "items": [
          {
            "q": "Les plaques lithosphériques se déplacent de :",
            "opts": [
              "quelques cm par an",
              "quelques km par an",
              "elles ne bougent pas"
            ],
            "a": 0,
            "e": "5 à 10 cm/an."
          },
          {
            "q": "Une dorsale océanique est une zone de :",
            "opts": [
              "expansion (création de croûte)",
              "subduction",
              "collision"
            ],
            "a": 0,
            "e": "Le plancher océanique s'écarte."
          },
          {
            "q": "L'Himalaya résulte d'une :",
            "opts": [
              "collision entre deux continents",
              "dorsale",
              "fosse"
            ],
            "a": 0,
            "e": "Inde contre Asie."
          },
          {
            "q": "Les fosses de subduction se trouvent :",
            "opts": [
              "en bordure de plaque, l'une plonge sous l'autre",
              "au centre des continents",
              "dans le manteau"
            ],
            "a": 0,
            "e": "Une plaque s'enfonce."
          },
          {
            "q": "Les mesures GPS prouvent :",
            "opts": [
              "le déplacement actuel des plaques",
              "que les plaques sont fixes",
              "l'existence des dinosaures"
            ],
            "a": 0,
            "e": "Déplacement mesuré en direct."
          }
        ]
      },
      {
        "type": "fill",
        "title": "À retenir",
        "items": [
          {
            "s": "La {} est la théorie qui explique les mouvements des plaques.",
            "a": [
              "tectonique"
            ],
            "e": "Des plaques rigides sur le manteau."
          },
          {
            "s": "Les plaques avancent de 5 à 10 {} par an.",
            "a": [
              "cm",
              "centimètres",
              "centimetres"
            ],
            "e": "Vitesse lente mais constante."
          },
          {
            "s": "À la dorsale, du magma remonte : c'est l'{} océanique.",
            "a": [
              "expansion"
            ],
            "e": "La croûte se crée."
          },
          {
            "s": "Les chaînes de montagnes comme les {} résultent de collisions.",
            "a": [
              "Alpes"
            ],
            "e": "Collision Inde-Asie pour l'Himalaya."
          },
          {
            "s": "Les {} GPS confirment le mouvement des plaques.",
            "a": [
              "mesures"
            ],
            "e": "Position précise année après année."
          }
        ]
      }
    ]
  },
  "prog5phychim": {
    "lists": [
      {
        "type": "choice",
        "title": "Question de cours",
        "items": [
          {
            "q": "Le passage solide → liquide s'appelle :",
            "opts": [
              "la fusion",
              "la solidification",
              "la condensation"
            ],
            "a": 0,
            "e": "Le beurre fond."
          },
          {
            "q": "Le passage liquide → solide s'appelle :",
            "opts": [
              "la solidification",
              "la fusion",
              "la sublimation"
            ],
            "a": 0,
            "e": "L'eau gèle."
          },
          {
            "q": "Pendant le changement d'état, la température :",
            "opts": [
              "reste constante (palier)",
              "augmente",
              "diminue"
            ],
            "a": 0,
            "e": "Toute l'énergie sert au changement d'état."
          },
          {
            "q": "La masse lors d'un changement d'état :",
            "opts": [
              "se conserve",
              "double",
              "disparaît"
            ],
            "a": 0,
            "e": "Loi de conservation."
          },
          {
            "q": "Dans un gaz, les particules sont :",
            "opts": [
              "libres et éloignées",
              "immobiles",
              "rangées et serrées"
            ],
            "a": 0,
            "e": "Elles se déplacent dans tout le volume."
          }
        ]
      },
      {
        "type": "fill",
        "title": "À retenir",
        "items": [
          {
            "s": "Vaporisation : liquide → {}.",
            "a": [
              "gaz",
              "gazeux"
            ],
            "e": "L'eau bout et devient vapeur."
          },
          {
            "s": "Solidification : liquide → {}.",
            "a": [
              "solide"
            ],
            "e": "L'eau devient glace."
          },
          {
            "s": "Sublimation : solide → {} directement.",
            "a": [
              "gaz",
              "gazeux"
            ],
            "e": "Sans passer par le liquide (neige carbonique)."
          },
          {
            "s": "Pendant le palier de changement d'état, la {} ne change pas.",
            "a": [
              "température",
              "temperature"
            ],
            "e": "Elle reste constante."
          },
          {
            "s": "La {} se conserve lors d'un changement d'état.",
            "a": [
              "masse"
            ],
            "e": "Rien ne se perd, rien ne se crée."
          }
        ]
      }
    ]
  },
  "prog5emc": {
    "lists": [
      {
        "type": "choice",
        "title": "Question de cours",
        "items": [
          {
            "q": "La parité femmes-hommes vise :",
            "opts": [
              "une représentation équilibrée",
              "l'égalité des salaires uniquement",
              "à supprimer les élections"
            ],
            "a": 0,
            "e": "Autant de femmes que d'hommes."
          },
          {
            "q": "Le Défenseur des droits protège les victimes de :",
            "opts": [
              "discriminations",
              "fautes d'orthographe",
              "accidents"
            ],
            "a": 0,
            "e": "Institution française."
          },
          {
            "q": "Racisme et antisémitisme sont :",
            "opts": [
              "des délits punis par la loi",
              "des opinions normales",
              "des blagues"
            ],
            "a": 0,
            "e": "La loi les punit."
          },
          {
            "q": "Le harcèlement scolaire est :",
            "opts": [
              "punissable par la loi",
              "une obligation",
              "toléré"
            ],
            "a": 0,
            "e": "C'est un délit."
          },
          {
            "q": "L'égalité en droits signifie :",
            "opts": [
              "les mêmes droits pour tous",
              "des droits selon la richesse",
              "des droits pour certains"
            ],
            "a": 0,
            "e": "Base de la République."
          }
        ]
      },
      {
        "type": "fill",
        "title": "À retenir",
        "items": [
          {
            "s": "Traiter différemment quelqu'un à cause de son origine, c'est une {}.",
            "a": [
              "discrimination"
            ],
            "e": "Punie par la loi."
          },
          {
            "s": "Le Défenseur des {} aide les victimes de discriminations.",
            "a": [
              "droits"
            ],
            "e": "Institution indépendante."
          },
          {
            "s": "La {} femmes-hommes s'applique aussi aux élections.",
            "a": [
              "parité"
            ],
            "e": "Représentation équilibrée."
          },
          {
            "s": "Le harcèlement {} se signale (3018).",
            "a": [
              "scolaire"
            ],
            "e": "Inscription pénale."
          },
          {
            "s": "L'égalité en {} est un principe de la République.",
            "a": [
              "droits"
            ],
            "e": "Mêmes droits pour tous."
          }
        ]
      }
    ]
  },
  "prog5espagnol": {
    "lists": [
      {
        "type": "choice",
        "title": "Question de cours",
        "items": [
          {
            "q": "« hablar » : je parle se dit :",
            "opts": [
              "hablo",
              "hablas",
              "habla"
            ],
            "a": 0,
            "e": "Terminaison -o pour yo."
          },
          {
            "q": "La 2e personne (tú) des verbes en -ar se termine par :",
            "opts": [
              "-as",
              "-es",
              "-os"
            ],
            "a": 0,
            "e": "Tú hablas."
          },
          {
            "q": "« usted » est une forme :",
            "opts": [
              "de vouvoiement",
              "familiaire",
              "plurielle"
            ],
            "a": 0,
            "e": "Politesse."
          },
          {
            "q": "Les verbes réguliers espagnols appartiennent à {} groupes.",
            "opts": [
              "3",
              "2",
              "4"
            ],
            "a": 0,
            "e": "-ar, -er, -ir."
          },
          {
            "q": "« comemos » signifie :",
            "opts": [
              "nous mangeons",
              "je mange",
              "vous mangez"
            ],
            "a": 0,
            "e": "Nosotros comemos."
          }
        ]
      },
      {
        "type": "fill",
        "title": "À retenir",
        "items": [
          {
            "s": "Les trois groupes de verbes : -ar, {} et -ir.",
            "a": [
              "-er"
            ],
            "e": "Tres conjugaciones."
          },
          {
            "s": "Yo hablo, tú {}, él habla.",
            "a": [
              "hablas"
            ],
            "e": "2e personne du singulier."
          },
          {
            "s": "Pour vouvoyer, on utilise {} (singulier).",
            "a": [
              "usted"
            ],
            "e": "Forma de cortesía."
          },
          {
            "s": "Nosotros : terminaison -{} pour les verbes en -ar.",
            "a": [
              "amos"
            ],
            "e": "Hablar → hablamos."
          },
          {
            "s": "Vosotros : terminaison -{} pour les verbes en -er.",
            "a": [
              "éis",
              "eis"
            ],
            "e": "Comer → coméis."
          }
        ]
      }
    ]
  },
  "prog5techno": {
    "lists": [
      {
        "type": "choice",
        "title": "Question de cours",
        "items": [
          {
            "q": "Le besoin exprime :",
            "opts": [
              "ce à quoi sert l'objet",
              "le prix de l'objet",
              "sa couleur"
            ],
            "a": 0,
            "e": "Fonction d'usage."
          },
          {
            "q": "Une innovation, c'est :",
            "opts": [
              "une amélioration d'un objet existant",
              "toujours une invention",
              "une panne"
            ],
            "a": 0,
            "e": "Existant modifié ou amélioré."
          },
          {
            "q": "Une lignée d'objets regroupe :",
            "opts": [
              "des objets qui répondent au même besoin au fil du temps",
              "des objets de la même couleur",
              "des objets cassés"
            ],
            "a": 0,
            "e": "Évolution technique."
          },
          {
            "q": "L'indice de réparabilité mesure :",
            "opts": [
              "la facilité à réparer",
              "la vitesse",
              "le poids"
            ],
            "a": 0,
            "e": "Note de 1 à 10 en France."
          },
          {
            "q": "Le principe technique, c'est :",
            "opts": [
              "la solution retenue pour réaliser la fonction",
              "le prix",
              "le design"
            ],
            "a": 0,
            "e": "Comment ça marche."
          }
        ]
      },
      {
        "type": "fill",
        "title": "À retenir",
        "items": [
          {
            "s": "La fonction d'{} décrit à quoi sert l'objet.",
            "a": [
              "usage"
            ],
            "e": "Satisfaire un besoin."
          },
          {
            "s": "Une {} améliore un objet qui existe déjà.",
            "a": [
              "innovation"
            ],
            "e": "Pas une création ex nihilo."
          },
          {
            "s": "Les familles et {} retracent l'évolution des objets techniques.",
            "a": [
              "lignées",
              "lignees"
            ],
            "e": "Du besoin ancien au moderne."
          },
          {
            "s": "L'indice de {} va de 1 à 10.",
            "a": [
              "réparabilité",
              "reparabilite"
            ],
            "e": "Note française obligatoire."
          },
          {
            "s": "Invention et {} font avancer la technique.",
            "a": [
              "innovation"
            ],
            "e": "Deux moteurs du progrès."
          }
        ]
      }
    ]
  },
  "prog5histgeo": {
    "lists": [
      {
        "type": "choice",
        "title": "Question de cours",
        "items": [
          {
            "q": "L'Empire romain d'Occident tombe en :",
            "opts": [
              "476",
              "1453",
              "800"
            ],
            "a": 0,
            "e": "Fin de l'Antiquité."
          },
          {
            "q": "La société féodale repose sur les liens :",
            "opts": [
              "vassaliques (seigneur/vassal)",
              "commerciaux",
              "familiaux uniquement"
            ],
            "a": 0,
            "e": "Foi et hommage."
          },
          {
            "q": "Charlemagne est couronné empereur en :",
            "opts": [
              "800",
              "1066",
              "1515"
            ],
            "a": 0,
            "e": "À Rome, par le pape."
          },
          {
            "q": "Les paysans dépendants du seigneur sont :",
            "opts": [
              "les serfs",
              "les bourgeois",
              "les chevaliers"
            ],
            "a": 0,
            "e": "Attachés à la terre."
          },
          {
            "q": "Le clergé régulier vit :",
            "opts": [
              "dans des monastères",
              "parmi les fidèles",
              "au château"
            ],
            "a": 0,
            "e": "Moines, règle."
          }
        ]
      },
      {
        "type": "fill",
        "title": "À retenir",
        "items": [
          {
            "s": "L'Église est dirigée par le {}.",
            "a": [
              "pape"
            ],
            "e": "Chef de la chrétienté."
          },
          {
            "s": "Dans la féodalité, le {} accorde une terre à son vassal contre fidélité.",
            "a": [
              "seigneur"
            ],
            "e": "Contract vassalique."
          },
          {
            "s": "Le château {} est la demeure du seigneur et un symbole de pouvoir.",
            "a": [
              "fort"
            ],
            "e": "Protection et domination."
          },
          {
            "s": "Charlemagne fonde l'Empire {} en 800.",
            "a": [
              "carolingien"
            ],
            "e": "Renouveau de l'Empire d'Occident."
          },
          {
            "s": "Les {} cultivent la terre du seigneur.",
            "a": [
              "serfs"
            ],
            "e": "Paysans non libres."
          }
        ]
      }
    ]
  }
}
  );
})();


/* ===== Enrichissement 5e vérifié (15/12/2026 — règle CONTENT_RULES.md : vérification web des points douteux ; faits contrôlés : séisme Myanmar 28/03/2025 M7,7 (USGS), Vésuve/Pompéi 79 apr. J.-C., Thanksgiving Plymouth 1621, Charlemagne couronné empereur en 800) ===== */
(function(){
  var push = function(sec, items){
    Object.keys(items).forEach(function(id){
      var arr = window.DATA[sec][id] = window.DATA[sec][id] || [];
      items[id].forEach(function(x){ if(arr.indexOf(x) === -1) arr.push(x); });
    });
  };
  push('fiches', {
    triangles: [
      '<h2>Pièges à connaître sur les triangles</h2>',
      '<p><b>Inégalité triangulaire</b> : dans un triangle, chaque côté est <b>strictement plus petit</b> que la somme des deux autres. Ex. : 4,7 + 3,6 = 8,3 &lt; 9,5, donc le triangle 4,7 / 9,5 / 3,6 cm n’existe pas.</p>',
      '<p><b>Somme des angles</b> : toujours exactement 180°. Un triangle ne peut donc jamais avoir deux angles droits (90° + 90° = 180°, il resterait 0°).</p>',
      '<div class="tip"><b>Astuce</b> : triangle isocèle en A → les deux angles à la base sont égaux : (180 − angle au sommet) ÷ 2.</div>'
    ],
    relatifs5: [
      '<h2>Calcul avec les nombres relatifs (5e)</h2>',
      '<p><b>Addition</b> : mêmes signes → on ajoute les distances à zéro et on garde le signe. Signes contraires → on soustrait les distances à zéro et on prend le signe de la plus grande.</p>',
      '<p><b>Soustraction</b> : soustraire un nombre, c’est <b>additionner son opposé</b> : 7 − (−3) = 7 + 3 = 10 ; 2 − 5 = 2 + (−5) = −3.</p>',
      '<p><b>Distance à zéro</b> : |−8| = 8. Deux nombres opposés (ex. −4 et 4) ont la même distance à zéro mais des signes contraires.</p>',
      '<div class="warn"><b>Attention :</b> « moins entre parenthèses » n’est pas « moins moins » par hasard : −(−5) = +5, car l’opposé de −5 est 5.</div>'
    ],
    propor5: [
      '<h2>Proportionnalité : la boîte à outils (5e)</h2>',
      '<p><b>Produit en croix</b> : si a/b = c/d alors a × d = b × c. C’est le réflexe pour trouver une valeur manquante dans un tableau.</p>',
      '<p><b>Coefficient de proportionnalité</b> : on divise les nombres de la deuxième ligne par ceux de la première ; le résultat doit être le même partout.</p>',
      '<p><b>Pourcentages</b> : prendre 15 % de 80 €, c’est multiplier par 15/100 : 80 × 0,15 = 12 €. Augmenter de 15 % : × 1,15. Diminuer de 15 % : × 0,85.</p>',
      '<p><b>Échelle</b> : échelle 1/100 000 → 1 cm sur la carte représente 100 000 cm = 1 km en réalité.</p>'
    ],
    calcul5: [
      '<h2>Priorités et distributivité (5e)</h2>',
      '<p><b>Ordre des opérations</b> : 1) parenthèses ; 2) multiplication et division ; 3) addition et soustraction, de gauche à droite. Ex. : 3 + 4 × 2 = 3 + 8 = 11 (et non 14).</p>',
      '<p><b>Développer</b> : k × (a + b) = k×a + k×b. Ex. : 7 × (10 + 3) = 70 + 21 = 91.</p>',
      '<p><b>Factoriser</b> : k×a + k×b = k × (a + b). Ex. : 12 × 7 + 12 × 3 = 12 × (7 + 3) = 120.</p>',
      '<div class="tip"><b>Astuce</b> : la division par 0 est impossible ; 0 divisé par n’importe quel nombre non nul vaut 0.</div>'
    ],
    unites: [
      '<h2>Conversions : aires et volumes (5e)</h2>',
      '<p><b>Longueurs</b> : chaque échelon vaut × 10 (1 m = 10 dm = 100 cm).</p>',
      '<p><b>Aires</b> : chaque échelon vaut × 100 (1 m² = 100 dm² = 10 000 cm²). 1 hectare = 10 000 m².</p>',
      '<p><b>Volumes</b> : chaque échelon vaut × 1000 (1 m³ = 1 000 dm³ = 1 000 L, car 1 dm³ = 1 L).</p>',
      '<div class="warn"><b>Piège classique</b> : 4,5 m² = 45 000 cm² (× 10 000), pas 450. On multiplie deux dimensions, donc le facteur est au carré.</div>'
    ],
    angles: [
      '<h2>Notions clés sur les angles (5e)</h2>',
      '<p><b>Vocabulaire</b> : aigu (&lt; 90°), droit (90°), obtus (entre 90° et 180°), plat (180°).</p>',
      '<p><b>Complémentaires</b> : somme = 90°. <b>Supplémentaires</b> : somme = 180°.</p>',
      '<p><b>Opposés par le sommet</b> : deux droites sécantes forment des angles opposés par le sommet, toujours <b>égaux</b>.</p>',
      '<p><b>Bissectrice</b> : demi-droite qui partage un angle en deux angles égaux (110° → 2 × 55°). Construction au compas.</p>'
    ],
    discours: [
      '<h2>Discours direct / indirect : la concordance des temps</h2>',
      '<p>Au style indirect, les paroles rapportées obéissent à des transformations : <b>présent → imparfait</b>, <b>« je » → « il/elle »</b>, <b>« te » → « lui »</b>, et les guillemets disparaissent.</p>',
      '<p>Ex. : « Je suis fatigué » → Paul affirma qu’il <b>était</b> fatigué. « J’ai perdu mes clés » → Marie annonça qu’elle <b>avait perdu</b> ses clés.</p>',
      '<div class="warn"><b>Attention :</b> le verbe introducteur à l’imparfait (disait, demandait) entraîne aussi le conditionnel : « Je viendrai » → Il disait qu’il <b>viendrait</b>.</div>'
    ],
    conjugaison: [
      '<h2>Passé simple ou imparfait ?</h2>',
      '<p><b>Imparfait</b> : description, habitude, arrière-plan (« Il faisait beau, les oiseaux chantaient »). Terminaisons : -ais, -ais, -ait, -ions, -iez, -aient.</p>',
      '<p><b>Passé simple</b> : actions ponctuelles qui font avancer le récit (« Il <b>prit</b> son sac, il <b>vint</b>, il <b>vit</b> »).</p>',
      '<p><b>Marqueurs utiles</b> : imparfait = toujours, chaque jour, pendant que ; passé simple = soudain, alors, puis, un beau jour.</p>',
      '<div class="warn"><b>Attention :</b> le passé simple est un temps uniquement <b>écrit</b>. Il se conjugue à la 3e personne dans la quasi-totalité des récits.</div>'
    ],
    presente: [
      '<h2>Present simple ou be + -ing ?</h2>',
      '<p><b>Present simple</b> : habitudes et vérités générales. Marqueurs : <i>every day, usually, always, never</i>. 3e pers. sing. : <b>-s</b> (she works). Négation : don’t / doesn’t.</p>',
      '<p><b>Present continuous</b> (be + -ing) : action en cours maintenant ou période actuelle. Marqueurs : <i>now, at the moment, today, Look!</i></p>',
      '<p>Ex. : I <b>play</b> football every Saturday (habitude) / I <b>am playing</b> football now (en cours).</p>',
      '<div class="tip"><b>Astuce</b> : verbes d’état (like, know, want, believe) ne se mettent presque jamais au continuous : « I want », pas « I am wanting ».</div>'
    ],
    colores: [
      '<h2>Los colores : l’accord en espagnol</h2>',
      '<p>Les couleurs s’accordent en <b>genre et en nombre</b> avec le nom : una casa <b>blanca</b>, unos coches <b>rojos</b>.</p>',
      '<p>Couleurs invariables (terminent par une consonne ou -e) : <i>azul, gris, verde, marrón</i> → unos zapatos <b>azules</b> (seul le pluriel change).</p>',
      '<p>Vocabulaire de base : rojo (rouge), azul (bleu), verde (vert), amarillo (jaune), negro (noir), blanco (blanc), naranja (orange).</p>',
      '<div class="warn"><b>Attention :</b> « naranja » et « marrón » restent invariables au féminin : una camiseta naranja.</div>'
    ],
    geophono: [
      '<h2>Séismes et volcans : l’essentiel (5e)</h2>',
      '<p><b>Séisme</b> : rupture brutale des roches en profondeur, libérant une énergie mesurée en <b>magnitude</b> (échelle de Richter, ouverte). La magnitude ne dépend pas du lieu d’observation, contrairement à l’intensité des dégâts.</p>',
      '<p>Exemple vérifié : le 28 mars 2025, séisme de <b>magnitude 7,7</b> au Myanmar, à 10 km de profondeur, ressenti jusqu’à Bangkok (~800 km).</p>',
      '<p><b>Volcans rouges</b> (effusifs) : lave fluide (1 000 à 1 200 °C), coulées, peu de victimes. <b>Volcans gris</b> (explosifs) : lave visqueuse (800 à 1 000 °C), panaches de cendres, nuées ardentes, très dangereux.</p>',
      '<p><b>Pierre ponce</b> : roche volcanique pleine de bulles de gaz figées, si légère qu’elle flotte sur l’eau.</p>'
    ],
    prog5histgeo: [
      '<h2>Moyen Âge : repères sûrs (5e)</h2>',
      '<p><b>496</b> : baptême de Clovis à Reims (roi des Francs converti au christianisme).</p>',
      '<p><b>800</b> : Charlemagne est couronné <b>empereur</b> à Rome par le pape Léon III : fondation de l’Empire carolingien.</p>',
      '<p><b>Féodalité</b> : société organisée autour de liens vassaliques (hommage, fief). Les <b>serfs</b> cultivent la terre du seigneur et ne sont pas libres ; les vilains sont paysans libres mais soumis aux obligations seigneuriales.</p>',
      '<div class="tip"><b>Repère méthode</b> : une date en histoire ne s’apprend jamais seule, mais reliée à un personnage et à une conséquence (496 → Clovis → christianisation du royaume franc).</div>'
    ]
  });
})();

/* ===== Exercices — Día de los Muertos + PC 5e chapitres 3-4 (16/12/2026) ===== */
(function(){
  var D = window.DATA;
  D.generic = D.generic || {};
  var add = function(items){ Object.keys(items).forEach(function(id){ if(!D.generic[id]) D.generic[id] = items[id]; }); };
  add({
    prog5espagnol2: { lists: [
      { type: "choice", title: "Comprensión", items: [
        { q: "El Día de los Muertos se celebra :", opts: ["el 31 de octubre", "el 1 y el 2 de noviembre", "el 25 de diciembre"], a: 1, e: "El 1 y el 2 de noviembre, en México." },
        { q: "Para los mexicanos, la fiesta es :", opts: ["triste", "aburrida", "alegre"], a: 2, e: "Es un recuerdo feliz de los difuntos : no es triste, sino alegre." },
        { q: "El personaje femenino emblemático de la fiesta es :", opts: ["La Catrina", "Frida Kahlo", "La Virgen"], a: 0, e: "La Catrina, con su sombrero y su vestido largo." },
        { q: "El Catrín lleva :", opts: ["un vestido largo y vistoso", "un traje formal de color oscuro", "un uniforme de fútbol"], a: 1, e: "Traje oscuro : pantalón, camisa blanca, chaqueta, sombrero y bastón." },
        { q: "Ambos se pintan el rostro imitando :", opts: ["una flor", "un gato", "una calavera"], a: 2, e: "Se maquillan imitando una calavera." }
      ]},
      { type: "fill", title: "Vocabulario y verbos", items: [
        { s: "Los mexicanos {} las tumbas con flores. (decorar)", a: ["decoran"], e: "Presente, 3ª persona del plural." },
        { s: "La fête n'est pas triste sino {}.", a: ["alegre"], e: "No es triste, sino alegre." },
        { s: "El encens tradicional del altar se llama {}.", a: ["copal"], e: "El copal." },
        { s: "El papel découpé coloré se dice {}.", a: ["papel picado"], e: "El papel picado decora el altar." },
        { s: "El crâne en sucre se dice {} de azúcar.", a: ["calavera"], e: "La calavera de azúcar." }
      ]}
    ]},
    prog5phychim2: { lists: [
      { type: "choice", title: "Question de cours", items: [
        { q: "Au contact de l'eau, le sulfate de cuivre anhydre devient :", opts: ["blanc", "bleu", "rouge"], a: 1, e: "Blanc sans eau, bleu en présence d'eau." },
        { q: "Dans un café sucré, le soluté est :", opts: ["le café", "le sucre", "la tasse"], a: 1, e: "Soluté = la substance dissoute ; solvant = le liquide qui dissout." },
        { q: "On dissout 12 g de sel dans 150 g d'eau. La masse de la solution est :", opts: ["138 g", "150 g", "162 g"], a: 2, e: "Conservation de la masse : 150 + 12 = 162 g." },
        { q: "Le gaz dissous dans les boissons pétillantes est :", opts: ["le dioxygène", "le dioxyde de carbone", "le diazote"], a: 1, e: "Il trouble l'eau de chaux : c'est le CO2." },
        { q: "Quand le solvant ne peut plus dissoudre de soluté, la solution est :", opts: ["saturée", "homogène", "purifiée"], a: 0, e: "L'excès de soluté reste au fond : la solution est saturée." }
      ]},
      { type: "fill", title: "À retenir", items: [
        { s: "Le {} est le liquide qui dissout le soluté.", a: ["solvant"], e: "Souvent l'eau." },
        { s: "Le solide qui se dissout s'appelle le {}.", a: ["soluté"], e: "Sel, sucre..." },
        { s: "Une solution dont le solvant est l'eau est une solution {}.", a: ["aqueuse"], e: "Solution aqueuse." },
        { s: "L'eau de chaux devient {} au contact du dioxyde de carbone.", a: ["trouble"], e: "Test d'identification du CO2." },
        { s: "Pour recueillir un gaz, on utilise la méthode par {} d'eau.", a: ["déplacement"], e: "Le gaz s'accumule en haut du tube retourné." }
      ]}
    ]}
  });
  if (D.generic.prog5phychim && !D.generic.prog5phychim.lists.some(function(l){ return l.title === "Températures et mélanges"; })) {
    D.generic.prog5phychim.lists.push({ type: "choice", title: "Températures et mélanges", items: [
      { q: "À 20 °C, le dioxygène est :", opts: ["solide", "liquide", "gazeux"], a: 2, e: "20 > −183 °C (vaporisation) : gazeux." },
      { q: "Au congélateur (−17 °C), l'eau est :", opts: ["solide", "liquide", "gazeuse"], a: 0, e: "−17 < 0 °C (fusion) : solide (glace)." },
      { q: "La température de vaporisation de l'éthanol est :", opts: ["78 °C", "100 °C", "232 °C"], a: 0, e: "Éthanol : fusion −117 °C, vaporisation 78 °C." },
      { q: "Le palier de température s'observe :", opts: ["pour tout mélange", "seulement pour un corps pur", "jamais"], a: 1, e: "Un mélange change d'état sans palier net." },
      { q: "Le sel dissous dans l'eau :", opts: ["abaisse la température de fusion", "fait monter la température de fusion", "ne change rien"], a: 0, e: "L'eau salée reste liquide en dessous de 0 °C : d'où le salage des routes." }
    ]});
  }
})();
