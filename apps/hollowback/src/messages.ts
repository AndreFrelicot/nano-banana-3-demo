// All user-visible strings of the Hollowback page, in fr (source), en, es, pt-BR.
// The other three languages are typed against the fr keys, so tsc rejects a missing or extra key.
import type { Lang } from "../../../shared/i18n";

const fr = {
  "meta.title":
    "Hollowback — texturer un vrai modèle 3D avec une seule image Nano Banana 3",
  "meta.description":
    "Un maillage 3D sans texture, une planche de 12 vues d'argile, un seul appel Nano Banana 3 : le processus complet, les assets et les modèles interactifs.",
  "mast.kicker": "Nano Banana 3 · devlog · texturage 3D",
  "nav.model": "Modèle",
  "nav.process": "Processus",
  "nav.results": "Turntables",
  "nav.numbers": "Chiffres",

  "hero.lede":
    "Un maillage 3D <em>sans texture</em>, douze vues d'argile réunies en une seule planche, et <strong>un appel</strong> à Nano Banana 3 pour la peindre. Puis chaque pixel retourne sur le modèle.",
  "hero.hint":
    "Glisser : tourner · clic droit ou Maj : déplacer · molette ou pincer : zoomer",
  "hero.unavailable": "Modèle 3D indisponible. Revenez au comparateur d’images ou réessayez avec WebGL 2.",
  "hero.loading": "Chargement du modèle…",
  "loading.short": "Chargement…",

  "tb.aria": "Affichage du modèle",
  "key.1": "Touche 1",
  "key.2": "Touche 2",
  "key.3": "Touche 3",
  "key.4": "Touche 4",
  "key.5": "Touche 5",
  "key.n": "Touche N",
  "key.w": "Touche W",
  "key.c": "Touche C",
  "key.r": "Touche R",
  "key.f": "Touche F",
  "look.clay": "Argile",
  "look.realistic": "Réaliste",
  "look.delft": "Delft · kintsugi",
  "look.tin": "Jouet en tôle",
  "look.alebrije": "Alebrije",
  "look.coverage": "Couverture",
  "look.bestview": "Meilleure vue",
  "look.coverage.title": "Combien de vues voient chaque texel",
  "look.bestview.title": "Quelle vue a fourni chaque texel",
  "tb.normal": "Normal map",
  "tb.wire": "Fil de fer",
  "tb.rig": "12 caméras",
  "tb.spin": "Rotation",
  "tb.home": "Recadrer",

  "cap.clay": "Le maillage Tripo H3.5 tel quel : 80 000 faces, aucune texture.",
  "cap.realistic":
    "Albédo, normal map et ORM (occlusion, rugosité, métal) projetés depuis des planches NB3 alignées.",
  "cap.delft":
    "Même maillage, autre planche : porcelaine de Delft réparée au kintsugi, vernis brillant.",
  "cap.tin":
    "Même maillage, autre planche : jouet mécanique en tôle lithographiée des années 50, encre tramée et bords sertis.",
  "cap.alebrije":
    "Même maillage, autre planche : alebrije de Oaxaca, bois sculpté peint à la main, mat.",
  "cap.coverage":
    "Nombre de caméras qui voient chaque texel : bleu 1, vert 2, rouge 4 et plus. Magenta : jamais vu.",
  "cap.bestview":
    "Chaque couleur = la caméra qui a fourni le texel. On voit les 12 projections se partager le corps.",

  "facts.1": "appel NB3 par style pour peindre les 12 vues",
  "facts.2.num": "0,99",
  "facts.2": "IoU des silhouettes peintes contre le rendu Blender",
  "facts.3.num": "99,3 %",
  "facts.3": "des texels vus par au moins une caméra",
  "facts.4": "de générations retenues pour le concept, le maillage et les quatre styles",

  "s1.h": "Un concept en rotation, généré par NB3",
  "s1.p":
    "Une créature originale (une brute souterraine dans l'esprit des Locust) demandée directement en <em>planche de rotation</em> : face, gauche, dos, droite, même échelle et même pose. C'est l'entrée du générateur 3D, pas encore la texture.",
  "s1.alt": "Planche de rotation en 4 vues générée par Nano Banana 3",
  "s1.cap": "1 appel NB3, format 4:1, 8192 × 2048 · ≈ 0,13 $",

  "s2.h": "Un maillage nu avec Tripo H3.5",
  "s2.p":
    "Les quatre vues partent sur <code>tripo3d/h3.5/multiview-to-3d</code> (fal) avec <code>texture: false, pbr: false</code>. On ne veut que la forme : 2 millions de triangles en 3 minutes pour 0,30 $. Le maillage est ensuite décimé à 80 k faces, tourné face −Y, et déplié avec <strong>xatlas</strong>. Le Smart UV Project de Blender n'occupait que 1 à 22 % de l'atlas sur ce maillage triangulé ; xatlas en occupe 79 %.",
  "s2.cap": "Le maillage tel que Tripo le rend, sans texture",
  "s2.spec.in": "<span>Entrée</span>4 vues · ordre face, gauche, dos, droite",
  "s2.spec.raw":
    "<span>Sortie brute</span>1 005 026 sommets · 1 969 306 triangles",
  "s2.spec.dec":
    "<span>Après décimation</span>80 000 faces · 1,5 Mo en glb Draco",
  "s2.spec.uv": "<span>UV</span>xatlas · 3 219 îlots · 79 % de remplissage",
  "s2.spec.cost": "<span>Coût</span>0,30 $ (sans texture)",

  "s3.h": "Douze caméras connues",
  "s3.p":
    "Blender rend le maillage gris depuis douze caméras dont on garde les matrices exactes : huit autour à +5°, face et dos plongeants à +45°, face et dos en contre-plongée à −35° pour le dessous des bras et du menton. Ce sont ces caméras qui permettront de renvoyer chaque pixel peint au bon endroit. Le viewer ci-dessous les montre avec la tuile que chacune a vue.",
  "tiles.clay": "Tuiles argile",
  "tiles.realistic": "Tuiles peintes",
  "tiles.delft": "Tuiles Delft",
  "tiles.tin": "Tuiles tôle",
  "tiles.alebrije": "Tuiles alebrije",
  "tiles.normals": "Tuiles normales",

  "s4.h": "Une seule planche, un seul appel",
  "s4.p":
    "Les douze rendus sont assemblés en une grille 4 × 3 (4096 × 3072 ; 8192 × 6144 pour le réaliste, repeint en 8K). NB3 reçoit cette planche et une consigne stricte : peindre la créature dans chaque tuile, <em>sans bouger une seule silhouette</em>, avec les mêmes couleurs pour la même partie du corps dans toutes les tuiles, sous une lumière plate de capture d'albédo. Les douze vues sont peintes ensemble, donc elles se ressemblent. Changer de style revient à changer de prompt : la même planche d'argile a donné une créature réaliste, une porcelaine de Delft, un jouet en tôle des années 50 et un alebrije mexicain.",
  "s4.alt.clay": "Planche des 12 vues d'argile",
  "s4.alt.painted": "Planche peinte par Nano Banana 3",
  "s4.range": "Avant / après",
  "sheet.normals": "Normales",
  "s4.note": "Glisser le curseur : argile à gauche, NB3 à droite",

  "s5.h": "Les normales, alignées elles aussi",
  "s5.p":
    "Pour le style réaliste, un second appel demande la <em>carte des normales</em> de la planche peinte, au même cadrage. NB3 suit la convention imposée par le prompt (rouge = +X, vert = +Y, bleu = vers la caméra) : avec ce décodage, l'écart moyen aux normales géométriques est de 17,7°, détail inventé compris. En décodant avec l'autre convention, on tombe à 55,5°. Les basses fréquences sont ensuite recalées sur le maillage pour ne garder de NB3 que le détail (fissures, rivets, bords de plaques).",

  "s5.p2":
    "Nouveauté de la version 2 : un troisième appel demande une <em>segmentation des matériaux</em> de la planche peinte, en aplats sans ombre : peau en rouge, chitine en bleu, fer en vert, griffes en jaune, yeux et bouche en magenta. Projetée comme les autres planches (k = 12 pour garder des frontières nettes), elle donne un masque par matériau sur l'atlas. On en tire une carte ORM au format glTF : occlusion ambiante cuite dans Blender (R), rugosité par matériau modulée par l'albédo et la rouille détectée (G), métal pour le fer nu (B). La peau devient mate, la chitine vernie, le fer brille là où il n'est pas rouillé.",
  "s5.alt.matid": "Planche de segmentation des matériaux",
  "s5.cap.matid": "IDs matériaux peints par NB3, même cadrage que la planche",
  "s5.alt.rough": "Carte de rugosité",
  "s5.cap.rough": "Rugosité (canal G de l'ORM) : sombre = brillant",
  "s5.alt.ao": "Carte d'occlusion ambiante",
  "s5.cap.ao": "Occlusion ambiante (canal R, bake Blender)",

  "s6.h": "Contrôle : les silhouettes n'ont pas bougé",
  "s6.p":
    "Avant de projeter quoi que ce soit, chaque tuile est comparée à la silhouette Blender. C'est le test qui dit si une planche est utilisable telle quelle.",
  "th.view": "Vue",
  "th.camera": "Caméra",
  "th.tin": "Tôle",
  "s6.note":
    "IoU = intersection / union des silhouettes · décalage maximal du centroïde ≈ 1,24 px.",

  "s7.h": "Retour sur le modèle",
  "s7.p":
    "Pour chaque texel de l'atlas, on connaît sa position 3D et sa normale. On le projette dans les douze caméras ; une vue compte si le point y est visible (test de profondeur) et pèse <code>max(n·v, 0)<sup>k</sup></code>, l'angle sous lequel elle le voit. Les vues sont mélangées (k = 4 pour le réaliste, k = 10 pour les styles à motifs, Delft, tôle et alebrije, afin que les motifs ne se dédoublent pas). Les rares texels invisibles sont comblés par une pyramide pull-push, et la normal map passe en espace tangent par un bake MikkTSpace, comme dans un moteur de jeu.",
  "s7.alt.unfilled": "Atlas avant remplissage",
  "s7.cap.unfilled": "L'atlas après projection, avant remplissage (réaliste)",
  "s7.alt.best": "Vue gagnante par texel",
  "s7.cap.best": "Quelle caméra a fourni chaque texel",
  "s7.alt.count": "Nombre de vues par texel",
  "s7.cap.count": "Nombre de vues par texel : bleu 1, vert 2, rouge 4 et plus",
  "s7.alt.albedo": "Albédo réaliste",
  "s7.cap.albedo": "Albédo réaliste · 4096²",
  "s7.alt.normal": "Normal map tangente",
  "s7.cap.normal": "Normal map tangente (OpenGL) issue de NB3",
  "s7.alt.delft": "Albédo Delft",
  "s7.cap.delft": "Albédo Delft · kintsugi",

  "results.h": "Turntables",
  "results.p":
    "Rendu Cycles du modèle final, éclairage de studio. La même géométrie, cinq peaux : quatre planches NB3 et l'argile de départ.",
  "tt.clay": "Argile · sortie Tripo",
  "tt.realistic": "Réaliste · albédo, normales et ORM issus de NB3",
  "tt.delft": "Delft · kintsugi · vernis brillant",
  "tt.tin": "Jouet en tôle lithographiée · années 50",
  "tt.alebrije": "Alebrije · bois peint de Oaxaca",

  "costs.h": "Ce que ça a coûté",
  "costs.concept": "Concept en rotation",
  "costs.mesh": "Maillage sans texture",
  "costs.realistic": "Planche peinte réaliste",
  "costs.normals": "Planche des normales",
  "costs.delft": "Planche peinte Delft",
  "costs.tin": "Planche peinte jouet en tôle",
  "costs.alebrije": "Planche peinte alebrije",
  "costs.total": "Total",
  "usd.013": "0,13 $",
  "usd.030": "0,30 $",
  "costs.matid": "Planche des matériaux",
  "usd.038": "0,38 $",
  "usd.171approx": "≈ 1,71 $",

  "limits.h": "Limites",
  "limits.1":
    "L'albédo garde un peu d'ombrage peint : NB3 « éclaire » toujours légèrement, même quand on lui demande une capture plate.",
  "limits.2":
    "Les motifs détaillés (moulins, tulipes) peuvent varier d'une tuile à l'autre ; on privilégie alors la meilleure vue au lieu de mélanger.",
  "limits.3":
    "Les zones jamais vues (aisselles, entrejambe, plante des pieds) sont comblées par diffusion, pas repeintes.",
  "limits.4":
    "3 219 îlots UV : très bien pour un bake, moins pour retoucher la texture à la main.",

  footer:
    "Pipeline : Nano Banana 3 (via treg) · Tripo H3.5 (fal) · Blender 5.3 en ligne de commande · xatlas · three.js. Tous les assets sont précalculés : la page ne consomme aucun token.",

  "view.front": "face",
  "view.frontLeft": "face-gauche",
  "view.left": "gauche",
  "view.backLeft": "dos-gauche",
  "view.back": "dos",
  "view.backRight": "dos-droite",
  "view.right": "droite",
  "view.frontRight": "face-droite",
};

