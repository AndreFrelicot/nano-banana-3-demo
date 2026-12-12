import type { Lang } from "../../../shared/i18n";

// Every user-visible string of Seven Sights, in the 4 languages of the devlog.
// Scene data (secrets, segmentation legend) is keyed by id: scene.<scene>.*, seg.<key>, secret.<id>.*

const fr: Record<string, string> = {
  "meta.title": "Seven Sights",
  "meta.description":
    "Un tableau, sept regards. Chaque regard est une carte produite par Nano Banana 3, et chaque carte cache un secret.",
  "ui.canvas": "Scène interactive",
  "ui.sights": "Regards",
  "ui.reset": "Oublier les secrets trouvés",
  "ui.help": "Comment jouer",
  "ui.counterTitle": "Carnet des secrets (J)",
  "ui.counter": "Carnet · {found} / {total}",
  "ui.lang": "Langue",
  "journal.aria": "Carnet des secrets",
  "journal.title": "Carnet",
  "journal.sub": "Sept secrets, un par regard.",
  "journal.close": "Fermer (J)",
  "journal.sight": "Regard : {name} ({key})",
  "journal.hint": "Quel regard ?",
  "intro.kicker": "Un tableau, sept regards",
  "intro.r1":
    "<b>Chaque regard montre une autre couche du tableau</b> : la lumière, la profondeur, ce que voit l'IA, le mur derrière les objets, la nuit… Changez de regard avec les touches <kbd>1</kbd> à <kbd>7</kbd> ou la barre du bas.",
  "intro.r2":
    "<b>Sept secrets sont cachés, un par regard.</b> Chacun n'existe que dans sa couche : à l'œil nu, il est invisible.",
  "intro.r3":
    "<b>Le carnet donne une énigme par secret.</b> Trouvez le bon regard, approchez le curseur : le halo se réchauffe. Restez immobile une seconde pour le révéler.",
  "intro.go": "Entrer dans le tableau",
  "err.webgl": "WebGL2 est nécessaire pour Seven Sights.",
  "err.generic": "Erreur : {msg}",
  "ai.hover": "Œil de l'IA → {label}",
  "sight.0.name": "Œil nu",
  "sight.0.channel": "image",
  "sight.0.hint": "Le tableau tel quel. Bougez : il a de la profondeur.",
  "sight.1.name": "Lanterne",
  "sight.1.channel": "normales",
  "sight.1.hint":
    "Vous tenez une lanterne. La lumière rasante révèle les reliefs.",
  "sight.2.name": "Sonar",
  "sight.2.channel": "profondeur",
  "sight.2.hint": "Cliquez : l'écho se propage dans la profondeur.",
  "sight.3.name": "Œil de l'IA",
  "sight.3.channel": "segmentation",
  "sight.3.hint": "Ce que la machine comprend de la scène.",
  "sight.4.name": "Spectre",
  "sight.4.channel": "plate",
  "sight.4.hint": "Voir derrière les choses.",
  "sight.5.name": "Nuit",
  "sight.5.channel": "rééclairage",
  "sight.5.hint": "Éteindre les lanternes.",
  "sight.6.name": "Relief",
  "sight.6.channel": "profondeur fine",
  "sight.6.hint":
    "Une lumière rasante sur la profondeur : ce qui est gravé ressort.",
  "sight.7.name": "Diorama",
  "sight.7.channel": "calques",
  "sight.7.hint":
    "Le tableau se déplie en couches. Bougez pour tourner autour.",
  "scene.atelier.title": "L'atelier de l'alchimiste",
  "seg.walkable": "praticable",
  "seg.climbable": "grimpable",
  "seg.solid": "solide",
  "seg.item": "objet interactif",
  "seg.light": "source de lumière",
  "seg.creature": "créature",
  "seg.void": "fond / extérieur",
  "secret.chat.title": "Le gardien endormi",
  "secret.chat.text":
    "L'Œil de l'IA le classe à part : ce n'est pas un objet, c'est une créature.",
  "secret.chat.clue":
    "Sur la plateforme, quelque chose dort. Ce n'est pas un objet, et la machine le sait.",
  "secret.sceau.title": "Le sceau gravé",
  "secret.sceau.text":
    "Une lune et trois étoiles gravées dans l'écorce : elles n'existent que dans les normales.",
  "secret.sceau.clue":
    "Le grand tronc de gauche porte une marque qu'aucune peinture ne montre. Il lui faut une lumière.",
  "secret.galerie.title": "La galerie creuse",
  "secret.galerie.text":
    "L'écho revient trop tard : la profondeur cache un tunnel que la peinture ne montre pas.",
  "secret.galerie.clue":
    "Au-dessus de l'étagère de gauche, le mur sonne creux.",
  "secret.porte.title": "La porte des souris",
  "secret.porte.text":
    "Le buffet la cache, mais la plate (le mur sans les objets) la révèle.",
  "secret.porte.clue":
    "Derrière le petit buffet, quelqu'un de très petit entre et sort.",
  "secret.constellation.title": "La constellation",
  "secret.constellation.text":
    "Sept étoiles en triangle autour d'un œil : elles n'apparaissent que la nuit.",
  "secret.constellation.clue":
    "Quand les lanternes s'éteignent, les étoiles de la fenêtre dessinent un signe.",
  "secret.signature.title": "La signature du peintre",
  "secret.signature.text": "« Lumen », gravé dans la profondeur du plancher.",
  "secret.signature.clue":
    "Le peintre a signé, mais pas avec de la peinture : dans le bois du plancher.",
  "secret.cle.title": "La clé entre deux couches",
  "secret.cle.text":
    "Peinte sur le calque du fond, cachée par le chaudron : il fallait déplier le tableau.",
  "secret.cle.clue":
    "Une clé pend derrière le chaudron, entre deux épaisseurs du tableau.",
};

