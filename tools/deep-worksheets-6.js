/* Kids Learning Hub — deeper guide sections, worksheets batch 6 (2026-12).
   Rendered by tools/deep-guide.js.                                        */
'use strict';

/* The three seasonal maths pages share the same five sheet types. */
function seasonal(en, fr, es, ar) {
  return {
    learn: {
      en: ['Counting pictures and writing the number.', 'Addition and subtraction with themed pictures.', `Times tables and mixed sums for older children — all with a ${en} theme.`],
      fr: ['Compter des images et écrire le nombre.', 'Additions et soustractions avec des images à thème.', `Les tables et des calculs variés pour les plus grands — le tout sur le thème ${fr}.`],
      es: ['Contar dibujos y escribir el número.', 'Sumas y restas con dibujos temáticos.', `Tablas y cálculos variados para los mayores, todo con el tema ${es}.`],
      ar: ['عدّ الصور وكتابة العدد.', 'الجمع والطرح بصور مرتبطة بالموضوع.', `جداول الضرب وعمليات متنوّعة للأكبر سنًا — كلها بموضوع ${ar}.`],
    },
    mistakes: {
      en: [['Choosing a sheet that is too hard because the theme is exciting.', 'Pick the level your child already handles; the theme is the motivation, the maths should feel easy enough to start.'], ['Counting the decorated pictures twice.', 'Mark each picture with a dot as it is counted, the same habit as on any counting sheet.']],
      fr: [['Choisir une fiche trop difficile parce que le thème est attirant.', 'Prenez le niveau que l’enfant maîtrise déjà ; le thème motive, le calcul doit sembler assez facile pour commencer.'], ['Compter deux fois les images décorées.', 'Pointez chaque image comptée, la même habitude que sur toute fiche de dénombrement.']],
      es: [['Elegir una ficha demasiado difícil porque el tema atrae.', 'Elegid el nivel que el niño ya domina; el tema motiva y el cálculo debe parecer lo bastante fácil para empezar.'], ['Contar dos veces los dibujos decorados.', 'Marcad con un punto cada dibujo contado, el mismo hábito que en cualquier ficha de contar.']],
      ar: [['اختيار ورقة صعبة جدًا لأن الموضوع جذّاب.', 'اختاروا المستوى الذي يتقنه الطفل؛ فالموضوع للتحفيز، والحساب يجب أن يبدو سهلًا بما يكفي للبدء.'], ['عدّ الصور المزخرفة مرتين.', 'ضعوا نقطة على كل صورة عند عدّها، وهي العادة نفسها في كل أوراق العدّ.']],
    },
  };
}

