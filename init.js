/**
 * INIT.JS - Initialisation des syntaxes HTML, CSS, JS et commandes Engine
 * À appeler une seule fois lors de la première ouverture
 */

const FrameworkSyntax = {
    
    // ========== SYNTAXE HTML ==========
    html: {
        // Balises doubles (avec fermeture)
        double: {
            // Structure
            html: { desc: "Élément racine du document HTML", category: "structure", attrs: ["lang"] },
            head: { desc: "Conteneur des métadonnées du document", category: "structure", attrs: [] },
            body: { desc: "Conteneur du contenu visible de la page", category: "structure", attrs: [] },
            div: { desc: "Conteneur générique de type bloc", category: "container", attrs: ["class", "id"] },
            span: { desc: "Conteneur générique de type inline", category: "container", attrs: ["class", "id"] },
            header: { desc: "En-tête de page ou de section", category: "semantic", attrs: [] },
            footer: { desc: "Pied de page ou de section", category: "semantic", attrs: [] },
            main: { desc: "Contenu principal du document", category: "semantic", attrs: [] },
            section: { desc: "Section thématique du document", category: "semantic", attrs: [] },
            article: { desc: "Contenu autonome et indépendant", category: "semantic", attrs: [] },
            aside: { desc: "Contenu tangentiel (sidebar)", category: "semantic", attrs: [] },
            nav: { desc: "Section de navigation", category: "semantic", attrs: [] },
            
            // Texte
            h1: { desc: "Titre principal (niveau 1)", category: "text", attrs: [] },
            h2: { desc: "Titre de niveau 2", category: "text", attrs: [] },
            h3: { desc: "Titre de niveau 3", category: "text", attrs: [] },
            h4: { desc: "Titre de niveau 4", category: "text", attrs: [] },
            h5: { desc: "Titre de niveau 5", category: "text", attrs: [] },
            h6: { desc: "Titre de niveau 6", category: "text", attrs: [] },
            p: { desc: "Paragraphe de texte", category: "text", attrs: [] },
            a: { desc: "Lien hypertexte", category: "text", attrs: ["href", "target", "rel"] },
            strong: { desc: "Texte important (gras)", category: "text", attrs: [] },
            em: { desc: "Texte accentué (italique)", category: "text", attrs: [] },
            small: { desc: "Texte de petite taille", category: "text", attrs: [] },
            mark: { desc: "Texte surligné", category: "text", attrs: [] },
            code: { desc: "Code informatique inline", category: "text", attrs: [] },
            pre: { desc: "Texte préformaté", category: "text", attrs: [] },
            blockquote: { desc: "Citation longue", category: "text", attrs: ["cite"] },
            
            // Listes
            ul: { desc: "Liste non ordonnée", category: "list", attrs: [] },
            ol: { desc: "Liste ordonnée", category: "list", attrs: ["start", "type"] },
            li: { desc: "Élément de liste", category: "list", attrs: [] },
            dl: { desc: "Liste de définitions", category: "list", attrs: [] },
            dt: { desc: "Terme à définir", category: "list", attrs: [] },
            dd: { desc: "Définition du terme", category: "list", attrs: [] },
            
            // Tableaux
            table: { desc: "Tableau de données", category: "table", attrs: [] },
            thead: { desc: "En-tête du tableau", category: "table", attrs: [] },
            tbody: { desc: "Corps du tableau", category: "table", attrs: [] },
            tfoot: { desc: "Pied du tableau", category: "table", attrs: [] },
            tr: { desc: "Ligne de tableau", category: "table", attrs: [] },
            th: { desc: "Cellule d'en-tête", category: "table", attrs: ["colspan", "rowspan"] },
            td: { desc: "Cellule de données", category: "table", attrs: ["colspan", "rowspan"] },
            
            // Formulaires
            form: { desc: "Formulaire interactif", category: "form", attrs: ["action", "method", "enctype"] },
            label: { desc: "Étiquette de champ", category: "form", attrs: ["for"] },
            select: { desc: "Liste déroulante", category: "form", attrs: ["name", "multiple"] },
            option: { desc: "Option de liste", category: "form", attrs: ["value", "selected"] },
            optgroup: { desc: "Groupe d'options", category: "form", attrs: ["label"] },
            textarea: { desc: "Zone de texte multiligne", category: "form", attrs: ["name", "rows", "cols", "placeholder"] },
            button: { desc: "Bouton cliquable", category: "form", attrs: ["type", "disabled"] },
            fieldset: { desc: "Groupe de champs", category: "form", attrs: [] },
            legend: { desc: "Légende du fieldset", category: "form", attrs: [] },
            
            // Médias
            figure: { desc: "Conteneur de média avec légende", category: "media", attrs: [] },
            figcaption: { desc: "Légende de figure", category: "media", attrs: [] },
            picture: { desc: "Conteneur d'images responsive", category: "media", attrs: [] },
            video: { desc: "Lecteur vidéo", category: "media", attrs: ["src", "controls", "autoplay", "loop", "muted"] },
            audio: { desc: "Lecteur audio", category: "media", attrs: ["src", "controls", "autoplay", "loop"] },
            canvas: { desc: "Zone de dessin 2D/3D", category: "media", attrs: ["width", "height"] },
            svg: { desc: "Graphique vectoriel SVG", category: "media", attrs: ["viewBox", "width", "height"] },
            iframe: { desc: "Cadre inline (embed)", category: "media", attrs: ["src", "width", "height", "frameborder"] },
            
            // Autres
            details: { desc: "Widget dépliable", category: "interactive", attrs: ["open"] },
            summary: { desc: "Résumé du details", category: "interactive", attrs: [] },
            dialog: { desc: "Boîte de dialogue modale", category: "interactive", attrs: ["open"] },
            template: { desc: "Template HTML réutilisable", category: "scripting", attrs: [] },
            slot: { desc: "Emplacement pour contenu", category: "scripting", attrs: ["name"] },
            script: { desc: "Script JavaScript", category: "scripting", attrs: ["src", "type", "async", "defer"] },
            style: { desc: "Styles CSS inline", category: "scripting", attrs: ["type"] },
            noscript: { desc: "Contenu alternatif sans JS", category: "scripting", attrs: [] }
        },
        
        // Balises simples (auto-fermantes)
        simple: {
            meta: { desc: "Métadonnée du document", category: "head", attrs: ["charset", "name", "content", "http-equiv"] },
            link: { desc: "Lien vers ressource externe", category: "head", attrs: ["rel", "href", "type"] },
            base: { desc: "URL de base du document", category: "head", attrs: ["href", "target"] },
            title: { desc: "Titre du document", category: "head", attrs: [] },
            br: { desc: "Saut de ligne", category: "text", attrs: [] },
            hr: { desc: "Ligne horizontale de séparation", category: "text", attrs: [] },
            wbr: { desc: "Opportunité de césure", category: "text", attrs: [] },
            img: { desc: "Image", category: "media", attrs: ["src", "alt", "width", "height", "loading"] },
            source: { desc: "Source média alternative", category: "media", attrs: ["src", "srcset", "type", "media"] },
            track: { desc: "Piste texte pour média", category: "media", attrs: ["src", "kind", "srclang", "label"] },
            embed: { desc: "Contenu externe embarqué", category: "media", attrs: ["src", "type", "width", "height"] },
            input: { desc: "Champ de saisie", category: "form", attrs: ["type", "name", "value", "placeholder", "required", "disabled"] },
            area: { desc: "Zone cliquable d'image map", category: "media", attrs: ["shape", "coords", "href", "alt"] },
            col: { desc: "Colonne de tableau", category: "table", attrs: ["span"] },
            param: { desc: "Paramètre d'objet", category: "media", attrs: ["name", "value"] }
        },
        
        // Attributs globaux
        globalAttrs: {
            id: { desc: "Identifiant unique de l'élément", type: "string" },
            class: { desc: "Classes CSS de l'élément", type: "string" },
            style: { desc: "Styles CSS inline", type: "string" },
            title: { desc: "Info-bulle au survol", type: "string" },
            lang: { desc: "Langue du contenu", type: "string" },
            dir: { desc: "Direction du texte (ltr/rtl)", type: "enum", values: ["ltr", "rtl", "auto"] },
            hidden: { desc: "Masque l'élément", type: "boolean" },
            tabindex: { desc: "Ordre de tabulation", type: "number" },
            contenteditable: { desc: "Contenu éditable", type: "boolean" },
            draggable: { desc: "Élément déplaçable", type: "boolean" },
            spellcheck: { desc: "Vérification orthographique", type: "boolean" },
            translate: { desc: "Traduction automatique", type: "boolean" },
            role: { desc: "Rôle ARIA", type: "string" },
            "aria-label": { desc: "Label accessible", type: "string" },
            "aria-hidden": { desc: "Masqué pour accessibilité", type: "boolean" },
            "data-*": { desc: "Attribut de données personnalisé", type: "string" }
        },
        
        // Catégories
        categories: {
            structure: { desc: "Éléments de structure du document", color: "#e74c3c" },
            container: { desc: "Conteneurs génériques", color: "#3498db" },
            semantic: { desc: "Éléments sémantiques HTML5", color: "#2ecc71" },
            text: { desc: "Éléments de texte", color: "#9b59b6" },
            list: { desc: "Éléments de liste", color: "#f39c12" },
            table: { desc: "Éléments de tableau", color: "#1abc9c" },
            form: { desc: "Éléments de formulaire", color: "#e91e63" },
            media: { desc: "Éléments multimédia", color: "#00bcd4" },
            interactive: { desc: "Éléments interactifs", color: "#ff5722" },
            scripting: { desc: "Éléments de script", color: "#607d8b" },
            head: { desc: "Éléments du head", color: "#795548" }
        }
    },
    
    // ========== SYNTAXE CSS ==========
    css: {
        // Propriétés de layout
        layout: {
            display: { 
                desc: "Définit le type d'affichage de l'élément", 
                values: ["block", "inline", "inline-block", "flex", "inline-flex", "grid", "inline-grid", "none", "contents"],
                default: "block"
            },
            position: { 
                desc: "Définit le mode de positionnement", 
                values: ["static", "relative", "absolute", "fixed", "sticky"],
                default: "static"
            },
            top: { desc: "Position depuis le haut", values: ["<length>", "<percentage>", "auto"], default: "auto" },
            right: { desc: "Position depuis la droite", values: ["<length>", "<percentage>", "auto"], default: "auto" },
            bottom: { desc: "Position depuis le bas", values: ["<length>", "<percentage>", "auto"], default: "auto" },
            left: { desc: "Position depuis la gauche", values: ["<length>", "<percentage>", "auto"], default: "auto" },
            "z-index": { desc: "Ordre d'empilement", values: ["<integer>", "auto"], default: "auto" },
            float: { desc: "Flottement de l'élément", values: ["left", "right", "none"], default: "none" },
            clear: { desc: "Dégagement des flottants", values: ["left", "right", "both", "none"], default: "none" },
            overflow: { desc: "Gestion du débordement", values: ["visible", "hidden", "scroll", "auto"], default: "visible" },
            "overflow-x": { desc: "Débordement horizontal", values: ["visible", "hidden", "scroll", "auto"], default: "visible" },
            "overflow-y": { desc: "Débordement vertical", values: ["visible", "hidden", "scroll", "auto"], default: "visible" },
            visibility: { desc: "Visibilité de l'élément", values: ["visible", "hidden", "collapse"], default: "visible" }
        },
        
        // Flexbox
        flexbox: {
            "flex-direction": { desc: "Direction principale du flex", values: ["row", "row-reverse", "column", "column-reverse"], default: "row" },
            "flex-wrap": { desc: "Retour à la ligne des items", values: ["nowrap", "wrap", "wrap-reverse"], default: "nowrap" },
            "flex-flow": { desc: "Raccourci direction + wrap", values: ["<flex-direction> <flex-wrap>"], default: "row nowrap" },
            "justify-content": { desc: "Alignement sur l'axe principal", values: ["flex-start", "flex-end", "center", "space-between", "space-around", "space-evenly"], default: "flex-start" },
            "align-items": { desc: "Alignement sur l'axe secondaire", values: ["flex-start", "flex-end", "center", "baseline", "stretch"], default: "stretch" },
            "align-content": { desc: "Alignement des lignes flex", values: ["flex-start", "flex-end", "center", "space-between", "space-around", "stretch"], default: "stretch" },
            "flex-grow": { desc: "Facteur de croissance", values: ["<number>"], default: "0" },
            "flex-shrink": { desc: "Facteur de rétrécissement", values: ["<number>"], default: "1" },
            "flex-basis": { desc: "Taille de base", values: ["<length>", "<percentage>", "auto", "content"], default: "auto" },
            flex: { desc: "Raccourci grow/shrink/basis", values: ["<flex-grow> <flex-shrink> <flex-basis>"], default: "0 1 auto" },
            "align-self": { desc: "Alignement individuel", values: ["auto", "flex-start", "flex-end", "center", "baseline", "stretch"], default: "auto" },
            order: { desc: "Ordre d'affichage", values: ["<integer>"], default: "0" },
            gap: { desc: "Espacement entre items", values: ["<length>"], default: "0" }
        },
        
        // Grid
        grid: {
            "grid-template-columns": { desc: "Définition des colonnes", values: ["<track-size>", "repeat()", "minmax()"], default: "none" },
            "grid-template-rows": { desc: "Définition des lignes", values: ["<track-size>", "repeat()", "minmax()"], default: "none" },
            "grid-template-areas": { desc: "Zones nommées de la grille", values: ["<string>"], default: "none" },
            "grid-column": { desc: "Position/étendue en colonne", values: ["<line> / <line>", "span <n>"], default: "auto" },
            "grid-row": { desc: "Position/étendue en ligne", values: ["<line> / <line>", "span <n>"], default: "auto" },
            "grid-area": { desc: "Zone de placement", values: ["<area-name>", "<row> / <col> / <row> / <col>"], default: "auto" },
            "grid-gap": { desc: "Espacement de grille (obsolète)", values: ["<length>"], default: "0" },
            "column-gap": { desc: "Espacement entre colonnes", values: ["<length>"], default: "0" },
            "row-gap": { desc: "Espacement entre lignes", values: ["<length>"], default: "0" },
            "grid-auto-flow": { desc: "Flux automatique", values: ["row", "column", "dense"], default: "row" },
            "grid-auto-columns": { desc: "Taille auto des colonnes", values: ["<track-size>"], default: "auto" },
            "grid-auto-rows": { desc: "Taille auto des lignes", values: ["<track-size>"], default: "auto" }
        },
        
        // Box model
        box: {
            width: { desc: "Largeur de l'élément", values: ["<length>", "<percentage>", "auto", "max-content", "min-content", "fit-content"], default: "auto" },
            height: { desc: "Hauteur de l'élément", values: ["<length>", "<percentage>", "auto"], default: "auto" },
            "min-width": { desc: "Largeur minimale", values: ["<length>", "<percentage>", "auto"], default: "auto" },
            "max-width": { desc: "Largeur maximale", values: ["<length>", "<percentage>", "none"], default: "none" },
            "min-height": { desc: "Hauteur minimale", values: ["<length>", "<percentage>", "auto"], default: "auto" },
            "max-height": { desc: "Hauteur maximale", values: ["<length>", "<percentage>", "none"], default: "none" },
            margin: { desc: "Marges extérieures", values: ["<length>", "<percentage>", "auto"], default: "0" },
            "margin-top": { desc: "Marge supérieure", values: ["<length>", "<percentage>", "auto"], default: "0" },
            "margin-right": { desc: "Marge droite", values: ["<length>", "<percentage>", "auto"], default: "0" },
            "margin-bottom": { desc: "Marge inférieure", values: ["<length>", "<percentage>", "auto"], default: "0" },
            "margin-left": { desc: "Marge gauche", values: ["<length>", "<percentage>", "auto"], default: "0" },
            padding: { desc: "Marges intérieures", values: ["<length>", "<percentage>"], default: "0" },
            "padding-top": { desc: "Padding supérieur", values: ["<length>", "<percentage>"], default: "0" },
            "padding-right": { desc: "Padding droit", values: ["<length>", "<percentage>"], default: "0" },
            "padding-bottom": { desc: "Padding inférieur", values: ["<length>", "<percentage>"], default: "0" },
            "padding-left": { desc: "Padding gauche", values: ["<length>", "<percentage>"], default: "0" },
            "box-sizing": { desc: "Modèle de boîte", values: ["content-box", "border-box"], default: "content-box" }
        },
        
        // Bordures
        border: {
            border: { desc: "Bordure complète", values: ["<width> <style> <color>"], default: "none" },
            "border-width": { desc: "Épaisseur de bordure", values: ["<length>", "thin", "medium", "thick"], default: "medium" },
            "border-style": { desc: "Style de bordure", values: ["none", "solid", "dashed", "dotted", "double", "groove", "ridge", "inset", "outset"], default: "none" },
            "border-color": { desc: "Couleur de bordure", values: ["<color>"], default: "currentcolor" },
            "border-radius": { desc: "Arrondis des coins", values: ["<length>", "<percentage>"], default: "0" },
            "border-top": { desc: "Bordure supérieure", values: ["<width> <style> <color>"], default: "none" },
            "border-right": { desc: "Bordure droite", values: ["<width> <style> <color>"], default: "none" },
            "border-bottom": { desc: "Bordure inférieure", values: ["<width> <style> <color>"], default: "none" },
            "border-left": { desc: "Bordure gauche", values: ["<width> <style> <color>"], default: "none" },
            outline: { desc: "Contour (hors flux)", values: ["<width> <style> <color>"], default: "none" },
            "outline-offset": { desc: "Décalage du contour", values: ["<length>"], default: "0" }
        },
        
        // Couleurs et fonds
        colors: {
            color: { desc: "Couleur du texte", values: ["<color>"], default: "inherit" },
            background: { desc: "Arrière-plan complet", values: ["<bg-layer>"], default: "transparent" },
            "background-color": { desc: "Couleur de fond", values: ["<color>"], default: "transparent" },
            "background-image": { desc: "Image de fond", values: ["url()", "linear-gradient()", "radial-gradient()", "none"], default: "none" },
            "background-position": { desc: "Position du fond", values: ["<position>"], default: "0% 0%" },
            "background-size": { desc: "Taille du fond", values: ["<length>", "cover", "contain", "auto"], default: "auto" },
            "background-repeat": { desc: "Répétition du fond", values: ["repeat", "no-repeat", "repeat-x", "repeat-y", "space", "round"], default: "repeat" },
            "background-attachment": { desc: "Attachement du fond", values: ["scroll", "fixed", "local"], default: "scroll" },
            "background-clip": { desc: "Zone de découpe du fond", values: ["border-box", "padding-box", "content-box", "text"], default: "border-box" },
            opacity: { desc: "Opacité de l'élément", values: ["<number 0-1>"], default: "1" }
        },
        
        // Typographie
        typography: {
            "font-family": { desc: "Police de caractères", values: ["<family-name>", "serif", "sans-serif", "monospace", "cursive", "fantasy"], default: "inherit" },
            "font-size": { desc: "Taille de police", values: ["<length>", "<percentage>", "xx-small", "x-small", "small", "medium", "large", "x-large", "xx-large"], default: "medium" },
            "font-weight": { desc: "Graisse de police", values: ["normal", "bold", "bolder", "lighter", "100-900"], default: "normal" },
            "font-style": { desc: "Style de police", values: ["normal", "italic", "oblique"], default: "normal" },
            "font-variant": { desc: "Variante de police", values: ["normal", "small-caps"], default: "normal" },
            "line-height": { desc: "Hauteur de ligne", values: ["<number>", "<length>", "<percentage>", "normal"], default: "normal" },
            "letter-spacing": { desc: "Espacement des lettres", values: ["<length>", "normal"], default: "normal" },
            "word-spacing": { desc: "Espacement des mots", values: ["<length>", "normal"], default: "normal" },
            "text-align": { desc: "Alignement du texte", values: ["left", "right", "center", "justify"], default: "left" },
            "text-decoration": { desc: "Décoration du texte", values: ["none", "underline", "overline", "line-through"], default: "none" },
            "text-transform": { desc: "Transformation du texte", values: ["none", "capitalize", "uppercase", "lowercase"], default: "none" },
            "text-indent": { desc: "Indentation de texte", values: ["<length>", "<percentage>"], default: "0" },
            "text-shadow": { desc: "Ombre du texte", values: ["<offset-x> <offset-y> <blur> <color>"], default: "none" },
            "white-space": { desc: "Gestion des espaces", values: ["normal", "nowrap", "pre", "pre-wrap", "pre-line", "break-spaces"], default: "normal" },
            "word-break": { desc: "Césure des mots", values: ["normal", "break-all", "keep-all", "break-word"], default: "normal" },
            "overflow-wrap": { desc: "Retour à la ligne", values: ["normal", "break-word", "anywhere"], default: "normal" },
            "vertical-align": { desc: "Alignement vertical", values: ["baseline", "sub", "super", "top", "text-top", "middle", "bottom", "text-bottom"], default: "baseline" }
        },
        
        // Effets
        effects: {
            "box-shadow": { desc: "Ombre de boîte", values: ["<offset-x> <offset-y> <blur> <spread> <color>", "inset"], default: "none" },
            filter: { desc: "Filtres graphiques", values: ["blur()", "brightness()", "contrast()", "grayscale()", "hue-rotate()", "invert()", "opacity()", "saturate()", "sepia()", "drop-shadow()"], default: "none" },
            "backdrop-filter": { desc: "Filtres sur l'arrière-plan", values: ["blur()", "brightness()", "contrast()"], default: "none" },
            "mix-blend-mode": { desc: "Mode de fusion", values: ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], default: "normal" },
            "clip-path": { desc: "Masque de découpe", values: ["circle()", "ellipse()", "polygon()", "inset()", "url()"], default: "none" },
            mask: { desc: "Masque d'image", values: ["url()", "<gradient>"], default: "none" }
        },
        
        // Transformations
        transform: {
            transform: { desc: "Transformations 2D/3D", values: ["translate()", "rotate()", "scale()", "skew()", "matrix()", "perspective()"], default: "none" },
            "transform-origin": { desc: "Point d'origine des transformations", values: ["<position>"], default: "50% 50%" },
            "transform-style": { desc: "Style de transformation 3D", values: ["flat", "preserve-3d"], default: "flat" },
            perspective: { desc: "Perspective 3D", values: ["<length>", "none"], default: "none" },
            "perspective-origin": { desc: "Point de fuite", values: ["<position>"], default: "50% 50%" },
            "backface-visibility": { desc: "Visibilité de la face arrière", values: ["visible", "hidden"], default: "visible" }
        },
        
        // Transitions et animations
        animation: {
            transition: { desc: "Transition animée", values: ["<property> <duration> <timing> <delay>"], default: "none" },
            "transition-property": { desc: "Propriétés à animer", values: ["all", "none", "<property>"], default: "all" },
            "transition-duration": { desc: "Durée de transition", values: ["<time>"], default: "0s" },
            "transition-timing-function": { desc: "Courbe de transition", values: ["ease", "linear", "ease-in", "ease-out", "ease-in-out", "cubic-bezier()"], default: "ease" },
            "transition-delay": { desc: "Délai avant transition", values: ["<time>"], default: "0s" },
            animation: { desc: "Animation complète", values: ["<name> <duration> <timing> <delay> <iteration> <direction> <fill> <play-state>"], default: "none" },
            "animation-name": { desc: "Nom de l'animation", values: ["<keyframes-name>", "none"], default: "none" },
            "animation-duration": { desc: "Durée de l'animation", values: ["<time>"], default: "0s" },
            "animation-timing-function": { desc: "Courbe d'animation", values: ["ease", "linear", "ease-in", "ease-out", "ease-in-out", "cubic-bezier()", "steps()"], default: "ease" },
            "animation-delay": { desc: "Délai avant animation", values: ["<time>"], default: "0s" },
            "animation-iteration-count": { desc: "Nombre de répétitions", values: ["<number>", "infinite"], default: "1" },
            "animation-direction": { desc: "Direction de l'animation", values: ["normal", "reverse", "alternate", "alternate-reverse"], default: "normal" },
            "animation-fill-mode": { desc: "État avant/après animation", values: ["none", "forwards", "backwards", "both"], default: "none" },
            "animation-play-state": { desc: "État de lecture", values: ["running", "paused"], default: "running" }
        },
        
        // Autres
        misc: {
            cursor: { desc: "Curseur de souris", values: ["auto", "default", "pointer", "wait", "text", "move", "not-allowed", "grab", "grabbing", "zoom-in", "zoom-out", "crosshair", "help"], default: "auto" },
            "pointer-events": { desc: "Événements pointeur", values: ["auto", "none"], default: "auto" },
            "user-select": { desc: "Sélection utilisateur", values: ["auto", "none", "text", "all"], default: "auto" },
            resize: { desc: "Redimensionnement par l'utilisateur", values: ["none", "both", "horizontal", "vertical"], default: "none" },
            "scroll-behavior": { desc: "Comportement du défilement", values: ["auto", "smooth"], default: "auto" },
            "scroll-snap-type": { desc: "Type de snap scroll", values: ["none", "x", "y", "both", "mandatory", "proximity"], default: "none" },
            "object-fit": { desc: "Ajustement du contenu remplacé", values: ["fill", "contain", "cover", "none", "scale-down"], default: "fill" },
            "object-position": { desc: "Position du contenu remplacé", values: ["<position>"], default: "50% 50%" },
            content: { desc: "Contenu généré", values: ["normal", "none", "<string>", "url()", "attr()"], default: "normal" },
            "list-style": { desc: "Style de liste", values: ["<type> <position> <image>"], default: "disc outside none" },
            "list-style-type": { desc: "Type de puce", values: ["disc", "circle", "square", "decimal", "lower-alpha", "upper-alpha", "lower-roman", "upper-roman", "none"], default: "disc" }
        },
        
        // Unités
        units: {
            absolute: ["px", "pt", "pc", "in", "cm", "mm"],
            relative: ["em", "rem", "%", "vh", "vw", "vmin", "vmax", "ch", "ex"],
            angle: ["deg", "rad", "grad", "turn"],
            time: ["s", "ms"],
            resolution: ["dpi", "dpcm", "dppx"]
        },
        
        // Couleurs nommées courantes
        namedColors: ["transparent", "currentcolor", "inherit", "initial", "unset", "black", "white", "red", "green", "blue", "yellow", "orange", "purple", "pink", "gray", "grey", "cyan", "magenta"]
    },
    
    // ========== SYNTAXE JAVASCRIPT ==========
    js: {
        // Événements DOM
        events: {
            click: { desc: "Clic sur l'élément", params: ["event"], category: "mouse" },
            dblclick: { desc: "Double-clic sur l'élément", params: ["event"], category: "mouse" },
            mousedown: { desc: "Bouton souris enfoncé", params: ["event"], category: "mouse" },
            mouseup: { desc: "Bouton souris relâché", params: ["event"], category: "mouse" },
            mousemove: { desc: "Mouvement de la souris", params: ["event"], category: "mouse" },
            mouseenter: { desc: "Entrée de la souris (sans bubble)", params: ["event"], category: "mouse" },
            mouseleave: { desc: "Sortie de la souris (sans bubble)", params: ["event"], category: "mouse" },
            mouseover: { desc: "Survol de l'élément", params: ["event"], category: "mouse" },
            mouseout: { desc: "Sortie de survol", params: ["event"], category: "mouse" },
            contextmenu: { desc: "Menu contextuel (clic droit)", params: ["event"], category: "mouse" },
            wheel: { desc: "Rotation de la molette", params: ["event"], category: "mouse" },
            
            keydown: { desc: "Touche enfoncée", params: ["event"], category: "keyboard" },
            keyup: { desc: "Touche relâchée", params: ["event"], category: "keyboard" },
            keypress: { desc: "Touche pressée (obsolète)", params: ["event"], category: "keyboard" },
            
            focus: { desc: "Élément reçoit le focus", params: ["event"], category: "focus" },
            blur: { desc: "Élément perd le focus", params: ["event"], category: "focus" },
            focusin: { desc: "Focus entrant (bubble)", params: ["event"], category: "focus" },
            focusout: { desc: "Focus sortant (bubble)", params: ["event"], category: "focus" },
            
            input: { desc: "Valeur modifiée (temps réel)", params: ["event"], category: "form" },
            change: { desc: "Valeur modifiée (validation)", params: ["event"], category: "form" },
            submit: { desc: "Soumission de formulaire", params: ["event"], category: "form" },
            reset: { desc: "Réinitialisation de formulaire", params: ["event"], category: "form" },
            select: { desc: "Texte sélectionné", params: ["event"], category: "form" },
            invalid: { desc: "Validation échouée", params: ["event"], category: "form" },
            
            load: { desc: "Chargement terminé", params: ["event"], category: "resource" },
            error: { desc: "Erreur de chargement", params: ["event"], category: "resource" },
            abort: { desc: "Chargement annulé", params: ["event"], category: "resource" },
            unload: { desc: "Page déchargée", params: ["event"], category: "resource" },
            beforeunload: { desc: "Avant déchargement", params: ["event"], category: "resource" },
            
            resize: { desc: "Fenêtre redimensionnée", params: ["event"], category: "window" },
            scroll: { desc: "Défilement", params: ["event"], category: "window" },
            hashchange: { desc: "Hash URL modifié", params: ["event"], category: "window" },
            popstate: { desc: "Navigation historique", params: ["event"], category: "window" },
            
            dragstart: { desc: "Début de glisser", params: ["event"], category: "drag" },
            drag: { desc: "En cours de glisser", params: ["event"], category: "drag" },
            dragend: { desc: "Fin de glisser", params: ["event"], category: "drag" },
            dragenter: { desc: "Entrée dans zone de dépôt", params: ["event"], category: "drag" },
            dragleave: { desc: "Sortie de zone de dépôt", params: ["event"], category: "drag" },
            dragover: { desc: "Survol de zone de dépôt", params: ["event"], category: "drag" },
            drop: { desc: "Dépôt effectué", params: ["event"], category: "drag" },
            
            touchstart: { desc: "Début de toucher", params: ["event"], category: "touch" },
            touchmove: { desc: "Mouvement de toucher", params: ["event"], category: "touch" },
            touchend: { desc: "Fin de toucher", params: ["event"], category: "touch" },
            touchcancel: { desc: "Toucher annulé", params: ["event"], category: "touch" },
            
            animationstart: { desc: "Début d'animation CSS", params: ["event"], category: "animation" },
            animationend: { desc: "Fin d'animation CSS", params: ["event"], category: "animation" },
            animationiteration: { desc: "Itération d'animation", params: ["event"], category: "animation" },
            transitionstart: { desc: "Début de transition", params: ["event"], category: "animation" },
            transitionend: { desc: "Fin de transition", params: ["event"], category: "animation" }
        },
        
        // Méthodes DOM
        domMethods: {
            querySelector: { desc: "Sélectionne le premier élément correspondant", params: ["selector"], returns: "Element|null" },
            querySelectorAll: { desc: "Sélectionne tous les éléments correspondants", params: ["selector"], returns: "NodeList" },
            getElementById: { desc: "Sélectionne par ID", params: ["id"], returns: "Element|null" },
            getElementsByClassName: { desc: "Sélectionne par classe", params: ["className"], returns: "HTMLCollection" },
            getElementsByTagName: { desc: "Sélectionne par balise", params: ["tagName"], returns: "HTMLCollection" },
            createElement: { desc: "Crée un nouvel élément", params: ["tagName"], returns: "Element" },
            createTextNode: { desc: "Crée un nœud texte", params: ["text"], returns: "Text" },
            appendChild: { desc: "Ajoute un enfant à la fin", params: ["node"], returns: "Node" },
            insertBefore: { desc: "Insère avant un nœud", params: ["newNode", "refNode"], returns: "Node" },
            removeChild: { desc: "Supprime un enfant", params: ["node"], returns: "Node" },
            replaceChild: { desc: "Remplace un enfant", params: ["newNode", "oldNode"], returns: "Node" },
            cloneNode: { desc: "Clone un nœud", params: ["deep"], returns: "Node" },
            getAttribute: { desc: "Obtient un attribut", params: ["name"], returns: "string|null" },
            setAttribute: { desc: "Définit un attribut", params: ["name", "value"], returns: "void" },
            removeAttribute: { desc: "Supprime un attribut", params: ["name"], returns: "void" },
            hasAttribute: { desc: "Vérifie un attribut", params: ["name"], returns: "boolean" },
            classList: {
                add: { desc: "Ajoute une classe", params: ["className"], returns: "void" },
                remove: { desc: "Supprime une classe", params: ["className"], returns: "void" },
                toggle: { desc: "Bascule une classe", params: ["className", "force?"], returns: "boolean" },
                contains: { desc: "Vérifie une classe", params: ["className"], returns: "boolean" },
                replace: { desc: "Remplace une classe", params: ["oldClass", "newClass"], returns: "boolean" }
            },
            addEventListener: { desc: "Ajoute un écouteur d'événement", params: ["type", "listener", "options?"], returns: "void" },
            removeEventListener: { desc: "Supprime un écouteur", params: ["type", "listener", "options?"], returns: "void" },
            dispatchEvent: { desc: "Déclenche un événement", params: ["event"], returns: "boolean" },
            closest: { desc: "Trouve l'ancêtre le plus proche", params: ["selector"], returns: "Element|null" },
            matches: { desc: "Vérifie si correspond au sélecteur", params: ["selector"], returns: "boolean" },
            contains: { desc: "Vérifie si contient un nœud", params: ["node"], returns: "boolean" },
            getBoundingClientRect: { desc: "Obtient les dimensions et position", params: [], returns: "DOMRect" },
            scrollIntoView: { desc: "Fait défiler jusqu'à l'élément", params: ["options?"], returns: "void" },
            focus: { desc: "Donne le focus", params: [], returns: "void" },
            blur: { desc: "Retire le focus", params: [], returns: "void" }
        },
        
        // Fonctions utilitaires
        utilities: {
            console: {
                log: { desc: "Affiche un message", params: ["...data"], category: "debug" },
                error: { desc: "Affiche une erreur", params: ["...data"], category: "debug" },
                warn: { desc: "Affiche un avertissement", params: ["...data"], category: "debug" },
                info: { desc: "Affiche une info", params: ["...data"], category: "debug" },
                table: { desc: "Affiche en tableau", params: ["data"], category: "debug" },
                group: { desc: "Commence un groupe", params: ["label"], category: "debug" },
                groupEnd: { desc: "Termine un groupe", params: [], category: "debug" },
                time: { desc: "Démarre un chrono", params: ["label"], category: "debug" },
                timeEnd: { desc: "Termine un chrono", params: ["label"], category: "debug" },
                clear: { desc: "Efface la console", params: [], category: "debug" }
            },
            timers: {
                setTimeout: { desc: "Exécute après un délai", params: ["callback", "delay", "...args"], returns: "timeoutId" },
                setInterval: { desc: "Exécute à intervalle régulier", params: ["callback", "interval", "...args"], returns: "intervalId" },
                clearTimeout: { desc: "Annule un timeout", params: ["timeoutId"], returns: "void" },
                clearInterval: { desc: "Annule un interval", params: ["intervalId"], returns: "void" },
                requestAnimationFrame: { desc: "Exécute avant le prochain repaint", params: ["callback"], returns: "requestId" },
                cancelAnimationFrame: { desc: "Annule une animation frame", params: ["requestId"], returns: "void" }
            },
            storage: {
                "localStorage.setItem": { desc: "Stocke une donnée locale", params: ["key", "value"], returns: "void" },
                "localStorage.getItem": { desc: "Récupère une donnée locale", params: ["key"], returns: "string|null" },
                "localStorage.removeItem": { desc: "Supprime une donnée locale", params: ["key"], returns: "void" },
                "localStorage.clear": { desc: "Efface le stockage local", params: [], returns: "void" },
                "sessionStorage.setItem": { desc: "Stocke une donnée de session", params: ["key", "value"], returns: "void" },
                "sessionStorage.getItem": { desc: "Récupère une donnée de session", params: ["key"], returns: "string|null" }
            },
            json: {
                "JSON.parse": { desc: "Parse une chaîne JSON", params: ["text", "reviver?"], returns: "any" },
                "JSON.stringify": { desc: "Convertit en JSON", params: ["value", "replacer?", "space?"], returns: "string" }
            },
            fetch: {
                fetch: { desc: "Effectue une requête HTTP", params: ["url", "options?"], returns: "Promise<Response>" }
            }
        },
        
        // Catégories d'événements
        eventCategories: {
            mouse: { desc: "Événements de souris", color: "#e74c3c" },
            keyboard: { desc: "Événements de clavier", color: "#3498db" },
            focus: { desc: "Événements de focus", color: "#2ecc71" },
            form: { desc: "Événements de formulaire", color: "#9b59b6" },
            resource: { desc: "Événements de ressource", color: "#f39c12" },
            window: { desc: "Événements de fenêtre", color: "#1abc9c" },
            drag: { desc: "Événements de glisser-déposer", color: "#e91e63" },
            touch: { desc: "Événements tactiles", color: "#00bcd4" },
            animation: { desc: "Événements d'animation", color: "#ff5722" }
        }
    },
    
    // ========== COMMANDES ENGINE ==========
    engine: {
        // Navigation
        navigation: {
            cd: { desc: "Change le contexte courant vers un élément", syntax: "cd <id|path>", example: "cd #header" },
            up: { desc: "Remonte au parent", syntax: "up [n]", example: "up 2" },
            root: { desc: "Retourne à la racine", syntax: "root", example: "root" },
            ls: { desc: "Liste les enfants de l'élément courant", syntax: "ls [-a]", example: "ls -a" },
            tree: { desc: "Affiche l'arborescence complète", syntax: "tree [depth]", example: "tree 3" },
            pwd: { desc: "Affiche le chemin courant", syntax: "pwd", example: "pwd" },
            find: { desc: "Recherche des éléments", syntax: "find <query>", example: "find .button" }
        },
        
        // CRUD éléments
        crud: {
            add: { desc: "Ajoute un nouvel élément", syntax: "add <tag> [text] [-id=<id>] [-class=<class>]", example: "add div -id=main -class=container" },
            rm: { desc: "Supprime un élément", syntax: "rm <id|selector>", example: "rm #sidebar" },
            mv: { desc: "Déplace un élément", syntax: "mv <source> <target> [position]", example: "mv #item1 #container after" },
            cp: { desc: "Copie un élément", syntax: "cp <source> <target>", example: "cp #template #list" },
            wrap: { desc: "Enveloppe un élément", syntax: "wrap <id> <tag>", example: "wrap #content section" },
            unwrap: { desc: "Retire l'enveloppe d'un élément", syntax: "unwrap <id>", example: "unwrap #wrapper" },
            rename: { desc: "Change la balise d'un élément", syntax: "rename <id> <newTag>", example: "rename #title h1" },
            text: { desc: "Définit le contenu texte", syntax: "text <id> <content>", example: 'text #title "Hello World"' },
            html: { desc: "Définit le contenu HTML", syntax: "html <id> <content>", example: 'html #content "<p>Text</p>"' }
        },
        
        // Attributs
        attributes: {
            attr: { desc: "Obtient/définit un attribut", syntax: "attr <id> <name> [value]", example: 'attr #link href "https://..."' },
            rattr: { desc: "Supprime un attribut", syntax: "rattr <id> <name>", example: "rattr #img alt" },
            id: { desc: "Change l'ID d'un élément", syntax: "id <oldId> <newId>", example: "id elem1 mainContent" },
            class: { desc: "Gère les classes", syntax: "class <id> add|rm|toggle <class>", example: "class #btn add active" },
            data: { desc: "Gère les data-attributes", syntax: "data <id> <key> [value]", example: 'data #item index "5"' }
        },
        
        // Sélection
        selection: {
            sel: { desc: "Sélectionne des éléments", syntax: "sel <selector>", example: "sel .item" },
            selall: { desc: "Sélectionne tous les enfants", syntax: "selall [selector]", example: "selall li" },
            unsel: { desc: "Désélectionne", syntax: "unsel [selector]", example: "unsel" },
            invert: { desc: "Inverse la sélection", syntax: "invert", example: "invert" }
        },
        
        // Groupes
        groups: {
            group: { desc: "Crée un groupe", syntax: "group <name> [selectors...]", example: "group buttons #btn1 #btn2" },
            ungroup: { desc: "Supprime un groupe", syntax: "ungroup <name>", example: "ungroup buttons" },
            addto: { desc: "Ajoute au groupe", syntax: "addto <group> <selector>", example: "addto buttons #btn3" },
            rmfrom: { desc: "Retire du groupe", syntax: "rmfrom <group> <selector>", example: "rmfrom buttons #btn1" },
            groups: { desc: "Liste les groupes", syntax: "groups", example: "groups" },
            showgroup: { desc: "Affiche un groupe", syntax: "showgroup <name>", example: "showgroup buttons" }
        },
        
        // Styles
        styles: {
            css: { desc: "Applique du CSS", syntax: "css <selector> <prop>:<value> [...]", example: "css #box width:100px height:50px" },
            style: { desc: "Définit un style inline", syntax: "style <id> <property> <value>", example: "style #box background red" },
            rstyle: { desc: "Supprime un style", syntax: "rstyle <id> <property>", example: "rstyle #box background" },
            rule: { desc: "Crée une règle CSS", syntax: "rule <selector> { <styles> }", example: "rule .btn { padding:10px; color:white; }" },
            theme: { desc: "Applique un thème", syntax: "theme <name>", example: "theme dark" },
            var: { desc: "Définit une variable CSS", syntax: "var <name> <value>", example: "var primary-color #3498db" }
        },
        
        // JavaScript
        script: {
            on: { desc: "Ajoute un événement", syntax: "on <id> <event> <handler>", example: 'on #btn click { alert("Hi"); }' },
            off: { desc: "Supprime un événement", syntax: "off <id> <event>", example: "off #btn click" },
            fn: { desc: "Définit une fonction", syntax: "fn <name> [params] { <body> }", example: "fn toggle(el) { el.classList.toggle('active'); }" },
            run: { desc: "Exécute du code JS", syntax: "run { <code> }", example: "run { console.log('test'); }" },
            bind: { desc: "Lie une donnée", syntax: "bind <id> <prop> <expr>", example: "bind #counter text count" }
        },
        
        // Export/Import
        io: {
            export: { desc: "Exporte le projet", syntax: "export [format]", example: "export html" },
            import: { desc: "Ouvre la fenêtre d'import", syntax: "import", example: "import" },
            save: { desc: "Sauvegarde le projet", syntax: "save [name]", example: "save myproject" },
            load: { desc: "Charge un projet", syntax: "load <name>", example: "load myproject" },
            preview: { desc: "Prévisualise le rendu", syntax: "preview", example: "preview" },
            clear: { desc: "Efface le projet", syntax: "clear", example: "clear" }
        },
        
        // Aide
        help: {
            help: { desc: "Affiche l'aide", syntax: "help [command]", example: "help add" },
            syntax: { desc: "Affiche la syntaxe d'une balise/propriété", syntax: "syntax <element>", example: "syntax div" },
            list: { desc: "Liste les éléments disponibles", syntax: "list html|css|js|cmd", example: "list html" }
        }
    }
};

// Fonction d'initialisation
function initFramework() {
    // Vérifie si déjà initialisé
    if (localStorage.getItem('framework_initialized')) {
        return JSON.parse(localStorage.getItem('framework_syntax'));
    }
    
    // Sauvegarde les syntaxes
    localStorage.setItem('framework_syntax', JSON.stringify(FrameworkSyntax));
    localStorage.setItem('framework_initialized', 'true');
    localStorage.setItem('framework_version', '1.0.0');
    
    console.log('Framework initialisé avec succès!');
    console.log('- Balises HTML:', Object.keys(FrameworkSyntax.html.double).length + Object.keys(FrameworkSyntax.html.simple).length);
    console.log('- Propriétés CSS:', Object.values(FrameworkSyntax.css).reduce((acc, cat) => acc + (typeof cat === 'object' ? Object.keys(cat).length : 0), 0));
    console.log('- Événements JS:', Object.keys(FrameworkSyntax.js.events).length);
    console.log('- Commandes Engine:', Object.values(FrameworkSyntax.engine).reduce((acc, cat) => acc + Object.keys(cat).length, 0));
    
    return FrameworkSyntax;
}

// Export pour utilisation
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { FrameworkSyntax, initFramework };
}
