window.DATACM2 = {
subjects: [
  {id:'francais', name:'Français', color:'#6366f1', ready:true},
  {id:'maths', name:'Mathématiques', color:'#f59e0b', ready:true},
  {id:'histoire', name:'Histoire', color:'#ef4444', ready:true}
],
modules: {
  francais: [
    {id:'cm2gram', title:'Nature et fonctions', desc:'Nom, verbe, adjectif ; sujet, COD, attribut', ic:'G', color:'#6366f1'},
    {id:'cm2conj', title:'Conjugaison et orthographe', desc:'Imparfait, passé composé, homophones, accords', ic:'C', color:'#6366f1'}
  ],
  maths: [
    {id:'cm2nombres', title:'Décimaux et fractions', desc:'Dixièmes, centièmes, comparer, calculer', ic:'N', color:'#f59e0b'},
    {id:'cm2geo', title:'Géométrie et proportionnalité', desc:'Aires, périmètres, pourcentages, échelles', ic:'M', color:'#f59e0b'}
  ],
  histoire: [
    {id:'cm2rev', title:'La Révolution et l’Empire', desc:'1789, droits de l’homme, Napoléon', ic:'R', color:'#ef4444'},
    {id:'cm2indus', title:'L’âge industriel à 1918', desc:'Machines, villes, colonisation, Grande Guerre', ic:'I', color:'#ef4444'}
  ]
},
fiches: {
  cm2gram: [
    '<h2>Fiche — nature et fonctions</h2>',
    '<p><b>Nature</b> = ce qu’est le mot (nom, verbe, adjectif, déterminant, pronom, adverbe). <b>Fonction</b> = son rôle dans la phrase (sujet, COD, COI, attribut, complément circonstanciel).</p>',
    '<p><b>Sujet</b> : « Le chat dort. » → qui fait l’action ? <b>COD</b> : « Elle lit un livre. » → lit quoi ? <b>Attribut du sujet</b> : « Il semble fatigué. »</p>'
  ],
  cm2conj: [
    '<h2>Fiche — conjugaison et orthographe</h2>',
    '<p><b>Imparfait</b> : nous -ions, tu -ais, il -ait. <b>Passé composé</b> : avoir ou être + participe passé (il a chanté, elle est allée — accord avec être).</p>',
    '<p><b>Homophones</b> : et/est, a/à, ou/où, ses/ces, c’est/s’est, leur/leurs.</p>'
  ],
  cm2nombres: [
    '<h2>Fiche — décimaux et fractions</h2>',
    '<p>7,35 = 7 unités + 3 dixièmes + 5 centièmes. Multiplier par 10 : la virgule part à droite (7,35 × 10 = 73,5).</p>',
    '<p>Les 3/4 de 20 : 20 ÷ 4 × 3 = 15.</p>'
  ],
  cm2geo: [
    '<h2>Fiche — géométrie et proportionnalité</h2>',
    '<p>Aire du rectangle = L × l ; du triangle = (base × hauteur) ÷ 2.</p>',
    '<p>10 % = diviser par 10 ; 50 % = la moitié ; 25 % = le quart.</p>'
  ],
  cm2rev: [
    '<h2>Fiche — Révolution et Empire</h2>',
    '<p><b>1789</b> : prise de la Bastille le 14 juillet ; <b>Déclaration des droits de l’homme et du citoyen</b> en août.</p>',
    '<p><b>1804</b> : Napoléon empereur ; <b>Code civil</b> : la même loi pour tous.</p>'
  ],
  cm2indus: [
    '<h2>Fiche — l’âge industriel à 1918</h2>',
    '<p>XIXe : vapeur, chemin de fer, usines, villes. Fin XIXe : colonisation. <b>1914-1918</b> : tranchées, armistice le <b>11 novembre 1918</b>.</p>'
  ]
},
lessons: {
  cm2gram: [
    '<h2>1. La nature d’un mot</h2>',
    '<p>La nature ne change jamais : <b>nom</b> (chat, liberté), <b>verbe</b> (dormir), <b>adjectif qualificatif</b> (grand), <b>déterminant</b> (le, une, mes), <b>pronom</b> (il, eux), <b>adverbe</b> (doucement), <b>préposition</b> (à, de, dans).</p>',
    '<h2>2. Les fonctions</h2>',
    '<p><b>Sujet</b> : qui fait l’action ? (Le chat dort.) <b>COD</b> : le verbe actionne quoi ? (Elle lit un livre.) <b>COI</b> : à qui, à quoi ? (Il téléphone à sa mère.) <b>Attribut du sujet</b> : après être, sembler, paraître (Il est grand.) <b>Complément circonstanciel</b> : quand, où, comment (Il part demain.)</p>',
    '<h2>3. Méthode</h2>',
    '<p>Pour analyser un mot : 1) sa nature ; 2) les questions (qui ? quoi ? où ? quand ?) pour sa fonction. Un même mot peut changer de nature selon la phrase.</p>'
  ],
  cm2conj: [
    '<h2>1. L’imparfait</h2>',
    '<p>Radical de la 1re personne du présent + -ais, -ais, -ait, -ions, -iez, -aient. Nous finissons → tu finissais, elles finissaient. L’imparfait raconte une habitude ou un décor du passé.</p>',
    '<h2>2. Le passé composé</h2>',
    '<p>Avoir ou être au présent + participe passé. Avec <b>être</b> (et les verbes pronominaux), le participe s’accorde : elle est allée, ils sont arrivés.</p>',
    '<h2>3. Les homophones pièges</h2>',
    '<p><b>et</b> (et toi ?) / <b>est</b> (verbe être) ; <b>a</b> (avoir) / <b>à</b> (préposition) ; <b>ou</b> (choix) / <b>où</b> (lieu) ; <b>ses</b> (possessif) / <b>ces</b> (démonstratif) ; <b>c’est</b> / <b>s’est</b>. Accord de l’adjectif : des chemises bleues.</p>'
  ],
  cm2nombres: [
    '<h2>1. Lire un nombre décimal</h2>',
    '<p>12,408 : 12 unités, 4 dixièmes et 8 millièmes. Comparer : d’abord les parties entières, puis chiffre par chiffre. 12,5 > 12,45.</p>',
    '<h2>2. Calculer avec les décimaux</h2>',
    '<p>Addition et soustraction : les virgules s’alignent. × 10, × 100 : la virgule part à droite. ÷ 10 : à gauche. 3,7 × 100 = 370 ; 45 ÷ 10 = 4,5.</p>',
    '<h2>3. Les fractions</h2>',
    '<p>Le dénominateur (en bas) dit en combien de parts, le numérateur (en haut) combien de parts prises. Les 2/3 de 30 : 30 ÷ 3 × 2 = 20.</p>'
  ],
  cm2geo: [
    '<h2>1. Périmètres et aires</h2>',
    '<p>Périmètre = le tour (somme des côtés ; cercle ≈ 2 × 3,14 × rayon). Aire = la surface (rectangle : L × l ; triangle : base × hauteur ÷ 2). Unités d’aire : cm², m².</p>',
    '<h2>2. Pourcentages et proportionnalité</h2>',
    '<p>10 % de 80 = 8. 50 % = moitié. 25 % = quart. Un tableau est proportionnel si on passe d’une ligne à l’autre en multipliant toujours par le même nombre (coefficient).</p>',
    '<h2>3. Échelles et conversions</h2>',
    '<p>Échelle 1/1 000 : 1 cm sur le plan = 10 m en réalité. 1 m = 100 cm, 1 km = 1 000 m, 1 kg = 1 000 g, 1 L = 100 cL.</p>'
  ],
  cm2rev: [
    '<h2>1. 1789 : la Révolution commence</h2>',
    '<p>Le peuple de Paris prend la <b>Bastille le 14 juillet 1789</b>. En août, l’Assemblée vote la <b>Déclaration des droits de l’homme et du citoyen</b> : liberté, égalité, même loi pour tous.</p>',
    '<h2>2. République et Terreur</h2>',
    '<p>En <b>1792</b>, la monarchie est abolie : la République est proclamée. Louis XVI est exécuté en 1793 ; la Terreur déchire le pays.</p>',
    '<h2>3. Napoléon Bonaparte</h2>',
    '<p>Général victorieux, il prend le pouvoir en <b>1799</b>, se couronne <b>empereur en 1804</b> et rédige le <b>Code civil</b>. L’Empire s’effondre en <b>1815</b> (Russie, Waterloo).</p>'
  ],
  cm2indus: [
    '<h2>1. La révolution industrielle</h2>',
    '<p>Au XIXe siècle, la machine à <b>vapeur</b> transforme tout : usines, chemin de fer, bateaux. Les villes grossissent, les ouvriers (et les enfants) travaillent dur. L’école devient obligatoire et gratuite (lois <b>Jules Ferry</b>, 1881-1882).</p>',
    '<h2>2. La colonisation</h2>',
    '<p>Les puissances européennes conquièrent l’<b>Afrique et l’Asie</b> à la fin du XIXe siècle pour leurs ressources. Les peuples colonisés perdent liberté et richesses ; des résistances naissent.</p>',
    '<h2>3. 1914-1918 : la Grande Guerre</h2>',
    '<p>La France et ses alliés affrontent l’Allemagne. Sur le front, les soldats vivent dans les <b>tranchées</b> (Verdun, 1916). L’<b>armistice</b> est signé le <b>11 novembre 1918</b>.</p>'
  ]
},
generic: {
  cm2gram: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'Dans « Le chat dort », « Le chat » est :', opts:['le sujet','le COD','un adverbe'], a:0, e:'Qui dort ? Le chat.'},
      {q:'Dans « Elle lit un livre », « un livre » est :', opts:['le sujet','le COD','l’attribut'], a:1, e:'Elle lit quoi ? Un livre.'},
      {q:'La nature d’un mot, c’est :', opts:['son rôle dans la phrase','ce qu’il est (nom, verbe...)','sa longueur'], a:1, e:'Nature = catégorie ; fonction = rôle.'},
      {q:'Dans « Il semble fatigué », « fatigué » est :', opts:['attribut du sujet','COD','sujet'], a:0, e:'Après sembler : attribut.'},
      {q:'« demain » dans « Il part demain » est :', opts:['un complément circonstanciel de temps','le sujet','un adjectif'], a:0, e:'Il part quand ? Demain.'},
      {q:'Le mot « vite » est :', opts:['un adverbe','un nom','un déterminant'], a:0, e:'Il dit comment se fait l’action.'}
    ]},
    {type:'fill', title:'Complète', items:[
      {s:'Dans « Paul mange une pomme », « une pomme » est le {réponse} du verbe', a:['cod','COD'], e:'Mange quoi ? Une pomme.'},
      {s:'Le mot qui dit qui fait l’action est le {réponse} de la phrase', a:['sujet'], e:'Qui fait l’action ? Le sujet.'},
      {s:'Les mots comme le, la, les, mes sont des {réponse}', a:['determinants','déterminants'], e:'Ils accompagnent le nom.'},
      {s:'« à sa mère » dans « il téléphone à sa mère » est un complément d’objet {réponse} (COI)', a:['indirect'], e:'Téléphone à qui ? COI.'},
      {s:'La fonction dit le rôle du mot, la nature dit ce qu’il {réponse}', a:['est'], e:'Nature : ce qu’il est ; fonction : son rôle.'}
    ]}
  ]},
  cm2conj: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'Imparfait de « chanter » à la 2e personne du singulier :', opts:['tu chantais','tu chantes','tu as chanté'], a:0, e:'Radical chant- + -ais.'},
      {q:'« Elle est allée au marché » : « allée » prend un -e parce que :', opts:['le participe s’accorde avec être','c’est un adjectif','c’est un nom'], a:0, e:'Avec être, accord avec le sujet.'},
      {q:'« Tu viens où tu veux » s’écrit :', opts:['ou','où'], a:1, e:'« Où » avec accent = lieu.'},
      {q:'Le passé composé se forme avec :', opts:['avoir ou être + participe passé','l’imparfait seul','un adverbe'], a:0, e:'Il a fini ; elle est venue.'},
      {q:'« À midi, on mange » : le bon homophone est :', opts:['A midi','À midi'], a:1, e:'À sans accent = préposition ; a = verbe avoir.'},
      {q:'Dans « des fleurs rouges », l’adjectif :', opts:['ne s’accorde jamais','s’accorde au féminin pluriel','s’accorde seulement au singulier'], a:1, e:'Fleurs (féminin pluriel) → rouges.'}
    ]},
    {type:'fill', title:'Complète', items:[
      {s:'Imparfait, 3e personne du pluriel de finir : elles fin{terminaison}', a:['aient'], e:'Elles finissaient.'},
      {s:'« Il a mangé » : le participe passé de manger est mangé. Avec avoir, le participe ne s’accorde {réponse} jamais (en général)', a:['pas'], e:'Avec avoir : pas d’accord (sauf cas particuliers).'},
      {s:'Homophone : « Pierre {réponse} Marie viennent » (conjonction)', a:['et'], e:'Et, sans accent : ajoute deux éléments.'},
      {s:'« ces » est un déterminant démonstratif, « ses » est un déterminant {réponse}', a:['possessif'], e:'Ces livres-là ; ses livres à lui.'},
      {s:'Passé composé avec être : elles (partir) sont {réponse}', a:['parties'], e:'Accord au féminin pluriel.'}
    ]}
  ]},
  cm2nombres: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'7,35 × 10 =', opts:['73,5','7,350','0,735'], a:0, e:'La virgule part à droite.'},
      {q:'Le chiffre des dixièmes dans 5,48 :', opts:['4','8','5'], a:0, e:'Juste après la virgule : dixièmes.'},
      {q:'Le plus grand des trois :', opts:['12,45','12,5','12,05'], a:1, e:'12,5 = 12,50 : le plus grand.'},
      {q:'45 ÷ 10 =', opts:['4,5','450','0,45'], a:0, e:'Diviser par 10 : virgule à gauche.'},
      {q:'Les 3/4 de 20 =', opts:['15','12','5'], a:0, e:'20 ÷ 4 × 3 = 15.'},
      {q:'La fraction 7/4 est égale à :', opts:['1 + 3/4','3/4','7,4'], a:0, e:'4/4 = 1, il reste 3/4.'}
    ]},
    {type:'fill', title:'Calcule', items:[
      {s:'3,7 × 100 = {réponse}', a:['370'], e:'La virgule part de deux rangs à droite.'},
      {s:'12,4 + 3,75 = {réponse}', a:['16,15','16.15'], e:'Virgules alignées.'},
      {s:'Les 2/3 de 30 = {réponse}', a:['20'], e:'30 ÷ 3 × 2 = 20.'},
      {s:'Dans 8,62, le chiffre 2 est celui des {réponse}', a:['centiemes','centièmes'], e:'Deux rangs après la virgule.'},
      {s:'La moitié s’écrit aussi la fraction {chiffre}/2', a:['1'], e:'1/2 = un demi.'}
    ]}
  ]},
  cm2geo: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'Aire d’un rectangle de 5 cm sur 3 cm :', opts:['15 cm','15 cm²','8 cm²'], a:1, e:'L × l = 15 cm² : l’aire est en cm².'},
      {q:'10 % de 80 =', opts:['8','18','40'], a:0, e:'80 ÷ 10 = 8.'},
      {q:'Aire d’un triangle de base 6 cm et hauteur 4 cm :', opts:['24 cm²','12 cm²','10 cm²'], a:1, e:'(6 × 4) ÷ 2 = 12 cm².'},
      {q:'50 % d’un nombre, c’est :', opts:['le dixième','la moitié','le quart'], a:1, e:'50 sur 100 = la moitié.'},
      {q:'Échelle 1/1 000 : 1 cm sur le plan représente :', opts:['10 m','1 km','1 mm'], a:0, e:'1 000 cm = 10 m.'},
      {q:'1,5 m = ', opts:['150 cm','15 cm','1 500 cm'], a:0, e:'1 m = 100 cm.'}
    ]},
    {type:'fill', title:'Calcule', items:[
      {s:'Périmètre d’un carré de côté 7 cm = {réponse} cm', a:['28'], e:'4 × 7 = 28 cm.'},
      {s:'25 % de 200 = {réponse}', a:['50'], e:'Le quart de 200.'},
      {s:'Aire d’un carré de côté 9 cm = {réponse} cm²', a:['81'], e:'9 × 9 = 81 cm².'},
      {s:'2,3 kg = {réponse} g', a:['2300','2 300'], e:'1 kg = 1 000 g.'},
      {s:'Dans un tableau de proportionnalité, le nombre qui multiplie toujours pareil est le coefficient de {réponse}', a:['proportionnalite','proportionnalité'], e:'Toujours le même coefficient.'}
    ]}
  ]},
  cm2rev: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'La Bastille est prise le :', opts:['14 juillet 1789','11 novembre 1918','1er janvier 1800'], a:0, e:'Symbole de la Révolution.'},
      {q:'La Déclaration des droits de l’homme et du citoyen date de :', opts:['août 1789','1792','1804'], a:0, e:'Liberté, égalité, même loi pour tous.'},
      {q:'Napoléon devient empereur en :', opts:['1804','1789','1815'], a:0, e:'Il se couronne lui-même.'},
      {q:'Le Code civil garantit :', opts:['les privilèges de la noblesse','les mêmes lois pour tous','le retour du roi'], a:1, e:'Écrit et égalitaire.'},
      {q:'La République est proclamée en :', opts:['1792','1804','1870'], a:0, e:'Fin de la monarchie.'},
      {q:'La devise héritée de la Révolution :', opts:['Liberté, égalité, fraternité','Travail, famille, patrie','Un pour tous'], a:0, e:'Sur les mairies de France.'}
    ]},
    {type:'fill', title:'Complète', items:[
      {s:'La prison parisienne prise par le peuple le 14 juillet 1789 : la {réponse}', a:['bastille'], e:'La Bastille.'},
      {s:'Le roi exécuté en 1793 : Louis {réponse}', a:['xvi','16'], e:'Louis XVI.'},
      {s:'Napoléon fait écrire le Code {réponse} en 1804', a:['civil'], e:'Les mêmes lois pour tous.'},
      {s:'La Déclaration des droits proclame que les hommes naissent libres et {réponse}', a:['egaux','égaux'], e:'Libres et égaux en droits.'},
      {s:'La dernière bataille de Napoléon en 1815 : {réponse}', a:['waterloo'], e:'Waterloo, en Belgique.'}
    ]}
  ]},
  cm2indus: { lists: [
    {type:'choice', title:'Question de cours', items:[
      {q:'L’énergie qui transforme le XIXe siècle :', opts:['la vapeur','l’atome','le solaire'], a:0, e:'Machines, trains, bateaux à vapeur.'},
      {q:'Les lois Jules Ferry rendent l’école :', opts:['payante','obligatoire et gratuite','facultative'], a:1, e:'1881-1882 : l’école primaire pour tous.'},
      {q:'La Grande Guerre s’achève le :', opts:['14 juillet 1789','11 novembre 1918','8 mai 1945'], a:1, e:'Armistice de 1918.'},
      {q:'En 1916, la bataille symbole des tranchées :', opts:['Verdun','Waterloo','Valmy'], a:0, e:'Verdun, près de 300 000 victimes.'},
      {q:'La colonisation de la fin du XIXe siècle concerne surtout :', opts:['l’Afrique et l’Asie','la Lune','l’Antarctique'], a:0, e:'Les empires coloniaux européens.'},
      {q:'Pendant la guerre, « l’arrière » désigne :', opts:['les civils qui travaillent pour la guerre','les soldats du front','les usines allemandes'], a:0, e:'Femmes, usines, champs : tous mobilisés.'}
    ]},
    {type:'fill', title:'Complète', items:[
      {s:'La machine à {réponse} transforme transports et usines au XIXe siècle', a:['vapeur'], e:'La vapeur.'},
      {s:'Les soldats de 1914-1918 vivent dans des {réponse}', a:['tranchees','tranchées'], e:'Les tranchées du front.'},
      {s:'L’armistice de la Grande Guerre est signé le 11 {réponse} 1918', a:['novembre'], e:'Jour férié en souvenir.'},
      {s:'Les territoires conquis par les Européens à la fin du XIXe siècle : les {réponse}', a:['colonies'], e:'Colonies d’Afrique et d’Asie.'},
      {s:'Le ministre qui rend l’école obligatoire : Jules {réponse}', a:['ferry'], e:'Jules Ferry, 1881-1882.'}
    ]}
  ]}
}
};