type Key = keyof typeof fr;

const en: Record<Key, string> = {
  "meta.title":
    "Hollowback — texturing a real 3D model with a single Nano Banana 3 image",
  "meta.description":
    "An untextured 3D mesh, one sheet of 12 clay views, a single Nano Banana 3 call: the full process, the assets and the interactive models.",
  "mast.kicker": "Nano Banana 3 · devlog · 3D texturing",
  "nav.model": "Model",
  "nav.process": "Process",
  "nav.results": "Turntables",
  "nav.numbers": "Numbers",

  "hero.lede":
    "A 3D mesh <em>with no texture</em>, twelve clay views packed into a single sheet, and <strong>one call</strong> to Nano Banana 3 to paint it. Then every pixel goes back onto the model.",
  "hero.hint":
    "Drag: orbit · right-click or Shift: pan · scroll or pinch: zoom",
  "hero.unavailable": "3D model unavailable. Return to the image comparison or retry with WebGL 2.",
  "hero.loading": "Loading the model…",
  "loading.short": "Loading…",

  "tb.aria": "Model display",
  "key.1": "Key 1",
  "key.2": "Key 2",
  "key.3": "Key 3",
  "key.4": "Key 4",
  "key.5": "Key 5",
  "key.n": "Key N",
  "key.w": "Key W",
  "key.c": "Key C",
  "key.r": "Key R",
  "key.f": "Key F",
  "look.clay": "Clay",
  "look.realistic": "Realistic",
  "look.delft": "Delft · kintsugi",
  "look.tin": "Tin toy",
  "look.alebrije": "Alebrije",
  "look.coverage": "Coverage",
  "look.bestview": "Best view",
  "look.coverage.title": "How many views see each texel",
  "look.bestview.title": "Which view supplied each texel",
  "tb.normal": "Normal map",
  "tb.wire": "Wireframe",
  "tb.rig": "12 cameras",
  "tb.spin": "Auto-rotate",
  "tb.home": "Reframe",

  "cap.clay": "The Tripo H3.5 mesh as is: 80,000 faces, no texture.",
  "cap.realistic":
    "Albedo, normal map and ORM (occlusion, roughness, metalness) projected from aligned NB3 sheets.",
  "cap.delft":
    "Same mesh, different sheet: Delft porcelain mended with kintsugi, high-gloss glaze.",
  "cap.tin":
    "Same mesh, different sheet: a 1950s wind-up toy in lithographed tin, halftone ink and crimped edges.",
  "cap.alebrije":
    "Same mesh, different sheet: an alebrije from Oaxaca, hand-painted carved wood, matte finish.",
  "cap.coverage":
    "Number of cameras that see each texel: blue 1, green 2, red 4 or more. Magenta: never seen.",
  "cap.bestview":
    "Each color = the camera that supplied the texel. You can see the 12 projections sharing out the body.",

  "facts.1": "NB3 call per style to paint all 12 views",
  "facts.2.num": "0.99",
  "facts.2": "IoU of the painted silhouettes against the Blender render",
  "facts.3.num": "99.3%",
  "facts.3": "of texels seen by at least one camera",
  "facts.4": "for the selected generations of the concept, mesh and four styles",

  "s1.h": "A turnaround concept, generated by NB3",
  "s1.p":
    "An original creature (an underground brute in the spirit of the Locust), requested directly as a <em>turnaround sheet</em>: front, left, back, right, same scale and same pose. This is the input to the 3D generator, not the texture yet.",
  "s1.alt": "Four-view turnaround sheet generated by Nano Banana 3",
  "s1.cap": "1 NB3 call, 4:1 format, 8192 × 2048 · ≈ $0.13",

  "s2.h": "A bare mesh with Tripo H3.5",
  "s2.p":
    "The four views go to <code>tripo3d/h3.5/multiview-to-3d</code> (fal) with <code>texture: false, pbr: false</code>. All we want is the shape: 2 million triangles in 3 minutes for $0.30. The mesh is then decimated to 80k faces, turned to face −Y, and unwrapped with <strong>xatlas</strong>. Blender's Smart UV Project only filled 1 to 22% of the atlas on this triangulated mesh; xatlas fills 79%.",
  "s2.cap": "The mesh as Tripo outputs it, untextured",
  "s2.spec.in": "<span>Input</span>4 views · order front, left, back, right",
  "s2.spec.raw":
    "<span>Raw output</span>1,005,026 vertices · 1,969,306 triangles",
  "s2.spec.dec":
    "<span>After decimation</span>80,000 faces · 1.5 MB as Draco glb",
  "s2.spec.uv": "<span>UV</span>xatlas · 3,219 islands · 79% fill",
  "s2.spec.cost": "<span>Cost</span>$0.30 (no texture)",

  "s3.h": "Twelve known cameras",
  "s3.p":
    "Blender renders the gray mesh from twelve cameras whose exact matrices are kept: eight around it at +5°, front and back looking down from +45°, front and back looking up from −35° to catch the underside of the arms and chin. These are the cameras that will send each painted pixel back to the right spot. The viewer below shows them along with the tile each one saw.",
  "tiles.clay": "Clay tiles",
  "tiles.realistic": "Painted tiles",
  "tiles.delft": "Delft tiles",
  "tiles.tin": "Tin tiles",
  "tiles.alebrije": "Alebrije tiles",
  "tiles.normals": "Normal tiles",

  "s4.h": "One sheet, one call",
  "s4.p":
    "The twelve renders are assembled into a 4 × 3 grid (4096 × 3072; 8192 × 6144 for the realistic style, painted at 8K). NB3 gets this sheet and a strict brief: paint the creature in every tile <em>without moving a single silhouette</em>, with the same colors for the same body part in every tile, under flat albedo-capture lighting. The twelve views are painted together, so they match. Changing style just means changing the prompt: the same clay sheet produced a realistic creature, a Delft porcelain piece, a 1950s tin toy and a Mexican alebrije.",
  "s4.alt.clay": "Sheet of the 12 clay views",
  "s4.alt.painted": "Sheet painted by Nano Banana 3",
  "s4.range": "Before / after",
  "sheet.normals": "Normals",
  "s4.note": "Drag the slider: clay on the left, NB3 on the right",

  "s5.h": "The normals, aligned as well",
  "s5.p":
    "For the realistic style, a second call asks for the <em>normal map</em> of the painted sheet, with the same framing. NB3 follows the convention set in the prompt (red = +X, green = +Y, blue = toward the camera): decoded that way, the mean deviation from the geometric normals is 17.7°, invented detail included. Decoded with the opposite convention, it climbs to 55.5°. The low frequencies are then re-fitted to the mesh so that only NB3's detail is kept (cracks, rivets, plate edges).",

  "s5.p2":
    "New in version 2: a third call asks for a <em>material segmentation</em> of the painted sheet, in flat unshaded colors: skin in red, chitin in blue, iron in green, claws in yellow, eyes and mouth in magenta. Projected like the other sheets (k = 12 to keep borders crisp), it yields one mask per material on the atlas. From it we build a glTF ORM map: ambient occlusion baked in Blender (R), per-material roughness modulated by the albedo and detected rust (G), metalness for bare iron (B). The skin turns matte, the chitin lacquered, and the iron shines wherever it isn't rusted.",
  "s5.alt.matid": "Material segmentation sheet",
  "s5.cap.matid": "Material IDs painted by NB3, same framing as the sheet",
  "s5.alt.rough": "Roughness map",
  "s5.cap.rough": "Roughness (ORM G channel): dark = glossy",
  "s5.alt.ao": "Ambient occlusion map",
  "s5.cap.ao": "Ambient occlusion (R channel, Blender bake)",

  "s6.h": "Check: the silhouettes haven't moved",
  "s6.p":
    "Before projecting anything, each tile is compared with the Blender silhouette. This is the test that tells whether a sheet can be used as is.",
  "th.view": "View",
  "th.camera": "Camera",
  "th.tin": "Tin",
  "s6.note":
    "IoU = intersection over union of the silhouettes · maximum centroid offset ≈ 1.24 px.",

  "s7.h": "Back onto the model",
  "s7.p":
    "For each texel in the atlas, we know its 3D position and its normal. We project it into the twelve cameras; a view counts if the point is visible in it (depth test) and is weighted by <code>max(n·v, 0)<sup>k</sup></code>, i.e. by the angle at which it sees the point. The views are blended (k = 4 for realistic, k = 10 for the patterned styles, Delft, tin and alebrije, so that the patterns don't double up). The few invisible texels are filled by a pull-push pyramid, and the normal map is converted to tangent space with a MikkTSpace bake, just like in a game engine.",
  "s7.alt.unfilled": "Atlas before filling",
  "s7.cap.unfilled": "The atlas after projection, before filling (realistic)",
  "s7.alt.best": "Winning view per texel",
  "s7.cap.best": "Which camera supplied each texel",
  "s7.alt.count": "Number of views per texel",
  "s7.cap.count": "Number of views per texel: blue 1, green 2, red 4 or more",
  "s7.alt.albedo": "Realistic albedo",
  "s7.cap.albedo": "Realistic albedo · 4096²",
  "s7.alt.normal": "Tangent-space normal map",
  "s7.cap.normal": "Tangent-space normal map (OpenGL) from NB3",
  "s7.alt.delft": "Delft albedo",
  "s7.cap.delft": "Delft · kintsugi albedo",

  "results.h": "Turntables",
  "results.p":
    "Cycles render of the final model, studio lighting. Same geometry, five skins: four NB3 sheets and the original clay.",
  "tt.clay": "Clay · Tripo output",
  "tt.realistic": "Realistic · NB3 albedo, normals and ORM",
  "tt.delft": "Delft · kintsugi · high-gloss glaze",
  "tt.tin": "Lithographed tin toy · 1950s",
  "tt.alebrije": "Alebrije · painted wood from Oaxaca",

  "costs.h": "What it cost",
  "costs.concept": "Turnaround concept",
  "costs.mesh": "Untextured mesh",
  "costs.realistic": "Realistic painted sheet",
  "costs.normals": "Normals sheet",
  "costs.delft": "Delft painted sheet",
  "costs.tin": "Tin toy painted sheet",
  "costs.alebrije": "Alebrije painted sheet",
  "costs.total": "Total",
  "usd.013": "$0.13",
  "usd.030": "$0.30",
  "costs.matid": "Material IDs sheet",
  "usd.038": "$0.38",
  "usd.171approx": "≈ $1.71",

  "limits.h": "Limitations",
  "limits.1":
    "The albedo keeps a little painted shading: NB3 always “lights” the subject slightly, even when asked for a flat capture.",
  "limits.2":
    "Detailed motifs (windmills, tulips) can vary from one tile to the next; in that case the best view wins instead of blending.",
  "limits.3":
    "Areas never seen (armpits, crotch, soles of the feet) are filled by diffusion, not repainted.",
  "limits.4":
    "3,219 UV islands: great for a bake, less so for retouching the texture by hand.",

  footer:
    "Pipeline: Nano Banana 3 (via treg) · Tripo H3.5 (fal) · Blender 5.3 from the command line · xatlas · three.js. All assets are precomputed: the page consumes no tokens.",

  "view.front": "front",
  "view.frontLeft": "front-left",
  "view.left": "left",
  "view.backLeft": "back-left",
  "view.back": "back",
  "view.backRight": "back-right",
  "view.right": "right",
  "view.frontRight": "front-right",
};