const en: Record<string, string> = {
  "meta.title": "Seven Sights",
  "meta.description":
    "One painting, seven sights. Each sight is a map produced by Nano Banana 3, and each map hides a secret.",
  "ui.canvas": "Interactive scene",
  "ui.sights": "Sights",
  "ui.reset": "Forget the secrets found",
  "ui.help": "How to play",
  "ui.counterTitle": "Notebook of secrets (J)",
  "ui.counter": "Notebook · {found} / {total}",
  "ui.lang": "Language",
  "journal.aria": "Notebook of secrets",
  "journal.title": "Notebook",
  "journal.sub": "Seven secrets, one per sight.",
  "journal.close": "Close (J)",
  "journal.sight": "Sight: {name} ({key})",
  "journal.hint": "Which sight?",
  "intro.kicker": "One painting, seven sights",
  "intro.r1":
    "<b>Each sight shows another layer of the painting</b>: light, depth, what the AI sees, the wall behind the objects, the night… Switch sights with keys <kbd>1</kbd> to <kbd>7</kbd> or the bar at the bottom.",
  "intro.r2":
    "<b>Seven secrets are hidden, one per sight.</b> Each one only exists in its own layer: to the naked eye, it is invisible.",
  "intro.r3":
    "<b>The notebook gives one riddle per secret.</b> Find the right sight, bring the cursor closer: the halo warms up. Hold still for a second to reveal it.",
  "intro.go": "Step into the painting",
  "err.webgl": "Seven Sights needs WebGL2.",
  "err.generic": "Error: {msg}",
  "ai.hover": "AI eye → {label}",
  "sight.0.name": "Naked eye",
  "sight.0.channel": "image",
  "sight.0.hint": "The painting as it is. Move around: it has depth.",
  "sight.1.name": "Lantern",
  "sight.1.channel": "normals",
  "sight.1.hint":
    "You are holding a lantern. Grazing light reveals the relief.",
  "sight.2.name": "Sonar",
  "sight.2.channel": "depth",
  "sight.2.hint": "Click: the echo travels through the depth.",
  "sight.3.name": "AI eye",
  "sight.3.channel": "segmentation",
  "sight.3.hint": "What the machine understands of the scene.",
  "sight.4.name": "Specter",
  "sight.4.channel": "clean plate",
  "sight.4.hint": "See behind things.",
  "sight.5.name": "Night",
  "sight.5.channel": "relighting",
  "sight.5.hint": "Put out the lanterns.",
  "sight.6.name": "Relief",
  "sight.6.channel": "fine depth",
  "sight.6.hint":
    "Grazing light over the depth: whatever is carved stands out.",
  "sight.7.name": "Diorama",
  "sight.7.channel": "layers",
  "sight.7.hint": "The painting unfolds into layers. Move to turn around it.",
  "scene.atelier.title": "The alchemist's workshop",
  "seg.walkable": "walkable",
  "seg.climbable": "climbable",
  "seg.solid": "solid",
  "seg.item": "interactive object",
  "seg.light": "light source",
  "seg.creature": "creature",
  "seg.void": "background / outside",
  "secret.chat.title": "The sleeping guardian",
  "secret.chat.text":
    "The AI eye sets it apart: it is not an object, it is a creature.",
  "secret.chat.clue":
    "Something is asleep on the platform. It is not an object, and the machine knows it.",
  "secret.sceau.title": "The carved seal",
  "secret.sceau.text":
    "A moon and three stars carved into the bark: they only exist in the normals.",
  "secret.sceau.clue":
    "The big trunk on the left bears a mark that no paint shows. It needs a light.",
  "secret.galerie.title": "The hollow gallery",
  "secret.galerie.text":
    "The echo comes back too late: the depth hides a tunnel the painting does not show.",
  "secret.galerie.clue": "Above the left shelf, the wall sounds hollow.",
  "secret.porte.title": "The mouse door",
  "secret.porte.text":
    "The cupboard hides it, but the clean plate (the wall without the objects) reveals it.",
  "secret.porte.clue":
    "Behind the little cupboard, someone very small comes and goes.",
  "secret.constellation.title": "The constellation",
  "secret.constellation.text":
    "Seven stars in a triangle around an eye: they only appear at night.",
  "secret.constellation.clue":
    "When the lanterns go out, the stars in the window draw a sign.",
  "secret.signature.title": "The painter's signature",
  "secret.signature.text": "“Lumen”, carved into the depth of the floor.",
  "secret.signature.clue":
    "The painter signed, but not with paint: in the wood of the floor.",
  "secret.cle.title": "The key between two layers",
  "secret.cle.text":
    "Painted on the back layer, hidden by the cauldron: you had to unfold the painting.",
  "secret.cle.clue":
    "A key hangs behind the cauldron, between two thicknesses of the painting.",
};

