import { createHash as CreateHash123 } from 'node:crypto'
import { readFileSync as Read123, writeFileSync as Write123 } from 'node:fs'

const Root123 = new URL('../', import.meta.url)
const ReadText123 = Path123 => Read123(new URL(Path123, Root123), 'utf8').replaceAll('\r\n', '\n')
const Script123 = '\n' + ReadText123('script.js').trim() + '\n'
const Hash123 = CreateHash123('sha256').update(Script123).digest('base64')
const Version123 = Content123 => CreateHash123('sha256').update(Content123).digest('hex').slice(0, 12)
const StyleVersion123 = Version123(ReadText123('style.css'))
const Site123 = 'https://mh-al0.github.io/'
const Profile123 = 'https://github.com/MH-Al0'
const Flight123 = JSON.parse(ReadText123('tools/flight.json'))
const Peak123 = Flight123.reduce((A123, B123) => A123[2] > B123[2] ? A123 : B123)
const End123 = Flight123.at(-1)
const Times123 = [20, 40, 60, 100]
const Point123 = ([, X123, Y123]) => [X123 / End123[1], Y123 / Peak123[2]]
const Curve123 = Flight123.map(Point123)
const Path123 = Curve123.map(([X123, Y123]) =>
    `${(1000 * X123).toFixed(2)},${(1000 * (1 - Y123)).toFixed(2)}`
).join(' ')

function Mark123() {
    const Strokes123 = [0, 1, 2, 3].map(Index123 => {
        const Line123 = Curve123.filter((_, I123) => I123 % 6 === 0 || I123 === Curve123.length - 1)
        const Points123 = Line123.map(([X123, Y123]) => {
            const Left123 = 1 + 50 * X123 - Index123 * 5.94 * Y123
            const Top123 = 31.32 - (28.8 - 3.6 * Index123) * Y123
            return `${Left123.toFixed(1)},${Top123.toFixed(1)}`
        })
        return 'M' + Points123.join(' ')
    })
    return `<path d="${Strokes123.join('')}" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`
}

function Escape123(Text123) {
    return Text123.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
}

function Link123(Label123, Url123, Class123 = 'link') {
    if (!['github.com', 'modrinth.com'].includes(new URL(Url123).hostname) || !Url123.startsWith('https://')) {
        throw new Error(`Unexpected project URL ${Url123}`)
    }
    return `<a class="${Class123} external" href="${Escape123(Url123)}">${Escape123(Label123)}<span aria-hidden="true" class="arrow"></span></a>`
}