// ===== Ajout : questionnaire « Révision » (+6 points par module CM2) pour atteindre >= 100 points =====
(function(){
  var add = function(id, items){
    window.DATACM2.generic[id].lists.push({type:'choice', title:'Révision', items: items});
  };
  add('cm2gram', [
    {q:'Dans « Les enfants jouent dehors », « Les enfants » est :', opts:['le sujet','le COD','un adjectif'], a:0, e:'Qui joue ? Les enfants.'},
    {q:'« Manga » est un mot venu du :', opts:['japonais','anglais','espagnol'], a:0, e:'Manga = japonais.'},
    {q:'La nature de « rapidement » est :', opts:['un adverbe','un nom','un verbe'], a:0, e:'Il décrit comment (vite).'},
    {q:'Dans « Elle offre des fleurs à sa mère », « à sa mère » est :', opts:['un COI','le sujet','un COD'], a:0, e:'Offre à qui ? COI.'},
    {q:'Le contraire de « courageux » est :', opts:['lâche','fort','grand'], a:0, e:'Sans courage.'},
    {q:'« Il a gagné » : « gagné » est :', opts:['un participe passé','un adjectif','un nom'], a:0, e:'Avec avoir, participe passé.'}
  ]);
  add('cm2conj', [
    {q:'Imparfait de « finir » à la 1re personne du pluriel :', opts:['nous finissions','nous finis','nous finîmes'], a:0, e:'Radical finiss- + -ions.'},
    {q:'Passé composé de « aller » à la 3e personne du singulier :', opts:['il est allé','il a allé','il allait'], a:0, e:'Être + participe passé, accord.'},
    {q:'Le verbe avoir à la 3e personne du singulier s’écrit :', opts:['a','à'], a:0, e:'a = verbe avoir ; à = préposition, avec un accent grave.'},
    {q:'« Ses » ou « ces » ? « ___ chaussures sont sales » :', opts:['ces','ses'], a:0, e:'Ces = démonstratif (ces chaussures).'},
    {q:'Imparfait de « être » à la 2e personne du singulier :', opts:['tu étais','tu fus','tu es'], a:0, e:'Étais.'},
    {q:'« Ils ___ (venir) en retard » au passé composé :', opts:['sont venus','ont venus','viennent'], a:0, e:'Être + venus, accord avec ils.'}
  ]);
  add('cm2nombres', [
    {q:'0,5 × 10 =', opts:['5','50','0,05'], a:0, e:'Virgule à droite : 5.'},
    {q:'Les 2/5 de 30 =', opts:['12','15','6'], a:0, e:'30 ÷ 5 × 2 = 12.'},
    {q:'7,8 + 2,5 =', opts:['10,3','9,13','10,13'], a:0, e:'7,8 + 2,5 = 10,3.'},
    {q:'Quel nombre est le plus grand ?', opts:['0,9','0,75','0,09'], a:0, e:'0,9 > 0,75 > 0,09.'},
    {q:'1/4 de 100 =', opts:['25','40','4'], a:0, e:'Le quart de 100.'},
    {q:'Convertis 250 centimes en euros :', opts:['2,50 €','25 €','0,25 €'], a:0, e:'100 centimes = 1 €.'}
  ]);
  add('cm2geo', [
    {q:'Aire d’un rectangle de 5 cm sur 3 cm :', opts:['15 cm²','16 cm','8 cm²'], a:0, e:'L × l = 5 × 3 = 15 cm².'},
    {q:'Périmètre d’un carré de côté 4 cm :', opts:['16 cm','8 cm','4 cm'], a:0, e:'4 × 4 = 16 cm.'},
    {q:'50 % de 80 =', opts:['40','8','50'], a:0, e:'La moitié de 80.'},
    {q:'25 % de 200 =', opts:['50','25','100'], a:0, e:'Le quart de 200.'},
    {q:'Aire d’un triangle de base 6 cm et hauteur 4 cm :', opts:['12 cm²','24 cm²','10 cm²'], a:0, e:'(6 × 4) ÷ 2 = 12 cm².'},
    {q:'Sur une échelle 1:100, 1 cm représente :', opts:['100 cm = 1 m','10 cm','1 km'], a:0, e:'1 cm = 100 cm = 1 m.'}
  ]);
  add('cm2rev', [
    {q:'La Révolution française commence en :', opts:['1789','1815','1914'], a:0, e:'Prise de la Bastille, 14 juillet 1789.'},
    {q:'La Déclaration des droits de l’homme et du citoyen date de :', opts:['1789','1804','1848'], a:0, e:'Août 1789.'},
    {q:'Napoléon se fait couronner empereur en :', opts:['1804','1789','1815'], a:0, e:'2 décembre 1804.'},
    {q:'Le Code civil (Code Napoléon) date de :', opts:['1804','1848','1958'], a:0, e:'1804.'},
    {q:'« Liberté, Égalité, Fraternité » est la :', opts:['devise de la République','loi de 1789','marque de voiture'], a:0, e:'Devise nationale.'},
    {q:'La fin de l’Empire de Napoléon :', opts:['1815 (Waterloo)','1804','1830'], a:0, e:'Défaite de Waterloo, 1815.'}
  ]);
  add('cm2indus', [
    {q:'La machine à vapeur est associée à :', opts:['James Watt','Newton','Edison'], a:0, e:'James Watt, 1769.'},
    {q:'La Première Guerre mondiale a lieu de :', opts:['1914-1918','1939-1945','1870-1871'], a:0, e:'1914-1918.'},
    {q:'Les « poilus » sont :', opts:['les soldats de 14-18','les mineurs','les marins'], a:0, e:'Surnom des soldats français.'},
    {q:'La ville française de la soie qui grandit avec l’industrie au XIXe siècle :', opts:['Lyon','Paris','Marseille'], a:0, e:'Lyon, capitale de la soie, et ses usines textiles.'},
    {q:'La colonisation au XIXe siècle :', opts:['l’extension des empires européens en Afrique et Asie','la conquête de l’Amérique','la décolonisation'], a:0, e:'Empires coloniaux.'},
    {q:'Le traité de Versailles (fin de la Grande Guerre) est signé en :', opts:['1919','1918','1920'], a:0, e:'28 juin 1919.'}
  ]);
})();