const es: Record<string, string> = {
  "meta.title": "Seven Sights",
  "meta.description":
    "Un cuadro, siete miradas. Cada mirada es un mapa producido por Nano Banana 3, y cada mapa esconde un secreto.",
  "ui.canvas": "Escena interactiva",
  "ui.sights": "Miradas",
  "ui.reset": "Olvidar los secretos encontrados",
  "ui.help": "Cómo jugar",
  "ui.counterTitle": "Cuaderno de secretos (J)",
  "ui.counter": "Cuaderno · {found} / {total}",
  "ui.lang": "Idioma",
  "journal.aria": "Cuaderno de secretos",
  "journal.title": "Cuaderno",
  "journal.sub": "Siete secretos, uno por mirada.",
  "journal.close": "Cerrar (J)",
  "journal.sight": "Mirada: {name} ({key})",
  "journal.hint": "¿Qué mirada?",
  "intro.kicker": "Un cuadro, siete miradas",
  "intro.r1":
    "<b>Cada mirada muestra otra capa del cuadro</b>: la luz, la profundidad, lo que ve la IA, la pared detrás de los objetos, la noche… Cambia de mirada con las teclas <kbd>1</kbd> a <kbd>7</kbd> o con la barra inferior.",
  "intro.r2":
    "<b>Hay siete secretos escondidos, uno por mirada.</b> Cada uno solo existe en su capa: a simple vista es invisible.",
  "intro.r3":
    "<b>El cuaderno da un acertijo por secreto.</b> Encuentra la mirada correcta y acerca el cursor: el halo se calienta. Quédate quieto un segundo para revelarlo.",
  "intro.go": "Entrar en el cuadro",
  "err.webgl": "Seven Sights necesita WebGL2.",
  "err.generic": "Error: {msg}",
  "ai.hover": "Ojo de la IA → {label}",
  "sight.0.name": "Simple vista",
  "sight.0.channel": "imagen",
  "sight.0.hint": "El cuadro tal cual. Muévete: tiene profundidad.",
  "sight.1.name": "Linterna",
  "sight.1.channel": "normales",
  "sight.1.hint": "Llevas una linterna. La luz rasante revela los relieves.",
  "sight.2.name": "Sonar",
  "sight.2.channel": "profundidad",
  "sight.2.hint": "Haz clic: el eco se propaga por la profundidad.",
  "sight.3.name": "Ojo de la IA",
  "sight.3.channel": "segmentación",
  "sight.3.hint": "Lo que la máquina entiende de la escena.",
  "sight.4.name": "Espectro",
  "sight.4.channel": "fondo limpio",
  "sight.4.hint": "Ver detrás de las cosas.",
  "sight.5.name": "Noche",
  "sight.5.channel": "reiluminación",
  "sight.5.hint": "Apagar las linternas.",
  "sight.6.name": "Relieve",
  "sight.6.channel": "profundidad fina",
  "sight.6.hint": "Una luz rasante sobre la profundidad: lo grabado sobresale.",
  "sight.7.name": "Diorama",
  "sight.7.channel": "capas",
  "sight.7.hint":
    "El cuadro se despliega en capas. Muévete para girar a su alrededor.",
  "scene.atelier.title": "El taller del alquimista",
  "seg.walkable": "transitable",
  "seg.climbable": "escalable",
  "seg.solid": "sólido",
  "seg.item": "objeto interactivo",
  "seg.light": "fuente de luz",
  "seg.creature": "criatura",
  "seg.void": "fondo / exterior",
  "secret.chat.title": "El guardián dormido",
  "secret.chat.text":
    "El Ojo de la IA lo clasifica aparte: no es un objeto, es una criatura.",
  "secret.chat.clue":
    "Algo duerme en la plataforma. No es un objeto, y la máquina lo sabe.",
  "secret.sceau.title": "El sello grabado",
  "secret.sceau.text":
    "Una luna y tres estrellas grabadas en la corteza: solo existen en las normales.",
  "secret.sceau.clue":
    "El gran tronco de la izquierda lleva una marca que ninguna pintura muestra. Necesita luz.",
  "secret.galerie.title": "La galería hueca",
  "secret.galerie.text":
    "El eco vuelve demasiado tarde: la profundidad esconde un túnel que la pintura no muestra.",
  "secret.galerie.clue":
    "Encima del estante de la izquierda, la pared suena hueca.",
  "secret.porte.title": "La puerta de los ratones",
  "secret.porte.text":
    "El aparador la esconde, pero el fondo limpio (la pared sin los objetos) la revela.",
  "secret.porte.clue":
    "Detrás del pequeño aparador, alguien muy pequeño entra y sale.",
  "secret.constellation.title": "La constelación",
  "secret.constellation.text":
    "Siete estrellas en triángulo alrededor de un ojo: solo aparecen de noche.",
  "secret.constellation.clue":
    "Cuando se apagan las linternas, las estrellas de la ventana dibujan un signo.",
  "secret.signature.title": "La firma del pintor",
  "secret.signature.text": "«Lumen», grabado en la profundidad del suelo.",
  "secret.signature.clue":
    "El pintor firmó, pero no con pintura: en la madera del suelo.",
  "secret.cle.title": "La llave entre dos capas",
  "secret.cle.text":
    "Pintada en la capa del fondo, escondida por el caldero: había que desplegar el cuadro.",
  "secret.cle.clue":
    "Una llave cuelga detrás del caldero, entre dos espesores del cuadro.",
};