function Render123(Lang123) {
    const Text123 = (Fr123, En123) => Escape123(Lang123 === 'fr' ? Fr123 : En123)
    const Number123 = (Value123, Digits123) => Value123.toFixed(Digits123).replace('.', Text123(',', '.'))
    const Canonical123 = Site123 + Text123('', 'en/')
    const Title123 = 'Mohamed H. | ' + Text123('Informatique et simulation', 'Computer science and simulation')
    const Description123 = Text123(
        'Mes projets de simulation en Python, du vol d’une fusée aux échanges de chaleur, et mes expériences avec Linux, Java et Tizen.',
        'My Python simulations of rocket flight and heat transfer, plus projects using Linux, Java and Tizen.'
    )
    const Preview123 = Site123 + `assets/apogee-${Lang123}.png`
    const Alt123 = Text123('Mohamed H. et la trajectoire de son simulateur de vol en Python', 'Mohamed H. and a flight path from his Python simulator')
    const Altitude123 = Number123(Peak123[2] / 1000, 2)
    const PeakTime123 = Number123(Peak123[0], 1)
    const Range123 = Number123(End123[1] / 1000, 2)
    const Duration123 = Number123(End123[0], 0)
    const More123 = Text123('Tout voir', 'View all')
    const Source123 = Text123('Code source', 'Source code')
    const Skills123 = Text123('Compétences', 'Skills')
    const About123 = Text123('À propos', 'About')
    const Projects123 = Text123('Projets', 'Projects')

    function Entry123(Id123, Title123, Description123, Tech123, Note123, Links123 = '') {
        return `<details class="entry" id="${Id123}">
                <summary>
                    <span class="name">${Title123}</span>
                    <span class="description">${Description123}</span>
                    <small>${Tech123}</small>
                </summary>
                <div class="notes">
                    <p>${Note123}</p>${Links123 ? `\n                    <div class="links">${Links123}</div>` : ''}
                </div>
            </details>`
    }

    function Marker123(Time123) {
        const [, X123, Y123] = Flight123.find(Point123 => Point123[0] === Time123)
        const Height123 = Number123(Y123 / 1000, 2)
        const Distance123 = Number123(X123 / 1000, 2)
        const Position123 = Text123(
            `, altitude ${Height123} km, distance au sol ${Distance123} km.`,
            `, altitude ${Height123} km, ground distance ${Distance123} km.`
        )
        return `<span class="point at-${Time123}"><span>${Time123} s<span class="sr-only">${Position123}</span></span></span>`
    }

    const Featured123 = [
        Entry123('nuclear', 'NuclearSimPy',
            Text123('Je simule les échanges de chaleur sur une grille de 40 × 40 cellules.', 'I simulate heat transfer on a grid of 40 × 40 cells.'),
            'Python, NumPy, Pygame',
            Text123(
                'Ce modèle pédagogique me permet de voir comment la chaleur se diffuse quand je déplace les barres de contrôle. NumPy gère les cellules et Pygame affiche la grille. Les méthodes de calcul proviennent de sources publiques. Ce prototype ne permet pas de dimensionner une installation réelle.',
                'I use this teaching model to see how heat spreads as I move the control rods. NumPy handles the cells and Pygame draws the grid. The numerical methods come from public sources. This prototype is unsuitable for engineering design.'
            ),
            Link123(Source123, Profile123 + '/NuclearSimPy')),
        Entry123('lite', 'TizenTube Lite',
            Text123('J’ai réduit les effets visuels sur les vignettes de TizenTube pour un téléviseur Samsung.', 'I simplified the visual effects on TizenTube thumbnails for a Samsung TV.'),
            'JavaScript, CSS',
            Text123(
                'Sur ce téléviseur, je voulais alléger la navigation tout en gardant le lecteur existant. Ce module expérimental pour TizenBrew injecte une feuille de style qui réduit les filtres et les transitions. J’ai aussi écrit le script d’assemblage. La lecture reste celle de TizenTube 1.15.2, de Reis Can et des contributeurs du projet. Le module est distribué sous GPL-3.0-only.',
                'I wanted a lighter browsing interface on the TV while keeping the existing player. This experimental TizenBrew module injects a stylesheet that cuts back on filters and transitions. I also wrote the assembly script. Playback comes from TizenTube 1.15.2 by Reis Can and contributors. The module ships under GPL-3.0-only.'
            ).replace('1.15.2', '<code>1.15.2</code>').replace('GPL-3.0-only', '<code>GPL-3.0-only</code>'),
            Link123(Source123, Profile123 + '/tizentube-lite') + ' ' + Link123(Text123('Projet d’origine', 'Upstream project'), 'https://github.com/reisxd/TizenTube'))
    ]

    const Archive123 = [
        Entry123('hammerban', 'HammerBan',
            Text123('Une exclusion temporaire après une mort en jeu.', 'A temporary timeout after an in-game death.'),
            'Java, Fabric',
            Text123('Le mod distingue les causes de mort et adapte la durée de l’exclusion. Les versions publiées et leurs compatibilités sont sur Modrinth.', 'The mod distinguishes causes of death and adjusts the timeout. Modrinth lists releases and compatible game versions.'),
            Link123('Modrinth', 'https://modrinth.com/mod/hammerban')),
        Entry123('wardenheart', 'WardenHeart',
            Text123('Des récompenses configurables pour un serveur Minecraft.', 'Configurable rewards for a Minecraft server.'),
            'Java, Paper, YAML',
            Text123('Le plugin réagit aux événements du serveur. Un fichier YAML permet de modifier les récompenses sans recompiler le plugin.', 'The plugin responds to server events. A YAML file lets the server operator change rewards without recompiling the plugin.'),
            Link123(Source123, Profile123 + '/WardenHeart')),
        Entry123('challenge', Text123('Bruteforcer en XOR', 'XOR Brute-Forcer'),
            Text123('Un programme écrit pour un défi de cryptographie organisé par la communauté.', 'A program I wrote for a community cryptography challenge.'),
            'Python',
            Text123(
                'Les organisateurs nous avaient donné un message chiffré. Je voulais retrouver le texte d’origine et la clé. J’ai misé sur XOR, écrit mon programme en Python et passé du temps à le rendre plus rapide. J’ai fini par apprendre que le message n’avait pas été chiffré avec XOR. Avec le recul, j’aurais dû vérifier mon hypothèse avant d’optimiser le code.',
                'The organizers gave us an encrypted message. I wanted to recover the original text and the key. My first guess was XOR, so I wrote a Python program and spent time making it faster. It turned out the message hadn’t been encrypted with XOR. Looking back, I should have checked my assumption before optimizing the code.'
            )),
        Entry123('server', Text123('Serveur maison', 'Home server'),
            Text123('Une seconde vie pour un ordinateur de 2011.', 'A second life for a computer from 2011.'),
            'Arch Linux',
            Text123('J’ai réutilisé cet ordinateur pour héberger mes propres services sous Arch Linux. Le choix des logiciels dépend de la mémoire et de la puissance disponibles.', 'I repurposed this computer to host my own services on Arch Linux. The available memory and processing power guide my software choices.'))
    ]

    return `<!DOCTYPE html>
<html lang="${Lang123}">
<head>
    <meta charset="utf-8">
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'sha256-${Hash123}'; style-src 'self'; font-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none'">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="referrer" content="no-referrer">
    <title>${Title123}</title>
    <meta name="description" content="${Description123}">
    <meta name="theme-color" content="#191a1c">
    <link rel="canonical" href="${Canonical123}">
    <link rel="alternate" hreflang="fr" href="${Site123}">
    <link rel="alternate" hreflang="en" href="${Site123}en/">
    <link rel="alternate" hreflang="x-default" href="${Site123}">
    <meta property="og:type" content="website">
    <meta property="og:locale" content="${Text123('fr_FR', 'en_US')}">
    <meta property="og:locale:alternate" content="${Text123('en_US', 'fr_FR')}">
    <meta property="og:title" content="${Title123}">
    <meta property="og:description" content="${Description123}">
    <meta property="og:url" content="${Canonical123}">
    <meta property="og:image" content="${Preview123}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="${Alt123}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${Title123}">
    <meta name="twitter:description" content="${Description123}">
    <meta name="twitter:image" content="${Preview123}">
    <meta name="twitter:image:alt" content="${Alt123}">
    <link rel="icon" href="/favicon.svg?v=${Version123(Icon123)}" type="image/svg+xml">
    <link rel="preload" href="/assets/fraunces.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="preload" href="/assets/source-sans-3.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="stylesheet" href="/style.css?v=${StyleVersion123}">
    <script>${Script123}</script>
</head>
<body>
<a class="skip" href="#main">${Text123('Aller au contenu', 'Skip to content')}</a>
<header class="wrap">
    <a class="brand" href="${Text123('/', '/en/')}">
        <svg width="53" height="36" viewBox="0 0 53 36" aria-hidden="true">${Mark123()}</svg>
        MH-Al0
    </a>
    <button id="menu" aria-controls="navigation" aria-expanded="false" type="button" hidden>Menu</button>
    <nav id="navigation" aria-label="${Text123('Navigation principale', 'Main navigation')}">
        <a href="#projects">${Projects123}</a>
        <a href="#skills">${Skills123}</a>
        <a href="#about">${About123}</a>
        <a href="#contact">Contact</a>
    </nav>
    <div class="tools">
        <a href="${Text123('/en/', '/')}" lang="${Text123('en', 'fr')}" hreflang="${Text123('en', 'fr')}" aria-label="${Text123('EN — English', 'FR — Français')}">${Text123('EN', 'FR')}</a>
        <label class="theme" hidden>
            <select id="theme" aria-label="${Text123('Thème', 'Theme')}">
                <option value="dark">${Text123('Sombre', 'Dark')}</option>
                <option value="light">${Text123('Clair', 'Light')}</option>
                <option value="system">${Text123('Système', 'System')}</option>
            </select>
        </label>
    </div>
    <p id="theme-notice" role="status" hidden>${Text123('Le navigateur ne peut pas enregistrer ce thème.', 'This browser cannot save the theme.')}</p>
</header>
<main class="wrap" id="main" tabindex="-1">
    <section class="hero" aria-labelledby="name">
        <div class="copy">
            <h1 id="name">Mohamed H.</h1>
            <p>${Text123('J’étudie l’informatique. Cette trajectoire vient du simulateur de vol que j’ai écrit en Python.', 'I study computer science. This trajectory comes from a flight simulator I wrote in Python.')}</p>
            ${Link123(Text123('Mon GitHub', 'My GitHub'), Profile123)}
        </div>
        <figure id="flight">
            <div class="plot">
                <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" role="img" aria-label="${Text123('Altitude simulée en fonction de la distance au sol. Les repères indiquent le temps écoulé depuis le départ.', 'Simulated altitude against ground distance. Markers show elapsed time since launch.')}">
                    <path d="M${Path123}" vector-effect="non-scaling-stroke"/>
                </svg>
                ${Times123.slice(0, 3).map(Marker123).join('\n                ')}
                <span class="point peak"><span><strong>${Text123('Apogée', 'Apogee')}</strong>${Altitude123} km · ${PeakTime123} s</span></span>
                ${Marker123(Times123.at(-1))}
            </div>
            <div class="axis">
                <span>0 km</span>
                <span class="wide">${Text123('Distance au sol · Échelle horizontale ×11 par rapport à la verticale', 'Ground distance · Horizontal scale 11× the vertical scale')}</span>
                <span class="narrow">${Text123('Distance au sol · axe étiré ×7', 'Ground distance · axis stretched 7×')}</span>
                <span>${Range123} km</span>
            </div>
            <figcaption>
                ${Link123('Rocket Trajectory Simulator', Profile123 + '/rocket-trajectory-sim', 'project')}
                <span class="figures">
                    <span>${Text123('Angle initial', 'Initial angle')} 85°</span>
                    <span>${Text123('Durée du vol', 'Flight time')} ${Duration123} s</span>
                </span>
            </figcaption>
        </figure>
    </section>
    <section id="projects" aria-labelledby="project-title">
        <div class="bar">
            <h2 id="project-title">${Text123('Autres projets', 'Other projects')}</h2>
            <button type="button" id="all-projects" hidden aria-controls="archive" aria-expanded="false" data-more="${More123}" data-less="${Text123('Voir moins', 'Show less')}">${More123}</button>
        </div>
        <div class="rows">
            ${Featured123.join('\n            ')}
            <div id="archive">
                ${Archive123.join('\n            ').replaceAll('\n', '\n    ')}
            </div>
        </div>
    </section>
    <section class="section" id="skills" aria-labelledby="skills-title">
        <h2 id="skills-title">${Skills123}</h2>
        <dl>
            <dt>${Text123('Calcul scientifique', 'Scientific computing')}</dt>
            <dd>${Text123('Pour tracer le', 'To plot the')} <a href="#flight">${Text123('vol de la fusée', 'rocket flight')}</a>, ${Text123('j’ai séparé le modèle physique du calcul de la trajectoire. La fonction solve_ivp de SciPy intègre les équations jusqu’au retour au sol. Ce modèle pédagogique suppose une densité de l’air constante.', 'I separated the physical model from the trajectory calculation. SciPy’s solve_ivp integrates the equations until the rocket returns to the ground. This teaching model assumes constant air density.').replace('solve_ivp', '<code>solve_ivp</code>')}</dd>
            <dt>${Text123('Interfaces', 'Interfaces')}</dt>
            <dd>${Text123('Du rendu d’une grille dans', 'From drawing a grid in')} <a href="#nuclear">NuclearSimPy</a> ${Text123('aux styles CSS de', 'to styling thumbnails in')} <a href="#lite">TizenTube Lite</a>.</dd>
            <dt>Java</dt>
            <dd>${Text123('Gestion des événements avec', 'Event handling with')} <a href="#hammerban">Fabric</a> ${Text123('et', 'and')} <a href="#wardenheart">Paper</a>.</dd>
            <dt>Linux</dt>
            <dd>${Text123('Administration et auto-hébergement sur', 'Administration and self-hosting on')} <a href="#server">${Text123('mon serveur maison', 'my home server')}</a>.</dd>
        </dl>
    </section>
    <section class="section" id="about" aria-labelledby="about-title">
        <h2 id="about-title">${About123}</h2>
        <div>
            <p>${Text123('Je m’appelle Mohamed et j’étudie l’informatique. J’aime voir ce que je peux encore faire tourner sur du matériel ancien, à commencer par mon ordinateur de 2011. Je m’intéresse aussi aux algorithmes et à la cryptanalyse à travers des', 'I’m Mohamed, a computer science student. I like finding out what I can still run on older hardware, starting with my computer from 2011. I also explore algorithms and cryptanalysis through')} <a href="#challenge">${Text123('défis communautaires', 'community challenges')}</a>.</p>
            <p>${Text123('Je parle français, anglais et arabe.', 'I speak French, English and Arabic.')}</p>
        </div>
    </section>
</main>
<footer class="wrap section" id="contact" aria-labelledby="contact-title">
    <h2 id="contact-title">Contact</h2>
    <div>
        <div class="links">
            <a class="link" href="mailto:MohamedH.Pro@mail.com">MohamedH.Pro@mail.com</a>
            ${Link123('GitHub', Profile123)}
        </div>
        <p class="quote">${Text123('« La connaissance n’a aucune valeur si vous ne la mettez pas en pratique. »', '“Knowledge is of no value unless you put it into practice.”')}</p>
    </div>
</footer>
</body>
</html>
`
}

function Save123(Path123, Content123) {
    if (!process.argv.includes('--check')) return Write123(new URL(Path123, Root123), Content123)
    if (ReadText123(Path123) !== Content123) throw new Error(`Regenerate ${Path123} with node tools/render.mjs`)
}

const Icon123 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -12 61 61" color="#eeefed">
    <rect x="-4" y="-12" width="61" height="61" fill="#191a1c"/>
    ${Mark123()}
</svg>
`

Save123('favicon.svg', Icon123)
Save123('index.html', Render123('fr'))
Save123('en/index.html', Render123('en'))