const es: Record<Key, string> = {
  "meta.title":
    "Hollowback — texturizar un modelo 3D real con una sola imagen de Nano Banana 3",
  "meta.description":
    "Una malla 3D sin textura, una lámina con 12 vistas en arcilla y una sola llamada a Nano Banana 3: el proceso completo, los assets y los modelos interactivos.",
  "mast.kicker": "Nano Banana 3 · devlog · texturizado 3D",
  "nav.model": "Modelo",
  "nav.process": "Proceso",
  "nav.results": "Turntables",
  "nav.numbers": "Cifras",

  "hero.lede":
    "Una malla 3D <em>sin textura</em>, doce vistas en arcilla reunidas en una sola lámina y <strong>una llamada</strong> a Nano Banana 3 para pintarla. Después, cada píxel vuelve al modelo.",
  "hero.hint":
    "Arrastrar: girar · clic derecho o Mayús: desplazar · rueda o pellizco: zoom",
  "hero.unavailable": "Modelo 3D no disponible. Vuelve al comparador de imágenes o usa WebGL 2.",
  "hero.loading": "Cargando el modelo…",
  "loading.short": "Cargando…",

  "tb.aria": "Visualización del modelo",
  "key.1": "Tecla 1",
  "key.2": "Tecla 2",
  "key.3": "Tecla 3",
  "key.4": "Tecla 4",
  "key.5": "Tecla 5",
  "key.n": "Tecla N",
  "key.w": "Tecla W",
  "key.c": "Tecla C",
  "key.r": "Tecla R",
  "key.f": "Tecla F",
  "look.clay": "Arcilla",
  "look.realistic": "Realista",
  "look.delft": "Delft · kintsugi",
  "look.tin": "Juguete de hojalata",
  "look.alebrije": "Alebrije",
  "look.coverage": "Cobertura",
  "look.bestview": "Mejor vista",
  "look.coverage.title": "Cuántas vistas ven cada texel",
  "look.bestview.title": "Qué vista aportó cada texel",
  "tb.normal": "Mapa de normales",
  "tb.wire": "Alambre",
  "tb.rig": "12 cámaras",
  "tb.spin": "Rotación",
  "tb.home": "Reencuadrar",

  "cap.clay": "La malla de Tripo H3.5 tal cual: 80 000 caras, sin textura.",
  "cap.realistic":
    "Albedo, mapa de normales y ORM (oclusión, rugosidad, metal) proyectados desde láminas NB3 alineadas.",
  "cap.delft":
    "Misma malla, otra lámina: porcelana de Delft reparada con kintsugi, esmalte brillante.",
  "cap.tin":
    "Misma malla, otra lámina: juguete de cuerda de hojalata litografiada de los años 50, tinta en trama y bordes plegados.",
  "cap.alebrije":
    "Misma malla, otra lámina: alebrije de Oaxaca, madera tallada y pintada a mano, acabado mate.",
  "cap.coverage":
    "Número de cámaras que ven cada texel: azul 1, verde 2, rojo 4 o más. Magenta: nunca visto.",
  "cap.bestview":
    "Cada color = la cámara que aportó el texel. Se ve cómo las 12 proyecciones se reparten el cuerpo.",

  "facts.1": "llamada a NB3 por estilo para pintar las 12 vistas",
  "facts.2.num": "0,99",
  "facts.2": "IoU de las siluetas pintadas frente al render de Blender",
  "facts.3.num": "99,3 %",
  "facts.3": "de los texels vistos por al menos una cámara",
  "facts.4": "por las generaciones seleccionadas del concepto, la malla y los cuatro estilos",

  "s1.h": "Un concepto en rotación, generado por NB3",
  "s1.p":
    "Una criatura original (un bruto subterráneo al estilo de los Locust) pedida directamente como <em>lámina de rotación</em>: frente, izquierda, espalda, derecha, misma escala y misma pose. Es la entrada del generador 3D, todavía no la textura.",
  "s1.alt": "Lámina de rotación de 4 vistas generada por Nano Banana 3",
  "s1.cap": "1 llamada a NB3, formato 4:1, 8192 × 2048 · ≈ 0,13 US$",

  "s2.h": "Una malla desnuda con Tripo H3.5",
  "s2.p":
    "Las cuatro vistas van a <code>tripo3d/h3.5/multiview-to-3d</code> (fal) con <code>texture: false, pbr: false</code>. Solo queremos la forma: 2 millones de triángulos en 3 minutos por 0,30 US$. Luego la malla se diezma a 80 k caras, se orienta hacia −Y y se despliega con <strong>xatlas</strong>. El Smart UV Project de Blender solo ocupaba entre el 1 y el 22 % del atlas en esta malla triangulada; xatlas ocupa el 79 %.",
  "s2.cap": "La malla tal como la entrega Tripo, sin textura",
  "s2.spec.in":
    "<span>Entrada</span>4 vistas · orden frente, izquierda, espalda, derecha",
  "s2.spec.raw":
    "<span>Salida bruta</span>1 005 026 vértices · 1 969 306 triángulos",
  "s2.spec.dec":
    "<span>Tras el diezmado</span>80 000 caras · 1,5 MB en glb Draco",
  "s2.spec.uv": "<span>UV</span>xatlas · 3219 islas · 79 % de ocupación",
  "s2.spec.cost": "<span>Costo</span>0,30 US$ (sin textura)",

  "s3.h": "Doce cámaras conocidas",
  "s3.p":
    "Blender renderiza la malla gris desde doce cámaras cuyas matrices exactas se conservan: ocho alrededor a +5°, frente y espalda en picado a +45°, frente y espalda en contrapicado a −35° para captar la parte inferior de los brazos y del mentón. Son estas cámaras las que permitirán devolver cada píxel pintado a su lugar. El visor de abajo las muestra junto con la celda que vio cada una.",
  "tiles.clay": "Celdas de arcilla",
  "tiles.realistic": "Celdas pintadas",
  "tiles.delft": "Celdas de Delft",
  "tiles.tin": "Celdas de hojalata",
  "tiles.alebrije": "Celdas de alebrije",
  "tiles.normals": "Celdas de normales",

  "s4.h": "Una sola lámina, una sola llamada",
  "s4.p":
    "Los doce renders se ensamblan en una cuadrícula de 4 × 3 (4096 × 3072; 8192 × 6144 para el realista, pintado en 8K). NB3 recibe esta lámina y una consigna estricta: pintar la criatura en cada celda <em>sin mover ni una sola silueta</em>, con los mismos colores para la misma parte del cuerpo en todas las celdas, bajo una luz plana de captura de albedo. Las doce vistas se pintan juntas, así que coinciden entre sí. Cambiar de estilo es cambiar de prompt: la misma lámina de arcilla dio una criatura realista, una porcelana de Delft, un juguete de hojalata de los años 50 y un alebrije mexicano.",
  "s4.alt.clay": "Lámina de las 12 vistas en arcilla",
  "s4.alt.painted": "Lámina pintada por Nano Banana 3",
  "s4.range": "Antes / después",
  "sheet.normals": "Normales",
  "s4.note": "Arrastra el control: arcilla a la izquierda, NB3 a la derecha",

  "s5.h": "Las normales, también alineadas",
  "s5.p":
    "Para el estilo realista, una segunda llamada pide el <em>mapa de normales</em> de la lámina pintada, con el mismo encuadre. NB3 sigue la convención impuesta por el prompt (rojo = +X, verde = +Y, azul = hacia la cámara): con esa decodificación, la desviación media respecto de las normales geométricas es de 17,7°, detalle inventado incluido. Si se decodifica con la convención opuesta, sube a 55,5°. Después, las bajas frecuencias se reajustan a la malla para conservar de NB3 solo el detalle (grietas, remaches, bordes de placas).",

  "s5.p2":
    "Novedad de la versión 2: una tercera llamada pide una <em>segmentación de materiales</em> de la lámina pintada, en colores planos sin sombra: piel en rojo, quitina en azul, hierro en verde, garras en amarillo, ojos y boca en magenta. Proyectada como las demás láminas (k = 12 para mantener bordes nítidos), da una máscara por material en el atlas. De ella sale un mapa ORM en formato glTF: oclusión ambiental horneada en Blender (R), rugosidad por material modulada por el albedo y el óxido detectado (G), metal para el hierro desnudo (B). La piel queda mate, la quitina barnizada y el hierro brilla donde no está oxidado.",
  "s5.alt.matid": "Lámina de segmentación de materiales",
  "s5.cap.matid": "IDs de material pintados por NB3, mismo encuadre que la lámina",
  "s5.alt.rough": "Mapa de rugosidad",
  "s5.cap.rough": "Rugosidad (canal G del ORM): oscuro = brillante",
  "s5.alt.ao": "Mapa de oclusión ambiental",
  "s5.cap.ao": "Oclusión ambiental (canal R, horneado en Blender)",

  "s6.h": "Control: las siluetas no se movieron",
  "s6.p":
    "Antes de proyectar nada, cada celda se compara con la silueta de Blender. Es la prueba que indica si una lámina se puede usar tal cual.",
  "th.view": "Vista",
  "th.camera": "Cámara",
  "th.tin": "Hojalata",
  "s6.note":
    "IoU = intersección / unión de las siluetas · desplazamiento máximo del centroide ≈ 1,24 px.",

  "s7.h": "De vuelta al modelo",
  "s7.p":
    "De cada texel del atlas conocemos su posición 3D y su normal. Lo proyectamos en las doce cámaras; una vista cuenta si el punto es visible en ella (prueba de profundidad) y pesa <code>max(n·v, 0)<sup>k</sup></code>, según el ángulo con que lo ve. Las vistas se mezclan (k = 4 para el realista, k = 10 para los estilos con motivos, Delft, hojalata y alebrije, para que los motivos no se dupliquen). Los pocos texels invisibles se rellenan con una pirámide pull-push, y el mapa de normales pasa a espacio tangente mediante un bake MikkTSpace, como en un motor de juego.",
  "s7.alt.unfilled": "Atlas antes del relleno",
  "s7.cap.unfilled":
    "El atlas tras la proyección, antes del relleno (realista)",
  "s7.alt.best": "Vista ganadora por texel",
  "s7.cap.best": "Qué cámara aportó cada texel",
  "s7.alt.count": "Número de vistas por texel",
  "s7.cap.count": "Número de vistas por texel: azul 1, verde 2, rojo 4 o más",
  "s7.alt.albedo": "Albedo realista",
  "s7.cap.albedo": "Albedo realista · 4096²",
  "s7.alt.normal": "Mapa de normales en espacio tangente",
  "s7.cap.normal":
    "Mapa de normales en espacio tangente (OpenGL) generado por NB3",
  "s7.alt.delft": "Albedo Delft",
  "s7.cap.delft": "Albedo Delft · kintsugi",

  "results.h": "Turntables",
  "results.p":
    "Render en Cycles del modelo final, iluminación de estudio. La misma geometría, cinco pieles: cuatro láminas de NB3 y la arcilla de partida.",
  "tt.clay": "Arcilla · salida de Tripo",
  "tt.realistic": "Realista · albedo, normales y ORM de NB3",
  "tt.delft": "Delft · kintsugi · esmalte brillante",
  "tt.tin": "Juguete de hojalata litografiada · años 50",
  "tt.alebrije": "Alebrije · madera pintada de Oaxaca",

  "costs.h": "Lo que costó",
  "costs.concept": "Concepto en rotación",
  "costs.mesh": "Malla sin textura",
  "costs.realistic": "Lámina pintada realista",
  "costs.normals": "Lámina de normales",
  "costs.delft": "Lámina pintada Delft",
  "costs.tin": "Lámina pintada juguete de hojalata",
  "costs.alebrije": "Lámina pintada alebrije",
  "costs.total": "Total",
  "usd.013": "0,13 US$",
  "usd.030": "0,30 US$",
  "costs.matid": "Lámina de materiales",
  "usd.038": "0,38 US$",
  "usd.171approx": "≈ 1,71 US$",

  "limits.h": "Limitaciones",
  "limits.1":
    "El albedo conserva algo de sombreado pintado: NB3 siempre «ilumina» un poco, incluso cuando se le pide una captura plana.",
  "limits.2":
    "Los motivos detallados (molinos, tulipanes) pueden variar de una celda a otra; en ese caso se prioriza la mejor vista en lugar de mezclar.",
  "limits.3":
    "Las zonas nunca vistas (axilas, entrepierna, plantas de los pies) se rellenan por difusión, no se vuelven a pintar.",
  "limits.4":
    "3219 islas UV: muy bien para un bake, no tanto para retocar la textura a mano.",

  footer:
    "Pipeline: Nano Banana 3 (vía treg) · Tripo H3.5 (fal) · Blender 5.3 por línea de comandos · xatlas · three.js. Todos los assets están precalculados: la página no consume ningún token.",

  "view.front": "frente",
  "view.frontLeft": "frente-izquierda",
  "view.left": "izquierda",
  "view.backLeft": "espalda-izquierda",
  "view.back": "espalda",
  "view.backRight": "espalda-derecha",
  "view.right": "derecha",
  "view.frontRight": "frente-derecha",
};