const ptBR: Record<string, string> = {
  "meta.title": "Seven Sights",
  "meta.description":
    "Uma pintura, sete olhares. Cada olhar é um mapa produzido pelo Nano Banana 3, e cada mapa esconde um segredo.",
  "ui.canvas": "Cena interativa",
  "ui.sights": "Olhares",
  "ui.reset": "Esquecer os segredos encontrados",
  "ui.help": "Como jogar",
  "ui.counterTitle": "Caderno de segredos (J)",
  "ui.counter": "Caderno · {found} / {total}",
  "ui.lang": "Idioma",
  "journal.aria": "Caderno de segredos",
  "journal.title": "Caderno",
  "journal.sub": "Sete segredos, um por olhar.",
  "journal.close": "Fechar (J)",
  "journal.sight": "Olhar: {name} ({key})",
  "journal.hint": "Qual olhar?",
  "intro.kicker": "Uma pintura, sete olhares",
  "intro.r1":
    "<b>Cada olhar mostra outra camada da pintura</b>: a luz, a profundidade, o que a IA vê, a parede atrás dos objetos, a noite… Troque de olhar com as teclas <kbd>1</kbd> a <kbd>7</kbd> ou pela barra de baixo.",
  "intro.r2":
    "<b>Sete segredos estão escondidos, um por olhar.</b> Cada um só existe na sua camada: a olho nu, é invisível.",
  "intro.r3":
    "<b>O caderno traz um enigma por segredo.</b> Encontre o olhar certo e aproxime o cursor: o halo esquenta. Fique parado um segundo para revelá-lo.",
  "intro.go": "Entrar na pintura",
  "err.webgl": "O Seven Sights precisa de WebGL2.",
  "err.generic": "Erro: {msg}",
  "ai.hover": "Olho da IA → {label}",
  "sight.0.name": "Olho nu",
  "sight.0.channel": "imagem",
  "sight.0.hint": "A pintura como ela é. Mexa-se: ela tem profundidade.",
  "sight.1.name": "Lanterna",
  "sight.1.channel": "normais",
  "sight.1.hint":
    "Você está segurando uma lanterna. A luz rasante revela os relevos.",
  "sight.2.name": "Sonar",
  "sight.2.channel": "profundidade",
  "sight.2.hint": "Clique: o eco se propaga pela profundidade.",
  "sight.3.name": "Olho da IA",
  "sight.3.channel": "segmentação",
  "sight.3.hint": "O que a máquina entende da cena.",
  "sight.4.name": "Espectro",
  "sight.4.channel": "fundo limpo",
  "sight.4.hint": "Ver por trás das coisas.",
  "sight.5.name": "Noite",
  "sight.5.channel": "reiluminação",
  "sight.5.hint": "Apagar as lanternas.",
  "sight.6.name": "Relevo",
  "sight.6.channel": "profundidade fina",
  "sight.6.hint":
    "Uma luz rasante sobre a profundidade: o que está gravado se destaca.",
  "sight.7.name": "Diorama",
  "sight.7.channel": "camadas",
  "sight.7.hint":
    "A pintura se desdobra em camadas. Mexa-se para girar em volta dela.",
  "scene.atelier.title": "A oficina do alquimista",
  "seg.walkable": "caminhável",
  "seg.climbable": "escalável",
  "seg.solid": "sólido",
  "seg.item": "objeto interativo",
  "seg.light": "fonte de luz",
  "seg.creature": "criatura",
  "seg.void": "fundo / exterior",
  "secret.chat.title": "O guardião adormecido",
  "secret.chat.text":
    "O Olho da IA o classifica à parte: não é um objeto, é uma criatura.",
  "secret.chat.clue":
    "Algo dorme na plataforma. Não é um objeto, e a máquina sabe disso.",
  "secret.sceau.title": "O selo gravado",
  "secret.sceau.text":
    "Uma lua e três estrelas gravadas na casca: elas só existem nas normais.",
  "secret.sceau.clue":
    "O grande tronco da esquerda tem uma marca que nenhuma pintura mostra. Precisa de luz.",
  "secret.galerie.title": "A galeria oca",
  "secret.galerie.text":
    "O eco volta tarde demais: a profundidade esconde um túnel que a pintura não mostra.",
  "secret.galerie.clue": "Acima da prateleira da esquerda, a parede soa oca.",
  "secret.porte.title": "A porta dos ratos",
  "secret.porte.text":
    "O armário a esconde, mas o fundo limpo (a parede sem os objetos) a revela.",
  "secret.porte.clue":
    "Atrás do pequeno armário, alguém bem pequeno entra e sai.",
  "secret.constellation.title": "A constelação",
  "secret.constellation.text":
    "Sete estrelas em triângulo em volta de um olho: elas só aparecem à noite.",
  "secret.constellation.clue":
    "Quando as lanternas se apagam, as estrelas da janela desenham um sinal.",
  "secret.signature.title": "A assinatura do pintor",
  "secret.signature.text": "“Lumen”, gravado na profundidade do assoalho.",
  "secret.signature.clue":
    "O pintor assinou, mas não com tinta: na madeira do assoalho.",
  "secret.cle.title": "A chave entre duas camadas",
  "secret.cle.text":
    "Pintada na camada do fundo, escondida pelo caldeirão: era preciso desdobrar a pintura.",
  "secret.cle.clue":
    "Uma chave está pendurada atrás do caldeirão, entre duas espessuras da pintura.",
};

export const MESSAGES: Record<Lang, Record<string, string>> = {
  fr,
  en,
  es,
  "pt-BR": ptBR,
};