// ===== Ajout : fiches et leçons du cahier de vacances CM2 « Vers la 6ème » (Pass-education) =====
(function(){
  var push = function(sec, items){
    Object.keys(items).forEach(function(id){
      var arr = window.DATACM2[sec][id] = window.DATACM2[sec][id] || [];
      items[id].forEach(function(x){ arr.push(x); });
    });
  };
  push('fiches', {
    cm2gram: [
      '<h2>Fiche — le groupe nominal et la phrase</h2>',
      '<p><b>Nom-noyau</b> : le chef du groupe nominal. Il peut être complété par un <b>adjectif qualificatif</b> (une page blanche) ou un <b>complément du nom</b> (l’eau de source).</p>',
      '<p>Phrase <b>verbale</b> : elle a un verbe conjugué. Phrase <b>non verbale</b> : aucune (Quelle belle journée !).</p>',
      '<p>Types de phrases : déclarative (.), interrogative (?), exclamative (!).</p>',
      '<p>Dans la phrase : <b>sujet</b> (jaune) + <b>prédicat</b> (rouge) + <b>complément de phrase</b> (vert : lieu, temps, cause, but, manière).</p>'
    ],
    cm2conj: [
      '<h2>Fiche — homophones et accords</h2>',
      '<p><b>et</b> (ajoute) / <b>est</b> (être) ; <b>son</b> (possessif) / <b>sont</b> (être) ; <b>a</b> (avoir) / <b>à</b> (préposition) ; <b>on</b> (pronom) / <b>ont</b> (avoir) ; <b>ce</b> (démonstratif) / <b>se</b> (pronom) ; <b>leur</b> (pronom) / <b>leurs</b> (possessif pluriel).</p>',
      '<p><b>Accord de l’adjectif</b> : des pulls neufs et doux, une chemise repassée, de grosses moustaches grises.</p>',
      '<p><b>Participe passé</b> : avec être (et les pronominaux) il s’accorde (la caravane est passée, les touristes étaient installés) ; avec avoir, pas d’accord (ils ont ramassé).</p>',
      '<p><b>Mots en ap/ac</b> : appareil, appartement, apercevoir / accident, acacia ; double p ou c selon le mot.</p>'
    ],
    cm2nombres: [
      '<h2>Fiche — grands nombres et décimaux</h2>',
      '<p>Lire et écrire : cent-cinq-mille-neuf = 105 009 ; un espace entre chaque classe.</p>',
      '<p><b>Encadrer</b> : 12 000 &lt; 12 348 &lt; 13 000 (entre deux milliers) ; 25 &lt; 25,896 &lt; 26 (entre deux entiers consécutifs).</p>',
      '<p><b>Multiplier par 10, 100, 1 000</b> : la virgule va à droite (36,58 × 10 = 365,8). <b>Diviser</b> : elle va à gauche (63,28 ÷ 10 = 6,328).</p>',
      '<p><b>Fraction vers décimal</b> : 6/10 = 0,6 ; 8/100 = 0,08 ; 205/10 = 20,5. <b>Décomposer</b> : 5/4 = 1 + 1/4.</p>'
    ],
    cm2geo: [
      '<h2>Fiche — mesures et périmètres</h2>',
      '<p><b>Longueurs</b> : km, hm, dam, m, dm, cm, mm ; chaque unité vaut 10 fois la suivante. 8 km = 8 000 m ; 75 cm = 0,75 m.</p>',
      '<p><b>Contenances</b> : 1 l = 10 dl = 100 cl = 1 000 ml. <b>Masses</b> : 1 t = 1 000 kg ; 1 q = 100 kg ; 1 kg = 1 000 g.</p>',
      '<p><b>Durées</b> : 6h30 = 390 min ; 7 200 s = 120 min = 2 h.</p>',
      '<p><b>Périmètre</b> = somme des côtés (rectangle : (L + l) × 2). <b>Aire du rectangle</b> = L × l, en cm², m².</p>'
    ]
  });
  push('lessons', {
    cm2gram: [
      '<h2>1. Sujet, prédicat, compléments</h2>',
      '<p>Surligne le sujet (qui ?), le prédicat (le verbe et son complément), puis le complément de phrase (où ? quand ? pourquoi ? comment ?). Ex. : « Tous les jours, les chauves-souris s’envolent. » → « Tous les jours » = complément de phrase, « les chauves-souris » = sujet.</p>',
      '<h2>2. Attribut du sujet</h2>',
      '<p>Après être, sembler, paraître, se nommer, rester : « La chorale était magnifique. » L’attribut peut être un adjectif, un nom, un GN ou un infinitif.</p>',
      '<h2>3. Les déterminants</h2>',
      '<p>Articles (le, une), possessifs (leur, mes), démonstratifs (cette), interrogatifs/exclamatifs (quel), quantité indéfinie (quelques, plusieurs).</p>',
      '<h2>4. Phrase simple et complexe</h2>',
      '<p>Une phrase complexe a plusieurs verbes conjugués, reliés par qui, et, car… : « Les fourmis sont des insectes qui possèdent six pattes. » Négation : quelque chose → rien, quelqu’un → personne, un ticket → pas de ticket.</p>'
    ],
    cm2conj: [
      '<h2>1. Présent de l’indicatif</h2>',
      '<p>Verbes en -er, venir, faire, prendre, pouvoir, vouloir, voir : je fais, il vient, tu prends, elle veut, vous voyez. Terminaisons : -s, -s, -e/-t, -ons, -ez, -ent.</p>',
      '<h2>2. Futur simple</h2>',
      '<p>Infinitif + -ai, -as, -a, -ons, -ez, -ont : je prendrai, nous serons, vous ferez, tu voudras, nous verrons.</p>',
      '<h2>3. Imparfait</h2>',
      '<p>Nous au présent sans -ons + -ais, -ais, -ait, -ions, -iez, -aient : nous aimions, tu habitais, ils nageaient, elle était.</p>',
      '<h2>4. Passé composé et infinitif</h2>',
      '<p>Avoir ou être au présent + participe passé : « Il a demandé », « Elle est venue ». Infinitif : grandir, être, aller, partir, prendre, dormir.</p>',
      '<h2>5. Féminin et pluriel</h2>',
      '<p>Patineur → patineuse, administrateur → administratrice ; journal → journaux. Lettres finales muettes : le repos, un arrêt, le rang, le bord, du sang.</p>'
    ],
    cm2nombres: [
      '<h2>1. Numération décimale</h2>',
      '<p>Chiffre des / nombre de : dans 124 563, le chiffre des centaines est 5, le nombre de centaines est 1 245. Décomposer : 604 020 = 600 000 + 4 000 + 20.</p>',
      '<h2>2. Comparer et ranger</h2>',
      '<p>Décimaux : 0,6243 &lt; 64,253 &lt; 642,53 &lt; 6 245,3. Entier le plus proche : 25,8 → 26 ; 0,004 → 0.</p>',
      '<h2>3. Les fractions</h2>',
      '<p>Prendre une fraction d’un nombre : diviser par le dénominateur, multiplier par le numérateur. 3/4 de 100 = 75 ; 20/100 de 100 = 20 ; 1/5 de 100 = 20.</p>',
      '<h2>4. Opérations</h2>',
      '<p>Addition/soustraction : virgules et unités alignées. Multiplication : 524 × 64 = 33 536. Division : 536 ÷ 5 = 107 reste 1. <b>Multiples</b> : 24, 32, 40, 64, 80 sont multiples de 8.</p>'
    ],
    cm2geo: [
      '<h2>1. Droites et figures</h2>',
      '<p>Droites <b>perpendiculaires</b> : elles se coupent à angle droit. <b>Parallèles</b> : jamais de point commun. Symétrie : le symétrique est à la même distance de l’axe, de l’autre côté.</p>',
      '<h2>2. Quadrilatères et triangles</h2>',
      '<p>Un quadrilatère a 4 côtés ; le triangle n’en est pas un. Rectangle : 4 angles droits, diagonales de même longueur. Losange : 4 côtés égaux, diagonales perpendiculaires. Le carré a toutes les propriétés. Triangles : rectangle, isocèle, équilatéral, quelconque.</p>',
      '<h2>3. Angles et cercle</h2>',
      '<p>Angle <b>droit</b> (90°), <b>aigu</b> (moins), <b>obtus</b> (plus). Cercle : centre, rayon, diamètre (deux fois le rayon).</p>',
      '<h2>4. Proportionnalité et échelles</h2>',
      '<p>Vitesse : d = v × t (24 km/h pendant 4 h = 96 km). Pourcentages : 10 % de 250 000 = 25 000. Échelle d’un plan : 1 cm sur le plan = 2 m en vrai.</p>'
    ]
  });
})();