module.exports = {

'compare-fractions': {
  learn: {
    en: ['Comparing fractions using bars of the same length.', 'Understanding that more pieces means smaller pieces.', 'Using the symbols <, > and =.'],
    fr: ['Comparer des fractions avec des bandes de même longueur.', 'Comprendre que plus de parts signifie des parts plus petites.', 'Utiliser les signes <, > et =.'],
    es: ['Comparar fracciones con barras de la misma longitud.', 'Entender que más partes significa partes más pequeñas.', 'Usar los signos <, > y =.'],
    ar: ['مقارنة الكسور باستعمال أشرطة بالطول نفسه.', 'فهم أن عددًا أكبر من الأجزاء يعني أجزاء أصغر.', 'استعمال الرموز < و> و=.'],
  },
  mistakes: {
    en: [['Thinking 1/8 is bigger than 1/3 because 8 is bigger than 3.', 'Shade both bars: cutting into 8 pieces makes each piece smaller than cutting into 3.'], ['Pointing the symbol the wrong way.', 'The open side faces the bigger fraction — the “mouth” eats the bigger amount.']],
    fr: [['Croire que 1/8 est plus grand que 1/3 parce que 8 est plus grand que 3.', 'Coloriez les deux bandes : couper en 8 donne des parts plus petites que couper en 3.'], ['Tourner le signe dans le mauvais sens.', 'Le côté ouvert est tourné vers la plus grande fraction — la « bouche » mange la plus grande part.']],
    es: [['Creer que 1/8 es mayor que 1/3 porque 8 es mayor que 3.', 'Colorea las dos barras: cortar en 8 da trozos más pequeños que cortar en 3.'], ['Poner el signo al revés.', 'El lado abierto mira hacia la fracción mayor: la «boca» se come la cantidad más grande.']],
    ar: [['الاعتقاد أن 1/8 أكبر من 1/3 لأن 8 أكبر من 3.', 'لوّنوا الشريطين: التقسيم إلى 8 أجزاء يعطي أجزاء أصغر من التقسيم إلى 3.'], ['وضع الرمز في الاتجاه الخاطئ.', 'الجهة المفتوحة تتّجه نحو الكسر الأكبر — «الفم» يأكل الكمية الأكبر.']],
  },
  offline: {
    en: 'Share a pizza, a cake or a chocolate bar and ask: would you rather have 1/4 or 1/6? Fold paper strips into halves, quarters and eighths and lay them side by side to compare.',
    fr: 'Partagez une pizza, un gâteau ou une tablette de chocolat et demandez : tu préfères 1/4 ou 1/6 ? Pliez des bandes de papier en demis, quarts et huitièmes et posez-les côte à côte pour comparer.',
    es: 'Repartid una pizza, un pastel o una tableta de chocolate y preguntad: ¿prefieres 1/4 o 1/6? Doblad tiras de papel en mitades, cuartos y octavos y ponedlas una al lado de otra para comparar.',
    ar: 'تقاسموا بيتزا أو كعكة أو لوح شوكولاتة واسألوا: هل تفضّل 1/4 أم 1/6؟ واطووا أشرطة ورقية إلى أنصاف وأرباع وأثمان، وضعوها جنبًا إلى جنب للمقارنة.',
  },
  faq: {
    en: [['How do you compare fractions with different denominators without bars?', 'Later, children rewrite both fractions with the same denominator (equivalent fractions) and compare the numerators. The bars build the intuition that makes that method make sense.']],
    fr: [['Comment comparer sans bandes des fractions de dénominateurs différents ?', 'Plus tard, on réécrit les deux fractions avec le même dénominateur (fractions égales) et on compare les numérateurs. Les bandes construisent l’intuition qui donne du sens à cette méthode.']],
    es: [['¿Cómo se comparan sin barras fracciones con distinto denominador?', 'Más adelante se escriben las dos con el mismo denominador (fracciones equivalentes) y se comparan los numeradores. Las barras crean la intuición que da sentido a ese método.']],
    ar: [['كيف نقارن دون أشرطة كسورًا مختلفة المقامات؟', 'لاحقًا يكتب الطفل الكسرين بالمقام نفسه (كسور متكافئة) ويقارن البسطين. والأشرطة تبني الحدس الذي يعطي معنى لهذه الطريقة.']],
  },
},

'halloween-math': Object.assign(seasonal('Halloween', 'd’Halloween', 'de Halloween', 'الخريف'), {
  offline: {
    en: 'Count and sort sweets after trick-or-treating: by colour, by type, in groups of ten. Pumpkin seeds make great counters, and dividing the sweets fairly between siblings is real division.',
    fr: 'Comptez et triez les bonbons après la tournée d’Halloween : par couleur, par sorte, par paquets de dix. Les graines de citrouille font de très bons jetons, et partager équitablement les bonbons entre frères et sœurs, c’est une vraie division.',
    es: 'Contad y clasificad los caramelos después de Halloween: por color, por tipo, en grupos de diez. Las pipas de calabaza son estupendas fichas, y repartir los caramelos de forma justa entre hermanos es una división de verdad.',
    ar: 'عُدّوا أوراق الخريف أو الجوز أو الحلوى وصنّفوها: حسب اللون والنوع وفي مجموعات من عشرة. وبذور اليقطين علامات عدّ ممتازة، وتقسيم الحلوى بالعدل بين الإخوة قسمة حقيقية.',
  },
  faq: {
    en: [['Can we use these sheets in a classroom party?', 'Yes. Print a mix of levels and let children choose; the five sheet types mean a whole class from age 3 to 10 can work on the same theme at once.']],
    fr: [['Peut-on utiliser ces fiches pour une fête en classe ?', 'Oui. Imprimez plusieurs niveaux et laissez les enfants choisir ; les cinq types de fiches permettent à toute une classe de 3 à 10 ans de travailler sur le même thème.']],
    es: [['¿Se pueden usar en una fiesta de clase?', 'Sí. Imprimid varios niveles y que los niños elijan; los cinco tipos de ficha permiten a toda una clase de 3 a 10 años trabajar a la vez con el mismo tema.']],
    ar: [['هل يمكن استعمال هذه الأوراق في حفل بالقسم؟', 'نعم. اطبعوا مستويات متعدّدة ودعوا الأطفال يختارون؛ فالأنواع الخمسة تسمح لقسم كامل من 3 إلى 10 سنوات بالعمل على الموضوع نفسه.']],
  },
}),

'thanksgiving-math': Object.assign(seasonal('Thanksgiving', 'des récoltes d’automne', 'de la cosecha de otoño', 'الحصاد'), {
  offline: {
    en: 'Involve your child in the meal: count plates and forks for the guests, double a recipe, or share a pie into equal slices. Writing a “thankful list” and counting the items keeps the theme going after the worksheet.',
    fr: 'Faites participer l’enfant en cuisine : compter les assiettes et les fourchettes pour les invités, doubler une recette, partager une tarte aux pommes en parts égales. Compter les fruits rapportés du marché prolonge le thème après la fiche.',
    es: 'Haz que el niño participe en la cocina: contar platos y tenedores para los invitados, doblar una receta o repartir una tarta de manzana en porciones iguales. Contar la fruta traída del mercado prolonga el tema después de la ficha.',
    ar: 'أشركوا الطفل في المطبخ: عدّ الصحون والشوك للضيوف، ومضاعفة وصفة، وتقسيم فطيرة تفاح إلى أجزاء متساوية. وعدّ الفواكه المشتراة من السوق يمدّد الموضوع بعد الورقة.',
  },
  faq: {
    en: [['Are these sheets useful outside the United States?', 'Yes. The maths is the same everywhere; the turkeys, pies and corn simply make an autumn theme that works for any harvest celebration.']],
    fr: [['Ces fiches conviennent-elles à toutes les familles ?', 'Oui. En français, le thème est celui des récoltes d’automne, sans fête particulière : pommes, citrouilles et maïs rendent le calcul plus attrayant pour tous.']],
    es: [['¿Sirven estas fichas para todas las familias?', 'Sí. En español el tema es la cosecha de otoño, sin ninguna fiesta concreta: manzanas, calabazas y maíz hacen el cálculo más atractivo para todos.']],
    ar: [['هل تناسب هذه الأوراق كل العائلات؟', 'نعم. في النسخة العربية الموضوع هو موسم الحصاد دون أي احتفال خاص: التفاح واليقطين والذرة تجعل الحساب أكثر جاذبية للجميع.']],
  },
}),

'winter-math': Object.assign(seasonal('winter', 'de l’hiver', 'de invierno', 'الشتاء'), {
  offline: {
    en: 'Use the season: count snowflakes on a window, measure how much snow fell, share biscuits between guests, or work out how many days are left until the holidays on the calendar.',
    fr: 'Profitez de la saison : comptez les flocons sur la vitre, mesurez la hauteur de neige, partagez des biscuits entre les invités, ou calculez sur le calendrier combien de jours il reste avant les vacances.',
    es: 'Aprovechad la estación: contad copos en la ventana, medid cuánta nieve ha caído, repartid galletas entre los invitados o calculad en el calendario cuántos días faltan para las vacaciones.',
    ar: 'استفيدوا من الفصل: عُدّوا ندف الثلج على النافذة، وقيسوا ارتفاع الثلج، وقسّموا البسكويت على الضيوف، أو احسبوا في اليومية كم يومًا بقي على العطلة.',
  },
  faq: {
    en: [['Can these sheets keep skills fresh over the holidays?', 'Yes. Ten minutes every two or three days is enough to keep facts from slipping, and the winter theme makes it feel like part of the holiday rather than homework.']],
    fr: [['Ces fiches aident-elles à garder les acquis pendant les vacances ?', 'Oui. Dix minutes tous les deux ou trois jours suffisent pour ne pas oublier, et le thème de l’hiver en fait une partie des vacances plutôt que des devoirs.']],
    es: [['¿Ayudan estas fichas a no perder lo aprendido en vacaciones?', 'Sí. Diez minutos cada dos o tres días bastan para no olvidar, y el tema de invierno lo hace parte de las vacaciones y no deberes.']],
    ar: [['هل تساعد هذه الأوراق على حفظ المكتسبات خلال العطلة؟', 'نعم. عشر دقائق كل يومين أو ثلاثة تكفي حتى لا تُنسى النتائج، وموضوع الشتاء يجعلها جزءًا من العطلة لا واجبًا منزليًا.']],
  },
}),

'name-tracing': {
  learn: {
    en: ['Writing their own name with correct letter shapes.', 'Starting with a capital and continuing in small letters.', 'Pencil control by tracing light models.'],
    fr: ['Écrire son prénom avec des lettres bien formées.', 'Commencer par une majuscule et continuer en minuscules.', 'Maîtriser le crayon en repassant des modèles clairs.'],
    es: ['Escribir su propio nombre con letras bien formadas.', 'Empezar con mayúscula y seguir en minúsculas.', 'Controlar el lápiz repasando modelos claros.'],
    ar: ['كتابة اسمه بحروف حسنة التشكيل.', 'البدء بحرف كبير ثم المتابعة بحروف صغيرة (في الحروف اللاتينية).', 'التحكّم في القلم بتتبّع نماذج فاتحة.'],
  },
  mistakes: {
    en: [['Writing the whole name in capitals.', 'Show that only the first letter is a capital; the rest of the name is written in small letters.'], ['Starting letters at the bottom.', 'Most letters start at the top; trace the first model together slowly, saying where to start.']],
    fr: [['Écrire tout le prénom en majuscules.', 'Montrez que seule la première lettre est une majuscule ; le reste s’écrit en minuscules.'], ['Commencer les lettres par le bas.', 'La plupart des lettres commencent en haut ; repassez lentement le premier modèle ensemble en disant où commencer.']],
    es: [['Escribir todo el nombre en mayúsculas.', 'Enseña que solo la primera letra es mayúscula; el resto del nombre va en minúsculas.'], ['Empezar las letras por abajo.', 'Casi todas las letras empiezan arriba; repasad juntos despacio el primer modelo diciendo dónde empezar.']],
    ar: [['كتابة الاسم كله بحروف كبيرة.', 'بيّنوا أن الحرف الأول وحده كبير في الأسماء اللاتينية؛ أما في العربية فركّزوا على وصل الحروف بشكل صحيح.'], ['بدء الحروف من الأسفل.', 'أغلب الحروف تبدأ من الأعلى؛ تتبّعوا النموذج الأول معًا ببطء مع تحديد نقطة البداية.']],
  },
  offline: {
    en: 'Let your child sign their drawings, write their name on birthday cards and label their belongings. Writing the name in sand, with a finger in flour or with chalk outside makes the movement stick without paper.',
    fr: 'Laissez l’enfant signer ses dessins, écrire son prénom sur les cartes d’anniversaire et étiqueter ses affaires. Écrire le prénom dans le sable, du doigt dans la farine ou à la craie dehors ancre le geste sans papier.',
    es: 'Deja que el niño firme sus dibujos, escriba su nombre en tarjetas de cumpleaños y etiquete sus cosas. Escribir el nombre en la arena, con el dedo en harina o con tiza fuera fija el movimiento sin papel.',
    ar: 'دعوا الطفل يوقّع رسوماته، ويكتب اسمه على بطاقات أعياد الميلاد، ويضع اسمه على أغراضه. وكتابة الاسم على الرمل، أو بالإصبع في الدقيق، أو بالطباشير في الخارج يثبّت الحركة دون ورق.',
  },
  faq: {
    en: [['Can I make sheets for several children?', 'Yes. Type each name in turn and print a page for each — handy for siblings or a whole class at the start of the school year.']],
    fr: [['Puis-je faire des fiches pour plusieurs enfants ?', 'Oui. Tapez chaque prénom à tour de rôle et imprimez une page pour chacun — pratique pour une fratrie ou une classe entière à la rentrée.']],
    es: [['¿Puedo hacer fichas para varios niños?', 'Sí. Escribid cada nombre por turno e imprimid una página para cada uno: práctico para hermanos o para toda una clase al empezar el curso.']],
    ar: [['هل يمكن صنع أوراق لعدّة أطفال؟', 'نعم. اكتبوا كل اسم بالتناوب واطبعوا صفحة لكل طفل — وهذا عملي للإخوة أو لقسم كامل في بداية السنة الدراسية.']],
  },
},

'cursive-writing': {
  learn: {
    en: ['Joining letters with smooth entry and exit strokes.', 'Keeping a steady slant and size.', 'Writing whole words without lifting the pencil.'],
    fr: ['Lier les lettres avec des attaques et des sorties fluides.', 'Garder une inclinaison et une taille régulières.', 'Écrire des mots entiers sans lever le crayon.'],
    es: ['Enlazar las letras con trazos de entrada y salida fluidos.', 'Mantener una inclinación y un tamaño regulares.', 'Escribir palabras enteras sin levantar el lápiz.'],
    ar: ['وصل الحروف بحركات دخول وخروج سلسة.', 'الحفاظ على ميلان وحجم منتظمين.', 'كتابة كلمات كاملة دون رفع القلم.'],
  },
  mistakes: {
    en: [['Lifting the pencil after every letter.', 'Trace slowly and say “and on to the next” at each join; speed comes later.'], ['Loops that grow too big.', 'Point to the guide lines: loops of tall letters reach the top line and no further.']],
    fr: [['Lever le crayon après chaque lettre.', 'Repassez lentement en disant « et on continue » à chaque liaison ; la vitesse viendra plus tard.'], ['Des boucles qui deviennent trop grandes.', 'Montrez les lignes : les boucles des grandes lettres touchent la ligne du haut, pas plus.']],
    es: [['Levantar el lápiz después de cada letra.', 'Repasad despacio diciendo «y seguimos» en cada enlace; la velocidad llegará después.'], ['Bucles que se hacen demasiado grandes.', 'Señala las líneas: los bucles de las letras altas llegan a la línea de arriba, no más.']],
    ar: [['رفع القلم بعد كل حرف.', 'تتبّعوا ببطء مع قول «ونكمل» عند كل وصلة؛ فالسرعة تأتي لاحقًا.'], ['حروف بأحجام غير منتظمة في خط الرقعة.', 'أشيروا إلى السطر: كل حرف يجلس عليه، والحروف النازلة مثل الراء والواو وحدها تنزل تحته.']],
  },
  offline: {
    en: 'Practise the basic shapes big before small: loops and waves in the air, on a whiteboard or in shaving foam on a table. A short daily line — a sentence about the day — builds fluency better than a long weekly page.',
    fr: 'Entraînez les formes de base en grand avant le petit : boucles et vagues dans l’air, sur une ardoise ou dans de la mousse à raser sur la table. Une courte ligne par jour — une phrase sur la journée — rend l’écriture plus fluide qu’une longue page par semaine.',
    es: 'Practicad las formas básicas en grande antes que en pequeño: bucles y ondas en el aire, en una pizarra o en espuma de afeitar sobre la mesa. Una línea corta al día —una frase sobre el día— da más soltura que una página larga a la semana.',
    ar: 'تدرّبوا على الأشكال الأساسية كبيرة قبل الصغيرة: حلقات وأمواج في الهواء، أو على لوح، أو في رغوة الحلاقة على الطاولة. وسطر قصير كل يوم — جملة عن اليوم — يبني السلاسة أفضل من صفحة طويلة كل أسبوع.',
  },
  faq: {
    en: [['Should a left-handed child write cursive differently?', 'Tilt the paper the other way (top to the right) and let the slant be a little less; the letter shapes stay the same.']],
    fr: [['Un enfant gaucher doit-il écrire autrement en cursive ?', 'Inclinez la feuille dans l’autre sens (le haut vers la droite) et acceptez une inclinaison plus légère ; la forme des lettres reste la même.']],
    es: [['¿Un niño zurdo debe escribir la cursiva de otra manera?', 'Inclinad el papel hacia el otro lado (la parte de arriba a la derecha) y aceptad una inclinación menor; la forma de las letras es la misma.']],
    ar: [['هل يكتب الطفل الأعسر الخط المتّصل بطريقة مختلفة؟', 'أميلوا الورقة في الاتجاه الآخر (الأعلى نحو اليمين) واقبلوا ميلانًا أخفّ؛ أما شكل الحروف فيبقى نفسه.']],
  },
},

'dots-and-boxes': {
  learn: {
    en: ['Planning ahead and thinking about the opponent’s move.', 'Counting boxes and keeping score.', 'Spotting chains of boxes.'],
    fr: ['Anticiper et penser au coup de l’adversaire.', 'Compter les cases et tenir le score.', 'Repérer les chaînes de cases.'],
    es: ['Anticiparse y pensar en la jugada del rival.', 'Contar cuadros y llevar la puntuación.', 'Detectar cadenas de cuadros.'],
    ar: ['التخطيط المسبق والتفكير في حركة الخصم.', 'عدّ المربّعات وحساب النقاط.', 'ملاحظة سلاسل المربّعات.'],
  },
  mistakes: {
    en: [['Drawing the third side of a box.', 'A box with three sides is a gift for the other player — look for a line that does not do that.'], ['Grabbing every box at the end without thinking.', 'Older players learn to leave the last two boxes of a chain to keep control; show it once and watch them try it.']],
    fr: [['Tracer le troisième côté d’une case.', 'Une case à trois côtés est un cadeau pour l’adversaire — cherchez un trait qui ne fait pas cela.'], ['Tout prendre à la fin sans réfléchir.', 'Les joueurs plus avancés apprennent à laisser les deux dernières cases d’une chaîne pour garder la main ; montrez-le une fois et laissez-les essayer.']],
    es: [['Trazar el tercer lado de un cuadro.', 'Un cuadro con tres lados es un regalo para el rival: buscad una línea que no haga eso.'], ['Llevarse todos los cuadros al final sin pensar.', 'Los jugadores avanzados aprenden a dejar los dos últimos cuadros de una cadena para mantener el control; enséñalo una vez y deja que lo prueben.']],
    ar: [['رسم الضلع الثالث لمربّع.', 'المربّع ذو الأضلاع الثلاثة هدية للخصم — ابحثوا عن خط لا يفعل ذلك.'], ['أخذ كل المربّعات في النهاية دون تفكير.', 'يتعلّم اللاعبون المتقدّمون ترك آخر مربّعين في السلسلة للحفاظ على المبادرة؛ بيّنوها مرة ودعوهم يجرّبون.']],
  },
  offline: {
    en: 'All you need is a pencil, so it is perfect for restaurants, waiting rooms and car journeys: draw a grid of dots on any paper. Play with a different coloured pen each to make counting easy at the end.',
    fr: 'Il suffit d’un crayon : c’est parfait au restaurant, en salle d’attente ou en voiture — dessinez une grille de points sur n’importe quel papier. Jouez chacun avec une couleur pour compter facilement à la fin.',
    es: 'Solo hace falta un lápiz, así que es perfecto en restaurantes, salas de espera y viajes: dibujad una cuadrícula de puntos en cualquier papel. Jugad cada uno con un color para contar fácilmente al final.',
    ar: 'يكفي قلم واحد، لذا هي مثالية في المطعم وقاعة الانتظار والسفر: ارسموا شبكة نقاط على أي ورقة. والعبوا كلٌّ بلون مختلف ليسهل العدّ في النهاية.',
  },
  faq: {
    en: [['Does the game build maths skills?', 'Yes, quietly: counting and comparing scores, and above all strategic thinking — predicting what happens two moves ahead is the same reasoning used in problem solving.']],
    fr: [['Le jeu développe-t-il des compétences en maths ?', 'Oui, discrètement : compter et comparer les scores, et surtout la stratégie — prévoir ce qui arrivera deux coups plus tard est le même raisonnement qu’en résolution de problèmes.']],
    es: [['¿El juego desarrolla habilidades matemáticas?', 'Sí, sin que se note: contar y comparar puntuaciones y, sobre todo, la estrategia; prever lo que pasará dos jugadas después es el mismo razonamiento que en la resolución de problemas.']],
    ar: [['هل تنمّي اللعبة مهارات رياضية؟', 'نعم، بهدوء: عدّ النقاط ومقارنتها، وقبل كل شيء التفكير الاستراتيجي — فتوقّع ما سيحدث بعد حركتين هو الاستدلال نفسه في حلّ المسائل.']],
  },
},

'sight-words': {
  learn: {
    en: ['Recognising high-frequency words instantly.', 'Reading, tracing and writing each word from memory.', 'Using the words in short sentences.'],
    fr: ['Reconnaître instantanément les mots les plus fréquents.', 'Lire, repasser et écrire chaque mot de mémoire.', 'Utiliser les mots dans de courtes phrases.'],
    es: ['Reconocer al instante las palabras más frecuentes.', 'Leer, repasar y escribir cada palabra de memoria.', 'Usar las palabras en frases cortas.'],
    ar: ['التعرّف الفوري على الكلمات الأكثر تكرارًا.', 'قراءة كل كلمة وتتبّعها وكتابتها من الذاكرة.', 'استعمال الكلمات في جمل قصيرة.'],
  },
  mistakes: {
    en: [['Confusing look-alike words (was/saw, on/no, there/their).', 'Practise them on separate days and point out the first letter before reading.'], ['Trying to sound out irregular words letter by letter.', 'Say the word, spell it aloud while pointing, then say it again — the whole shape is what should stick.']],
    fr: [['Confondre des mots qui se ressemblent (les/des, on/ou, il/le).', 'Travaillez-les des jours différents et faites remarquer la première lettre avant de lire.'], ['Vouloir déchiffrer lettre par lettre des mots irréguliers.', 'Dites le mot, épelez-le à voix haute en montrant les lettres, puis redites-le — c’est la forme entière qui doit rester.']],
    es: [['Confundir palabras parecidas (el/le, son/sol, con/cono).', 'Practicadlas en días distintos y fijaos en la primera letra antes de leer.'], ['Intentar descifrar letra a letra las palabras frecuentes.', 'Di la palabra, deletréala en voz alta señalando las letras y dila otra vez: lo que debe quedar es la forma entera.']],
    ar: [['الخلط بين كلمات متشابهة (في/من، هو/هي).', 'تدرّبوا عليها في أيام مختلفة، ونبّهوا إلى الحرف الأول قبل القراءة.'], ['محاولة تهجئة الكلمات الشائعة حرفًا حرفًا كل مرة.', 'انطقوا الكلمة، ثم تهجّوها بصوت عالٍ مع الإشارة، ثم انطقوها مرة أخرى — فالشكل الكامل هو ما يجب أن يبقى.']],
  },
  offline: {
    en: 'Write sight words on cards and hide them around the house for a word hunt, or play memory with two copies of each. Point them out in bedtime stories: “Can you find ‘the’ on this page?”',
    fr: 'Écrivez les mots-outils sur des cartes et cachez-les dans la maison pour une chasse aux mots, ou jouez au memory avec deux exemplaires de chacun. Repérez-les dans l’histoire du soir : « Tu trouves “le” sur cette page ? »',
    es: 'Escribid las palabras frecuentes en tarjetas y escondedlas por la casa para una búsqueda, o jugad a memoria con dos copias de cada una. Buscadlas en el cuento de la noche: «¿Encuentras “el” en esta página?»',
    ar: 'اكتبوا الكلمات الشائعة على بطاقات وأخفوها في البيت للبحث عنها، أو العبوا لعبة الذاكرة بنسختين من كل كلمة. وابحثوا عنها في قصة ما قبل النوم: «هل تجد كلمة “في” في هذه الصفحة؟»',
  },
  faq: {
    en: [['How many sight words should we practise at once?', 'Three to five new words a week is plenty, mixed with words already known. A word is “learned” when your child reads it instantly in a real book, not just on the card.']],
    fr: [['Combien de mots-outils travailler à la fois ?', 'Trois à cinq nouveaux mots par semaine suffisent, mélangés à des mots déjà connus. Un mot est « appris » quand l’enfant le lit instantanément dans un vrai livre, pas seulement sur la carte.']],
    es: [['¿Cuántas palabras frecuentes practicar a la vez?', 'De tres a cinco palabras nuevas por semana bastan, mezcladas con otras ya conocidas. Una palabra está «aprendida» cuando el niño la lee al instante en un libro de verdad, no solo en la tarjeta.']],
    ar: [['كم كلمة شائعة نتدرّب عليها في المرة؟', 'من ثلاث إلى خمس كلمات جديدة أسبوعيًا تكفي، ممزوجة بكلمات معروفة. وتُعدّ الكلمة «مكتسبة» حين يقرؤها الطفل فورًا في كتاب حقيقي لا على البطاقة فقط.']],
  },
},

'spot-the-difference': {
  learn: {
    en: ['Careful, systematic looking.', 'Comparing details such as colour, size and direction.', 'Concentration and patience.'],
    fr: ['Observer avec soin et méthode.', 'Comparer des détails : couleur, taille, orientation.', 'La concentration et la patience.'],
    es: ['Observar con cuidado y método.', 'Comparar detalles como el color, el tamaño y la orientación.', 'La concentración y la paciencia.'],
    ar: ['الملاحظة الدقيقة والمنظّمة.', 'مقارنة التفاصيل مثل اللون والحجم والاتجاه.', 'التركيز والصبر.'],
  },
  mistakes: {
    en: [['Jumping around the page and missing differences.', 'Compare one row at a time, from left to right, and tick each row when it is checked.'], ['Giving up after finding most of them.', 'Tell your child how many are left and which row to look in — a small clue keeps the challenge fun.']],
    fr: [['Sauter d’un endroit à l’autre et rater des différences.', 'Comparez une ligne à la fois, de gauche à droite, et cochez chaque ligne vérifiée.'], ['Abandonner après en avoir trouvé la plupart.', 'Dites combien il en reste et dans quelle ligne chercher — un petit indice garde le défi amusant.']],
    es: [['Saltar por la página y saltarse diferencias.', 'Comparad una fila cada vez, de izquierda a derecha, y marcad cada fila comprobada.'], ['Rendirse después de encontrar casi todas.', 'Dile cuántas quedan y en qué fila buscar: una pequeña pista mantiene el reto divertido.']],
    ar: [['التنقّل في الصفحة عشوائيًا وتفويت اختلافات.', 'قارنوا سطرًا واحدًا في كل مرة وضعوا علامة على كل سطر تمّ فحصه.'], ['الاستسلام بعد إيجاد أغلبها.', 'أخبروا الطفل كم بقي وفي أي سطر يبحث — فالإشارة الصغيرة تبقي التحدّي ممتعًا.']],
  },
  offline: {
    en: 'Play “what changed?”: your child looks at a tray of objects or at you, closes their eyes, and you move one thing or change something about your clothes. Then swap roles.',
    fr: 'Jouez à « qu’est-ce qui a changé ? » : l’enfant observe un plateau d’objets ou vous regarde, ferme les yeux, et vous déplacez un objet ou changez un détail de votre tenue. Puis on inverse les rôles.',
    es: 'Jugad a «¿qué ha cambiado?»: el niño mira una bandeja de objetos o te mira a ti, cierra los ojos y tú mueves un objeto o cambias algo de tu ropa. Luego cambiad los papeles.',
    ar: 'العبوا «ما الذي تغيّر؟»: ينظر الطفل إلى صينية أشياء أو إليكم، ثم يغمض عينيه، فتنقلون شيئًا أو تغيّرون تفصيلًا في ملابسكم. ثم تبادلوا الأدوار.',
  },
  faq: {
    en: [['Why are the puzzles made of picture grids?', 'A grid makes the search systematic: children can compare cell by cell instead of scanning randomly, which is exactly the careful-checking habit they need in maths and reading.']],
    fr: [['Pourquoi les jeux sont-ils faits de grilles d’images ?', 'La grille rend la recherche méthodique : l’enfant compare case par case au lieu de balayer au hasard — exactement l’habitude de vérification utile en maths et en lecture.']],
    es: [['¿Por qué los juegos son cuadrículas de dibujos?', 'La cuadrícula hace la búsqueda metódica: el niño compara casilla a casilla en vez de mirar al azar, justo el hábito de revisar con cuidado que necesita en matemáticas y lectura.']],
    ar: [['لماذا تتكوّن الألغاز من شبكات صور؟', 'الشبكة تجعل البحث منظّمًا: يقارن الطفل خانة بخانة بدل المسح العشوائي، وهي بالضبط عادة التحقّق الدقيق التي يحتاجها في الرياضيات والقراءة.']],
  },
},

'mystery-picture': {
  learn: {
    en: ['Practising many calculations in one sitting.', 'Matching answers to a colour key.', 'Checking work: a wrong answer shows up as a wrong colour.'],
    fr: ['S’entraîner sur de nombreux calculs d’un coup.', 'Associer les résultats à un code couleur.', 'Se vérifier : un résultat faux se voit comme une mauvaise couleur.'],
    es: ['Practicar muchos cálculos de una sola vez.', 'Relacionar resultados con un código de colores.', 'Autocorregirse: un resultado mal se ve como un color equivocado.'],
    ar: ['التدرّب على عمليات كثيرة في جلسة واحدة.', 'ربط النتائج بمفتاح ألوان.', 'التحقّق الذاتي: النتيجة الخاطئة تظهر لونًا خاطئًا.'],
  },
  mistakes: {
    en: [['Colouring by guessing the picture instead of calculating.', 'Ask for the answer to be written small in each square before colouring.'], ['Losing your place in the grid.', 'Work one row at a time and cover the rows below with a sheet of paper.']],
    fr: [['Colorier en devinant le dessin au lieu de calculer.', 'Demandez d’écrire le résultat en petit dans chaque case avant de colorier.'], ['Se perdre dans la grille.', 'Travaillez une ligne à la fois en cachant les lignes du dessous avec une feuille.']],
    es: [['Colorear adivinando el dibujo en lugar de calcular.', 'Pide que escriba el resultado pequeño en cada cuadro antes de colorear.'], ['Perderse en la cuadrícula.', 'Trabajad una fila cada vez tapando las de abajo con una hoja.']],
    ar: [['التلوين بتخمين الصورة بدل الحساب.', 'اطلبوا كتابة النتيجة صغيرة في كل مربّع قبل التلوين.'], ['الضياع داخل الشبكة.', 'اشتغلوا سطرًا واحدًا في كل مرة مع تغطية السطور السفلى بورقة.']],
  },
  offline: {
    en: 'Split a sheet over two or three days — a 12 × 12 grid is a lot for one sitting. Older children can design their own mystery picture on squared paper and write the sums for a sibling to solve.',
    fr: 'Répartissez une fiche sur deux ou trois jours — une grille de 12 × 12, c’est beaucoup en une fois. Les plus grands peuvent créer leur propre dessin mystère sur papier quadrillé et écrire les calculs pour un frère ou une sœur.',
    es: 'Repartid una ficha en dos o tres días: una cuadrícula de 12 × 12 es mucho de una vez. Los mayores pueden crear su propio dibujo misterioso en papel cuadriculado y escribir las cuentas para un hermano.',
    ar: 'وزّعوا الورقة على يومين أو ثلاثة — فشبكة 12 × 12 كثيرة لجلسة واحدة. ويمكن للأكبر تصميم صورتهم الغامضة على ورق مربّعات وكتابة العمليات ليحلّها أخ أو أخت.',
  },
  faq: {
    en: [['Which operations are available?', 'The levels cover addition, subtraction and times tables, so the same pictures can be used from early primary up to the multiplication years.']],
    fr: [['Quelles opérations sont proposées ?', 'Les niveaux couvrent l’addition, la soustraction et les tables de multiplication : les mêmes dessins servent du début du primaire jusqu’aux années des tables.']],
    es: [['¿Qué operaciones hay?', 'Los niveles cubren la suma, la resta y las tablas de multiplicar, así que los mismos dibujos sirven desde el inicio de primaria hasta los cursos de las tablas.']],
    ar: [['ما العمليات المتوفّرة؟', 'تغطّي المستويات الجمع والطرح وجداول الضرب، فتصلح الصور نفسها من بداية الابتدائي إلى سنوات جداول الضرب.']],
  },
},

'expanded-form': {
  learn: {
    en: ['The value of each digit in a number.', 'Breaking numbers into hundreds, tens and ones — and building them back.', 'Handling zeros as placeholders.'],
    fr: ['La valeur de chaque chiffre dans un nombre.', 'Décomposer un nombre en centaines, dizaines et unités — et le recomposer.', 'Comprendre le zéro qui garde la place.'],
    es: ['El valor de cada cifra en un número.', 'Descomponer números en centenas, decenas y unidades, y recomponerlos.', 'Entender el cero que guarda el lugar.'],
    ar: ['قيمة كل رقم داخل العدد.', 'تفكيك العدد إلى مئات وعشرات ووحدات — ثم إعادة تركيبه.', 'فهم الصفر الذي يحفظ المنزلة.'],
  },
  mistakes: {
    en: [['Writing 347 as 3 + 4 + 7.', 'Ask what the 3 is really worth: it is 3 hundreds, so it is written 300.'], ['Building 500 + 6 as 56.', 'Use a place-value chart: there are no tens, so a 0 must hold the tens place — 506.']],
    fr: [['Écrire 347 = 3 + 4 + 7.', 'Demandez ce que vaut vraiment le 3 : ce sont 3 centaines, donc on écrit 300.'], ['Recomposer 500 + 6 en 56.', 'Utilisez un tableau de numération : il n’y a pas de dizaine, un 0 doit donc garder sa place — 506.']],
    es: [['Escribir 347 como 3 + 4 + 7.', 'Pregunta cuánto vale de verdad el 3: son 3 centenas, así que se escribe 300.'], ['Recomponer 500 + 6 como 56.', 'Usad una tabla de valor posicional: no hay decenas, así que un 0 debe ocupar su lugar: 506.']],
    ar: [['كتابة 347 = 3 + 4 + 7.', 'اسألوا عن القيمة الحقيقية للرقم 3: إنها 3 مئات، فنكتب 300.'], ['تركيب 500 + 6 على شكل 56.', 'استعملوا جدول المنازل: لا توجد عشرات، فيجب أن يحفظ الصفر منزلتها — 506.']],
  },
  offline: {
    en: 'Use money: show 347 with three 100 notes, four 10 coins and seven 1 coins, then write the sum. Reading house numbers, prices and car plates aloud and breaking them up is a quick game on the go.',
    fr: 'Utilisez la monnaie : représentez 347 avec trois billets de 100, quatre pièces de 10 et sept pièces de 1, puis écrivez la somme. Lire à voix haute des numéros de maison, des prix ou des plaques et les décomposer est un jeu rapide en balade.',
    es: 'Usad dinero: representad 347 con tres billetes de 100, cuatro monedas de 10 y siete de 1, y escribid la suma. Leer en voz alta números de portal, precios o matrículas y descomponerlos es un juego rápido de paseo.',
    ar: 'استعملوا النقود: مثّلوا 347 بثلاث أوراق من فئة 100 وأربع قطع من 10 وسبع قطع من 1، ثم اكتبوا المجموع. وقراءة أرقام المنازل والأثمنة ولوحات السيارات بصوت عالٍ وتفكيكها لعبة سريعة أثناء التنقّل.',
  },
  faq: {
    en: [['How does expanded form help with mental maths?', 'It lets children add or subtract by place: 347 + 25 becomes 300 + (40 + 20) + (7 + 5). Most mental strategies are expanded form in disguise.']],
    fr: [['En quoi la décomposition aide-t-elle le calcul mental ?', 'Elle permet de calculer rang par rang : 347 + 25 devient 300 + (40 + 20) + (7 + 5). La plupart des stratégies de calcul mental sont des décompositions déguisées.']],
    es: [['¿Cómo ayuda la descomposición al cálculo mental?', 'Permite sumar o restar por posiciones: 347 + 25 se convierte en 300 + (40 + 20) + (7 + 5). Casi todas las estrategias de cálculo mental son descomposiciones disfrazadas.']],
    ar: [['كيف يساعد التفكيك في الحساب الذهني؟', 'يسمح بالحساب منزلةً منزلةً: 347 + 25 تصبح 300 + (40 + 20) + (7 + 5). وأغلب استراتيجيات الحساب الذهني تفكيكات متنكّرة.']],
  },
},

'shadow-matching': {
  learn: {
    en: ['Recognising objects by their outline.', 'Visual discrimination: noticing small differences in shape.', 'Drawing lines to connect matching pairs.'],
    fr: ['Reconnaître des objets à leur contour.', 'La discrimination visuelle : remarquer de petites différences de forme.', 'Tracer des traits pour relier les paires.'],
    es: ['Reconocer objetos por su contorno.', 'La discriminación visual: notar pequeñas diferencias de forma.', 'Trazar líneas para unir las parejas.'],
    ar: ['التعرّف على الأشياء من خلال حدودها.', 'التمييز البصري: ملاحظة الفروق الصغيرة في الشكل.', 'رسم خطوط لربط الأزواج.'],
  },
  mistakes: {
    en: [['Matching by size alone.', 'Ask your child to trace the outline of the picture with a finger, then find the shadow with the same bumps and edges.'], ['Wobbly lines that cross other pictures.', 'Put a finger on the start and one on the end, then draw from one finger to the other.']],
    fr: [['Associer seulement selon la taille.', 'Demandez à l’enfant de suivre le contour de l’image du doigt, puis de trouver l’ombre avec les mêmes bosses et les mêmes bords.'], ['Des traits tremblés qui traversent d’autres images.', 'Posez un doigt au départ et un à l’arrivée, puis tracez de l’un à l’autre.']],
    es: [['Emparejar solo por el tamaño.', 'Pide al niño que siga con el dedo el contorno del dibujo y busque la sombra con los mismos salientes y bordes.'], ['Líneas temblorosas que cruzan otros dibujos.', 'Poned un dedo en el inicio y otro en el final, y trazad de un dedo al otro.']],
    ar: [['الربط حسب الحجم وحده.', 'اطلبوا من الطفل تتبّع حدود الصورة بإصبعه، ثم إيجاد الظل الذي له النتوءات والحواف نفسها.'], ['خطوط مرتعشة تعبر صورًا أخرى.', 'ضعوا إصبعًا عند البداية وآخر عند النهاية، ثم ارسموا من إصبع إلى الآخر.']],
  },
  offline: {
    en: 'Play with real shadows: shine a torch on toys and guess which one made the shadow, or trace around kitchen objects on paper and match each object to its outline. Shadow puppets with hands are a fun bedtime version.',
    fr: 'Jouez avec de vraies ombres : éclairez des jouets avec une lampe et devinez lequel fait l’ombre, ou tracez le contour d’objets de cuisine sur une feuille et associez chaque objet à son contour. Les ombres chinoises avec les mains en sont une version amusante au coucher.',
    es: 'Jugad con sombras de verdad: iluminad juguetes con una linterna y adivinad cuál hace la sombra, o dibujad el contorno de objetos de cocina en un papel y emparejad cada objeto con su contorno. Las sombras chinescas con las manos son una versión divertida antes de dormir.',
    ar: 'العبوا بظلال حقيقية: سلّطوا مصباحًا على الألعاب وخمّنوا أيّها صنع الظل، أو ارسموا حدود أدوات المطبخ على ورقة واربطوا كل أداة بحدودها. وظلال اليدين على الحائط نسخة ممتعة قبل النوم.',
  },
  faq: {
    en: [['How does this help with reading later?', 'Telling letters apart (b and d, n and h) depends on noticing small differences in outline. Shadow matching trains that same attention to shape, long before letters appear.']],
    fr: [['En quoi cela aide-t-il pour la lecture plus tard ?', 'Distinguer les lettres (b et d, n et h) demande de remarquer de petites différences de contour. Les jeux d’ombres entraînent cette même attention à la forme, bien avant les lettres.']],
    es: [['¿Cómo ayuda esto a leer más adelante?', 'Distinguir letras (b y d, n y h) depende de notar pequeñas diferencias de contorno. Emparejar sombras entrena esa misma atención a la forma mucho antes de las letras.']],
    ar: [['كيف يساعد هذا في القراءة لاحقًا؟', 'تمييز الحروف (ب وت، ج وخ) يتطلّب ملاحظة فروق صغيرة في الشكل. وربط الظلال يدرّب هذا الانتباه نفسه للشكل قبل ظهور الحروف بكثير.']],
  },
},

};