const ptBR: Record<Key, string> = {
  "meta.title":
    "Hollowback — texturizando um modelo 3D de verdade com uma única imagem do Nano Banana 3",
  "meta.description":
    "Uma malha 3D sem textura, uma prancha com 12 vistas em argila, uma única chamada ao Nano Banana 3: o processo completo, os assets e os modelos interativos.",
  "mast.kicker": "Nano Banana 3 · devlog · texturização 3D",
  "nav.model": "Modelo",
  "nav.process": "Processo",
  "nav.results": "Turntables",
  "nav.numbers": "Números",

  "hero.lede":
    "Uma malha 3D <em>sem textura</em>, doze vistas em argila reunidas em uma única prancha e <strong>uma chamada</strong> ao Nano Banana 3 para pintá-la. Depois, cada pixel volta para o modelo.",
  "hero.hint":
    "Arrastar: girar · botão direito ou Shift: mover · rolagem ou pinça: zoom",
  "hero.unavailable": "Modelo 3D indisponível. Volte ao comparador de imagens ou use WebGL 2.",
  "hero.loading": "Carregando o modelo…",
  "loading.short": "Carregando…",

  "tb.aria": "Exibição do modelo",
  "key.1": "Tecla 1",
  "key.2": "Tecla 2",
  "key.3": "Tecla 3",
  "key.4": "Tecla 4",
  "key.5": "Tecla 5",
  "key.n": "Tecla N",
  "key.w": "Tecla W",
  "key.c": "Tecla C",
  "key.r": "Tecla R",
  "key.f": "Tecla F",
  "look.clay": "Argila",
  "look.realistic": "Realista",
  "look.delft": "Delft · kintsugi",
  "look.tin": "Brinquedo de lata",
  "look.alebrije": "Alebrije",
  "look.coverage": "Cobertura",
  "look.bestview": "Melhor vista",
  "look.coverage.title": "Quantas vistas enxergam cada texel",
  "look.bestview.title": "Qual vista forneceu cada texel",
  "tb.normal": "Mapa de normais",
  "tb.wire": "Aramado",
  "tb.rig": "12 câmeras",
  "tb.spin": "Rotação",
  "tb.home": "Reenquadrar",

  "cap.clay": "A malha do Tripo H3.5 como veio: 80.000 faces, nenhuma textura.",
  "cap.realistic":
    "Albedo, mapa de normais e ORM (oclusão, rugosidade, metal) projetados a partir de pranchas NB3 alinhadas.",
  "cap.delft":
    "Mesma malha, outra prancha: porcelana de Delft restaurada com kintsugi, esmalte brilhante.",
  "cap.tin":
    "Mesma malha, outra prancha: brinquedo de corda em lata litografada dos anos 50, tinta em retícula e bordas dobradas.",
  "cap.alebrije":
    "Mesma malha, outra prancha: alebrije de Oaxaca, madeira entalhada e pintada à mão, acabamento fosco.",
  "cap.coverage":
    "Número de câmeras que enxergam cada texel: azul 1, verde 2, vermelho 4 ou mais. Magenta: nunca visto.",
  "cap.bestview":
    "Cada cor = a câmera que forneceu o texel. Dá para ver as 12 projeções dividindo o corpo entre si.",

  "facts.1": "chamada ao NB3 por estilo para pintar as 12 vistas",
  "facts.2.num": "0,99",
  "facts.2": "IoU das silhuetas pintadas em relação ao render do Blender",
  "facts.3.num": "99,3%",
  "facts.3": "dos texels vistos por pelo menos uma câmera",
  "facts.4": "pelas gerações selecionadas do conceito, da malha e dos quatro estilos",

  "s1.h": "Um concept em turnaround, gerado pelo NB3",
  "s1.p":
    "Uma criatura original (um brutamontes subterrâneo no espírito dos Locust) pedida diretamente como <em>prancha de turnaround</em>: frente, esquerda, costas, direita, mesma escala e mesma pose. É a entrada do gerador 3D, ainda não a textura.",
  "s1.alt": "Prancha de turnaround em 4 vistas gerada pelo Nano Banana 3",
  "s1.cap": "1 chamada ao NB3, formato 4:1, 8192 × 2048 · ≈ US$ 0,13",

  "s2.h": "Uma malha crua com o Tripo H3.5",
  "s2.p":
    "As quatro vistas vão para o <code>tripo3d/h3.5/multiview-to-3d</code> (fal) com <code>texture: false, pbr: false</code>. Só queremos a forma: 2 milhões de triângulos em 3 minutos por US$ 0,30. Em seguida, a malha é decimada para 80 mil faces, virada de frente para −Y e tem as UVs abertas com o <strong>xatlas</strong>. O Smart UV Project do Blender ocupava só de 1 a 22% do atlas nessa malha triangulada; o xatlas ocupa 79%.",
  "s2.cap": "A malha como o Tripo a entrega, sem textura",
  "s2.spec.in":
    "<span>Entrada</span>4 vistas · ordem frente, esquerda, costas, direita",
  "s2.spec.raw":
    "<span>Saída bruta</span>1.005.026 vértices · 1.969.306 triângulos",
  "s2.spec.dec":
    "<span>Após a decimação</span>80.000 faces · 1,5 MB em glb Draco",
  "s2.spec.uv": "<span>UV</span>xatlas · 3.219 ilhas · 79% de preenchimento",
  "s2.spec.cost": "<span>Custo</span>US$ 0,30 (sem textura)",

  "s3.h": "Doze câmeras conhecidas",
  "s3.p":
    "O Blender renderiza a malha cinza a partir de doze câmeras cujas matrizes exatas são guardadas: oito ao redor a +5°, frente e costas em plongée a +45°, frente e costas em contra-plongée a −35° para pegar a parte de baixo dos braços e do queixo. São essas câmeras que vão permitir devolver cada pixel pintado ao lugar certo. O visualizador abaixo mostra cada uma com o quadro que ela viu.",
  "tiles.clay": "Quadros de argila",
  "tiles.realistic": "Quadros pintados",
  "tiles.delft": "Quadros de Delft",
  "tiles.tin": "Quadros de lata",
  "tiles.alebrije": "Quadros de alebrije",
  "tiles.normals": "Quadros de normais",

  "s4.h": "Uma única prancha, uma única chamada",
  "s4.p":
    "Os doze renders são montados em uma grade 4 × 3 (4096 × 3072; 8192 × 6144 para o realista, pintado em 8K). O NB3 recebe essa prancha e uma instrução rígida: pintar a criatura em cada quadro <em>sem mover uma única silhueta</em>, com as mesmas cores para a mesma parte do corpo em todos os quadros, sob uma luz chapada de captura de albedo. As doze vistas são pintadas juntas, por isso combinam entre si. Mudar de estilo é só mudar o prompt: a mesma prancha de argila deu uma criatura realista, uma porcelana de Delft, um brinquedo de lata dos anos 50 e um alebrije mexicano.",
  "s4.alt.clay": "Prancha das 12 vistas em argila",
  "s4.alt.painted": "Prancha pintada pelo Nano Banana 3",
  "s4.range": "Antes / depois",
  "sheet.normals": "Normais",
  "s4.note": "Arraste o controle: argila à esquerda, NB3 à direita",

  "s5.h": "As normais, alinhadas também",
  "s5.p":
    "Para o estilo realista, uma segunda chamada pede o <em>mapa de normais</em> da prancha pintada, com o mesmo enquadramento. O NB3 segue a convenção imposta pelo prompt (vermelho = +X, verde = +Y, azul = em direção à câmera): com essa decodificação, o desvio médio em relação às normais geométricas é de 17,7°, incluindo o detalhe inventado. Decodificando com a convenção oposta, ele sobe para 55,5°. Depois, as baixas frequências são reajustadas à malha para manter do NB3 apenas o detalhe (rachaduras, rebites, bordas de placas).",

  "s5.p2":
    "Novidade da versão 2: uma terceira chamada pede uma <em>segmentação de materiais</em> da prancha pintada, em cores chapadas sem sombra: pele em vermelho, quitina em azul, ferro em verde, garras em amarelo, olhos e boca em magenta. Projetada como as outras pranchas (k = 12 para manter as bordas nítidas), ela dá uma máscara por material no atlas. Dela sai um mapa ORM no formato glTF: oclusão ambiente assada no Blender (R), rugosidade por material modulada pelo albedo e pela ferrugem detectada (G), metal para o ferro nu (B). A pele fica fosca, a quitina envernizada e o ferro brilha onde não está enferrujado.",
  "s5.alt.matid": "Prancha de segmentação de materiais",
  "s5.cap.matid": "IDs de material pintados pelo NB3, mesmo enquadramento da prancha",
  "s5.alt.rough": "Mapa de rugosidade",
  "s5.cap.rough": "Rugosidade (canal G do ORM): escuro = brilhante",
  "s5.alt.ao": "Mapa de oclusão ambiente",
  "s5.cap.ao": "Oclusão ambiente (canal R, bake no Blender)",

  "s6.h": "Verificação: as silhuetas não se mexeram",
  "s6.p":
    "Antes de projetar qualquer coisa, cada quadro é comparado com a silhueta do Blender. É o teste que diz se uma prancha pode ser usada como está.",
  "th.view": "Vista",
  "th.camera": "Câmera",
  "th.tin": "Lata",
  "s6.note":
    "IoU = interseção / união das silhuetas · deslocamento máximo do centroide ≈ 1,24 px.",

  "s7.h": "De volta ao modelo",
  "s7.p":
    "Para cada texel do atlas, sabemos sua posição 3D e sua normal. Ele é projetado nas doze câmeras; uma vista conta se o ponto está visível nela (teste de profundidade) e pesa <code>max(n·v, 0)<sup>k</sup></code>, conforme o ângulo em que ela o vê. As vistas são misturadas (k = 4 para o realista, k = 10 para os estilos com padrões, Delft, lata e alebrije, para que os padrões não se dupliquem). Os raros texels invisíveis são preenchidos por uma pirâmide pull-push, e o mapa de normais passa para o espaço tangente por um bake MikkTSpace, como em uma engine de jogo.",
  "s7.alt.unfilled": "Atlas antes do preenchimento",
  "s7.cap.unfilled":
    "O atlas após a projeção, antes do preenchimento (realista)",
  "s7.alt.best": "Vista vencedora por texel",
  "s7.cap.best": "Qual câmera forneceu cada texel",
  "s7.alt.count": "Número de vistas por texel",
  "s7.cap.count":
    "Número de vistas por texel: azul 1, verde 2, vermelho 4 ou mais",
  "s7.alt.albedo": "Albedo realista",
  "s7.cap.albedo": "Albedo realista · 4096²",
  "s7.alt.normal": "Mapa de normais em espaço tangente",
  "s7.cap.normal": "Mapa de normais em espaço tangente (OpenGL) vindo do NB3",
  "s7.alt.delft": "Albedo Delft",
  "s7.cap.delft": "Albedo Delft · kintsugi",

  "results.h": "Turntables",
  "results.p":
    "Render no Cycles do modelo final, iluminação de estúdio. A mesma geometria, cinco peles: quatro pranchas do NB3 e a argila de partida.",
  "tt.clay": "Argila · saída do Tripo",
  "tt.realistic": "Realista · albedo, normais e ORM do NB3",
  "tt.delft": "Delft · kintsugi · esmalte brilhante",
  "tt.tin": "Brinquedo de lata litografada · anos 50",
  "tt.alebrije": "Alebrije · madeira pintada de Oaxaca",

  "costs.h": "Quanto custou",
  "costs.concept": "Concept em turnaround",
  "costs.mesh": "Malha sem textura",
  "costs.realistic": "Prancha pintada realista",
  "costs.normals": "Prancha de normais",
  "costs.delft": "Prancha pintada Delft",
  "costs.tin": "Prancha pintada brinquedo de lata",
  "costs.alebrije": "Prancha pintada alebrije",
  "costs.total": "Total",
  "usd.013": "US$ 0,13",
  "usd.030": "US$ 0,30",
  "costs.matid": "Prancha de materiais",
  "usd.038": "US$ 0,38",
  "usd.171approx": "≈ US$ 1,71",

  "limits.h": "Limitações",
  "limits.1":
    "O albedo mantém um pouco de sombreamento pintado: o NB3 sempre “ilumina” levemente, mesmo quando se pede uma captura chapada.",
  "limits.2":
    "Motivos detalhados (moinhos, tulipas) podem variar de um quadro para outro; nesse caso, prioriza-se a melhor vista em vez de misturar.",
  "limits.3":
    "As áreas nunca vistas (axilas, virilha, sola dos pés) são preenchidas por difusão, não repintadas.",
  "limits.4":
    "3.219 ilhas UV: ótimo para um bake, nem tanto para retocar a textura à mão.",

  footer:
    "Pipeline: Nano Banana 3 (via treg) · Tripo H3.5 (fal) · Blender 5.3 pela linha de comando · xatlas · three.js. Todos os assets são pré-calculados: a página não consome nenhum token.",

  "view.front": "frente",
  "view.frontLeft": "frente-esquerda",
  "view.left": "esquerda",
  "view.backLeft": "costas-esquerda",
  "view.back": "costas",
  "view.backRight": "costas-direita",
  "view.right": "direita",
  "view.frontRight": "frente-direita",
};

export const MESSAGES: Record<Lang, Record<string, string>> = {
  fr,
  en,
  es,
  "pt-BR": ptBR,
};