// ===== Enrichissement CM2 vérifié (15/12/2026 — règle CONTENT_RULES.md, sources en ligne confirmées) =====
(function(){
  var push = function(sec, items){
    Object.keys(items).forEach(function(id){
      var arr = window.DATACM2[sec][id] = window.DATACM2[sec][id] || [];
      items[id].forEach(function(x){ arr.push(x); });
    });
  };
  push('fiches', {
    cm2gram: [
      '<h2>Fiche — pièges nature/fonction</h2>',
      '<p>Un même mot peut changer de nature : « un grand garçon » (adjectif) / « le grand de la classe » (nom). Toujours regarder le mot DANS sa phrase.</p>',
      '<p>Le pronom remplace un nom pour éviter la répétition : « Marie chante. Elle chante. » (elle = sujet).</p>'
    ],
    cm2conj: [
      '<h2>Fiche — leur/leurs et tout/tous</h2>',
      '<p><b>leur</b> (singulier) : ils donnent leur avis. <b>leurs</b> (pluriel) : ils donnent leurs avis. Devant un verbe, « leur » est un pronom invariable : on leur parle.</p>',
      '<p><b>tout</b> peut être adjectif (toute la journée), nom (en tout) ou adverbe (tout content). Au féminin devant une consonne : toute, toutes.</p>'
    ],
    cm2nombres: [
      '<h2>Fiche — multiplier avec des décimaux</h2>',
      '<p>Multiplier un décimal par un entier : 2,5 × 4 = 10 (25 × 4 = 100, puis on replace la virgule d\'un rang). <b>Piège</b> : multiplier par 0,1, c\'est diviser par 10 (3 × 0,1 = 0,3).</p>',
      '<p><b>Ordre de grandeur</b> : 4,8 × 6 ≈ 5 × 6 = 30. Le résultat exact (28,8) doit rester proche : sinon, il y a une erreur à chercher.</p>'
    ],
    cm2geo: [
      '<h2>Fiche — unités d\'aire et volume</h2>',
      '<p>1 m² = 100 dm² = 10 000 cm² ; 1 cm² = 100 mm². Chaque unité d\aire vaut <b>100 fois</b> la suivante (pas 10 !).</p>',
      '<p>Volume du pavé droit = longueur × largeur × hauteur (cm³, m³). 1 L = 1 dm³.</p>'
    ],
    cm2rev: [
      '<h2>Fiche — de 1789 à la République : les étapes</h2>',
      '<p>Mai 1789 : le roi convoque les <b>États généraux</b> (noblesse, clergé, tiers état). 20 juin : <b>serment du Jeu de Paume</b>. Nuit du <b>4 août 1789</b> : abolition des privilèges.</p>',
      '<p><b>Piège d\'examen</b> : Bastille (juillet 1789) avant la République (1792), elle-même avant l\'Empire (1804). Range toujours les dates dans l\'ordre.</p>'
    ],
    cm2indus: [
      '<h2>Fiche — inventions et arrière</h2>',
      '<p>Fin XIXe : l\'<b>électricité</b> éclaire les villes, l\'<b>automobile</b> et le train rapprochent les distances. Le 25 juillet 1909, <b>Louis Blériot</b> traverse la Manche en avion.</p>',
      '<p>Grande Guerre : <b>Clémenceau</b> dirige la France à partir de 1917 (« le père la Victoire »). Les femmes remplacent les hommes au front : c\'est l\'arrière.</p>'
    ]
  });
})();
