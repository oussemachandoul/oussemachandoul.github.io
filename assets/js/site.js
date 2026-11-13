(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.add('js');
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }

  /* ---------------------------------------------------------------- French text (English lives in the HTML) */
  var FR = {
    'skip': 'Aller aux projets',
    'nav.work': 'Projets', 'nav.experience': 'Expérience', 'nav.about': 'À propos', 'nav.contact': 'Contact',
    'theme.toLight': 'Passer en mode clair', 'theme.toDark': 'Passer en mode sombre',
    'hero.eyebrow': 'Ingénieur logiciel · Backend & IA · ouvert au télétravail',
    'hero.title': 'De l’IA agentique sur de vraies données, <em>construite comme du logiciel backend.</em>',
    'hero.lede': 'Je suis Oussama Chandoul, ingénieur logiciel diplômé de l’ESPRIT (2026). Je construis des systèmes RAG et multi-agents avec les réflexes d’un ingénieur backend : garde-fous, évaluation, tests et un humain dans la boucle.',
    'hero.cta': 'Voir les projets',
    'trace.title': 'exécution d’agent · trace en direct',
    'trace.l0': '« Quelles échéances sont en danger cette semaine ? »',
    'trace.l1': 'intention → rapport de risques',
    'trace.l2': '3 tables, 2 règles métier',
    'trace.l3': 'requête en lecture seule vérifiée · 12 lignes',
    'trace.l4': 'réponse fondée sur les lignes ✓',
    'trace.l5': 'validation avant tout changement',
    'trace.caption': 'Illustration du fonctionnement des systèmes d’agents que je construis : chaque étape est visible et vérifiée, et le dernier mot revient à une personne.',
    'facts.label': 'Chiffres clés',
    'facts.f1': 'de bonnes réponses sur un banc d’essai de 178 questions, assistant d’entreprise chez Sagemcom',
    'facts.f2': 'tables de base de données, entièrement sur site, LLM locaux',
    'facts.f3': 'tests automatisés dans TimeForge, mon application open source phare',
    'facts.f4': 'langues de travail : arabe, français, anglais',
    'work.title': 'Projets choisis',
    'work.sub': 'Open source, exécutables, testés. Chacun montre une facette différente du métier.',
    'code': 'Code',
    'p.tf.tag': 'Projet phare · full stack · copilote IA',
    'p.tf.desc': 'Gestion du travail d’équipe avec suivi de la concentration, un moteur d’automatisation Quand/Si/Alors et un copilote IA qui n’agit qu’avec votre accord. Né d’un projet ESPRIT à six ; je l’ai reconstruit de bout en bout.',
    'p.tf.b1': 'Copilote avec outils, citations et étape de validation ; fonctionne avec Groq, Gemini, OpenRouter ou un modèle Ollama local, avec bascule automatique',
    'p.tf.b2': 'Contrôle d’accès sur chaque point d’API, sessions révocables immédiatement, webhooks signés protégés contre le SSRF',
    'p.tf.b3': '119 tests d’API, 37 tests d’interface et 8 parcours de bout en bout, CI, démo Docker Compose, français et anglais',
    'p.tf.try': 'docker compose up → « Essayer la démo »',
    'p.tf.alt': 'Tableau de bord de TimeForge : tâches ouvertes, à rendre et en retard, liste de concentration classée, échéances à risque et notifications d’équipe.',
    'p.tf.alt2': 'Minuteur de concentration de TimeForge avec sa chronosphère 3D.',
    'p.crew.tag': 'Multi-agents · Python',
    'p.crew.title': 'Assistant de base de données agentique',
    'p.crew.desc': 'Trois agents CrewAI aiguillent une question en langage courant, écrivent la requête et expliquent le résultat. Le SQL écrit par le modèle doit franchir quatre couches avant de toucher aux données : un validateur d’instructions, une connexion en lecture seule, une liste blanche appliquée par le moteur de base de données, et des limites de temps et de lignes. Une interface web React montre le verdict de chaque contrôle, le SQL, les lignes et la trace des agents. Chaque étape a un repli déterministe sans clé ; 101 tests hors ligne et 12 tests d’interface. Une version publique, écrite de zéro, du modèle que j’ai construit en entreprise.',
    'p.crew.alt': 'L’interface web refuse « drop the customers table » : le validateur SQL la bloque dès la première couche, et les couches du moteur ne sont jamais atteintes.',
    'p.job.tag': 'Agent · humain dans la boucle',
    'p.job.title': 'Agent de recherche d’emploi',
    'p.job.desc': 'Récupère des offres depuis six API et flux d’emploi publics (plus l’API officielle d’Upwork), élimine les doublons entre sources, les classe avec un LLM (ou un repli par mots-clés) et rédige les candidatures. Rien ne part sans ma validation, dans la file de revue web comme en ligne de commande : la couche de données refuse tout autre chemin. 57 tests et 23 tests d’interface, fonctionne hors ligne.',
    'p.job.alt': 'La file de revue : quatre brouillons en attente, l’un ouvert dans l’éditeur avec Approuver et Rejeter ; « Marquer comme envoyé » reste verrouillé tant qu’un brouillon n’est pas approuvé.',
    'p.fin.tag': 'Backend · fiabilité',
    'p.fin.title': 'Traitement d’événements financiers',
    'p.fin.desc': 'Fait passer des instructions financières par un cycle de vie strict à 8 états. Chaque changement et son événement outbox sont validés dans une seule transaction, un relais les publie avec relances, les doublons sont détectés même en concurrence, et chaque étape appartient à un rôle. Une console d’exploitation montre la chronologie de chaque événement et ses lignes outbox. 47 tests d’intégration et 43 tests d’interface.',
    'p.fin.alt': 'La console d’exploitation sur un événement : son cycle de vie, chaque changement d’état avec la ligne outbox écrite et l’heure de sa publication par le relais, et seulement les transitions permises au rôle connecté.',
    'p.shop.tag': 'Microservices · full stack · sécurité',
    'p.shop.title': 'E-commerce Spring Cloud',
    'p.shop.desc': 'Un projet d’équipe à l’ESPRIT, rassemblé et terminé : huit services Spring Boot derrière une Spring Cloud Gateway, Eureka et Keycloak, et une boutique en React + TypeScript. La commande réserve le stock en tout ou rien, le paiement débite le total calculé par le serveur (Stripe en mode test), les vendeurs publient leurs propres produits, et les admins gèrent promotions, commandes et rôles. Les services de mes coéquipiers gardent leur historique git. 227 tests de services et 67 tests d’interface.',
    'p.shop.alt': 'Le catalogue de la boutique : recherche, catégories, prix et pastilles de stock, chaque produit avec une illustration générée.',
    'p.trade.tag': 'ML · pipeline de données · MLOps',
    'p.trade.title': 'Signaux de trading par sentiment',
    'p.trade.desc': 'Un pipeline de bout en bout qui transforme des titres d’actualité financière en signaux BUY / SELL / HOLD explicables : FinBERT (ou un lexique intégré sans PyTorch) note chaque titre, un contrôle de tendance du prix le confirme, et chaque signal est stocké avec sa justification et la provenance des données. Une API typée, un tableau de bord React et un flow Prefect partagent les mêmes étapes ; fonctionne hors ligne, 62 tests et 60 tests d’interface, et la CI démarre les conteneurs pour vérifier l’API et le tableau de bord. Projet pédagogique, pas un conseil financier.',
    'p.trade.alt': 'Le tableau de bord React sur AMZN : un signal BUY avec sa justification, ses entrées et ses sources de données, et la clôture face à sa moyenne sur 20 jours.',
    'exp.title': 'Expérience',
    'exp.sub': 'Le code des entreprises reste privé ; voici ce que j’ai construit et ce que cela a donné.',
    'exp.s.when': 'janv. – sept. 2026',
    'exp.s.role': 'Ingénieur IA, stage de fin d’études',
    'exp.s.case': 'Assistant RAG agentique sur les données de l’entreprise',
    'exp.s.b1': 'Assistant entièrement sur site (LLM locaux avec Ollama) qui permet à des équipes non techniques de poser leurs questions en français sur une plateforme interne de plus de 400 tables.',
    'exp.s.b2': 'Recherche hybride des tables, règles métier et exemples vérifiés ; routeur d’intention, agents ReAct avec appels d’outils, agent relecteur et quatre candidats en parallèle départagés par vote majoritaire.',
    'exp.s.b3': 'Un banc d’évaluation de 178 questions notées automatiquement a guidé chaque changement : plus de 80 % de bonnes réponses, et une refonte qui régressait a été détectée et abandonnée.',
    'exp.s.b4': 'Garde-fous pour la production : contrôle des requêtes en lecture seule (analyse syntaxique, liste blanche, exécutions à blanc) avec plus de 40 tests de sécurité, authentification unique, journal d’audit infalsifiable ; erreurs LLM non gérées passées de 18 % à moins de 2 %.',
    'exp.s.b5': 'Aussi : un pipeline LLM map-reduce qui transforme plus de 50 000 tokens de données R&D en rapports de direction, 60 % plus rapide grâce à la phase map parallèle.',
    'exp.f.when': 'oct. 2024 – juin 2025', 'remote': 'À distance',
    'exp.f.role': 'Développeur backend, freelance', 'exp.f.co': 'plateforme SaaS',
    'exp.f.b1': 'Trois microservices Spring Boot (12 points d’API REST), le cœur transactionnel d’un SaaS de plus de 500 utilisateurs actifs par jour.',
    'exp.f.b2': 'Temps de réponse de l’API réduit de 65 % ; déploiement passé de 45 minutes à la main à 8 minutes avec GitHub Actions et Docker.',
    'exp.i.when': 'févr. – août 2024',
    'exp.i.role': 'Data scientist, freelance',
    'exp.i.b1': 'Moteur de recommandation (collaboratif + contenu) construit et validé par test A/B : +18 % de clics pour plus de 50 000 lecteurs par mois.',
    'exp.i.b2': 'Détection d’anomalies d’engagement qui a repéré 30 % d’articles sous-performants de plus dès son premier mois.',
    'about.title': 'À propos',
    'about.p1': 'Je suis venu au logiciel par le génie mécanique : trois ans à l’ENIT avec la CAO et la simulation (SolidWorks, CATIA, Abaqus) avant un diplôme d’ingénieur logiciel à l’ESPRIT. J’en garde une habitude : un système n’est pas terminé tant qu’il n’a pas été mesuré.',
    'about.p2': 'C’est ainsi que je construis l’IA : des bancs d’essai avant les opinions, des garde-fous avant les démos, et une personne qui valide avant que le système n’agisse. Je cherche un poste d’ingénieur backend ou IA, à distance ou à Tunis.',
    'about.esprit': 'Diplôme d’ingénieur, génie logiciel · 2023 – 2026',
    'about.enit': 'Études de génie mécanique (CAO / calcul par éléments finis) · 2020 – 2023',
    'about.certs': 'Certifications',
    'about.skills': 'Compétences',
    'sk.ai': 'LLM & IA',
    'sk.ai.v': 'RAG et embeddings, appels d’outils, ReAct et orchestration multi-agents, bancs d’évaluation, garde-fous, Ollama et API compatibles OpenAI',
    'sk.be.v': 'Java (Spring Boot, JPA), Python (FastAPI, Flask), REST, WebSocket, microservices, OAuth2 / SSO',
    'sk.data': 'Données & ML',
    'sk.data.v': 'MySQL, MongoDB, PostgreSQL, Redis, scikit-learn, pandas, systèmes de recommandation, détection d’anomalies',
    'sk.ops': 'Livraison',
    'sk.ops.v': 'Docker, GitHub Actions, Linux, tests à tous les niveaux (unitaires, intégration, bout en bout), Angular côté front',
    'contact.title': 'Vous construisez quelque chose avec des LLM <em>qui doit être juste ?</em>',
    'contact.sub': 'Je réponds à chaque message, en français, en anglais ou en arabe.',
    /* recorded demos */
    'demo.open': 'Voir la démo',
    'demo.kicker': 'Enregistré le 8 nov. 2026 · clone neuf · sortie raccourcie, jamais modifiée',
    'demo.kicker13': 'Enregistré le 13 nov. 2026 · clone neuf · sortie raccourcie, jamais modifiée',
    'demo.replay': 'Rejouer',
    'demo.close': 'Fermer',
    'demo.try': 'À essayer :',
    'demo.term': 'Session de terminal',
    'demo.tf.note': 'Un clone neuf construit avec Docker, sans aucun réglage, puis les parcours navigateur du dépôt : « Essayer la démo » sur chaque page, en anglais et sur un téléphone en français ; puis le copilote avec une seule clé d’IA. Il lit votre travail, propose une modification et n’agit qu’après votre approbation.',
    'demo.tf.cap1': 'Le copilote liste les tâches d’Atlas Mobile à risque, puis propose d’en réattribuer une : la modification attend l’approbation.',
    'demo.tf.cap2': 'Tableau d’équipe rempli par « Essayer la démo ».',
    'demo.tf.cap3': 'Automatisations Quand / Si / Alors avec historique d’exécution.',
    'demo.crew.note': 'Avec un petit modèle local (Ollama, 3B), une question devient du SQL puis une réponse. Quand on lui demande de supprimer une table, le modèle écrit lui-même le DROP, et le validateur l’arrête avant que la base ne le voie. Les couches suivantes, appelées directement, refusent une seconde instruction et une écriture cachée dans un WITH. Les tests n’ont besoin d’aucune clé.',
    'demo.crew.cap1': 'L’interface web sans clé : « drop the customers table » est écrit tel quel en SQL pour qu’on voie les gardes le refuser ; le validateur le bloque dès la première couche.',
    'demo.job.note': 'L’échantillon hors ligne : neuf offres, un doublon entre sources éliminé, les correspondances classées, quatre brouillons rédigés. La revue se fait d’une touche par brouillon, et un brouillon jamais approuvé ne peut pas être marqué comme envoyé.',
    'demo.job.cap1': 'La file de revue : modifier, approuver ou rejeter chaque brouillon. « Marquer comme envoyé » reste verrouillé tant que le brouillon n’est pas approuvé.',
    'demo.job.cap2': 'Les correspondances : le score de 0 à 100 de chaque offre, son calcul compétence par compétence, et les filtres qu’elle a passés.',
    'demo.fin.note': 'Huit soumissions identiques en même temps donnent un seul événement, et une copie reformatée est aussi reconnue. Le mauvais rôle reçoit 403, un état sauté 422, et chaque étape laisse un événement outbox que le relais publie dans l’ordre.',
    'demo.fin.cap1': 'Un événement dans la console : son cycle de vie, chaque changement d’état avec sa ligne outbox et l’heure de publication par le relais, et les transitions permises au rôle connecté.',
    'demo.fin.cap2': 'Chaque instruction avec son état ; filtre par état ou recherche par instruction ou compte.',
    'demo.trade.note': 'Cinq valeurs passent dans le pipeline : chaque signal porte sa justification et ses sources de données, et l’API renvoie le même enregistrement. Sur le tableau de bord, AMZN est un BUY car le sentiment dépasse +0,10 et la clôture est au-dessus de sa moyenne sur 20 jours.',
    'demo.shop.note': 'Un clone neuf et une commande démarrent les huit services, la passerelle, Eureka, Keycloak, les deux bases, Mailpit et la boutique, en deux minutes environ. Puis scripts/demo.sh parcourt chaque flux par l’API : une nouvelle inscription n’est jamais qu’un client, l’adresse ou la commande d’un autre répond 404, le panier relit les prix du catalogue, le paiement débite le total de la commande elle-même, et la commande finit payée avec trois e-mails dans Mailpit. Les captures montrent les mêmes flux dans le navigateur.',
    'demo.shop.cap1': 'Le catalogue : 18 produits de démonstration avec des illustrations générées, recherche, catégories et stock.',
    'demo.shop.cap2': 'Panier avec un code promo : la remise, la TVA et le total viennent du service panier.',
    'demo.shop.cap3': 'Paiement simulé effectué ; le service de notifications pousse la confirmation en direct.',
    'demo.shop.cap4': 'Le produit d’un vendeur, publié dans le catalogue avec son stock réel.',
    'demo.shop.cap5': 'Admin : l’inscription ne crée que des clients ; vendeur et manager s’accordent ici, admin jamais.',
    'demo.trade.cap1': 'Tableau de bord React : le signal, sa justification, ses entrées et ses sources de données, et la clôture face à sa moyenne sur 20 jours.',
    'foot': 'HTML, CSS et JavaScript écrits à la main · aucun pistage',
    'foot.src': 'Source ↗'
  };

  /* ---------------------------------------------------------------- language */
  var langButtons = document.querySelectorAll('[data-lang]');
  var EN = {};
  var textNodes = document.querySelectorAll('[data-i18n]');
  var htmlNodes = document.querySelectorAll('[data-i18n-html]');
  var attrNodes = document.querySelectorAll('[data-i18n-attr]');
  textNodes.forEach(function (el) { EN[el.dataset.i18n] = el.textContent; });
  htmlNodes.forEach(function (el) { EN[el.dataset.i18nHtml] = el.innerHTML; });
  attrNodes.forEach(function (el) {
    el.dataset.i18nAttr.split(';').forEach(function (pair) {
      var p = pair.split(':'); EN[p[1]] = el.getAttribute(p[0]);
    });
  });
  EN['theme.toLight'] = 'Switch to light mode'; EN['theme.toDark'] = 'Switch to dark mode';

  function t(key, lang) { var d = lang === 'fr' ? FR : EN; return d[key] != null ? d[key] : EN[key]; }

  function applyLang(lang) {
    doc.lang = lang;
    textNodes.forEach(function (el) { var v = t(el.dataset.i18n, lang); if (v != null) el.textContent = v; });
    htmlNodes.forEach(function (el) { var v = t(el.dataset.i18nHtml, lang); if (v != null) el.innerHTML = v; });
    attrNodes.forEach(function (el) {
      el.dataset.i18nAttr.split(';').forEach(function (pair) {
        var p = pair.split(':'), v = t(p[1], lang); if (v != null) el.setAttribute(p[0], v);
      });
    });
    document.title = lang === 'fr' ? 'Oussama Chandoul — Ingénieur logiciel, Backend & IA' : 'Oussama Chandoul — Software Engineer, Backend & AI';
    langButtons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
    applyThemeLabel();
  }

  langButtons.forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.dataset.lang === doc.lang) return;
      store('lang', b.dataset.lang);
      applyLang(b.dataset.lang);
    });
  });

  /* ---------------------------------------------------------------- theme */
  var themeBtn = document.getElementById('theme');
  function applyThemeLabel() {
    themeBtn.setAttribute('aria-label', t(doc.dataset.theme === 'dark' ? 'theme.toLight' : 'theme.toDark', doc.lang));
  }
  themeBtn.addEventListener('click', function () {
    var next = doc.dataset.theme === 'dark' ? 'light' : 'dark';
    doc.dataset.theme = next;
    store('theme', next);
    applyThemeLabel();
  });

  applyLang(doc.lang === 'fr' ? 'fr' : 'en');

  /* ---------------------------------------------------------------- nav border once scrolled */
  var nav = document.querySelector('.nav');
  addEventListener('scroll', function () { nav.classList.toggle('scrolled', scrollY > 8); }, { passive: true });

  /* ---------------------------------------------------------------- reveal on scroll, staggered per group */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduced) {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        seen.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    document.querySelectorAll('.bento, .timeline, .hero').forEach(function (group) {
      group.querySelectorAll('.reveal').forEach(function (el, i) { el.style.setProperty('--d', (i * 0.07).toFixed(2) + 's'); });
    });
    reveals.forEach(function (el) { seen.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------------------------------------------------------------- light that follows the pointer on cards */
  if (matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.card').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  /* ---------------------------------------------------------------- recorded demos */
  // Each card opens a dialog with a real terminal session (trimmed, never edited). The session replays line by
  // line: commands are typed, output appears; reduced motion shows it all at once. Text is built with text nodes.
  var MARKS = [
    [/^(HTTP 2\d\d|2\d\d (OK|Created|No Content)|✓|Healthy|BUY|Marked as submitted\.|\d+ passed|errors: none|All status codes as expected\.)/, 'ok'],
    [/^(HTTP [45]\d\d|✗|error:|DB error:|'not authorized'|\(False,|Invalid transition|Not allowed|SELL)/, 'no']
  ];
  var TOKENS = /\b2\d\d (?:OK|Created|No Content)\b|\b[45]\d\d (?:Unauthorized|Forbidden|Not Found|Bad Request)\b|All status codes as expected\.|HTTP [2-5]\d\d|✓|✗|\bHealthy\b|\bBUY\b|\bSELL\b|Marked as submitted\.|\b\d+ passed\b|errors: none|\berror:|DB error:|'not authorized'|\(False,|Invalid transition|Not allowed/g;
  function paint(line) {
    var el = document.createElement('span');
    el.className = 'ln';
    var cmd = /^(\$|>>>|>) /.exec(line); // shell, Python, and continuation prompts
    if (line === '…') { el.className += ' skip'; el.textContent = line; return el; }
    if (cmd) {
      el.className += ' cmd';
      var p = document.createElement('span'); p.className = 'p'; p.textContent = cmd[1] + ' ';
      el.appendChild(p);
      var rest = line.slice(cmd[0].length), hash = rest.search(/\s{2,}#\s|^#\s/);
      el.dataset.text = hash < 0 ? rest : rest.slice(0, hash);
      el.dataset.comment = hash < 0 ? '' : rest.slice(hash);
      return el;
    }
    var last = 0, m;
    TOKENS.lastIndex = 0;
    while ((m = TOKENS.exec(line))) {
      if (m.index > last) el.appendChild(document.createTextNode(line.slice(last, m.index)));
      var t = document.createElement('span');
      t.className = MARKS[0][0].test(m[0]) ? 'ok' : 'no';
      t.textContent = m[0];
      el.appendChild(t);
      last = m.index + m[0].length;
    }
    if (last < line.length) el.appendChild(document.createTextNode(line.slice(last)));
    return el;
  }
  function finishCmd(el) {
    var tail = el.lastChild && el.lastChild.className === 'cmd-text' ? el.lastChild : null;
    if (!tail) { tail = document.createElement('span'); tail.className = 'cmd-text'; el.appendChild(tail); }
    tail.textContent = el.dataset.text;
    if (el.dataset.comment) { var c = document.createElement('span'); c.className = 'c'; c.textContent = el.dataset.comment; el.appendChild(c); }
  }
  function Replay(pre) {
    var source = pre.textContent.replace(/\n$/, '').split('\n'), timer = 0, caret = document.createElement('span');
    caret.className = 'caret'; caret.setAttribute('aria-hidden', 'true');
    function all() {
      clearTimeout(timer); pre.textContent = '';
      source.forEach(function (l) { var el = paint(l); if (el.dataset.text != null) finishCmd(el); pre.appendChild(el); });
    }
    function play() {
      if (reduced) return all();
      clearTimeout(timer); pre.textContent = ''; pre.scrollTop = 0;
      var i = 0;
      (function next() {
        if (i >= source.length) { caret.remove(); return; }
        var el = paint(source[i++]);
        pre.appendChild(el);
        var follow = function () { pre.scrollTop = pre.scrollHeight; };
        if (el.dataset.text == null) { follow(); timer = setTimeout(next, 26); return; }
        var text = el.dataset.text, n = 0, out = document.createElement('span');
        out.className = 'cmd-text'; el.appendChild(out); el.appendChild(caret); follow();
        (function type() {
          n = Math.min(text.length, n + Math.max(2, Math.ceil(text.length / 20))); // a command types in about 0.25 s
          out.textContent = text.slice(0, n);
          if (n < text.length) { timer = setTimeout(type, 12); return; }
          caret.remove(); finishCmd(el); el.appendChild(caret);
          timer = setTimeout(function () { caret.remove(); next(); }, 220);
        })();
      })();
    }
    return { play: play, all: all, stop: function () { clearTimeout(timer); } };
  }
  document.querySelectorAll('dialog.demo').forEach(function (dlg) {
    var pre = dlg.querySelector('.term pre'), replay = pre ? Replay(pre) : null;
    if (replay) replay.all(); // readable even before the first replay
    document.querySelectorAll('[data-demo="' + dlg.id + '"]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        dlg.showModal();
        if (replay) replay.play();
      });
    });
    dlg.querySelector('.demo-close').addEventListener('click', function () { dlg.close(); });
    var again = dlg.querySelector('.demo-replay');
    if (again) again.addEventListener('click', function () { replay.play(); });
    if (pre) pre.addEventListener('dblclick', function () { replay.all(); }); // impatient readers: everything at once
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); }); // click on the backdrop
    dlg.addEventListener('close', function () { if (replay) replay.all(); });
  });

  /* ---------------------------------------------------------------- the agent trace */
  var svg = document.querySelector('.graph');
  if (!svg) return;
  var pulse = svg.querySelector('.pulse');
  var lines = document.querySelectorAll('.log li');
  function node(id) { return svg.getElementById ? svg.getElementById(id) : document.getElementById(id); }
  // each step: edges the question travels along, the node it lights, the log line it writes
  var steps = [
    { edges: [], node: 'n-q', line: 0 },
    { edges: ['e-q-r'], node: 'n-r', line: 1 },
    { edges: ['e-r-k'], node: 'n-k', line: 2 },
    { edges: ['e-r-t'], node: 'n-t', line: 3 },
    { edges: ['e-k-v', 'e-t-v'], node: 'n-v', line: 4 },
    { edges: ['e-v-h'], node: 'n-h', line: 5 }
  ];

  function clear() {
    svg.querySelectorAll('.on').forEach(function (el) { el.classList.remove('on'); });
    lines.forEach(function (li) { li.classList.remove('on'); });
    pulse.style.opacity = 0;
  }
  function light(step) {
    step.edges.forEach(function (id) { node(id).classList.add('on'); });
    node(step.node).classList.add('on');
    lines[step.line].classList.add('on');
  }

  if (reduced) { steps.forEach(light); return; }

  var running = false, timer = 0, frame = 0;
  function travel(path, done) {
    var len = path.getTotalLength(), start = performance.now(), ms = 700;
    pulse.style.opacity = 1;
    (function tick(now) {
      var p = Math.min(1, (now - start) / ms), eased = 1 - Math.pow(1 - p, 3);
      var pt = path.getPointAtLength(len * eased);
      pulse.setAttribute('cx', pt.x); pulse.setAttribute('cy', pt.y);
      if (p < 1) frame = requestAnimationFrame(tick); else done();
    })(start);
  }
  function play(i) {
    if (!running) return;
    if (i >= steps.length) { timer = setTimeout(function () { clear(); play(0); }, 2600); return; }
    var step = steps[i];
    var go = function () { light(step); pulse.style.opacity = 0; timer = setTimeout(function () { play(i + 1); }, 520); };
    if (!step.edges.length) return go();
    travel(node(step.edges[0]), go);
  }
  function start() { if (running) return; running = true; clear(); play(0); }
  function stop() { running = false; clearTimeout(timer); cancelAnimationFrame(frame); }

  var trace = document.querySelector('.trace');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { e.isIntersecting && !document.hidden ? start() : stop(); });
    }).observe(trace);
  } else { start(); }
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop();
    else if (trace.getBoundingClientRect().top < innerHeight) start();
  });
})();
