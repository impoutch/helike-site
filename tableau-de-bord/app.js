/*
 * Langue de l'interface et des exports (français par défaut, anglais en option).
 * Ne sont jamais traduits : équations, noms de plateformes, projets et notes. Ils restent tels qu'affichés
 * par le site, pour la reproductibilité. Filtres : les libellés que Helike écrit en français sont enregistrés
 * ainsi (la signature des recherches en dépend) et traduits à l'affichage seulement ; les valeurs lues sur le site restent telles quelles.
 */
(function () {
  'use strict';

  const pl = (n, one, many) => (n > 1 ? many : one);

  /* Plateformes prises en charge : liste unique, reprise dans le popup et le bandeau d'accueil */
  const PLATFORMS = 'Sofia, ProQuest, EBSCOhost, Ovid, Web of Science, Scopus, ERIC.ed.gov, PubMed, Europe PMC, APA PsycNet, Cochrane Library, ClinicalTrials.gov, Trip, PEDro, LiSSa, BVS (LILACS, Global Index Medicus), CABI Digital Library, OTseeker, speechBITE, Pascal et Francis, PsychPorta, Publimath, Famili@, PhilPapers, zbMATH Open, MathSciNet, Thèses Canada (BAC), ETS TestLink, Dimensions, Engineering Village, Overton, Répertoire bibliographique de la philosophie (IPB), Sage Research Methods, Brepolis, Klapp, BDSL, Getty BHA (Primo), Brill Linguistic Bibliography, PLOS, bioRxiv, medRxiv, Taylor & Francis Online, Project MUSE, Annual Reviews, BioOne, Emerald Insight, IDEAS/RePEc, OSF Preprints (SocArXiv…), Redalyc, NBER, Project Euclid, CrimRxiv, Wiley Online Library (dont Wiley StatsRef), SciX (NASA ADS), Biodiversity Heritage Library, NAL Search (AGRICOLA, PubAg), NUMDAM, Labordoc (OIT), Philosophy in Review (revues OJS), Regesta Imperii, I-Portal (Indigenous Studies Portal), ROSA P, HAPI, BLLDB, OpenBibArt, CumInCAD, CIAO, CIRRELT, Centre IST de la CNESST, Bibliographie d’histoire du droit (Omeka S), RIBA Library, PEN Nutrition, Pythia (bibliographie platonicienne), Références SST (CCHST), Arctic Health, Narrative Sources (Pays-Bas médiévaux), Google Scholar, Semantic Scholar, OpenAlex, The Lens, JSTOR, IEEE Xplore, ACM Digital Library, arXiv, Érudit, Cairn, Persée, OpenEdition, SciELO, Isidore, HAL, theses.fr, Papyrus, Archipel et dépôts du réseau UQ, Consensus, LeapSpace, Undermind, Asta';

  const PLATFORMS_EN = [['Pascal et Francis', 'Pascal and Francis'], ['Thèses Canada (BAC)', 'Theses Canada (LAC)'],
    ['Répertoire bibliographique de la philosophie (IPB)', 'International Philosophical Bibliography (IPB)'], ['dont Wiley StatsRef', 'including Wiley StatsRef'],
    ['Labordoc (OIT)', 'Labordoc (ILO)'], ['revues OJS', 'OJS journals'], ['bibliographie platonicienne', 'Platonic bibliography'],
    ['Références SST (CCHST)', 'OSH References (CCOHS)'], ['Pays-Bas médiévaux', 'medieval Low Countries'],
    ['Archipel et dépôts du réseau UQ', 'Archipel and Université du Québec repositories']]
    .reduce((s, [fr, en]) => s.replace(fr, en), PLATFORMS);

  const D = {
    fr: {
      'final.on': 'Recherche finale',
      'final.off': 'Marquer comme recherche finale',
      'final.title': 'Recherche finale : comptée dans le total de résultats par base',
      'final.col': 'Recherche finale',
      'csv.final': 'oui',
      'dash.btn': 'Tableau de bord',
      'dash.intro': 'Une page de helike.ca qui montre l’avancement de vos recherches. Elle lit votre journal dans ce navigateur, sans le modifier ni l’envoyer ailleurs.',
      'dash.link': 'Relier et ouvrir',
      'dash.open': 'Ouvrir le tableau de bord',
      'dash.off': 'Ne plus relier',
      // journal : colonne des projets, outils et bandeau
      'projects': 'Projets', 'project.active': 'actif', 'project.add': 'Nouveau projet', 'project.none': 'Sans projet', 'project.activate': 'Rendre actif',
      'project.activate.title': 'Helike consignera vos prochaines recherches dans ce projet',
      'project.menu': 'Autres actions sur ce projet',
      'feedback.short': 'Écrivez-nous',
      'backup.title': 'Sauvegarde du journal',
      'backup.text': 'Votre journal n’existe que dans ce navigateur. Le fichier de sauvegarde contient tous vos projets.',
      'totals.in': (t, n) => `${pl(t, 'résultat', 'résultats')} dans ${n} ${pl(n, 'recherche finale', 'recherches finales')}`,
      'totals.others': (n) => `${n} autres`, 'totals.others.title': 'Afficher toutes les recherches finales',
      'proxy.btn': 'Hors campus',
      'proxy.intro': 'Votre bibliothèque passe par un proxy (EZproxy) hors campus ? Autorisez Helike sur son domaine, une seule fois.',
      'proxy.ph': 'ex. ezproxy.ulaval.ca, ou une adresse copiée',
      'proxy.add': 'Autoriser',
      'proxy.remove': 'Retirer',
      'proxy.none': 'Aucun proxy autorisé.',
      'proxy.invalid': 'Domaine non reconnu : collez l’adresse d’une page de résultats ou le domaine du proxy.',
      'proxy.denied': 'autorisation refusée',
      'popup.proxy.found': 'Cette page semble passer par le proxy d’une bibliothèque, à l’adresse :',
      'popup.proxy.check': (o) => `N’autorisez ce domaine que s’il s’agit bien du proxy de votre bibliothèque. Helike pourra alors y consigner vos recherches sur ${o}.`,
      'popup.proxy.allow': 'Autoriser Helike sur ce proxy',
      'popup.proxy.reload': 'Proxy autorisé : rechargez la page pour lancer la capture.',
      'welcome.title': 'Bienvenue dans Helike',
      'welcome.capture.a': 'Chaque recherche lancée sur une plateforme prise en charge',
      'welcome.capture.b': ' est consignée automatiquement dans votre projet actif. Le total de résultats par base ne compte que les recherches marquées d’une étoile ★ (recherches finales).',
      'welcome.project.q': 'Pour commencer, nommez votre projet de recherche documentaire :',
      'welcome.project.ph': 'ex. Thèse – revue de littérature',
      'welcome.project.ok': 'Créer le projet',
      'welcome.platforms': `Plateformes prises en charge : ${PLATFORMS}`,
      'welcome.platforms.label': 'Afficher les plateformes prises en charge',
      'step.project.t': 'Créez votre premier projet',
      'step.project.p': 'Un projet regroupe les recherches d’un même travail (thèse, article…). Vous pourrez créer d’autres projets selon vos besoins.',
      'step.backup.t': 'Sauvegarde',
      'step.backup.p': 'Votre journal n’est enregistré que dans ce navigateur. Le bouton Sauvegarde en télécharge une copie sous forme de fichier, que vous pourrez utiliser pour restaurer votre journal en cas de désinstallation de Helike ou de changement de navigateur ou d’appareil.',
      'welcome.ok': 'Compris',
      'welcome.close': 'Fermer',
      'count.none': 'non détecté',
      'filters.none': 'Aucun',

      'backup.btn': 'Sauvegarde',
      'backup.restore': 'Restaurer une sauvegarde',
      'backup.restore.title': 'Ajoute les recherches du fichier ; celles déjà dans le journal sont conservées',
      'backup.scope': ' dans le journal, tous projets confondus',
      'backup.last': (d) => `Dernière sauvegarde : ${d}`,
      'backup.never': 'Aucune sauvegarde pour l’instant',
      'backup.remind': 'Votre journal n’a pas été sauvegardé depuis plus d’une semaine.',
      'backup.remind.now': 'Sauvegarder maintenant',
      'backup.remind.later': 'Me le rappeler dans une semaine',
      'export.btn': 'Exporter ▾',
      'export.docx.title': 'Annexe Word : tableau récapitulatif et détail de chaque recherche',
      'export.pdf.title': 'Ouvre la fenêtre d’impression : choisissez « Enregistrer au format PDF »',
      'export.csv.title': 'Tableau à ouvrir dans Excel ou un tableur',
      'scope.project': (p) => `Projet « ${p} »`,
      'scope.text': (t) => `texte « ${t} »`,
      'n.searches': (n) => `${n} ${pl(n, 'recherche', 'recherches')}`,

      'search.ph': 'Chercher dans les équations et notes',
      'fs.all': 'Toutes les recherches',
      'fs.final': 'Recherches finales',
      'fpl.all': 'Toutes les plateformes',
      'delproj.btn': 'Supprimer ce projet…',
      'theme.auto': 'Thème : automatique, comme le navigateur (cliquer pour changer)',
      'theme.light': 'Thème : clair (cliquer pour changer)',
      'theme.dark': 'Thème : sombre (cliquer pour changer)',
      'th.date': 'Heure', 'th.platform': 'Plateforme',
      'th.equation': 'Équation', 'th.filters': 'Filtres', 'th.results': 'Résultats', 'th.notes': 'Notes',

      'shown': (n, t) => `${n} ${pl(n, 'recherche affichée', 'recherches affichées')} sur ${t}`,
      'empty.filtered': 'Aucune recherche ne correspond aux filtres.',
      'empty.project': 'Aucune recherche dans ce projet pour l\'instant : lancez-en une sur une plateforme prise en charge.',
      'empty.none': 'Aucune recherche consignée. Lancez une recherche sur une des plateformes prises en charge.',
      'eq.rerun': (pf) => 'Relancer cette recherche sur ' + pf,
      'row.unreadable': (id) => `Recherche illisible (identifiant ${id || '?'}) : elle est conservée, mais ne peut pas s’afficher.`,
      'rerun': (day, delta) => `relance du ${day}` + (delta ? ` : ${delta}` : ''),
      'rerun.many': (i, n, first) => `Exécution ${i} sur ${n} ; première le ${first}`,
      'rerun.one': 'Même plateforme, équation et filtres qu’une capture précédente',
      'proj.assign': 'Assigner un projet',
      'del.title': 'Supprimer',
      'del.confirm': 'Supprimer cette recherche du journal ?',
      'restored': (n) => `${n} ${pl(n, 'recherche restaurée', 'recherches restaurées')}.`,
      'unreadable': (m) => 'Fichier illisible : ' + m,
      'delproj.confirm': (p, n, m) => `Supprimer définitivement le projet « ${p} » : ${n ? pl(n, 'sa recherche', `ses ${n} recherches`) : 'aucune recherche'} et ${m ? pl(m, 'son texte épinglé', `ses ${m} textes épinglés`) : 'aucun texte épinglé'} ? Les autres projets ne sont pas touchés. Cette action est irréversible.`,
      'delproj.answers': 'Des réponses au rapport complet ont été écrites avec « Tous les projets », une vue retirée depuis. Elles peuvent parler du projet supprimé. Les effacer aussi ? « Annuler » les garde.',
      'prisma.old': (p) => `Vous aviez écrit des réponses au rapport complet avec « Tous les projets », une vue retirée depuis. Les reprendre pour le projet « ${p} » ? « Annuler » ouvre un rapport vide et les garde pour un autre projet.`,
      'file.annex': 'helike-rapport-standard',
      'file.over': 'helike-rapport-court',
      'file.csv': 'helike-journal',
      'file.backup': 'helike-sauvegarde',

      'ai.generated': 'Requêtes générées par l’outil :',
      'ai.base': 'Outil IA',
      'ai.counts': (inc, eli, ret) => [inc != null && `${inc} articles lus`, eli != null && `${eli} admissibles`, ret != null && `${ret} repérés`].filter(Boolean).join(' · '),
      'totals.hint': 'Marquez d\'une étoile ☆ vos recherches finales : seules celles-ci comptent dans le total de résultats.',
      'totals.total': 'Total',
      'totals.missing': (list) => `Résultats non détectés pour : ${list} (exclus du total).`,
      'totals.overlap': (list) => `Plusieurs recherches finales ont la même équation sur : ${list}. Ces recherches se recoupent : des résultats peuvent être comptés deux fois.`,

      'popup.project.ph': 'Nom du projet actif',
      'popup.pause': 'Mettre la consignation en pause (elle reprend d’elle-même à la fermeture du navigateur)',
      'popup.resume': 'Reprendre la consignation',
      'popup.state.on': 'Consignation en cours', 'popup.state.off': 'Consignation en pause', 'popup.state.offsub': '· rien n’est consigné',
      'popup.state.pause': 'Mettre en pause', 'popup.state.resume': 'Reprendre',
      'popup.project.edit': 'Changer de projet',
      'popup.note.add': '+ Ajouter une note',
      'popup.filtersN': (n) => `${n} ${pl(n, 'filtre', 'filtres')}`,
      'popup.nofilter': 'aucun filtre',
      'overlap.one': (pf, c, d) => `Une autre recherche finale sur ${pf} a la même équation (${c} résultats, ${d}). Des résultats risquent d’être comptés deux fois.`,
      'overlap.many': (n, pf) => `${n} autres recherches finales sur ${pf} ont la même équation. Des résultats risquent d’être comptés deux fois.`,
      'overlap.unstar': 'Retirer l’étoile de l’autre',
      'overlap.unstar.many': 'Retirer l’étoile des autres',
      'overlap.keep': 'Garder les deux',
      'popup.project.needed': 'Nommez votre projet pour commencer : chaque recherche y sera rangée automatiquement.',
      'popup.project.required': 'Un projet est obligatoire : le précédent est conservé.',
      'popup.loading': 'Lecture de la page…',
      'popup.note.ph': 'Note (facultatif) : pourquoi cette recherche, pertinence des résultats…',
      'popup.note.saved': '✓ Note enregistrée.',
      'popup.open': 'Ouvrir le journal',
      'pin.btn': 'Épingler ce texte',
      'annex.row.pins': 'Textes épinglés',
      'annex.pins.title': 'Textes épinglés pendant les recherches',
      'annex.pins.intro': 'Textes mis de côté pendant les recherches, avant le tri : leur inclusion dans la revue se décide ensuite.',
      'annex.pins.found': 'Trouvé par',
      'annex.pins.from': (n, pf) => `recherche n° ${n} (${pf})`,
      'annex.pins.fromOut': (pf, eq) => `${pf}, « ${eq} »`,
      'annex.pins.guessed': '(rattaché à la dernière recherche du projet)',
      'annex.etal': 'et al.',
      'annex.nodate': 's. d.',
      'project.new': 'Nouveau projet…',
      'project.create': 'Créer',
      'tab.searches': 'Recherches',
      'ris.file.new': 'nouveaux',
      'ris.tip': 'Importez ce fichier dans votre gestionnaire de références, dans une nouvelle collection pour garder vos textes épinglés à part. Dans Zotero : Fichier › Importer…, puis cochez « Placer les collections et les documents importés dans une nouvelle collection ».',
      'ris.tip.ok': 'Compris',
      'ris.file.all': 'tous',
      'search.pins.ph': 'Chercher dans les titres, auteurs, notes et #étiquettes',
      'tab.pins': 'Textes épinglés',
      'th.pins': 'Textes épinglés depuis cette recherche',
      'th.text': 'Texte',
      'th.prov': 'Provenance',
      'th.export': 'Export',
      'fps.all': 'Tous les textes épinglés',
      'fps.new': 'Pas encore exportés',
      'export.sec.log': 'Rapport standard (par défaut)', 'export.sec.log.d': 'Toutes vos recherches, pour un mémoire ou une thèse',
      'export.sec.over': 'Rapport court', 'export.sec.over.d': 'Une page, pour une rencontre',
      'export.over.title': 'Document Word : recherches finales, recherches prévues et 10 derniers textes épinglés',
      'export.sec.pins': 'Textes épinglés · RIS',
      'export.ris.tip': 'Format d’import reconnu par Zotero, EndNote et la plupart des gestionnaires de références bibliographiques.',
      'export.ris.new': (n) => `Nouveaux textes (${n})`,
      'export.ris.all': (n) => `Tous les textes (${n})`,
      'note.add': '+ note',
      'note.edit': 'Modifier la note',
      'pin.note.ph': 'Pourquoi ce texte ? Ajoutez des #étiquettes pour Zotero',
      'count.edit': 'Corriger le nombre de résultats',
      'count.manual': 'saisi à la main',
      'pins.shown': (n, t) => `${n} ${pl(n, 'texte épinglé affiché', 'textes épinglés affichés')} sur ${t}`,
      'pins.filtered': 'Aucun texte épinglé ne correspond aux filtres.',
      'pins.empty': 'Aucun texte épinglé. Sur la page d’un article, ouvrez Helike et cliquez sur « Épingler ce texte ».',
      'pin.guessed': 'rattaché à la dernière recherche du projet',
      'pin.exported': (d) => `Exporté le ${d}`,
      'pin.new': 'Nouveau',
      'pin.del.title': 'Retirer ce texte des textes épinglés',
      'pin.del.confirm': (t) => `Retirer « ${t} » des textes épinglés ?`,
      'ris.note': (pf, eq, d, g) => `Épinglé avec Helike : recherche ${pf} « ${eq} »${d ? ' du ' + d : ''}${g ? ' (rattaché à la dernière recherche du projet)' : ''}`,
      'pin.on': 'Retirer l’épingle',
      'pin.done': (d, x) => `✓ Épinglé le ${d}` + (x ? ` · exporté le ${x}` : ' · pas encore exporté'),
      'pin.count': (n, p) => n ? `${n} ${pl(n, 'texte épinglé', 'textes épinglés')} dans « ${p} »` : `Aucun texte épinglé dans « ${p} »`,
      'pin.from': (pf) => `Trouvé sur ${pf}`,
      'pin.guess': (pf) => `Rattaché à la dernière recherche du projet (${pf})`,
      'pin.nosearch': 'Aucune recherche consignée dans ce projet pour l’instant.',
      'pin.noauthors': 'Auteurs non trouvés dans la page',
      'pin.noyear': 'Année non trouvée dans la page',
      'pin.readerror': (e) => `Lecture de l’article impossible : ${e}`,
      'pin.needproject': 'Nommez d’abord votre projet pour épingler ce texte.',
      'pin.and': 'et',
      'pin.type.JOUR': 'Article', 'pin.type.BOOK': 'Livre', 'pin.type.CHAP': 'Chapitre', 'pin.type.THES': 'Thèse ou mémoire', 'pin.type.RPRT': 'Rapport', 'pin.type.CPAPER': 'Communication', 'pin.type.GEN': 'Document',
      'feedback.link': 'Une suggestion, un bug, une plateforme à ajouter ? Écrivez-nous',
      'feedback.url': 'https://docs.google.com/forms/d/e/1FAIpQLSe7uaMrdlYzTh2SAk1WCn-XUjPD6K7WmzuD_Lf5RYGt21luvQ/viewform',
      'popup.resultsN': (n, c) => `${c} ${pl(n, 'résultat', 'résultats')}`,
      'popup.unsupported': 'Page non prise en charge, ou ouverte avant l’installation : rechargez-la. La liste des plateformes est sur helike.ca.',
      'popup.nosearch': (pf) => `${pf} : aucune recherche détectée sur cette page.`,
      'popup.diag': (href, err) => `Adresse lue : ${href}${err ? '\nErreur : ' + err : ''}`,
      'popup.filters': 'Filtres : ',
      'popup.resultsLbl': 'Résultats : ',
      'popup.loadingCount': 'non détecté (encore en chargement ?)',
      'auto.consignée': (t) => `consignée à ${t}`,
      'auto.en attente': 'en attente',
      'auto.erreur': 'erreur',
      'auto.en pause': 'en pause, cette recherche n’est pas consignée',
      'auto.sans projet': 'en attente d’un projet',
      'popup.cannot': 'Impossible de lire la page. Rechargez-la et réessayez.',

      'csv.head': ['Recherche finale', 'Projet', 'Date et heure', 'Plateforme', 'Base / instance', 'Équation exacte', 'Limites et filtres', 'Nombre de résultats', 'Résultats (texte affiché)', 'Note', 'URL', 'ID'],

      'export.sec.full': 'Rapport complet (PRISMA-S)', 'export.sec.full.d': 'Les 16 points, pour une revue systématique',
      'export.full.btn': 'Répondre et exporter…', 'export.full.title': 'Six questions facultatives, puis l’export en Word, PDF ou CSV',
      'file.full': 'helike-rapport-complet',
      'ps.title': 'Rapport complet de la recherche documentaire (PRISMA-S)',
      'ps.h': 'Les 16 points de PRISMA-S',
      'ps.source': 'D’après Rethlefsen et al. (2021), https://doi.org/10.1186/s13643-020-01542-z',
      'ps.col.item': 'Point', 'ps.col.answer': 'Réponse',
      'ps.names': ['Nom des bases', 'Bases interrogées ensemble', 'Registres d’études', 'Ressources en ligne et dépouillement', 'Recherche par citations', 'Contacts', 'Autres méthodes', 'Équations complètes', 'Limites et restrictions', 'Filtres de recherche publiés', 'Travaux antérieurs', 'Mises à jour', 'Dates des recherches', 'Révision par les pairs', 'Nombre de résultats', 'Dédoublonnage'],
      'ps.todo': 'À préciser', 'ps.auto': 'Automatique', 'ps.said': 'Répondu', 'ps.back': 'Retour au tableau de bord',
      'ps.done': (n) => `${pl(n, 'point rempli', 'points remplis')} sur 16`,
      'ps.filter.none': 'Aucun filtre publié signalé', 'ps.opt.filter': 'J’ai aussi utilisé un filtre de recherche publié', 'ps.x.filter': 'Ex. : filtre Cochrane pour les essais cliniques, PubMed',
      'ps.nofinal': 'À préciser : aucune recherche n’est marquée comme finale',
      'ps.multi': (pf, list) => `${pf} : ${list}, en une seule recherche`, 'ps.multi.none': 'Aucune recherche finale lancée dans plusieurs bases à la fois',
      'ps.reg.none': 'Aucun registre parmi les recherches finales',
      'ps.eq': 'Voir « Détail des recherches »',
      'ps.limits.none': 'Aucune limite ni aucun filtre', 'ps.why': 'Justification',
      'ps.rerun': (b, day) => `${b} : relancée le ${day}`, 'ps.rerun.none': 'Aucune recherche finale relancée',
      'ps.total': (n) => `${n}, avant l’élimination des doublons`,
      'ps.ai': (l) => `Outils IA : ${l}, non comptés dans les résultats`,
      'ps.obstacles': 'Obstacles rencontrés',
      'ps.lead': 'Vos réponses sont facultatives et gardées avec le projet. Une réponse vide devient « À préciser » dans le rapport.',
      'ps.lead.nofinal': 'Marquez d’abord vos recherches finales d’une étoile ★ dans le journal : le rapport s’appuie sur elles.',
      'ps.q.where': 'Avez-vous cherché ailleurs que dans les bases de données ?', 'ps.x.where': 'Ex. : site d’un ministère, bibliographie d’un article, courriel à un chercheur.',
      'ps.opt.sites': 'Sites ou revues parcourus', 'ps.opt.refs': 'Bibliographies d’articles', 'ps.opt.contacts': 'Personnes contactées', 'ps.opt.other': 'Autre',
      'ps.q.limits': 'Pourquoi avez-vous choisi ces filtres ?', 'ps.x.limits': 'Ex. : « Depuis 2015 seulement, parce que le programme scolaire a changé cette année-là. »', 'ps.yours': (l) => `Vos filtres : ${l}`,
      'ps.q.obstacles': 'Avez-vous rencontré des obstacles ?', 'ps.x.obstacles': 'Ex. : « Trois articles inaccessibles, faute d’abonnement. »',
      'ps.q.prior': 'Avez-vous repris les mots-clés d’une recherche déjà publiée ?', 'ps.x.prior': 'Ex. : « Oui, ceux d’une revue de 2020, avec deux synonymes en plus. »',
      'ps.q.peer': 'Quelqu’un a-t-il relu vos équations ?', 'ps.x.peer': 'Ex. : « Oui, une bibliothécaire. »',
      'ps.q.dedup': 'Le même article sort souvent dans plusieurs bases. Comment avez-vous retiré les copies ?', 'ps.x.dedup': 'Ex. : « Avec Zotero », « à la main », « pas encore fait ».',
      'over.title': 'Aperçu de la recherche documentaire',
      'over.csv.head': ['État', 'Plateforme et base', 'Équation', 'Résultats', 'Textes épinglés', 'Dernière recherche'], 'over.csv.final': 'Finale', 'over.csv.planned': 'Prévue',
      'over.period': 'Période', 'over.period.range': (a, b) => `du ${a} au ${b}`,
      'over.sum': 'Bilan',
      'over.sum.searches': (n, b) => `${n} ${pl(n, 'recherche', 'recherches')} dans ${b} ${pl(b, 'base', 'bases')}`,
      'over.sum.results': (n) => `${n} résultats dans les recherches finales`,
      'over.sum.pins': (n) => `${n} ${pl(n, 'texte épinglé', 'textes épinglés')}`,
      'over.ai': 'Outils IA', 'over.ai.tool': (pf, n) => `${pf} (${n} ${pl(n, 'question', 'questions')})`,
      'over.ai.list': (l) => `${l}, non comptés dans les résultats`,
      'over.col.equation': 'Équation', 'over.sameEq': (b) => `Même équation que ${b}`, 'over.dups': 'Total avant l’élimination des doublons.',
      'over.nofinal': 'Aucune recherche n’est encore marquée comme finale.',
      'over.planned': 'Autres recherches prévues',
      'over.planned.intro': 'Bases déjà explorées, où la recherche finale reste à faire.',
      'over.planned.item': (n, day, c) => `${n} ${pl(n, 'essai', 'essais')}, ${n > 1 ? 'le dernier ' : ''}le ${day}${c ? ` (${c} ${c === '0' || c === '1' ? 'résultat' : 'résultats'})` : ''}`,
      'over.pins.recent': (k, n) => `Textes épinglés (les ${k} plus récents sur ${n})`,
      'annex.title': 'Annexe — Stratégies de recherche documentaire',
      'annex.project': 'Projet', 'annex.exported': 'Exporté le', 'annex.count': 'Nombre de recherches',
      'annex.summary': 'Sommaire', 'annex.details': 'Détail des recherches',
      'annex.col.date': 'Date', 'annex.col.platform': 'Plateforme', 'annex.col.base': 'Base ou instance', 'annex.col.platformBase': 'Plateforme et base', 'annex.col.results': 'Résultats',
      'annex.search': (i, pf) => `Recherche ${i} — ${pf}`,
      'annex.row.platform': 'Plateforme', 'annex.row.base': 'Base ou instance', 'annex.row.date': 'Date de la recherche',
      'annex.row.first': 'Première exécution', 'annex.row.last': 'Dernière relance', 'annex.row.equation': 'Équation exacte',
      'annex.row.filters': 'Limites et filtres', 'annex.row.count': 'Nombre de résultats', 'annex.row.note': 'Note', 'annex.row.url': 'URL',
      'annex.totals.title': 'Résultats par base (recherches finales)',
      'annex.totals.intro': 'Pour chaque base, les résultats des recherches marquées comme finales sont additionnés. Le total précède l’élimination des doublons, entre recherches comme entre bases.',
      'annex.totals.counted': 'Recherches finales',
      'annex.totals.ref': (n, day) => `n° ${n} (${day})`,
      'annex.totals.missing': (list) => `Nombre de résultats non détecté pour : ${list} (exclu du total).`,
      'annex.ai.title': 'Outils de recherche assistés par IA',
      'annex.ai.intro': 'Ces outils interrogent la littérature par recherche sémantique et formulent eux-mêmes leurs requêtes : une même question peut donner des résultats différents d’une fois à l’autre. Ces recherches ne sont donc pas reproductibles à l’identique ; elles sont rapportées à part et ne comptent pas dans les résultats par base. Dans Consensus, une question de suivi s’appuie sur les questions précédentes de la conversation, et l’outil n’enregistre pas les filtres d’une question de suivi : ses filtres ne sont donc pas rapportables. Selon l’usage, ces outils ont servi à explorer le sujet ou à repérer des articles ; le nombre d’articles est celui que l’outil rapporte. Pour LeapSpace, le Deep research ne communique pas ses requêtes : seuls les axes de recherche qu’il annonce sont rapportés. Les requêtes générées sont reproduites telles que l’outil les a enregistrées.',
      'annex.ai.item': (i, pf) => `Recherche IA ${i} — ${pf}`,
      'annex.ai.tool': 'Outil et mode', 'annex.ai.question': 'Question posée', 'annex.ai.queries': 'Requêtes générées par l’outil',
      'annex.ai.steps': 'Étapes supplémentaires', 'annex.ai.articles': 'Articles',
      'ai.step.read_thread': 'reprise des articles de la conversation',
      'conv.head': (pf, title, n) => `Conversation ${pf} : ${title || 'sans titre'} · ${n} question${n > 1 ? 's' : ''}`,
      'annex.ai.conv': (i, pf, title) => `Conversation ${i} — ${pf}${title ? ' : ' + title : ''}`,
      'annex.ai.q': (i, j) => `Question ${i}.${j}`,
      'ai.counts.leap': (inc, ret) => [inc != null && `${inc} références citées`, ret != null && `${ret} documents récupérés`].filter(Boolean).join(' · '),
      'ai.where.abstracts': 'résumés', 'ai.where.full text': 'texte intégral',
      'ai.rewritten': 'Reformulée par l’outil :',
      'filter.subjects': 'Sujet du thésaurus',
      'eq.copyExact': 'Copier l’équation exacte',
      'eq.copyExact.title': (pf, raw) => `Copier l’équation exacte, telle que ${pf} l’a enregistrée (à coller dans ${pf} pour retrouver les mêmes résultats) :\n${raw}`,
      'eq.copied': 'Équation exacte copiée',
      'eq.copy': 'Copier l’équation',
      'eq.copiedPlain': 'Équation copiée',
      'annex.ai.rewritten': 'Question reformulée par l’outil', 'annex.ai.directions': 'Axes de recherche annoncés par l’outil',
      'ai.filters.followup': 'Non enregistrés par Consensus (question de suivi)',
      'annex.count.ai': (n, k) => `${n} (dont ${k} avec des outils IA)`,
      'ai.followup': (n) => `Question de suivi (${n}e de la conversation)`,
      'annex.ai.position': 'Place dans la conversation', 'annex.ai.first': 'Première question',
      'ai.step.citation_trails': 'suivi des citations', 'ai.step.bibliographic_coupling': 'couplage bibliographique',
      'annex.tip': 'Pour obtenir un PDF : <strong>Ctrl+P</strong> (ou Cmd+P), puis « Enregistrer au format PDF ». Ce bandeau n’apparaît pas à l’impression.',
    },

    en: {
      'final.on': 'Final search',
      'final.off': 'Mark as final search',
      'final.title': 'Final search: counted in the total results per database',
      'final.col': 'Final search',
      'csv.final': 'yes',
      'dash.btn': 'Dashboard',
      'dash.intro': 'A page on helike.ca that shows how your searches are progressing. It reads your log in this browser, without changing it or sending it anywhere. In French only for now.',
      'dash.link': 'Link and open',
      'dash.open': 'Open the dashboard',
      'dash.off': 'Unlink',
      // journal: projects column, tools and band
      'projects': 'Projects', 'project.active': 'active', 'project.add': 'New project', 'project.none': 'No project', 'project.activate': 'Make active',
      'project.activate.title': 'Helike will log your next searches in this project',
      'project.menu': 'More actions for this project',
      'feedback.short': 'Write to us',
      'backup.title': 'Log backup',
      'backup.text': 'Your log exists only in this browser. The backup file contains all your projects.',
      'totals.in': (t, n) => `${pl(t, 'result', 'results')} in ${n} ${pl(n, 'final search', 'final searches')}`,
      'totals.others': (n) => `${n} others`, 'totals.others.title': 'Show all final searches',
      'proxy.btn': 'Off campus',
      'proxy.intro': 'Does your library use a proxy (EZproxy) off campus? Allow Helike on its domain, once.',
      'proxy.ph': 'e.g. ezproxy.library.edu, or a copied address',
      'proxy.add': 'Allow',
      'proxy.remove': 'Remove',
      'proxy.none': 'No proxy allowed yet.',
      'proxy.invalid': 'Domain not recognized: paste the address of a results page or the proxy domain.',
      'proxy.denied': 'permission denied',
      'popup.proxy.found': 'This page seems to go through a library proxy, at:',
      'popup.proxy.check': (o) => `Only allow this domain if it is your library’s proxy. Helike can then log your searches on ${o}.`,
      'popup.proxy.allow': 'Allow Helike on this proxy',
      'popup.proxy.reload': 'Proxy allowed: reload the page to start capturing.',
      'welcome.title': 'Welcome to Helike',
      'welcome.capture.a': 'Every search run on a supported platform',
      'welcome.capture.b': ' is logged automatically in your active project. The total results per database only count searches marked with a star ★ (final searches).',
      'welcome.project.q': 'To get started, name your literature search project:',
      'welcome.project.ph': 'e.g. Thesis – literature review',
      'welcome.project.ok': 'Create project',
      'welcome.platforms': `Supported platforms: ${PLATFORMS_EN}`,
      'welcome.platforms.label': 'Show the supported platforms',
      'step.project.t': 'Create your first project',
      'step.project.p': 'A project groups the searches of a single piece of work (thesis, article…). You can create other projects as needed.',
      'step.backup.t': 'Backup',
      'step.backup.p': 'Your log is stored only in this browser. The Backup button downloads a copy of it as a file, which you can use to restore your log if you uninstall Helike or switch browsers or devices.',
      'welcome.ok': 'Got it',
      'welcome.close': 'Close',
      'count.none': 'not detected',
      'filters.none': 'None',

      'backup.btn': 'Backup',
      'backup.restore': 'Restore a backup',
      'backup.restore.title': 'Adds the searches in the file; searches already in the log are kept',
      'backup.scope': ' in the log, all projects',
      'backup.last': (d) => `Last backup: ${d}`,
      'backup.never': 'No backup yet',
      'backup.remind': 'Your log has not been backed up for over a week.',
      'backup.remind.now': 'Back up now',
      'backup.remind.later': 'Remind me in a week',
      'export.btn': 'Export ▾',
      'export.docx.title': 'Word appendix: summary table and details of each search',
      'export.pdf.title': 'Opens the print dialog: choose “Save as PDF”',
      'export.csv.title': 'Table to open in Excel or a spreadsheet',
      'scope.project': (p) => `Project “${p}”`,
      'scope.text': (t) => `text “${t}”`,
      'n.searches': (n) => `${n} ${pl(n, 'search', 'searches')}`,

      'search.ph': 'Search equations and notes',
      'fs.all': 'All searches',
      'fs.final': 'Final searches',
      'fpl.all': 'All platforms',
      'delproj.btn': 'Delete this project…',
      'theme.auto': 'Theme: automatic, like the browser (click to change)',
      'theme.light': 'Theme: light (click to change)',
      'theme.dark': 'Theme: dark (click to change)',
      'th.date': 'Time', 'th.platform': 'Platform',
      'th.equation': 'Search string', 'th.filters': 'Filters', 'th.results': 'Results', 'th.notes': 'Notes',

      'shown': (n, t) => `${n} of ${t} ${pl(t, 'search', 'searches')} shown`,
      'empty.filtered': 'No search matches the filters.',
      'empty.project': 'No search in this project yet: run one on a supported platform.',
      'empty.none': 'No search logged yet. Run a search on one of the supported platforms.',
      'eq.rerun': (pf) => 'Run this search again on ' + pf,
      'row.unreadable': (id) => `Unreadable search (ID ${id || '?'}): it is kept, but cannot be displayed.`,
      'rerun': (day, delta) => `rerun of ${day}` + (delta ? `: ${delta}` : ''),
      'rerun.many': (i, n, first) => `Run ${i} of ${n}; first on ${first}`,
      'rerun.one': 'Same platform, search string and filters as an earlier capture',
      'proj.assign': 'Assign a project',
      'del.title': 'Delete',
      'del.confirm': 'Delete this search from the log?',
      'restored': (n) => `${n} ${pl(n, 'search', 'searches')} restored.`,
      'unreadable': (m) => 'Unreadable file: ' + m,
      'delproj.confirm': (p, n, m) => `Permanently delete the project “${p}”: ${n ? pl(n, 'its search', `its ${n} searches`) : 'no searches'} and ${m ? pl(m, 'its pinned text', `its ${m} pinned texts`) : 'no pinned texts'}? Other projects are not affected. This can't be undone.`,
      'delproj.answers': 'Some full report answers were written with “All projects”, a view that has since been removed. They may mention the deleted project. Erase them too? “Cancel” keeps them.',
      'prisma.old': (p) => `You wrote full report answers with “All projects”, a view that has since been removed. Use them for the project “${p}”? “Cancel” opens an empty report and keeps them for another project.`,
      'file.annex': 'helike-standard-report',
      'file.over': 'helike-short-report',
      'file.csv': 'helike-log',
      'file.backup': 'helike-backup',

      'ai.generated': 'Queries generated by the tool:',
      'ai.base': 'AI tool',
      'ai.counts': (inc, eli, ret) => [inc != null && `${inc} papers read`, eli != null && `${eli} eligible`, ret != null && `${ret} retrieved`].filter(Boolean).join(' · '),
      'totals.hint': 'Star ☆ your final searches: only those count in the total results.',
      'totals.total': 'Total',
      'totals.missing': (list) => `Results not detected for: ${list} (excluded from the total).`,
      'totals.overlap': (list) => `Several final searches use the same search string on: ${list}. These searches overlap: some results may be counted twice.`,

      'popup.project.ph': 'Active project name',
      'popup.pause': 'Pause logging (it resumes by itself when the browser closes)',
      'popup.resume': 'Resume logging',
      'popup.state.on': 'Logging on', 'popup.state.off': 'Logging paused', 'popup.state.offsub': '· nothing is logged',
      'popup.state.pause': 'Pause', 'popup.state.resume': 'Resume',
      'popup.project.edit': 'Change project',
      'popup.note.add': '+ Add a note',
      'popup.filtersN': (n) => `${n} ${pl(n, 'filter', 'filters')}`,
      'popup.nofilter': 'no filter',
      'overlap.one': (pf, c, d) => `Another final search on ${pf} uses the same search string (${c} results, ${d}). Some results may be counted twice.`,
      'overlap.many': (n, pf) => `${n} other final searches on ${pf} use the same search string. Some results may be counted twice.`,
      'overlap.unstar': 'Unstar the other one',
      'overlap.unstar.many': 'Unstar the others',
      'overlap.keep': 'Keep both',
      'popup.project.needed': 'Name your project to get started: every search will be filed under it automatically.',
      'popup.project.required': 'A project is required: the previous one is kept.',
      'popup.loading': 'Reading the page…',
      'popup.note.ph': 'Note (optional): why this search, relevance of the results…',
      'popup.note.saved': '✓ Note saved.',
      'popup.open': 'Open the log',
      'pin.btn': 'Pin this text',
      'annex.row.pins': 'Pinned texts',
      'annex.pins.title': 'Texts pinned during the searches',
      'annex.pins.intro': 'Texts set aside during the searches, before screening: whether they are included in the review is decided afterwards.',
      'annex.pins.found': 'Found by',
      'annex.pins.from': (n, pf) => `search no. ${n} (${pf})`,
      'annex.pins.fromOut': (pf, eq) => `${pf}, “${eq}”`,
      'annex.pins.guessed': "(linked to the project's latest search)",
      'annex.etal': 'et al.',
      'annex.nodate': 'n.d.',
      'project.new': 'New project…',
      'project.create': 'Create',
      'tab.searches': 'Searches',
      'ris.file.new': 'new',
      'ris.tip': 'Import this file into your reference manager, in a new collection to keep your pinned texts apart. In Zotero: File › Import…, then tick “Place imported collections and items into new collection”.',
      'ris.tip.ok': 'Got it',
      'ris.file.all': 'all',
      'search.pins.ph': 'Search titles, authors, notes and #tags',
      'tab.pins': 'Pinned texts',
      'th.pins': 'Texts pinned from this search',
      'th.text': 'Text',
      'th.prov': 'Found by',
      'th.export': 'Export',
      'fps.all': 'All pinned texts',
      'fps.new': 'Not exported yet',
      'export.sec.log': 'Standard report (default)', 'export.sec.log.d': 'All your searches, for a thesis or dissertation',
      'export.sec.over': 'Short report', 'export.sec.over.d': 'One page, for a meeting',
      'export.over.title': 'Word document: final searches, planned searches and the 10 latest pinned texts',
      'export.sec.pins': 'Pinned texts · RIS',
      'export.ris.tip': 'Import format recognised by Zotero, EndNote and most reference managers.',
      'export.ris.new': (n) => `New texts (${n})`,
      'export.ris.all': (n) => `All texts (${n})`,
      'note.add': '+ note',
      'note.edit': 'Edit the note',
      'pin.note.ph': 'Why this text? Add #tags for Zotero',
      'count.edit': 'Correct the result count',
      'count.manual': 'entered by hand',
      'pins.shown': (n, t) => `${n} of ${t} pinned ${pl(t, 'text', 'texts')} shown`,
      'pins.filtered': 'No pinned text matches the filters.',
      'pins.empty': 'No pinned texts. On an article page, open Helike and click “Pin this text”.',
      'pin.guessed': "linked to the project's latest search",
      'pin.exported': (d) => `Exported on ${d}`,
      'pin.new': 'New',
      'pin.del.title': 'Remove this text from the pinned texts',
      'pin.del.confirm': (t) => `Remove “${t}” from the pinned texts?`,
      'ris.note': (pf, eq, d, g) => `Pinned with Helike: ${pf} search “${eq}”${d ? ' on ' + d : ''}${g ? " (linked to the project's latest search)" : ''}`,
      'pin.on': 'Unpin',
      'pin.done': (d, x) => `✓ Pinned on ${d}` + (x ? ` · exported on ${x}` : ' · not exported yet'),
      'pin.count': (n, p) => n ? `${n} ${pl(n, 'pinned text', 'pinned texts')} in “${p}”` : `No pinned texts in “${p}”`,
      'pin.from': (pf) => `Found on ${pf}`,
      'pin.guess': (pf) => `Linked to the project's latest search (${pf})`,
      'pin.nosearch': 'No search logged in this project yet.',
      'pin.noauthors': 'Authors not found on the page',
      'pin.noyear': 'Year not found on the page',
      'pin.readerror': (e) => `Could not read the article: ${e}`,
      'pin.needproject': 'Name your project first to pin this text.',
      'pin.and': 'and',
      'pin.type.JOUR': 'Article', 'pin.type.BOOK': 'Book', 'pin.type.CHAP': 'Chapter', 'pin.type.THES': 'Thesis', 'pin.type.RPRT': 'Report', 'pin.type.CPAPER': 'Conference paper', 'pin.type.GEN': 'Document',
      'feedback.link': 'A suggestion, a bug, a platform to add? Write to us',
      'feedback.url': 'https://docs.google.com/forms/d/e/1FAIpQLSds3YNCCOYb06Co3VNR_ipqxJ22HIlTQAzhvXdJSnXeCwVnEw/viewform',
      'popup.resultsN': (n, c) => `${c} ${pl(n, 'result', 'results')}`,
      'popup.unsupported': 'Unsupported page, or opened before installation: reload it. The list of platforms is on helike.ca.',
      'popup.nosearch': (pf) => `${pf}: no search detected on this page.`,
      'popup.diag': (href, err) => `URL read: ${href}${err ? '\nError: ' + err : ''}`,
      'popup.filters': 'Filters: ',
      'popup.resultsLbl': 'Results: ',
      'popup.loadingCount': 'not detected (still loading?)',
      'auto.consignée': (t) => `logged at ${t}`,
      'auto.en attente': 'waiting',
      'auto.erreur': 'error',
      'auto.en pause': 'paused, this search is not logged',
      'auto.sans projet': 'waiting for a project',
      'popup.cannot': 'Couldn’t read the page. Reload it and try again.',

      'csv.head': ['Final search', 'Project', 'Date and time', 'Platform', 'Database / instance', 'Exact search string', 'Limits and filters', 'Number of results', 'Results (displayed text)', 'Note', 'URL', 'ID'],

      'export.sec.full': 'Full report (PRISMA-S)', 'export.sec.full.d': 'All 16 items, for a systematic review',
      'export.full.btn': 'Answer and export…', 'export.full.title': 'Six optional questions, then export to Word, PDF or CSV',
      'file.full': 'helike-full-report',
      'ps.title': 'Full report of the literature search (PRISMA-S)',
      'ps.h': 'The 16 PRISMA-S items',
      'ps.source': 'Based on Rethlefsen et al. (2021), https://doi.org/10.1186/s13643-020-01542-z',
      'ps.col.item': 'Item', 'ps.col.answer': 'Answer',
      'ps.names': ['Database name', 'Multi-database searching', 'Study registries', 'Online resources and browsing', 'Citation searching', 'Contacts', 'Other methods', 'Full search strategies', 'Limits and restrictions', 'Search filters', 'Prior work', 'Updates', 'Dates of searches', 'Peer review', 'Total records', 'Deduplication'],
      'ps.todo': 'To be specified', 'ps.auto': 'Automatic', 'ps.said': 'Answered', 'ps.back': 'Back to the log',
      'ps.done': 'of 16 items completed',
      'ps.filter.none': 'No published search filter reported', 'ps.opt.filter': 'I also used a published search filter', 'ps.x.filter': 'E.g. Cochrane filter for clinical trials, PubMed',
      'ps.nofinal': 'To be specified: no search is marked as final',
      'ps.multi': (pf, list) => `${pf}: ${list}, in a single search`, 'ps.multi.none': 'No final search was run in several databases at once',
      'ps.reg.none': 'No registry among the final searches',
      'ps.eq': 'See “Search details”',
      'ps.limits.none': 'No limits or filters', 'ps.why': 'Justification',
      'ps.rerun': (b, day) => `${b}: rerun on ${day}`, 'ps.rerun.none': 'No final search was rerun',
      'ps.total': (n) => `${n}, before removal of duplicates`,
      'ps.ai': (l) => `AI tools: ${l}, not counted in the results`,
      'ps.obstacles': 'Obstacles encountered',
      'ps.lead': 'Your answers are optional and kept with the project. An empty answer becomes “To be specified” in the report.',
      'ps.lead.nofinal': 'First mark your final searches with a star ★ in the log: the report is based on them.',
      'ps.q.where': 'Did you search anywhere other than databases?', 'ps.x.where': 'E.g. a government website, the reference list of an article, an email to a researcher.',
      'ps.opt.sites': 'Websites or journals browsed', 'ps.opt.refs': 'Reference lists of articles', 'ps.opt.contacts': 'People contacted', 'ps.opt.other': 'Other',
      'ps.q.limits': 'Why did you choose these filters?', 'ps.x.limits': 'E.g. “Only since 2015, because the school curriculum changed that year.”', 'ps.yours': (l) => `Your filters: ${l}`,
      'ps.q.obstacles': 'Did you run into any obstacles?', 'ps.x.obstacles': 'E.g. “Three articles could not be accessed, for lack of a subscription.”',
      'ps.q.prior': 'Did you reuse the keywords of a published search?', 'ps.x.prior': 'E.g. “Yes, those of a 2020 review, plus two synonyms.”',
      'ps.q.peer': 'Did anyone check your search strings?', 'ps.x.peer': 'E.g. “Yes, a librarian.”',
      'ps.q.dedup': 'The same article often appears in several databases. How did you remove the copies?', 'ps.x.dedup': 'E.g. “With Zotero”, “by hand”, “not done yet”.',
      'over.title': 'Overview of the literature search',
      'over.csv.head': ['Status', 'Platform and database', 'Search string', 'Results', 'Pinned texts', 'Latest search'], 'over.csv.final': 'Final', 'over.csv.planned': 'Planned',
      'over.period': 'Period', 'over.period.range': (a, b) => `${a} to ${b}`,
      'over.sum': 'Summary',
      'over.sum.searches': (n, b) => `${n} ${pl(n, 'search', 'searches')} in ${b} ${pl(b, 'database', 'databases')}`,
      'over.sum.results': (n) => `${n} results in the final searches`,
      'over.sum.pins': (n) => `${n} ${pl(n, 'pinned text', 'pinned texts')}`,
      'over.ai': 'AI tools', 'over.ai.tool': (pf, n) => `${pf} (${n} ${pl(n, 'question', 'questions')})`,
      'over.ai.list': (l) => `${l}, not counted in the results`,
      'over.col.equation': 'Search string', 'over.sameEq': (b) => `Same search string as ${b}`, 'over.dups': 'Total before removal of duplicates.',
      'over.nofinal': 'No search is marked as final yet.',
      'over.planned': 'Other planned searches',
      'over.planned.intro': 'Databases already explored, where the final search is still to be run.',
      'over.planned.item': (n, day, c) => `${n} ${pl(n, 'trial search', 'trial searches')}, ${n > 1 ? 'the latest ' : ''}on ${day}${c ? ` (${c} ${c === '1' ? 'result' : 'results'})` : ''}`,
      'over.pins.recent': (k, n) => `Pinned texts (${k} most recent of ${n})`,
      'annex.title': 'Appendix — Literature search strategies',
      'annex.project': 'Project', 'annex.exported': 'Exported on', 'annex.count': 'Number of searches',
      'annex.summary': 'Summary', 'annex.details': 'Search details',
      'annex.col.date': 'Date', 'annex.col.platform': 'Platform', 'annex.col.base': 'Database or instance', 'annex.col.platformBase': 'Platform and database', 'annex.col.results': 'Results',
      'annex.search': (i, pf) => `Search ${i} — ${pf}`,
      'annex.row.platform': 'Platform', 'annex.row.base': 'Database or instance', 'annex.row.date': 'Date of search',
      'annex.row.first': 'First run', 'annex.row.last': 'Latest rerun', 'annex.row.equation': 'Exact search string',
      'annex.row.filters': 'Limits and filters', 'annex.row.count': 'Number of results', 'annex.row.note': 'Note', 'annex.row.url': 'URL',
      'annex.totals.title': 'Results per database (final searches)',
      'annex.totals.intro': 'For each database, the results of the searches marked as final are added up. The total is before removal of duplicates, both across searches and across databases.',
      'annex.totals.counted': 'Final searches',
      'annex.totals.ref': (n, day) => `no. ${n} (${day})`,
      'annex.totals.missing': (list) => `Number of results not detected for: ${list} (excluded from the total).`,
      'annex.ai.title': 'AI-assisted search tools',
      'annex.ai.intro': 'These tools search the literature semantically and formulate their own queries: the same question can return different results from one run to the next. These searches are therefore not exactly reproducible; they are reported separately and are not counted in the results per database. In Consensus, a follow-up question builds on the earlier questions of the conversation, and the tool does not record the filters of a follow-up question: they therefore cannot be reported. Depending on use, these tools served to explore the topic or to identify articles; article counts are those reported by the tool. For LeapSpace, Deep research does not disclose its queries: only the research directions it announces are reported. Generated queries are reproduced as recorded by the tool.',
      'annex.ai.item': (i, pf) => `AI search ${i} — ${pf}`,
      'annex.ai.tool': 'Tool and mode', 'annex.ai.question': 'Question asked', 'annex.ai.queries': 'Queries generated by the tool',
      'annex.ai.steps': 'Additional steps', 'annex.ai.articles': 'Articles',
      'ai.step.read_thread': 'reuse of papers from the conversation',
      'conv.head': (pf, title, n) => `${pf} conversation: ${title || 'untitled'} · ${n} question${n > 1 ? 's' : ''}`,
      'annex.ai.conv': (i, pf, title) => `Conversation ${i} — ${pf}${title ? ': ' + title : ''}`,
      'annex.ai.q': (i, j) => `Question ${i}.${j}`,
      'ai.counts.leap': (inc, ret) => [inc != null && `${inc} references cited`, ret != null && `${ret} documents retrieved`].filter(Boolean).join(' · '),
      'ai.where.abstracts': 'abstracts', 'ai.where.full text': 'full text',
      'ai.rewritten': 'Rephrased by the tool:',
      'filter.subjects': 'Thesaurus subject',
      'eq.copyExact': 'Copy exact search string',
      'eq.copyExact.title': (pf, raw) => `Copy the exact search string, as recorded by ${pf} (paste it into ${pf} to get the same results):\n${raw}`,
      'eq.copied': 'Exact search string copied',
      'eq.copy': 'Copy the search string',
      'eq.copiedPlain': 'Search string copied',
      'annex.ai.rewritten': 'Question as rephrased by the tool', 'annex.ai.directions': 'Research directions announced by the tool',
      'ai.filters.followup': 'Not recorded by Consensus (follow-up question)',
      'annex.count.ai': (n, k) => `${n} (including ${k} with AI tools)`,
      'ai.followup': (n) => `Follow-up question (#${n} in the conversation)`,
      'annex.ai.position': 'Position in the conversation', 'annex.ai.first': 'First question',
      'ai.step.citation_trails': 'citation tracking', 'ai.step.bibliographic_coupling': 'bibliographic coupling',
      'annex.tip': 'To get a PDF: <strong>Ctrl+P</strong> (or Cmd+P), then “Save as PDF”. This banner is not printed.',
    },
  };

  /* Noms de filtres écrits par Helike : français → anglais, à l'affichage */
  const FILTER_EN = {
    'Type de contenu': 'Content type', 'Série': 'Series', 'Publication imprimée': 'Print publication', 'Titre': 'Title', 'Résumé': 'Abstract',
    'Auteur': 'Author', 'Auteurs': 'Authors', 'Mots-clés': 'Keywords', 'Mots clés': 'Keywords', 'Mot-clé': 'Keyword', 'Revue': 'Journal',
    'Depuis': 'From', "Jusqu'à": 'To', 'Type de document': 'Document type', 'Types de document': 'Document types',
    'Types de documents': 'Document types', 'Année': 'Year', 'Années': 'Years', 'Sujet': 'Subject', 'Sujets': 'Subjects',
    'Type de publication': 'Publication type', 'Date de publication': 'Publication date', 'Dates de publication': 'Publication dates',
    'Lieu géographique': 'Geographic location', 'Langue': 'Language', 'Langues': 'Languages', 'Type de média en ligne': 'Online media type',
    'Commentaires': 'Comments', 'Référence de revue': 'Journal reference', 'Classe ACM': 'ACM class', 'Classe MSC': 'MSC class',
    'Numéro de rapport': 'Report number', 'Identifiant arXiv': 'arXiv identifier', 'Licence': 'License', 'Identifiant d’auteur': 'Author ID',
    'Catégorie': 'Category', 'Anciennes versions': 'Older versions', 'Critère de pertinence': 'Relevance criterion', 'Matériel': 'Material',
    'Contributeur': 'Contributor', 'Type de recherche': 'Search type', 'Accès': 'Access', 'Filtre': 'Filter', 'Titre, résumé': 'Title, abstract',
    'Texte intégral, titre, résumé': 'Full text, title, abstract', 'Période': 'Period', 'Domaine': 'Field',
    'Géographie politique': 'Political geography', 'Année de publication': 'Publication year', 'Années de publication': 'Publication years',
    'Éditeur': 'Publisher', 'Éditeurs': 'Publishers', 'Revue/collection': 'Journal/series', 'Revue / collection': 'Journal / series',
    'Personnes historiques': 'Historical persons', 'Références bibliques': 'Biblical references', 'Région': 'Region', 'Siècle': 'Century',
    'Sous-type': 'Subtype', 'Famille de langues': 'Language family', 'Auteur/éditeur': 'Author/editor', 'Texte intégral': 'Full text',
    'Base de données': 'Database', 'Sujet principal': 'Main subject', "Type d'étude": 'Study type', 'Type d’étude': 'Study type', 'Limites': 'Limits',
    'Pays/Région comme sujet': 'Country/region as subject', 'Journal': 'Journal', 'Sujet du journal': 'Journal subject',
    "Pays d'affiliation": 'Country of affiliation', 'Pays de publication': 'Country of publication',
    'Titre, résumé, sujet': 'Title, abstract, subject', 'Descripteur de sujet': 'Subject descriptor', 'Descripteur': 'Descriptor',
    "Depuis l'année": 'From year', "Jusqu'à l'année": 'To year', 'Depuis le mois': 'From month', "Jusqu'au mois": 'To month',
    'Chercher dans': 'Search in', 'Diffuseur': 'Distributor', 'Identifiant': 'Identifier', 'Lieu': 'Location', 'Pays': 'Country',
    'État / province': 'State / province', 'Ville': 'City', 'Date de début': 'Start date', 'Date de fin principale': 'Primary completion date',
    'Première publication': 'First posted', 'Dernière mise à jour': 'Last update posted', 'Résultats publiés': 'Results first posted', 'Âge': 'Age',
    'Sexe': 'Sex', 'Statut': 'Status', 'Résultats': 'Results', 'Volontaires sains': 'Healthy volunteers', 'Financement': 'Funder',
    'Variantes de mots': 'Word variations', 'Choix': 'Choice', 'Année (sauf)': 'Year (excluded)', 'Catégories de recherche': 'Research categories',
    'Titre de la source': 'Source title', 'Titres de source': 'Source titles', 'Accès libre': 'Open access', 'Libre accès': 'Open access',
    'Chercheur': 'Researcher', 'Liste de revues': 'Journal list', 'Organisme de recherche': 'Research organization', 'Bailleur de fonds': 'Funder',
    'Titre et résumé': 'Title and abstract', 'Champ de recherche': 'Search field', 'Date de publication (début)': 'Publication date (from)',
    'Date de publication (fin)': 'Publication date (to)', 'Fichier joint': 'Attached file', "Type d'entité": 'Entity type',
    "Statut d'accès": 'Access status', 'Collection (identifiant)': 'Collection (ID)', 'Tri': 'Sort', 'Évalués par les pairs': 'Peer reviewed',
    'Évalué par les pairs': 'Peer reviewed', 'Évalué par des pairs': 'Peer reviewed', 'Évalués par les pairs seulement': 'Peer reviewed only',
    'Références disponibles': 'References available', 'Type de source': 'Source type', 'Types de source': 'Source types',
    'Sujet du thésaurus': 'Thesaurus subject', 'Fournisseur': 'Provider', 'Limite': 'Limiter', 'Extension de la recherche': 'Search expander',
    'Mode de recherche': 'Search mode', "Type d'article": 'Article type', 'Terme contrôlé': 'Controlled term', 'Termes contrôlés': 'Controlled terms',
    'Terme non contrôlé': 'Uncontrolled term', 'Base': 'Database', 'Traitement': 'Treatment', 'Terme géographique': 'Geographic term',
    'Affiner': 'Refine', 'Mots-clés ou sujets': 'Keywords or subjects', 'Unité / programme': 'Unit / program', 'Direction': 'Supervisor',
    'Directeurs de publication': 'Editors', 'Unité d’appartenance': 'Unit', 'Statut de publication': 'Publication status',
    "Niveau d'éducation": 'Education level', 'Public cible': 'Audience', 'Loi / programme': 'Law / program', 'Test / instrument': 'Test / instrument',
    'Texte intégral disponible sur ERIC': 'Full text available on ERIC', 'Tous les champs': 'All fields', 'Fiche synthèse': 'Summary sheet',
    'Précision': 'Detail', 'Comptes rendus exclus': 'Reviews excluded', 'Lieu de conférence': 'Conference location', 'Légende': 'Caption',
    'Expressions régulières': 'Regular expressions', 'Seulement le contenu accessible': 'Accessible content only', 'Programme': 'Program',
    'Groupe de travail': 'Working group', 'Projet': 'Project', 'Classification MSC': 'MSC classification', 'Publié après': 'Published after',
    'Publié avant': 'Published before', 'Publié depuis': 'Published since', 'Publié jusqu’au': 'Published until',
    'Statut de libre accès': 'Open access status', 'Rétracté': 'Retracted', 'Texte intégral disponible': 'Full text available',
    'Collectivité': 'Corporate body', 'Auteur collectif': 'Corporate author', 'Plateforme': 'Platform', 'Date de création': 'Date created',
    'Serveur': 'Server', 'Type de ressource': 'Resource type', 'Ligne de l’historique Ovid': 'Ovid history line', 'Numéro': 'Issue',
    'Disponibilité': 'Availability', 'Titre de la publication': 'Publication title', 'Titres de publication': 'Publication titles',
    'Entreprise / organisation': 'Company / organization', 'Personne': 'Person', 'Limiter à': 'Limit to',
    'Résultats hors abonnement': 'Results outside subscription', 'Ressources en ligne': 'Online resources', 'Revues/Collections': 'Journals/series',
    'Niveau': 'Level', 'Classification : Domaine': 'Classification: Field', 'Classification : Rubrique': 'Classification: Section',
    'Notices du glossaire': 'Glossary entries', 'Disponibilité du texte': 'Text availability', 'Espèce': 'Species', 'Autre filtre': 'Other filter',
    'Autres critères': 'Other criteria', 'Produit': 'Product', 'Méthode': 'Method', 'Année de publication originale': 'Original publication year',
    'Type de documents (as_sdt)': 'Document type (as_sdt)', 'Exclure les citations': 'Exclude citations',
    'Articles de synthèse seulement': 'Review articles only', 'Propriété': 'Property', 'Premier auteur': 'First author',
    'Groupe bibliographique': 'Bibliographic group', 'Données liées': 'Linked data', 'Tables VizieR': 'VizieR tables',
    'Objets SIMBAD': 'SIMBAD objects', 'Objets NED': 'NED objects', 'Domaines': 'Subject areas', 'Pays / territoires': 'Countries / territories',
    'Stade de publication': 'Publication stage', 'Financeurs': 'Funding sponsors', 'Onglet': 'Tab', 'Revue / conférence': 'Journal / conference',
    'Périodique': 'Periodical', 'Publié dans': 'Published in', 'Type de données probantes': 'Evidence type', 'Précisions': 'Clarifications',
    'Fonds': 'Collection', 'Autre type': 'Other type', 'Disponible depuis': 'Available since', 'Abonnements seulement': 'Subscriptions only',
    'Type de dépôt': 'Deposit type', 'Année de production': 'Production year', 'Regrouper les éditions et formats': 'Group editions and formats',
    'Cacher les doublons': 'Hide duplicates', 'Comptes rendus de livres': 'Book reviews', 'Portée (code interne)': 'Scope (internal code)',
    'Sous-format': 'Subformat', 'Thématique': 'Topic', 'Détenu par (portée)': 'Held by (scope)',
    'Catégories Web of Science': 'Web of Science categories', 'Domaines de recherche': 'Research areas', 'Pays / régions': 'Countries / regions',
    'Index Web of Science': 'Web of Science index', 'Articles très cités': 'Highly cited papers', 'Articles de synthèse': 'Review articles',
    'Accès anticipé': 'Early access', 'Auteur ou créateur autochtone': 'Indigenous author or creator',
    'Auteur de l’Université de la Saskatchewan': 'University of Saskatchewan author', 'Titre, résumé, mots-clés': 'Title, abstract, keywords',
    'Portée': 'Scope', 'Lignes de l’historique EBSCO': 'EBSCO history lines', 'Lignes de l’historique ProQuest': 'ProQuest history lines', 'Lignes de l’historique Web of Science': 'Web of Science history lines',
  };
  /* Valeurs que Helike écrit lui-même en français (codes traduits, « oui ») */
  const VALUE_EN = {
    'Auteur ou créateur autochtone': 'Indigenous author or creator', 'Auteur de l’Université de la Saskatchewan': 'University of Saskatchewan author', 'Libre accès': 'Open access',
    'oui': 'yes', 'non': 'no', 'inclus': 'included', 'exclus': 'excluded', 'par date': 'by date', 'cherchées': 'searched',
    'Tous les termes': 'All terms', 'N’importe quel terme': 'Any term', 'Recherche intelligente': 'SmartText searching', 'Proximité': 'Proximity',
    'Chercher aussi dans le texte intégral': 'Also search within full text', 'Mots apparentés': 'Apply related words', 'Français': 'French',
    'français': 'French', 'Anglais': 'English', 'Espagnol': 'Spanish', 'Allemand': 'German', 'Italien': 'Italian', 'Portugais': 'Portuguese',
    'Arabe': 'Arabic', 'Chinois': 'Chinese', 'Russe': 'Russian', 'Japonais': 'Japanese', 'Hébreu': 'Hebrew', 'hébreu': 'Hebrew',
    'Néerlandais': 'Dutch', 'néerlandais': 'Dutch', 'Prépublications': 'Preprints', 'Documents secondaires': 'Secondary documents',
    'Brevets': 'Patents', 'Informatique': 'Computer Science', 'Économie': 'Economics',
    'Génie électrique et systèmes': 'Electrical Engineering and Systems Science', 'Mathématiques': 'Mathematics', 'Physique': 'Physics',
    'Biologie quantitative': 'Quantitative Biology', 'Finance quantitative': 'Quantitative Finance', 'Statistique': 'Statistics', 'Livre': 'Book',
    'Livres': 'Books', 'Livre imprimé': 'Print book', 'Livre numérique': 'eBook', 'Article ou chapitre': 'Article or chapter', 'Revue': 'Journal',
    'Vidéo': 'Video', 'Musique': 'Music', 'Thèse': 'Thesis', 'Microforme': 'Microform', 'Gros caractères': 'Large print', 'Chapitre': 'Chapter',
    'Documentaire': 'Non-fiction', 'Rapports de recherche': 'Research reports', 'Comptes rendus': 'Reviews', 'Compte rendu': 'Review',
    'Sources primaires': 'Primary sources', 'Texte intégral': 'Full text', 'Titre, résumé': 'Title, abstract', 'Titre et résumé': 'Title and abstract',
    'Titre': 'Title', 'Résumé': 'Abstract', 'Etude diagnostique': 'Diagnostic study', "Etude d'étiologie": 'Etiology study',
    'Revue systématique': 'Systematic review', 'Essai clinique contrôlé': 'Controlled clinical trial', 'Etude pronostique': 'Prognostic study',
    'Facteurs de risque': 'Risk factors', 'Revue de la littérature': 'Literature review', 'Étude de prévalence': 'Prevalence study',
    'Guide de pratique clinique': 'Clinical practice guideline', 'Collection complète de la BVS': 'Full BVS collection',
    'Avec résumé': 'With abstract', 'Partout (texte intégral compris)': 'Anywhere (full text included)', 'Booléen / proximité': 'Boolean / proximity',
  };
  /* ClinicalTrials.gov n'existe qu'en anglais : valeurs du site, aussi pour les recherches notées en français avant la 0.47.1 */
  const TRIALS_EN = {
    'Pas encore recrutée': 'Not yet recruiting', 'En recrutement': 'Recruiting', 'Active, sans recrutement': 'Active, not recruiting',
    'Terminée': 'Completed', 'Arrêtée': 'Terminated', 'Sur invitation': 'Enrolling by invitation', 'Suspendue': 'Suspended', 'Retirée': 'Withdrawn',
    'Statut inconnu': 'Unknown status', 'Phase 1 précoce': 'Early Phase 1', 'Sans objet': 'Not applicable', 'Interventionnelle': 'Interventional',
    'Observationnelle': 'Observational', 'Accès élargi': 'Expanded access', 'Avec résultats': 'With results', 'Sans résultats': 'No results',
    'Enfant': 'Child', 'Adulte': 'Adult', 'Aîné': 'Older adult', 'Femmes': 'Female', 'Hommes': 'Male', 'acceptés': 'Accepts healthy volunteers',
    'Gouvernement fédéral américain': 'Other U.S. federal agency', 'Industrie': 'Industry', 'Autre': 'Other',
  };
  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  // « Affiliations (exclus) », « Filtre (dty) », « Limite (DX1) » : la partie entre parenthèses est gardée
  function filterName(label) {
    if (I.lang !== 'en') return label;
    if (has(FILTER_EN, label)) return FILTER_EN[label];
    const m = label.match(/^(.+) \(([^()]*)\)$/);
    return m && has(FILTER_EN, m[1]) ? `${FILTER_EN[m[1]]} (${m[2] === 'exclus' ? 'excluded' : m[2]})` : label;
  }
  function filterValue(value, platform) {
    const each = (table) => value.split(', ').map((v) => (has(table, v) ? table[v] : v)).join(', ');
    if (platform === 'ClinicalTrials.gov') return has(TRIALS_EN, value) ? TRIALS_EN[value] : each(TRIALS_EN);
    if (I.lang !== 'en') return value;
    value = value.replace('; contenu non lu : ', '; lines not read: '); // renvois à l'historique d'une base
    if (has(VALUE_EN, value)) return VALUE_EN[value];
    return each(VALUE_EN).replace(/^(\d[\d/-]*) à (\d[\d/-]*)$/, '$1 to $2').replace(/^(\d+) et (?:après|plus)$/, '$1 onwards')
      .replace(/^depuis (?=\d)/, 'since ').replace(/^en (?=\d{4}$)/, 'in ');
  }
  // Noms de bases que Helike écrit en français
  const BASE_EN = [[/^Toutes les bases de données/, 'All databases'], [/\(protocoles\)$/, '(protocols)'], [/\(essais\)$/, '(trials)'],
    [/\(éditoriaux\)$/, '(editorials)'], [/\(collections spéciales\)$/, '(special collections)'], [/\(toutes les sources\)$/, '(all sources)']];
  const baseName = (b) => (I.lang === 'en' ? BASE_EN.reduce((s, [re, to]) => s.replace(re, to), b) : b);

  const I = {
    lang: 'fr',
    filterName, filterValue, baseName,
    locale: () => (I.lang === 'en' ? 'en-CA' : 'fr-CA'),
    t(key, ...args) {
      const v = (D[I.lang] && key in D[I.lang]) ? D[I.lang][key] : D.fr[key];
      if (v === undefined) return key;
      return typeof v === 'function' ? v(...args) : v;
    },
    /* Textes statiques : data-i18n (contenu), data-i18n-ph (placeholder), data-i18n-title (infobulle) */
    apply(root = document) {
      document.documentElement.lang = I.lang;
      root.querySelectorAll('[data-i18n]').forEach((n) => {
        // garde les icônes : seul le dernier nœud texte est remplacé
        const txt = [...n.childNodes].filter((c) => c.nodeType === 3 && c.textContent.trim()).pop();
        if (txt) txt.textContent = I.t(n.dataset.i18n);
        else n.append(I.t(n.dataset.i18n));
      });
      root.querySelectorAll('[data-i18n-ph]').forEach((n) => { n.placeholder = I.t(n.dataset.i18nPh); });
      root.querySelectorAll('[data-i18n-title]').forEach((n) => { n.title = I.t(n.dataset.i18nTitle); });
      root.querySelectorAll('[data-i18n-label]').forEach((n) => { n.setAttribute('aria-label', I.t(n.dataset.i18nLabel)); });
      root.querySelectorAll('[data-i18n-href]').forEach((n) => { n.href = I.t(n.dataset.i18nHref); });
      root.querySelectorAll('.lang-switch button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === I.lang)));
    },
    // langue du navigateur tant que l'utilisateur n'a pas choisi EN ou FR
    browserLang: () => (/^fr\b/i.test((globalThis.navigator && navigator.language) || '') ? 'fr' : 'en'),
    pick: (settings) => (settings && settings.lang ? (settings.lang === 'en' ? 'en' : 'fr') : I.browserLang()),
    async load(api) {
      try {
        const r = await api.storage.local.get('settings');
        I.lang = I.pick(r.settings);
      } catch (_) { I.lang = I.browserLang(); }
      return I.lang;
    },
    async save(api, lang) {
      I.lang = lang === 'en' ? 'en' : 'fr';
      const r = await api.storage.local.get('settings');
      await api.storage.local.set({ settings: Object.assign({}, r.settings || {}, { lang: I.lang }) });
    },
  };

  globalThis.JRI18n = I;
})();

/* Formats d'export : CSV (Excel français), annexe (éléments PRISMA-S, Markdown), sauvegarde JSON. */
(function () {
  'use strict';

  const pad = (n) => String(n).padStart(2, '0');
  const T = (k, ...a) => (globalThis.JRI18n ? globalThis.JRI18n.t(k, ...a) : k);
  const LOC = () => (globalThis.JRI18n ? globalThis.JRI18n.locale() : 'fr-CA');

  function fmtDate(iso) {
    const d = new Date(iso);
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  // Un filtre dans la langue de l'interface : « Espèce : Humans » en français, « Species: Humans » en anglais
  function fmtFilter(f, platform) {
    const I = globalThis.JRI18n;
    if (!I) return `${f.label} : ${f.value}`;
    return `${I.filterName(f.label)}${I.lang === 'en' ? ':' : ' :'} ${I.filterValue(f.value, platform)}`;
  }

  function fmtFilters(filters, platform) {
    if (!filters || !filters.length) return T('filters.none');
    // ponctuation selon la langue de l'interface : « Langue : English ; … » en français, « Langue: English; … » en anglais
    const fr = !(globalThis.JRI18n && globalThis.JRI18n.lang === 'en');
    return filters.map((f) => fmtFilter(f, platform)).join(fr ? ' ; ' : '; ');
  }

  // ProQuest écrit les sujets choisis dans le thésaurus ou les facettes en syntaxe de champ :
  // MAINSUBJECT.EXACT("Teaching Methods"), SU.EXPLODE("Reading"), MESH.EXACT(…).
  // Affichage : seulement les mots-clés dans l'équation, les sujets du thésaurus en filtre.
  // L'équation exacte de ProQuest reste enregistrée telle quelle (equationRaw).
  // noft(…) = « partout, sauf texte intégral », ajouté par ProQuest autour de chaque terme : retiré de l'affichage seulement.
  // Un groupe garde ses parenthèses : noft(a) AND noft(b OR c) → a AND (b OR c)
  // Au-delà de ce que Helike relève sur une page (20 000 caractères), l'équation vient d'une sauvegarde modifiée :
  // laissée telle quelle, la mise en forme prendrait plusieurs secondes à chaque ouverture du journal.
  const EQ_MAX = 20000;
  function stripNoft(eq) {
    let s = String(eq || '');
    if (s.length > EQ_MAX) return s;
    let from = 0;
    for (;;) {
      const m = /\bnoft\(/gi;
      m.lastIndex = from;
      const hit = m.exec(s);
      if (!hit) return s;
      const start = hit.index + hit[0].length;
      let depth = 1;
      let quoted = false;
      let i = start;
      for (; i < s.length && depth; i++) {
        if (s[i] === '"') quoted = !quoted;
        else if (!quoted && s[i] === '(') depth++;
        else if (!quoted && s[i] === ')') depth--;
      }
      if (depth) return s; // parenthèses incomplètes : on n'y touche pas
      const inside = s.slice(start, i - 1).trim();
      const whole = !s.slice(0, hit.index).trim() && !s.slice(i).trim();
      const group = /\s(?:AND|OR|NOT|(?:NEAR|PRE|N|P)(?:\/\d+)?)\s/i.test(inside.replace(/"[^"]*"/g, 'x'));
      s = s.slice(0, hit.index) + (group && !whole ? `(${inside})` : inside) + s.slice(i);
      from = hit.index;
    }
  }
  function splitSubjects(eq) {
    const terms = [];
    const equation = String(eq || '').replace(
      /\b(?:MAINSUBJECT|MJSUB|SU|SUBJECT|MESH|MJMESH)\.(?:EXACT|EXPLODE)(?:\.EXPLODE)?\(\s*("[^"]+"|[^()]+?)\s*\)/gi,
      (_, t) => {
        const term = t.replace(/^"|"$/g, '').trim();
        if (!terms.includes(term)) terms.push(term);
        return /\s/.test(term) ? `"${term}"` : term;
      });
    return { equation, terms };
  }
  // Pour les exports (annexe, CSV, PRISMA) : l'équation exacte de la base, qui relance la même recherche ;
  // les sujets du thésaurus y sont déjà, on ne les répète pas en filtre.
  const exactEq = (e) => e.equationRaw || e.equation;
  const exactFilters = (e) => (e.equationRaw ? (e.filters || []).filter((f) => !/^thesaurus=/.test(f.raw || '')) : e.filters);

  function fmtCount(e) {
    if (e.count == null) return T('count.none');
    return e.count.toLocaleString(LOC()) + (/environ|about|plus de|more than/i.test(e.countRaw || '') ? ' (approx.)' : '');
  }

  function csvCell(v) {
    let s = v == null ? '' : String(v);
    // Excel lit = + - @ en début de cellule comme une formule : une apostrophe force le texte
    if (typeof v === 'string' && /^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return /[";\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  }

  /*
   * Remet une recherche dans la forme attendue avant affichage ou restauration.
   * Une sauvegarde abîmée ou modifiée à la main ne doit jamais bloquer l'affichage du journal.
   * Renvoie null si la recherche est inutilisable (pas d'identifiant, de date ou de plateforme).
   */
  // Entrée encore sans icône (téléchargement pas fini ou page quittée trop vite) :
  // on montre l'icône d'une autre recherche de la même plateforme
  // « Outil IA » est enregistré en français dans la base des outils IA : affiché dans la langue de l'interface
  function baseLabel(e) {
    const b = (e && e.base) || '';
    if (e && e.ai) return b.replace(/^Outil IA/, T('ai.base'));
    return globalThis.JRI18n ? globalThis.JRI18n.baseName(b) : b;
  }

  // « Plateforme — base » quand la base diffère de la plateforme (ProQuest — ERIC), sinon la plateforme seule
  function platformBase(e) {
    const b = baseLabel(e);
    return b && b !== e.platform ? `${e.platform} — ${b}` : e.platform;
  }

  function shareIcons(list) {
    const byPlatform = {};
    for (const e of list) if (e.icon && !byPlatform[e.platform]) byPlatform[e.platform] = e.icon;
    for (const e of list) if (!e.icon && byPlatform[e.platform]) e.icon = byPlatform[e.platform];
    return list;
  }

  // Érudit ajoute à l'adresse tous les champs vides de la recherche avancée et ses réglages par défaut :
  // on les retire pour garder une adresse lisible, qui relance exactement la même recherche.
  function tidyUrl(url) {
    if (!/^https?:\/\/(www\.)?erudit\.org\//i.test(url) || url.indexOf('?') < 0) return url;
    const [base, query] = url.split('?');
    const parts = query.split('&').filter(Boolean);
    const has = (k) => parts.some((p) => p.split('=')[0] === k && p.split('=')[1]);
    const kept = parts.filter((p) => {
      const [k, v] = p.split('=');
      const m = k.match(/^advanced_search_(operator|field)(\d+)$/);
      if (m) return has('advanced_search_term' + m[2]);
      if (k === 'basic_search_field' && v === 'all') return false;
      if (k === 'sort_by' && v === 'relevance') return false;
      if (k === 'page_size') return false;
      return true;
    });
    return base + (kept.length ? '?' + kept.join('&') : '');
  }

  const TRIALS_FIELDS = [['Condition ou maladie', 'Condition/disease'], ['Autres termes', 'Other terms'], ['Intervention / traitement', 'Intervention/treatment'],
    ['Titre ou acronyme', 'Title/acronym'], ['Mesure de résultat', 'Outcome measure'], ['Promoteur principal', 'Sponsor (lead)'],
    ['Promoteur', 'Sponsor/collaborator'], ['Identifiant', 'Study IDs']];

  function normalizeEntry(e) {
    if (!e || typeof e !== 'object' || Array.isArray(e)) return null;
    const str = (v) => (typeof v === 'string' ? v : v == null ? '' : String(v));
    const out = Object.assign({}, e);
    if (out.id == null || out.id === '') return null;
    out.id = str(out.id).slice(0, 64);
    if (typeof out.createdAt !== 'string' || Number.isNaN(Date.parse(out.createdAt))) return null;
    if (typeof out.updatedAt !== 'string') out.updatedAt = out.createdAt;
    ['project', 'platform', 'base', 'equation', 'countRaw', 'note', 'signature', 'capture'].forEach((k) => { out[k] = str(out[k]); });
    if (!out.platform) return null;
    // ClinicalTrials.gov noté en français jusqu'à la 0.47.0 : noms de champs du site
    if (out.platform === 'ClinicalTrials.gov') {
      const eq = out.equation;
      const en = TRIALS_FIELDS.reduce((s, [fr, name]) => s.replace(new RegExp('(^| ET )' + fr + ' : '), (_, a) => `${a ? ' AND ' : ''}${name}: `), eq);
      if (en !== eq) out.equation = en;
    }
    if (typeof out.url === 'string') out.url = tidyUrl(out.url);
    // « Recherche finale » : seule une valeur true compte (l'ancien statut « retenue » n'est pas repris)
    out.final = out.final === true;
    delete out.status;
    if (typeof out.count === 'string' && /^\d+$/.test(out.count.trim())) out.count = parseInt(out.count, 10);
    if (typeof out.count !== 'number' || !Number.isFinite(out.count)) out.count = null;
    out.filters = Array.isArray(out.filters)
      ? out.filters.filter((f) => f && typeof f === 'object' && !Array.isArray(f))
        .map((f) => Object.assign({}, f, { label: str(f.label), value: str(f.value) }))
      : [];
    // outils IA notés jusqu'à la 0.31.1 avec « ? » quand le mode n'était pas affiché : on retire le « ? »
    if (out.ai) {
      out.base = out.base.replace(/\s*·\s*\?$/, '');
      out.filters = out.filters.filter((f) => !(f.label === 'Mode' && f.value === '?'));
    }
    if (out.platform === 'ProQuest') {
      const exact = (typeof out.equationRaw === 'string' && out.equationRaw ? out.equationRaw : out.equation).replace(/\s+/g, ' ').trim();
      const s = splitSubjects(stripNoft(exact));
      out.equation = s.equation;
      if (s.equation !== exact) out.equationRaw = exact;
      else delete out.equationRaw;
      if (s.terms.length) {
        out.filters = out.filters.filter((f) => !/^thesaurus=/.test(f.raw || '')); // sauvegarde déjà mise en forme
        out.filters = [{ label: T('filter.subjects'), value: s.terms.join(' ; '), raw: 'thesaurus=' + s.terms.join('+') }].concat(out.filters);
      }
    }
    if (typeof out.url !== 'string' || !/^https?:\/\//i.test(out.url)) out.url = '';
    if (typeof out.icon !== 'string' || !/^data:image\//.test(out.icon)) out.icon = '';
    if (out.ai != null && (typeof out.ai !== 'object' || Array.isArray(out.ai))) delete out.ai;
    if (out.ai) {
      // listes des outils IA : une valeur d'un autre type est ignorée plutôt que de bloquer l'affichage
      out.ai = Object.assign({}, out.ai);
      const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : null);
      const txt = (v) => (typeof v === 'string' ? v : '');
      ['tool', 'mode', 'convTitle', 'convId', 'rewritten'].forEach((k) => { out.ai[k] = txt(out.ai[k]); });
      ['position', 'included', 'eligible', 'retrieved'].forEach((k) => { out.ai[k] = num(out.ai[k]); });
      out.ai.queries = (Array.isArray(out.ai.queries) ? out.ai.queries : [])
        .filter((q) => q && typeof q === 'object' && typeof q.q === 'string')
        .map((q) => Object.assign({}, q, { hits: num(q.hits), where: Array.isArray(q.where) ? q.where.filter((w) => typeof w === 'string') : [] }));
      out.ai.directions = Array.isArray(out.ai.directions) ? out.ai.directions.map(str) : [];
      out.ai.steps = Array.isArray(out.ai.steps) ? out.ai.steps.filter((x) => typeof x === 'string') : [];
    }
    return out;
  }

  function toCSV(entries) {
    const head = T('csv.head');
    const rows = entries.map((e) => [
      e.final ? T('csv.final') : '', e.project, fmtDate(e.createdAt), e.platform, baseLabel(e), exactEq(e),
      fmtFilters(exactFilters(e), e.platform), e.count == null ? '' : e.count, e.countRaw, e.note, e.url, e.id,
    ]);
    // BOM + point-virgule : s'ouvre correctement dans Excel configuré en français
    return '﻿' + [head, ...rows].map((r) => r.map(csvCell).join(';')).join('\r\n');
  }

  function mdCell(s) {
    return String(s == null ? '' : s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
  }

  function toPrismaMarkdown(entries, project) {
    const list = [...entries].sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    const out = [];
    out.push('# Annexe — Stratégies de recherche documentaire');
    out.push('');
    if (project) out.push(`**Projet :** ${project}  `);
    out.push(`**Exporté le :** ${fmtDate(new Date().toISOString())}  `);
    out.push(`**Nombre de recherches :** ${list.length}`);
    out.push('');
    out.push('## Sommaire');
    out.push('');
    out.push('| # | Date | Plateforme | Base | Résultats |');
    out.push('|---|---|---|---|---|');
    list.forEach((e, i) => out.push(`| ${i + 1} | ${fmtDate(e.createdAt)} | ${mdCell(e.platform)} | ${mdCell(baseLabel(e))} | ${mdCell(fmtCount(e))} |`));
    out.push('');
    out.push('## Détail des recherches');
    list.forEach((e, i) => {
      out.push('');
      out.push(`### Recherche ${i + 1} — ${e.platform}`);
      out.push('');
      out.push(`- **Plateforme / interface :** ${e.platform}`);
      out.push(`- **Base ou instance :** ${baseLabel(e) || '—'}`);
      out.push(`- **Date de la recherche :** ${fmtDate(e.createdAt)}`);
      out.push('- **Équation exacte :**');
      out.push('');
      out.push('  ```');
      out.push('  ' + exactEq(e));
      out.push('  ```');
      out.push('');
      out.push(`- **Limites et filtres :** ${fmtFilters(exactFilters(e), e.platform)}`);
      out.push(`- **Nombre de résultats :** ${fmtCount(e)}`);
      if (e.note) out.push(`- **Note :** ${e.note}`);
      out.push(`- **URL :** <${e.url}>`);
    });
    out.push('');
    return out.join('\n');
  }

  const fmtDay = (iso) => fmtDate(iso).slice(0, 10);
  const isApprox = (e) => /environ|about|plus de|more than/i.test(e.countRaw || '');
  const fmtNum = (n) => n.toLocaleString(LOC());

  /* Même recherche = même plateforme, base, équation et filtres (hors filtres lus dans la page) */
  function sigOf(e) {
    if (e.signature) return e.signature;
    const filters = (e.filters || []).filter((f) => !f.dom).map((f) => f.raw || `${f.label}=${f.value}`).sort();
    return JSON.stringify([e.platform, e.base, (e.equation || '').trim(), filters]);
  }

  /* Relances : pour chaque capture, la précédente, la première et la dernière exécution de la même recherche,
     dans le même projet seulement (l'annexe d'un projet ne cite pas les recherches d'un autre) */
  function runs(all) {
    const groups = new Map();
    all.forEach((e) => {
      const k = (e.project || '') + '\n' + sigOf(e);
      if (!groups.has(k)) groups.set(k, []);
      groups.get(k).push(e);
    });
    const info = new Map();
    groups.forEach((g) => {
      g.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
      g.forEach((e, i) => info.set(e.id, { index: i, n: g.length, prev: g[i - 1] || null, first: g[0], last: g[g.length - 1] }));
    });
    return info;
  }

  /* Écart entre deux captures, ex. « 473 → 481 (+8) » */
  function fmtDelta(prev, e) {
    if (prev.count == null || e.count == null) return '';
    const d = e.count - prev.count;
    return `${fmtNum(prev.count)} → ${fmtNum(e.count)} (${d > 0 ? '+' : d < 0 ? '−' : '±'}${fmtNum(Math.abs(d))})`;
  }

  // Clé de comparaison des équations : sans majuscules ni espaces en trop
  const eqKey = (e) => String(e.equation || '').trim().replace(/\s+/g, ' ').toLowerCase();
  // Autres recherches finales du même projet, sur la même base, avec la même équation (elles se recoupent)
  const sameFinal = (entry, all) => all.filter((o) => o.id !== entry.id && o.final === true && !o.ai &&
    platformBase(o) === platformBase(entry) && (o.project || '') === (entry.project || '') && eqKey(o) === eqKey(entry));

  /* Totaux PRISMA (notices repérées) : par base (« ProQuest — ERIC »), somme des recherches finales ; total = somme des bases.
     PRISMA-S, élément 15 : un nombre pour chaque base. Une recherche lancée dans plusieurs bases à la fois n'a qu'un nombre.
     Les doublons (entre recherches d'une même base et entre bases) s'éliminent ensuite, hors de Helike. */
  function totals(entries) {
    const byPf = new Map();
    // les outils IA ne comptent pas dans les notices repérées (pas de résultats reproductibles)
    entries.filter((e) => e.final === true && !e.ai).forEach((e) => {
      const k = platformBase(e);
      if (!byPf.has(k)) byPf.set(k, []);
      byPf.get(k).push(e);
    });
    const rows = [...byPf.entries()].sort((a, b) => a[0].localeCompare(b[0], 'fr')).map(([label, g]) => {
      g.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
      const counted = g.filter((e) => e.count != null);
      return {
        platform: g[0].platform,
        label,
        entries: g,
        count: counted.length ? counted.reduce((a, e) => a + e.count, 0) : null,
        approx: counted.some(isApprox),
        missing: g.length - counted.length, // recherches finales sans nombre de résultats (exclues de la somme)
      };
    });
    // Même équation sur une même base (ex. une version filtrée et une version élargie) : ces recherches se
    // recoupent, l'addition compte certains résultats deux fois. On le signale sans rien retirer.
    return {
      rows,
      total: rows.reduce((a, r) => a + (r.count || 0), 0),
      approx: rows.some((r) => r.approx),
      missing: rows.filter((r) => r.missing).map((r) => r.label),
      overlap: rows.filter((r) => new Set(r.entries.map(eqKey)).size < r.entries.length).map((r) => r.label),
    };
  }
  // Somme d'une ligne des totaux, ex. « 1 234 (approx.) »
  const fmtRowCount = (r) => (r.count == null ? T('count.none') : fmtNum(r.count) + (r.approx ? ' (approx.)' : ''));

  const aiCounts = (e) => {
    const a = e.ai || {}; const f = (n) => (n == null ? null : fmtNum(n));
    if (a.tool === 'LeapSpace') return T('ai.counts.leap', f(a.included), f(a.retrieved));
    return T('ai.counts', f(a.included), f(a.eligible), f(a.retrieved));
  };
  // Requête générée : « texte (nombre) » ou « texte [résumés + texte intégral] »
  const aiQuery = (q) => `${q.q}${q.hits != null ? ' (' + fmtNum(q.hits) + ')' : ''}${q.where && q.where.length ? ' [' + q.where.map((w) => T('ai.where.' + w)).join(' + ') + ']' : ''}`;
  // Conversation d'un outil IA : identifiant gardé, ou tiré de la signature [plateforme, "conversation/question"]
  const convKey = (e) => {
    if (!e.ai) return null;
    let id = e.ai.convId;
    if (!id) { try { const s = JSON.parse(e.signature); id = String(s[1]).split('/')[0]; } catch (_) { id = e.id; } }
    return e.platform + '|' + id;
  };
  /* Regroupe les questions d'une même conversation IA.
     Renvoie [{ group: null, entries: [e] } | { group: {platform, title, n}, entries: [...] }]
     Les questions d'un groupe sont dans l'ordre où elles ont été posées ; les groupes et les recherches
     classiques gardent l'ordre de la liste reçue (le groupe prend la place de sa question la plus récente
     si newestFirst, de sa première question sinon). */
  function groupConversations(list, newestFirst) {
    const groups = new Map(); const out = [];
    list.forEach((e) => {
      const k = convKey(e);
      if (!k) { out.push({ group: null, entries: [e] }); return; }
      if (!groups.has(k)) { const g = { group: { platform: e.platform, title: '', n: 0 }, entries: [] }; groups.set(k, g); out.push(g); }
      const g = groups.get(k); g.entries.push(e);
      if (!g.group.title && e.ai.convTitle) g.group.title = e.ai.convTitle;
    });
    groups.forEach((g) => { g.entries.sort((a, b) => a.createdAt.localeCompare(b.createdAt)); g.group.n = g.entries.length; });
    return out;
  }
  // Forme allégée d'une équation, pour l'affichage (fenêtre de l'extension)
  const displayEq = (platform, eq) => (platform === 'ProQuest' ? splitSubjects(stripNoft(eq)).equation : String(eq || ''));

  globalThis.JRExport = { normalizeEntry, displayEq, tidyUrl, shareIcons, baseLabel, platformBase, convKey, groupConversations, aiCounts, aiQuery, fmtDate, fmtDay, fmtFilter, fmtFilters, exactEq, exactFilters, fmtCount, fmtNum, fmtDelta, toCSV, csvCell, toPrismaMarkdown, runs, totals, fmtRowCount, sameFinal };
})();

/*
 * Annexe mise en forme : page imprimable (HTML → PDF) et document Word (.docx).
 * Le .docx est assemblé ici même (XML WordprocessingML + archive ZIP sans compression),
 * sans bibliothèque externe.
 */
(function () {
  'use strict';
  const X = globalThis.JRExport;

  const T = (k, ...a) => globalThis.JRI18n.t(k, ...a);
  const LANG = () => (globalThis.JRI18n.lang === 'en' ? 'en-CA' : 'fr-CA');
  const COLON = () => (globalThis.JRI18n.lang === 'en' ? ':' : ' :');

  function prepare(entries) {
    return [...entries].sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  }

  function detailRows(e, info) {
    const rows = [
      [T('annex.row.platform'), [e.platform]],
    ];
    // la base n'est répétée que si elle diffère de la plateforme (ex. ProQuest → ERIC)
    if (X.baseLabel(e) && X.baseLabel(e) !== e.platform) rows.push([T('annex.row.base'), [X.baseLabel(e)]]);
    rows.push([T('annex.row.date'), [X.fmtDate(e.createdAt)]]);
    const r = info && info.get(e.id);
    if (r && r.n > 1) {
      if (r.index > 0) rows.push([T('annex.row.first'), [`${X.fmtDate(r.first.createdAt)} — ${X.fmtCount(r.first)}`]]);
      if (r.index < r.n - 1) rows.push([T('annex.row.last'), [`${X.fmtDate(r.last.createdAt)} — ${X.fmtCount(r.last)}`]]);
    }
    rows.push(
      [T('annex.row.equation'), [X.exactEq(e)], true],
      [T('annex.row.filters'), X.exactFilters(e).length ? X.exactFilters(e).map((f) => X.fmtFilter(f, e.platform)) : [T('filters.none')]],
      [T('annex.row.count'), [X.fmtCount(e) + (e.countManual ? ` (${T('count.manual')})` : '')]],
    );
    if (e.note) rows.push([T('annex.row.note'), [e.note]]);
    if (info.pinCounts) rows.push([T('annex.row.pins'), [String(info.pinCounts.get(e.id) || 0)]]);
    rows.push([T('annex.row.url'), [e.url || '—']]);
    return rows;
  }

  /* Textes épinglés : référence simple (auteurs, année, titre, revue ou livre, volume, pages, DOI) et provenance */
  function pinRef(m) {
    const a = m.authors || [];
    const who = a.length > 6 ? a.slice(0, 6).join(' ; ') + ' ' + T('annex.etal') : a.join(' ; ');
    const parts = [];
    parts.push((who ? who + ' ' : '') + '(' + (m.year || T('annex.nodate')) + ').');
    const t = m.title.trim().replace(/[.\s]+$/, '');
    parts.push(/[?!]$/.test(t) ? t : t + '.');
    const src = m.type === 'CHAP' ? m.bookTitle : m.type === 'THES' ? (m.institution || m.publisher) : (m.journal || m.publisher);
    if (src) {
      let s = src;
      if (m.volume) s += ', ' + m.volume + (m.issue ? '(' + m.issue + ')' : '');
      else if (m.issue) s += ', n° ' + m.issue;
      if (m.firstPage) s += ', ' + m.firstPage + (m.lastPage ? '-' + m.lastPage : '');
      parts.push(s + '.');
    }
    if (m.doi) parts.push('https://doi.org/' + m.doi);
    else if (m.isbn) parts.push('ISBN ' + m.isbn);
    return parts.join(' ');
  }
  function pinFrom(x, num) {
    return x.sources.map((src) => {
      const n = num.get(src.entryId);
      const base = n ? T('annex.pins.from', n, src.platform) : T('annex.pins.fromOut', src.platform, src.equation);
      return base + (src.guessed ? ' ' + T('annex.pins.guessed') : '');
    }).join(' ; ') || '—';
  }
  function pinsPrep(pins, list) {
    const num = new Map(list.map((e, i) => [e.id, i + 1]));
    const sorted = [...(pins || [])].sort((a, b) => (a.meta.authors[0] || a.meta.title).localeCompare(b.meta.authors[0] || b.meta.title, 'fr'));
    return { num, sorted };
  }

  function metaLines(list, project) {
    const lines = [];
    if (project) lines.push([T('annex.project'), project]);
    lines.push([T('annex.exported'), X.fmtDate(new Date().toISOString())]);
    const nai = list.filter((e) => e.ai).length;
    lines.push([T('annex.count'), nai ? T('annex.count.ai', list.length, nai) : String(list.length)]);
    return lines;
  }

  /* Tableau des totaux : [plateforme, recherches finales additionnées, résultats] + ligne Total ; null si aucune recherche finale */
  function totalsTable(list) {
    const t = X.totals(list);
    if (!t.rows.length) return null;
    const num = new Map(list.map((e, i) => [e.id, i + 1]));
    const rows = t.rows.map((r) => [r.label, r.entries.map((e) => T('annex.totals.ref', num.get(e.id), X.fmtDay(e.createdAt))).join(', '), X.fmtRowCount(r)]);
    const total = X.fmtNum(t.total) + (t.approx ? ' (approx.)' : '');
    const notes = [];
    if (t.missing.length) notes.push(T('annex.totals.missing', t.missing.join(', ')));
    if (t.overlap.length) notes.push(T('totals.overlap', t.overlap.join(', ')));
    return { rows, total, notes };
  }

  /* ---------------- Page imprimable ---------------- */

  const esc = (s) =>
    String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* Recherche faite avec un outil IA (Consensus…) */
  function aiRows(e) {
    const ai = e.ai || {};
    const rows = [
      [T('annex.ai.tool'), [`${e.platform} — ${ai.mode || '?'}`]],
      [T('annex.row.date'), [X.fmtDate(e.createdAt)]],
      [T('annex.ai.question'), [e.equation], true],
    ];
    // place inconnue pour les lignes consignées avant la 0.13.0 : on n'affirme rien
    if (ai.position) rows.splice(2, 0, [T('annex.ai.position'), [ai.position > 1 ? T('ai.followup', ai.position) : T('annex.ai.first')]]);
    const f = (e.filters || []).filter((x) => x.label !== 'Mode');
    rows.push([T('annex.row.filters'), f.length ? f.map((x) => X.fmtFilter(x, e.platform)) : [ai.position > 1 && ai.tool !== 'LeapSpace' ? T('ai.filters.followup') : T('filters.none')]]);
    if (ai.rewritten) rows.push([T('annex.ai.rewritten'), [ai.rewritten], true]);
    if (ai.queries && ai.queries.length) rows.push([T('annex.ai.queries'), ai.queries.map(X.aiQuery), true]);
    if (ai.directions && ai.directions.length) rows.push([T('annex.ai.directions'), ai.directions]);
    if (ai.steps && ai.steps.length) rows.push([T('annex.ai.steps'), ai.steps.map((st) => { const [k, n] = st.split('×'); return `${T('ai.step.' + k)}${n > 1 ? ' ×' + n : ''}`; })]);
    rows.push([T('annex.ai.articles'), [X.aiCounts(e)]]);
    if (e.note) rows.push([T('annex.row.note'), [e.note]]);
    rows.push([T('annex.row.url'), [e.url || '—']]);
    return rows;
  }

  // front (facultatif) : { title, html, parts } placé en tête, pour le rapport complet
  function toHTML(entries, project, all, pins, front) {
    const full = prepare(entries);
    const list = full.filter((e) => !e.ai);
    const aiList = full.filter((e) => e.ai);
    const info = X.runs(all || entries);
    if (pins && pins.length) info.pinCounts = globalThis.JRPins.countBySearch(pins);
    const pp = pinsPrep(pins, list);
    const pinsHTML = pp.sorted.length
      ? `<h2>${esc(T('annex.pins.title'))}</h2><p class="note">${esc(T('annex.pins.intro'))}</p><ol class="pins">${pp.sorted.map((x) => `<li>${esc(pinRef(x.meta))}<div class="from">${esc(T('annex.pins.found') + COLON() + ' ' + pinFrom(x, pp.num))}</div></li>`).join('')}</ol>`
      : '';
    const tt = totalsTable(list);
    const totalsHTML = tt
      ? `<h2>${esc(T('annex.totals.title'))}</h2><p class="note">${esc(T('annex.totals.intro'))}</p><table class="totals"><thead><tr><th>${esc(T('annex.col.platformBase'))}</th><th>${esc(T('annex.totals.counted'))}</th><th>${esc(T('annex.col.results'))}</th></tr></thead><tbody>${tt.rows.map((r) => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td class="num">${esc(r[2])}</td></tr>`).join('')}<tr class="tot"><td colspan="2">${esc(T('totals.total'))}</td><td class="num">${esc(tt.total)}</td></tr></tbody></table>${tt.notes.map((n) => `<p class="note">⚠ ${esc(n)}</p>`).join('')}`
      : '';
    const meta = metaLines(full, project).map(([k, v]) => `<div><strong>${esc(k)}${COLON()}</strong> ${esc(v)}</div>`).join('');
    const summary = list
      .map((e, i) => `<tr><td>${i + 1}</td><td class="day">${esc(X.fmtDate(e.createdAt))}</td><td>${esc(X.platformBase(e))}</td><td class="num">${esc(X.fmtCount(e))}</td></tr>`)
      .join('');
    const details = list
      .map((e, i) => {
        const rows = detailRows(e, info)
          .map(([k, vals, code]) => `<tr><th>${esc(k)}</th><td>${vals.map((v) => (code ? `<code>${esc(v)}</code>` : `<div>${esc(v)}</div>`)).join('')}</td></tr>`)
          .join('');
        return `<section><h2>${esc(T('annex.search', i + 1, e.platform))}</h2><table class="detail">${rows}</table></section>`;
      })
      .join('');
    const aiHTML = aiList.length
      ? `<h2>${esc(T('annex.ai.title'))}</h2><p class="note">${esc(T('annex.ai.intro'))}</p>` + X.groupConversations(aiList, false).map(({ group, entries: es }, gi) =>
        `<h3>${esc(T('annex.ai.conv', gi + 1, group.platform, group.title))}</h3>` + es.map((e, j) => {
          const rows = aiRows(e).map(([k, vals, code]) => `<tr><th>${esc(k)}</th><td>${vals.map((v) => (code ? `<code>${esc(v)}</code>` : `<div>${esc(v)}</div>`)).join('')}</td></tr>`).join('');
          return `<section><h4>${esc(T('annex.ai.q', gi + 1, j + 1))}</h4><table class="detail">${rows}</table></section>`;
        }).join('')).join('')
      : '';
    return htmlPage(front ? front.title : T('annex.title'), `<div class="meta">${meta}</div>
${front ? front.html + '\n' : ''}${list.length ? `<h2>${esc(T('annex.summary'))}</h2>
<table><thead><tr><th>#</th><th>${esc(T('annex.col.date'))}</th><th>${esc(T('annex.col.platformBase'))}</th><th>${esc(T('annex.col.results'))}</th></tr></thead><tbody>${summary}</tbody></table>
${totalsHTML}
<h2>${esc(T('annex.details'))}</h2>
${details}` : ''}
${aiHTML}
${pinsHTML}`);
  }

  /* Page imprimable commune aux exports : titre, bandeau d'aide (absent à l'impression) et styles */
  function htmlPage(title, body) {
    return `<!DOCTYPE html>
<html lang="${globalThis.JRI18n.lang}"><head><meta charset="utf-8"><title>${esc(title)}</title>
<style>
  @page { size: letter; margin: 2.5cm; }
  body { font: 11pt/1.4 "Times New Roman", Times, serif; color: #111; max-width: 17cm; margin: 2rem auto; padding: 0 1rem; }
  h1 { font-size: 16pt; margin: 0 0 .6em; }
  h3 { font-size: 11.5pt; margin: 1.4em 0 .4em; break-after: avoid; }
  h4 { font-size: 10.5pt; margin: 1em 0 .3em; break-after: avoid; }
  h2 { font-size: 12.5pt; margin: 1.6em 0 .5em; break-after: avoid; }
  .meta { margin-bottom: .8em; } .note { font-size: 9.5pt; color: #444; margin: .6em 0 1.2em; }
  table { width: 100%; border-collapse: collapse; font-size: 10pt; }
  th, td { border: 1px solid #9a9a9a; padding: 4px 6px; text-align: left; vertical-align: top; }
  thead th, .detail th { background: #ececec; }
  .detail th { width: 28%; font-weight: 600; }
  td.num { text-align: right; white-space: nowrap; }
  code { font: 9.5pt/1.35 Consolas, "Courier New", monospace; white-space: pre-wrap; word-break: break-word; }
  td div + div { margin-top: 2px; }
  td { overflow-wrap: anywhere; }
  td.num { overflow-wrap: normal; }
  td.day { white-space: nowrap; }
  .totals th:first-child { width: 50%; }
  section { break-inside: avoid; }
  tr.tot td { font-weight: 700; background: #f4f4f4; }
  ol.pins { padding-left: 1.6em; font-size: 10.5pt; } ol.pins li { margin: 0 0 .7em; break-inside: avoid; overflow-wrap: anywhere; }
  ol.pins .from { font-size: 9.5pt; color: #444; margin-top: 2px; }
  .tip { font: 13px system-ui, sans-serif; background: #fff6d6; border: 1px solid #e3c766; padding: 8px 12px; border-radius: 6px; margin-bottom: 1.5rem; }
  /* marges de page nulles : le navigateur n'imprime ni adresse ni en-têtes ; les marges sont recréées
     sur chaque page par le remplissage du corps, répété à chaque saut de page */
  @page { size: A4; margin: 0; }
  @media print {
    .tip { display: none; }
    body { margin: 0; padding: 2cm 2.2cm; max-width: none; box-decoration-break: clone; -webkit-box-decoration-break: clone; }
  }
</style></head><body>
<div class="tip">${T('annex.tip')}</div>
<h1>${esc(title)}</h1>
${body}
</body></html>`;
  }

  /* ---------------- Document Word ---------------- */

  // caractères interdits en XML (contrôles, U+FFFE, U+FFFF, demi-caractères isolés) : un seul suffirait
  // pour que Word refuse d'ouvrir l'annexe
  const xesc = (s) =>
    String(s == null ? '' : s)
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, '')
      .replace(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g, '')
      .replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function run(text, opts = {}) {
    let rpr = '';
    if (opts.bold) rpr += '<w:b/>';
    if (opts.code) rpr += '<w:rFonts w:ascii="Consolas" w:hAnsi="Consolas" w:cs="Consolas"/><w:sz w:val="19"/>';
    else if (opts.size) rpr += `<w:sz w:val="${opts.size}"/>`;
    if (opts.color) rpr += `<w:color w:val="${opts.color}"/>`;
    return `<w:r>${rpr ? `<w:rPr>${rpr}</w:rPr>` : ''}<w:t xml:space="preserve">${xesc(text)}</w:t></w:r>`;
  }

  function para(runs, opts = {}) {
    let ppr = '';
    if (opts.style) ppr += `<w:pStyle w:val="${opts.style}"/>`;
    if (opts.keepNext) ppr += '<w:keepNext/>';
    if (opts.before != null || opts.after != null) {
      ppr += `<w:spacing w:before="${opts.before || 0}" w:after="${opts.after || 0}"/>`;
    }
    if (opts.align) ppr += `<w:jc w:val="${opts.align}"/>`;
    return `<w:p><w:pPr>${ppr}</w:pPr>${runs}</w:p>`;
  }

  function cell(width, paragraphs, opts = {}) {
    const shade = opts.shade ? '<w:shd w:val="clear" w:color="auto" w:fill="ECECEC"/>' : '';
    return `<w:tc><w:tcPr><w:tcW w:w="${width}" w:type="dxa"/>${shade}</w:tcPr>${paragraphs}</w:tc>`;
  }

  function table(widths, rows, opts = {}) {
    const total = widths.reduce((a, b) => a + b, 0);
    const border = (n) => `<w:${n} w:val="single" w:sz="4" w:space="0" w:color="9A9A9A"/>`;
    const tblPr =
      `<w:tblPr><w:tblW w:w="${total}" w:type="dxa"/>` +
      `<w:tblBorders>${['top', 'left', 'bottom', 'right', 'insideH', 'insideV'].map(border).join('')}</w:tblBorders>` +
      '<w:tblLayout w:type="fixed"/>' +
      '<w:tblCellMar><w:top w:w="40" w:type="dxa"/><w:left w:w="90" w:type="dxa"/><w:bottom w:w="40" w:type="dxa"/><w:right w:w="90" w:type="dxa"/></w:tblCellMar>' +
      '</w:tblPr>';
    const grid = `<w:tblGrid>${widths.map((w) => `<w:gridCol w:w="${w}"/>`).join('')}</w:tblGrid>`;
    const body = rows
      .map((r, ri) => {
        const header = opts.headerRow && ri === 0;
        const trPr = `<w:trPr><w:cantSplit/>${header ? '<w:tblHeader/>' : ''}</w:trPr>`;
        return `<w:tr>${trPr}${r.map((c, ci) => cell(widths[ci], c, { shade: header || (opts.shadeFirstCol && ci === 0) })).join('')}</w:tr>`;
      })
      .join('');
    return `<w:tbl>${tblPr}${grid}${body}</w:tbl>`;
  }

  const cellText = (text, o = {}, keep = false) => para(run(text, { size: 20, ...o }), { after: 0, keepNext: keep });

  function documentXML(full, project, info, pins, front) {
    const list = full.filter((e) => !e.ai);
    const aiList = full.filter((e) => e.ai);
    const parts = [];
    parts.push(para(run(front ? front.title : T('annex.title')), { style: 'Title' }));
    metaLines(full, project).forEach(([k, v]) => parts.push(para(run(k + COLON() + ' ', { bold: true }) + run(v), { after: 40 })));
    if (front) parts.push(...front.parts);

    if (list.length) {
    parts.push(para(run(T('annex.summary')), { style: 'Heading1' }));
    const sw = [600, 2000, 4860, 1900];
    const head = ['#', T('annex.col.date'), T('annex.col.platformBase'), T('annex.col.results')].map((h) => cellText(h, { bold: true }));
    const srows = list.map((e, i) => [
      cellText(String(i + 1)),
      cellText(X.fmtDate(e.createdAt)),
      cellText(X.platformBase(e)),
      para(run(X.fmtCount(e), { size: 20 }), { align: 'right' }),
    ]);
    parts.push(table(sw, [head, ...srows], { headerRow: true }));

    const tt = totalsTable(list);
    if (tt) {
      parts.push(para(run(T('annex.totals.title')), { style: 'Heading1' }));
      parts.push(para(run(T('annex.totals.intro'), { size: 19, color: '444444' }), { after: 120, keepNext: true }));
      const tw = [3400, 3360, 2600];
      const th = [T('annex.col.platformBase'), T('annex.totals.counted'), T('annex.col.results')].map((h) => cellText(h, { bold: true }));
      const trs = tt.rows.map((r) => [cellText(r[0]), cellText(r[1]), para(run(r[2], { size: 20 }), { align: 'right' })]);
      trs.push([cellText(T('totals.total'), { bold: true }), cellText(''), para(run(tt.total, { size: 20, bold: true }), { align: 'right' })]);
      parts.push(table(tw, [th, ...trs], { headerRow: true }));
      tt.notes.forEach((n) => parts.push(para(run('⚠ ' + n, { size: 19, color: '444444' }), { before: 80 })));
    }

    parts.push(para(run(T('annex.details')), { style: 'Heading1' }));
    list.forEach((e, i) => {
      parts.push(para(run(T('annex.search', i + 1, e.platform)), { style: 'Heading2' }));
      const dr = detailRows(e, info);
      const rows = dr.map(([k, vals, code], ri) => {
        const keep = ri < dr.length - 1; // garde l'encadré sur une même page
        return [
          cellText(k, { bold: true }, keep),
          vals.map((v) => para(run(v, code ? { code: true } : { size: 20 }), { after: vals.length > 1 ? 20 : 0, keepNext: keep })).join(''),
        ];
      });
      parts.push(table([2400, 6960], rows, { shadeFirstCol: true }));
    });
    }

    if (aiList.length) {
      parts.push(para(run(T('annex.ai.title')), { style: 'Heading1' }));
      parts.push(para(run(T('annex.ai.intro'), { size: 19, color: '444444' }), { after: 120, keepNext: true }));
      X.groupConversations(aiList, false).forEach(({ group, entries: es }, gi) => {
       parts.push(para(run(T('annex.ai.conv', gi + 1, group.platform, group.title)), { style: 'Heading2' }));
       es.forEach((e, j) => {
        parts.push(para(run(T('annex.ai.q', gi + 1, j + 1), { bold: true }), { before: 120, after: 60, keepNext: true }));
        const dr = aiRows(e);
        const rows = dr.map(([k, vals, code], ri) => {
          const keep = ri < dr.length - 1;
          return [
            cellText(k, { bold: true }, keep),
            vals.map((v) => para(run(v, code ? { code: true } : { size: 20 }), { after: vals.length > 1 ? 20 : 0, keepNext: keep })).join(''),
          ];
        });
        parts.push(table([2400, 6960], rows, { shadeFirstCol: true }));
       });
      });
    }
    const pp = pinsPrep(pins, list);
    if (pp.sorted.length) {
      parts.push(para(run(T('annex.pins.title')), { style: 'Heading1' }));
      parts.push(para(run(T('annex.pins.intro'), { size: 19, color: '444444' }), { after: 120, keepNext: true }));
      pp.sorted.forEach((x, i) => {
        parts.push(para(run(`${i + 1}. `, { bold: true }) + run(pinRef(x.meta)), { after: 20, keepNext: true }));
        parts.push(para(run(T('annex.pins.found') + COLON() + ' ' + pinFrom(x, pp.num), { size: 19, color: '444444' }), { after: 120 }));
      });
    }
    parts.push(para('', {}));
    return wrapDocument(parts);
  }

  function wrapDocument(parts) {
    const sect =
      '<w:sectPr><w:pgSz w:w="12240" w:h="15840"/>' +
      '<w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr>';
    return (
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" ' +
      'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
      `<w:body>${parts.join('')}${sect}</w:body></w:document>`
    );
  }

  const STYLES = () =>
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">' +
    '<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:eastAsia="Times New Roman" w:cs="Times New Roman"/>' +
    '<w:sz w:val="22"/><w:szCs w:val="22"/><w:lang w:val="' + LANG() + '"/></w:rPr></w:rPrDefault>' +
    '<w:pPrDefault><w:pPr><w:spacing w:after="0" w:line="264" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>' +
    '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>' +
    '<w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/>' +
    '<w:pPr><w:keepNext/><w:spacing w:before="0" w:after="200"/></w:pPr><w:rPr><w:b/><w:sz w:val="32"/><w:szCs w:val="32"/></w:rPr></w:style>' +
    '<w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/>' +
    '<w:pPr><w:keepNext/><w:spacing w:before="360" w:after="120"/><w:outlineLvl w:val="0"/></w:pPr><w:rPr><w:b/><w:sz w:val="28"/><w:szCs w:val="28"/></w:rPr></w:style>' +
    '<w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/>' +
    '<w:pPr><w:keepNext/><w:spacing w:before="280" w:after="100"/><w:outlineLvl w:val="1"/></w:pPr><w:rPr><w:b/><w:sz w:val="24"/><w:szCs w:val="24"/></w:rPr></w:style>' +
    '</w:styles>';

  const CONTENT_TYPES =
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
    '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
    '<Default Extension="xml" ContentType="application/xml"/>' +
    '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>' +
    '<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>' +
    '<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>' +
    '</Types>';

  const ROOT_RELS =
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>' +
    '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>' +
    '</Relationships>';

  const DOC_RELS =
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>' +
    '</Relationships>';

  function coreXML(title) {
    const now = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
    return (
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" ' +
      'xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" ' +
      'xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">' +
      `<dc:title>${xesc(title)}</dc:title><dc:creator>Helike</dc:creator>` +
      `<dcterms:created xsi:type="dcterms:W3CDTF">${now}</dcterms:created>` +
      `<dcterms:modified xsi:type="dcterms:W3CDTF">${now}</dcterms:modified>` +
      '</cp:coreProperties>'
    );
  }

  /* ZIP « stocké » (sans compression) : suffisant et lu par Word, LibreOffice et Google Docs */
  const CRC_TABLE = (() => {
    const t = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      t[n] = c >>> 0;
    }
    return t;
  })();

  function crc32(bytes) {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }

  function zip(files) {
    const enc = new TextEncoder();
    const chunks = [];
    const central = [];
    let offset = 0;
    const d = new Date();
    const dosTime = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1);
    const dosDate = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
    files.forEach(({ name, data }) => {
      const nameB = enc.encode(name);
      const dataB = typeof data === 'string' ? enc.encode(data) : data;
      const crc = crc32(dataB);
      const local = new DataView(new ArrayBuffer(30));
      local.setUint32(0, 0x04034b50, true);
      local.setUint16(4, 20, true);
      local.setUint16(6, 0x0800, true); // noms en UTF-8
      local.setUint16(8, 0, true);
      local.setUint16(10, dosTime, true);
      local.setUint16(12, dosDate, true);
      local.setUint32(14, crc, true);
      local.setUint32(18, dataB.length, true);
      local.setUint32(22, dataB.length, true);
      local.setUint16(26, nameB.length, true);
      local.setUint16(28, 0, true);
      chunks.push(new Uint8Array(local.buffer), nameB, dataB);
      const cen = new DataView(new ArrayBuffer(46));
      cen.setUint32(0, 0x02014b50, true);
      cen.setUint16(4, 20, true);
      cen.setUint16(6, 20, true);
      cen.setUint16(8, 0x0800, true);
      cen.setUint16(10, 0, true);
      cen.setUint16(12, dosTime, true);
      cen.setUint16(14, dosDate, true);
      cen.setUint32(16, crc, true);
      cen.setUint32(20, dataB.length, true);
      cen.setUint32(24, dataB.length, true);
      cen.setUint16(28, nameB.length, true);
      cen.setUint32(42, offset, true);
      central.push(new Uint8Array(cen.buffer), nameB);
      offset += 30 + nameB.length + dataB.length;
    });
    const cenSize = central.reduce((a, b) => a + b.length, 0);
    const end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true);
    end.setUint16(8, files.length, true);
    end.setUint16(10, files.length, true);
    end.setUint32(12, cenSize, true);
    end.setUint32(16, offset, true);
    const all = [...chunks, ...central, new Uint8Array(end.buffer)];
    const out = new Uint8Array(all.reduce((a, b) => a + b.length, 0));
    let p = 0;
    all.forEach((b) => {
      out.set(b, p);
      p += b.length;
    });
    return out;
  }

  function toDocx(entries, project, all, pins, front) {
    const list = prepare(entries);
    const info = X.runs(all || entries);
    if (pins && pins.length) info.pinCounts = globalThis.JRPins.countBySearch(pins);
    return pack(front ? front.title : T('annex.title'), documentXML(list, project, info, pins, front));
  }

  function pack(title, documentData) {
    return zip([
      { name: '[Content_Types].xml', data: CONTENT_TYPES },
      { name: '_rels/.rels', data: ROOT_RELS },
      { name: 'docProps/core.xml', data: coreXML(title) },
      { name: 'word/document.xml', data: documentData },
      { name: 'word/_rels/document.xml.rels', data: DOC_RELS },
      { name: 'word/styles.xml', data: STYLES() },
    ]);
  }

  /* ---------------- Aperçu : l'essentiel d'un projet, pour une rencontre de direction ---------------- */

  const MAX_PINS = 10; // les plus récents

  function overview(entries, project, pins) {
    const full = prepare(entries);
    const list = full.filter((e) => !e.ai);
    const aiList = full.filter((e) => e.ai);
    const allPins = [...(pins || [])].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    const byBase = new Map();
    list.forEach((e) => {
      const k = X.platformBase(e);
      if (!byBase.has(k)) byBase.set(k, []);
      byBase.get(k).push(e);
    });
    // textes épinglés depuis ces recherches (comme dans l'annexe : sans les rattachements devinés)
    const pinnedFrom = (es) => {
      const ids = new Set(es.map((e) => e.id));
      return allPins.filter((x) => x.sources.some((s) => !s.guessed && ids.has(s.entryId))).length;
    };
    const t = X.totals(list);
    const total = X.fmtNum(t.total) + (t.approx ? ' (approx.)' : '');

    const meta = [];
    if (project) meta.push([T('annex.project'), project]);
    if (full.length) {
      const from = X.fmtDay(full[0].createdAt), to = X.fmtDay(full[full.length - 1].createdAt);
      meta.push([T('over.period'), from === to ? from : T('over.period.range', from, to)]);
    }
    const sum = [];
    if (list.length) sum.push(T('over.sum.searches', list.length, byBase.size));
    if (t.rows.length) sum.push(T('over.sum.results', total));
    if (allPins.length) sum.push(T('over.sum.pins', allPins.length));
    if (sum.length) meta.push([T('over.sum'), sum.join(', ')]);
    if (aiList.length) {
      const n = new Map();
      aiList.forEach((e) => n.set(e.platform, (n.get(e.platform) || 0) + 1));
      meta.push([T('over.ai'), T('over.ai.list', [...n].map(([pf, k]) => T('over.ai.tool', pf, k)).join(', '))]);
    }

    // une longue équation reprise telle quelle dans plusieurs bases n'est écrite qu'une fois
    const seen = new Map();
    const shortEq = (q, label) => {
      if (q.length <= 60) return q;
      if (seen.has(q) && seen.get(q) !== label) return T('over.sameEq', seen.get(q));
      seen.set(q, label);
      return q;
    };

    const notes = [];
    if (t.rows.length) {
      notes.push(T('over.dups'));
      if (t.missing.length) notes.push('⚠ ' + T('annex.totals.missing', t.missing.join(', ')));
      if (t.overlap.length) notes.push('⚠ ' + T('totals.overlap', t.overlap.join(', ')));
    }
    return {
      meta,
      finals: t.rows.map((r) => ({
        base: r.label,
        searches: r.entries,
        results: r.count,
        equations: [...new Set(r.entries.map((e) => X.displayEq(e.platform, e.equation)))].map((q) => shortEq(q, r.label)),
        count: X.fmtRowCount(r),
        pins: String(pinnedFrom(byBase.get(r.label))),
      })),
      total,
      totalPins: String(pinnedFrom(t.rows.flatMap((r) => byBase.get(r.label)))),
      notes,
      // bases explorées sans recherche finale : seules recherches à venir que le journal permet de déduire
      planned: [...byBase].filter(([, es]) => !es.some((e) => e.final === true)).map(([base, es]) => {
        const last = es[es.length - 1];
        return [base, T('over.planned.item', es.length, X.fmtDay(last.createdAt), last.count == null ? '' : X.fmtCount(last)), last, String(pinnedFrom(es))];
      }),
      pinsTitle: allPins.length > MAX_PINS ? T('over.pins.recent', MAX_PINS, allPins.length) : T('annex.row.pins'),
      pins: allPins.slice(0, MAX_PINS).map((x) => pinRef(x.meta)),
    };
  }
  const overviewHead = () => [T('annex.col.platformBase'), T('over.col.equation'), T('annex.col.results'), T('annex.row.pins')];

  function overviewHTML(entries, project, pins) {
    const o = overview(entries, project, pins);
    const note = (n) => `<p class="note">${esc(n)}</p>`;
    const body = [`<div class="meta">${o.meta.map(([k, v]) => `<div><strong>${esc(k)}${COLON()}</strong> ${esc(v)}</div>`).join('')}</div>`, `<h2>${esc(T('annex.totals.counted'))}</h2>`];
    if (o.finals.length) {
      body.push(`<table><thead><tr>${overviewHead().map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${o.finals.map((r) =>
        `<tr><td>${esc(r.base)}</td><td>${r.equations.map((q) => `<div>${esc(q)}</div>`).join('')}</td><td class="num">${esc(r.count)}</td><td class="num">${esc(r.pins)}</td></tr>`).join('')}` +
        `<tr class="tot"><td colspan="2">${esc(T('totals.total'))}</td><td class="num">${esc(o.total)}</td><td class="num">${esc(o.totalPins)}</td></tr></tbody></table>`, ...o.notes.map(note));
    } else body.push(note(T('over.nofinal')));
    if (o.planned.length) body.push(`<h2>${esc(T('over.planned'))}</h2>`, note(T('over.planned.intro')), ...o.planned.map(([b, d]) => `<div><strong>${esc(b)}${COLON()}</strong> ${esc(d)}</div>`));
    if (o.pins.length) body.push(`<h2>${esc(o.pinsTitle)}</h2>`, `<ol class="pins">${o.pins.map((p) => `<li>${esc(p)}</li>`).join('')}</ol>`);
    return htmlPage(T('over.title'), body.join('\n'));
  }

  /* Les deux tableaux du rapport court en un seul : une ligne par base, finale ou prévue. Équations entières et nombres bruts. */
  function overviewCSV(entries, project, pins) {
    const o = overview(entries, project, pins);
    const eqs = (list) => [...new Set(list.map((e) => X.displayEq(e.platform, e.equation)))].join(' | ');
    const row = (state, base, list, results, n) => [state, base, eqs(list), results, Number(n), X.fmtDay(list[list.length - 1].createdAt)];
    const rows = [
      T('over.csv.head'),
      ...o.finals.map((r) => row(T('over.csv.final'), r.base, r.searches, r.results, r.pins)),
      ...o.planned.map(([base, , last, n]) => row(T('over.csv.planned'), base, [last], last.count, n)),
    ];
    return '\ufeff' + rows.map((r) => r.map(X.csvCell).join(';')).join('\r\n');
  }

  function overviewDocx(entries, project, pins) {
    const o = overview(entries, project, pins);
    const small = (text, opts) => para(run(text, { size: 19, color: '444444' }), opts);
    const right = (text, opts = {}) => para(run(text, { size: 20, ...opts }), { align: 'right' });
    const h1 = (text) => para(run(text), { style: 'Heading1' });
    const parts = [para(run(T('over.title')), { style: 'Title' })];
    o.meta.forEach(([k, v]) => parts.push(para(run(k + COLON() + ' ', { bold: true }) + run(v), { after: 40 })));
    parts.push(h1(T('annex.totals.counted')));
    if (o.finals.length) {
      const rows = o.finals.map((r) => [cellText(r.base), r.equations.map((q) => cellText(q)).join(''), right(r.count), right(r.pins)]);
      rows.push([cellText(T('totals.total'), { bold: true }), cellText(''), right(o.total, { bold: true }), right(o.totalPins, { bold: true })]);
      parts.push(table([2500, 4000, 1360, 1500], [overviewHead().map((h) => cellText(h, { bold: true })), ...rows], { headerRow: true }));
      o.notes.forEach((n) => parts.push(small(n, { before: 80 })));
    } else parts.push(small(T('over.nofinal')));
    if (o.planned.length) {
      parts.push(h1(T('over.planned')), small(T('over.planned.intro'), { after: 80, keepNext: true }));
      o.planned.forEach(([b, d]) => parts.push(para(run(b + COLON() + ' ', { bold: true }) + run(d), { after: 40 })));
    }
    if (o.pins.length) {
      parts.push(h1(o.pinsTitle));
      o.pins.forEach((p, i) => parts.push(para(run(`${i + 1}. `, { bold: true }) + run(p), { after: 80 })));
    }
    return pack(T('over.title'), wrapDocument(parts));
  }

  /* ---------------- Rapport complet : les 16 éléments de PRISMA-S, puis tout le rapport standard ---------------- */

  function fullFront(entries, all, answers) {
    const items = globalThis.JRPrisma.items(entries, all, answers);
    const obstacles = (globalThis.JRPrisma.clean(answers).obstacles || '').split('\n').map((s) => s.trim()).filter(Boolean);
    const head = ['#', T('ps.col.item'), T('ps.col.answer')];
    const TODO = '9A5B00';
    const isTodo = (it, v) => it.todo || (it.n === 9 && v.endsWith(T('ps.todo')));
    return {
      title: T('ps.title'),
      html: `<h2>${esc(T('ps.h'))}</h2><p class="note">${esc(T('ps.source'))}</p>` +
        `<table><thead><tr>${head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${items.map((it) =>
          `<tr><td>${it.n}</td><td><strong>${esc(it.name)}</strong></td><td>${it.values.map((v) => (isTodo(it, v) ? `<div style="color:#${TODO}">${esc(v)}</div>` : `<div>${esc(v)}</div>`)).join('')}</td></tr>`).join('')}</tbody></table>` +
        (obstacles.length ? `<h2>${esc(T('ps.obstacles'))}</h2>${obstacles.map((o) => `<div>${esc(o)}</div>`).join('')}` : ''),
      parts: [
        para(run(T('ps.h')), { style: 'Heading1' }),
        para(run(T('ps.source'), { size: 19, color: '444444' }), { after: 120, keepNext: true }),
        table([500, 2560, 6300], [head.map((h) => cellText(h, { bold: true })), ...items.map((it) => [
          cellText(String(it.n)), cellText(it.name, { bold: true }), it.values.map((v) => cellText(v, isTodo(it, v) ? { color: TODO } : {})).join('')])], { headerRow: true }),
        ...(obstacles.length ? [para(run(T('ps.obstacles')), { style: 'Heading1' }), ...obstacles.map((o) => para(run(o), { after: 40 }))] : []),
      ],
      items, obstacles,
    };
  }
  const fullHTML = (entries, project, all, pins, answers) => toHTML(entries, project, all, pins, fullFront(entries, all, answers));
  const fullDocx = (entries, project, all, pins, answers) => toDocx(entries, project, all, pins, fullFront(entries, all, answers));
  // Une ligne par élément ; les équations y sont écrites en entier, faute de détail plus bas
  function fullCSV(entries, all, answers) {
    const f = fullFront(entries, all, answers);
    const eqs = [...new Set(globalThis.JRPrisma.finals(entries).map((e) => X.platformBase(e) + COLON() + ' ' + X.exactEq(e)))];
    const rows = [['#', T('ps.col.item'), T('ps.col.answer')], ...f.items.map((it) => [it.n, it.name, (it.n === 8 && eqs.length ? eqs : it.values).join('\n')])];
    if (f.obstacles.length) rows.push(['', T('ps.obstacles'), f.obstacles.join('\n')]);
    return '\ufeff' + rows.map((r) => r.map(X.csvCell).join(';')).join('\r\n');
  }

  globalThis.JRAnnex = { parts: { zip, para, run, wrapDocument, CONTENT_TYPES, ROOT_RELS, DOC_RELS, STYLES, coreXML, xesc }, fullHTML, fullDocx, fullCSV, toHTML, toDocx, overviewHTML, overviewDocx, overviewCSV };
})();

/* Helike — textes épinglés : stockage, doublons, provenance et export RIS (Zotero, EndNote…).
   Un texte épinglé = { id, project, createdAt, updatedAt, meta, sources, exportedAt }.
   meta : ce qu'a lu src/biblio.js (titre, auteurs, revue, volume, pages, DOI, ISBN…).
   sources : les recherches qui ont mené au texte ({ entryId, platform, base, equation, at, guessed }). */
(function (root) {
  'use strict';

  const clean = (s) => String(s == null ? '' : s).replace(/\s+/g, ' ').trim();
  const str = (s, max) => clean(s).slice(0, max || 2000);
  const TYPES = ['JOUR', 'BOOK', 'CHAP', 'THES', 'RPRT', 'CPAPER', 'GEN'];
  const META = ['title', 'journal', 'bookTitle', 'date', 'year', 'volume', 'issue', 'firstPage', 'lastPage', 'publisher',
    'institution', 'isbn', 'issn', 'language', 'keywords', 'doi'];

  // Clé de doublon : le DOI s'il existe, sinon le titre simplifié et l'année
  function keyOf(meta) {
    if (meta && meta.doi) return 'doi:' + meta.doi.toLowerCase();
    const t = clean(meta && meta.title).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
    return 't:' + t + '|' + ((meta && meta.year) || '');
  }

  // Ne garde que des champs attendus, de taille raisonnable (lecture d'une page ou d'une sauvegarde)
  function cleanMeta(m) {
    m = m || {};
    const out = {};
    for (const k of META) out[k] = str(m[k], k === 'title' ? 600 : 300);
    out.abstract = str(m.abstract, 6000);
    out.authors = (Array.isArray(m.authors) ? m.authors : []).map((a) => str(a, 200)).filter(Boolean).slice(0, 500);
    out.type = TYPES.includes(m.type) ? m.type : 'GEN';
    out.url = /^https?:\/\//i.test(m.url || '') ? String(m.url).slice(0, 2000) : '';
    return out;
  }

  function normalizePin(p) {
    if (!p || typeof p !== 'object' || typeof p.id !== 'string' || !p.id) return null;
    const meta = cleanMeta(p.meta);
    if (!meta.title) return null;
    const iso = (d) => (typeof d === 'string' && !isNaN(Date.parse(d)) ? d : null);
    return {
      id: p.id.slice(0, 64),
      project: str(p.project, 200),
      createdAt: iso(p.createdAt) || new Date().toISOString(),
      updatedAt: iso(p.updatedAt) || iso(p.createdAt) || new Date().toISOString(),
      exportedAt: iso(p.exportedAt),
      note: typeof p.note === 'string' ? p.note.replace(/\r/g, '').trim().slice(0, 5000) : '',
      meta,
      sources: (Array.isArray(p.sources) ? p.sources : []).map((s) => ({
        entryId: str(s && s.entryId, 64),
        platform: str(s && s.platform, 100),
        base: str(s && s.base, 200),
        equation: str(s && s.equation, 3000),
        at: iso(s && s.at) || '',
        guessed: !!(s && s.guessed),
      })).slice(0, 50),
    };
  }

  async function list(api) {
    const all = await api.storage.local.get(null);
    return Object.keys(all).filter((k) => k.startsWith('pin:')).map((k) => normalizePin(all[k])).filter(Boolean)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  function find(pins, project, meta) {
    const k = keyOf(meta);
    return pins.find((p) => p.project === project && keyOf(p.meta) === k) || null;
  }

  function sourceOf(entry, guessed) {
    if (!entry) return null;
    return { entryId: entry.id, platform: entry.platform || '', base: entry.base || '', equation: entry.equation || '', at: entry.createdAt || '', guessed: !!guessed };
  }

  // Épingler : nouveau texte, ou nouvelle provenance pour un texte déjà épinglé dans ce projet
  async function pin(api, project, meta, source) {
    const pins = await list(api);
    let p = find(pins, project, meta);
    const now = new Date().toISOString();
    if (p) {
      if (source && !p.sources.some((s) => s.entryId === source.entryId)) p.sources.push(source);
      p.updatedAt = now;
    } else {
      p = normalizePin({
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
        project, createdAt: now, updatedAt: now, exportedAt: null, meta, sources: source ? [source] : [],
      });
    }
    await api.storage.local.set({ ['pin:' + p.id]: p });
    return p;
  }

  async function save(api, p) {
    const q = normalizePin(Object.assign({}, p, { updatedAt: new Date().toISOString() }));
    if (q) await api.storage.local.set({ ['pin:' + q.id]: q });
  }

  // « #à-lire » dans la note d'un texte épinglé : étiquette, exportée comme mot-clé
  function tagsOf(note) {
    return [...new Set((String(note || '').match(/#[\p{L}\p{N}_-]+/gu) || []).map((t) => t.slice(1)))];
  }

  async function unpin(api, id) {
    await api.storage.local.remove('pin:' + id);
  }

  // Nombre de textes épinglés depuis chaque recherche
  function countBySearch(pins) {
    const m = new Map();
    for (const p of pins) for (const s of p.sources) if (s.entryId && !s.guessed) m.set(s.entryId, (m.get(s.entryId) || 0) + 1);
    return m;
  }

  // « Tierney », « Tierney et Sumner », « Tierney et al. »
  function shortAuthors(authors, T) {
    const fam = (a) => clean(a).split(',')[0];
    const a = (authors || []).filter(Boolean);
    if (!a.length) return '';
    if (a.length === 1) return fam(a[0]);
    if (a.length === 2) return fam(a[0]) + ' ' + (T ? T('pin.and') : 'et') + ' ' + fam(a[1]);
    return fam(a[0]) + ' et al.';
  }

  /* ---------- Export RIS ----------
     Norme RIS : une étiquette de deux lettres, deux espaces, un tiret, une espace, la valeur ; ER clôt la fiche.
     Zotero range le fichier importé dans une collection qui porte le nom du fichier. */
  function toRIS(pins, provenanceLabel) {
    const lines = [];
    const add = (tag, v) => {
      const s = clean(v);
      if (s) lines.push(tag + '  - ' + s);
    };
    for (const p of pins) {
      const m = p.meta;
      add('TY', m.type || 'GEN');
      add('TI', m.title);
      for (const a of m.authors) add('AU', a);
      add('PY', m.year);
      // date complète seulement si elle est sans ambiguïté (AAAA-MM-JJ) : 06/12/2017 peut être le 6 décembre ou le 12 juin
      const iso = String(m.date || '').match(/^(\d{4})[-/](\d{2})(?:[-/](\d{2}))?/);
      if (iso) add('DA', iso[1] + '/' + iso[2] + '/' + (iso[3] || '') + '/');
      if (m.type === 'CHAP') add('T2', m.bookTitle);
      else add('T2', m.journal);
      add('VL', m.volume);
      add('IS', m.issue);
      add('SP', m.firstPage);
      add('EP', m.lastPage);
      // pour un article, l'« éditeur » lu dans la page est souvent l'abréviation de la revue (PubMed) : on ne l'exporte pas
      if (m.type !== 'JOUR') add('PB', m.type === 'THES' ? (m.institution || m.publisher) : m.publisher);
      add('SN', m.isbn || m.issn);
      add('DO', m.doi);
      add('UR', m.url);
      add('LA', m.language);
      add('AB', m.abstract);
      for (const k of String(m.keywords || '').split(/\s*[;,]\s*/)) add('KW', k);
      for (const k of tagsOf(p.note)) add('KW', k);
      // note de l'utilisateur : une note à part dans Zotero (sans les #étiquettes, devenues mots-clés)
      const own = clean(String(p.note || '').replace(/(^|\s)#[\p{L}\p{N}_-]+/gu, '$1'));
      if (own) add('N1', own);
      // provenance : la recherche qui a mené au texte, gardée en note dans Zotero
      if (provenanceLabel) for (const s of p.sources) add('N1', provenanceLabel(s));
      lines.push('ER  - ', '');
    }
    return lines.join('\r\n');
  }

  root.JRPins = { keyOf, normalizePin, cleanMeta, list, find, sourceOf, pin, unpin, countBySearch, shortAuthors, toRIS, save, tagsOf };
})(typeof globalThis !== 'undefined' ? globalThis : this);

/* Rapport complet (PRISMA-S) : réponses de la personne et contenu des 16 éléments
   (Rethlefsen et al., 2021, https://doi.org/10.1186/s13643-020-01542-z).
   Les réponses sont gardées par projet, dans storage.local, sous « prisma:<projet> ».
   Une réponse absente n'est jamais devinée : elle devient « À préciser » dans le rapport. */
(function (root) {
  'use strict';

  const FIELDS = ['sites', 'refs', 'contacts', 'other', 'limits', 'obstacles', 'prior', 'filter', 'peer', 'dedup'];
  const PREFIX = 'prisma:';
  // plateformes où une même recherche peut porter sur plusieurs bases (ailleurs, « ; » sépare des revues ou des collections)
  const MULTI = ['EBSCOhost', 'ProQuest', 'Ovid', 'Pascal et Francis'];
  const REGISTRIES = ['ClinicalTrials.gov'];

  // Ne garde que les champs attendus, de taille raisonnable (lecture du stockage ou d'une sauvegarde)
  function clean(a) {
    const out = {};
    if (!a || typeof a !== 'object') return out;
    for (const k of FIELDS) {
      const v = typeof a[k] === 'string' ? a[k].replace(/\r/g, '').trim().slice(0, 3000) : '';
      if (v) out[k] = v;
    }
    if (a.filterUsed === true) out.filterUsed = true; // case cochée, même si le filtre n'est pas encore nommé
    return out;
  }
  const keyOf = (project) => PREFIX + (project || '');

  async function load(api, project) {
    const k = keyOf(project);
    return clean((await api.storage.local.get(k))[k]);
  }
  async function save(api, project, answers) {
    const a = clean(answers);
    if (Object.keys(a).length) await api.storage.local.set({ [keyOf(project)]: a });
    else await api.storage.local.remove(keyOf(project));
  }
  const remove = (api, project) => api.storage.local.remove(keyOf(project));

  // Sauvegarde : { projet: réponses }, et l'inverse à la restauration
  async function exportAll(api) {
    const all = await api.storage.local.get(null);
    const out = {};
    Object.keys(all).filter((k) => k.startsWith(PREFIX)).forEach((k) => {
      const a = clean(all[k]);
      if (Object.keys(a).length) out[k.slice(PREFIX.length)] = a;
    });
    return out;
  }
  function importAll(data) {
    const out = {};
    if (!data || typeof data !== 'object' || Array.isArray(data)) return out;
    Object.keys(data).slice(0, 2000).forEach((p) => {
      const a = clean(data[p]);
      if (Object.keys(a).length) out[keyOf(p.slice(0, 200))] = a;
    });
    return out;
  }

  const finals = (entries) => entries.filter((e) => e.final === true && !e.ai).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  const uniq = (l) => [...new Set(l)];

  // Filtres des recherches finales, sans répétition (question 2, posée seulement s'il y en a)
  function limitsOf(entries) {
    const X = root.JRExport;
    return uniq(finals(entries).flatMap((e) => (X.exactFilters(e) || []).map((f) => X.fmtFilter(f, e.platform))));
  }

  /* Les 16 éléments : [{ n, name, values: [texte], todo }] ; todo = la réponse manque.
     entries : recherches du rapport ; all : tout le journal, pour reconnaître les relances. */
  function items(entries, all, answers) {
    const X = root.JRExport, T = root.JRI18n.t, a = clean(answers);
    const fins = finals(entries), info = X.runs(all || entries), t = X.totals(entries), base = X.platformBase;
    const sep = root.JRI18n.lang === 'en' ? ': ' : ' : ';
    const said = (k) => (a[k] ? a[k].split('\n').map((s) => s.trim()).filter(Boolean) : null);
    const auto = (list, none) => (!fins.length ? null : list.length ? list : [none]);
    const latest = (e) => ((info.get(e.id) || {}).last || e);

    const groups = uniq(fins.map(latest)).map((e) => info.get(e.id)).filter((r) => r && r.n > 1);
    const ai = new Map();
    entries.filter((e) => e.ai).forEach((e) => ai.set(e.platform, (ai.get(e.platform) || 0) + 1));
    const other = [...(ai.size ? [T('ps.ai', [...ai].map(([pf, n]) => T('over.ai.tool', pf, n)).join(', '))] : []), ...(said('other') || [])];
    const limited = limitsOf(entries).length > 0;

    const v = {
      1: auto(uniq(fins.map(base))),
      2: auto(uniq(fins.filter((e) => MULTI.includes(e.platform) && / ; /.test(e.base || '')).map((e) => T('ps.multi', e.platform, e.base.split(' ; ').join(', ')))), T('ps.multi.none')),
      3: auto(uniq(fins.filter((e) => REGISTRIES.includes(e.platform)).map((e) => e.platform)), T('ps.reg.none')),
      4: said('sites'),
      5: said('refs'),
      6: said('contacts'),
      7: other.length ? other : null,
      8: fins.length ? [T('ps.eq')] : null,
      9: !fins.length ? null : !limited ? [T('ps.limits.none')]
        : [...uniq(fins.map((e) => base(e) + sep + X.fmtFilters(X.exactFilters(e), e.platform))), T('ps.why') + sep + (a.limits ? a.limits.replace(/\s*\n\s*/g, ' ') : T('ps.todo'))],
      10: said('filter') || (a.filterUsed ? null : [T('ps.filter.none')]),
      11: said('prior'),
      12: auto(groups.map((r) => T('ps.rerun', base(r.last), X.fmtDay(r.last.createdAt)) + (X.fmtDelta(r.first, r.last) ? ` (${X.fmtDelta(r.first, r.last)})` : '')), T('ps.rerun.none')),
      13: auto(uniq(fins.map((e) => base(e) + sep + X.fmtDay(latest(e).createdAt)))),
      14: said('peer'),
      15: fins.length ? [...t.rows.map((r) => r.label + sep + X.fmtRowCount(r)), T('totals.total') + sep + T('ps.total', X.fmtNum(t.total) + (t.approx ? ' (approx.)' : ''))] : null,
      16: said('dedup'),
    };
    const fromFinals = [1, 2, 3, 8, 9, 12, 13, 15];
    return T('ps.names').map((name, i) => {
      const n = i + 1, todo = !v[n];
      return { n, name, values: v[n] || [fromFinals.includes(n) ? T('ps.nofinal') : T('ps.todo')], todo };
    });
  }

  root.JRPrisma = { FIELDS, clean, load, save, remove, exportAll, importAll, limitsOf, finals, items };
})(globalThis);

/* Helike — petits outils d'affichage du journal : éléments, boutons et icônes, construits sans innerHTML. */
(function () {
  'use strict';
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const button = (cls, text, onClick) => {
    const b = el('button', cls, text);
    b.type = 'button';
    if (onClick) b.addEventListener('click', onClick);
    return b;
  };
  /* shapes : [[balise, attributs], …] dans un carré de 24 */
  function svgIcon(shapes) {
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    for (const [tag, attrs] of shapes) {
      const n = document.createElementNS(NS, tag);
      for (const k in attrs) n.setAttribute(k, String(attrs[k]));
      svg.append(n);
    }
    return svg;
  }
  globalThis.JRDom = { el, button, svgIcon };
})();

/* Helike — colonne de gauche du journal : les projets.
   Cliquer sur un projet l'affiche seulement ; le projet actif, où Helike consigne, porte la mention « actif ». */
(function () {
  'use strict';
  const { el, button } = globalThis.JRDom;
  const T = globalThis.JRI18n.t;
  const $ = (id) => document.getElementById(id);
  let last = null; // projet affiché au dernier passage : on ne fait défiler la liste que s'il change

  /* names : projets ; orphans : il y a des éléments sans projet ; shown : projet affiché ('' = sans projet) ; active : projet actif ;
     count(nom) : nombre de recherches ; onShow(nom) */
  function renderProjects({ names, orphans, shown, active, count, onShow }) {
    const nav = $('projNav');
    const focused = nav.contains(document.activeElement) ? document.activeElement.dataset.project : null;
    const item = (name, label) => {
      const b = button('nav' + (name === shown ? ' on' : ''), null, () => onShow(name));
      b.dataset.project = name;
      b.title = label;
      if (name === shown) b.setAttribute('aria-current', 'true');
      b.append(el('span', 'nav-name', label));
      if (name && name === active) b.append(el('span', 'nav-active', T('project.active')));
      b.append(el('span', 'n', String(count(name))));
      return b;
    };
    nav.setAttribute('aria-label', T('projects'));
    nav.replaceChildren(...names.map((n) => item(n, n)), ...(orphans ? [item('', T('project.none'))] : []));
    // la liste est refaite à chaque affichage : le clavier garde sa place
    if (focused != null) { const b = [...nav.children].find((x) => x.dataset.project === focused); if (b) b.focus({ preventScroll: true }); }
    const on = nav.querySelector('.on');
    if (on && last !== shown) on.scrollIntoView({ block: 'nearest' });
    last = shown;
  }

  // « Nouveau projet » ouvre un champ à la place du bouton ; onCreate(nom)
  function bindNewProject(onCreate) {
    const open = (on) => { $('newProj').hidden = on; $('newProjForm').hidden = !on; (on ? $('newProjName') : $('newProj')).focus(); };
    $('newProj').addEventListener('click', () => open(true));
    $('newProjForm').addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const v = $('newProjName').value.trim();
      if (!v) { $('newProjName').focus(); return; }
      await onCreate(v);
      $('newProjName').value = '';
      open(false);
    });
    $('newProjName').addEventListener('keydown', (ev) => { if (ev.key === 'Escape') { ev.stopPropagation(); $('newProjName').value = ''; open(false); } });
  }

  globalThis.JRSidebar = { renderProjects, bindNewProject };
})();

/* Helike — bandeau du journal : total des recherches finales du projet, puis une barre par recherche,
   proportionnelle à ses résultats (avec une largeur minimale, pour que son nom reste lisible). */
(function () {
  'use strict';
  const { el, button } = globalThis.JRDom;
  const X = globalThis.JRExport;
  const I = globalThis.JRI18n;
  const T = I.t;
  const MAX = 5; // au-delà, les plus petites sont réunies

  /* list : recherches du projet affiché ; showOverlap : signaler les équations en double (sinon l'alerte est déjà à l'écran) ;
     onPick(recherche) ; onOthers() */
  function render(box, list, { showOverlap, onPick, onOthers }) {
    const t = X.totals(list);
    const size = (e) => (e.count == null ? -1 : e.count);
    const finals = t.rows.flatMap((r) => r.entries).sort((a, b) => size(b) - size(a));
    box.hidden = !list.length;
    // aucune recherche finale : on explique l'étoile au lieu de cacher le bandeau
    if (!finals.length) { box.replaceChildren(el('div', 'hint', T('totals.hint'))); return; }

    const head = el('div', 'band-total');
    head.append(el('div', 'band-n', (t.approx ? '≈\u00a0' : '') + X.fmtNum(t.total)), el('div', 'band-l', T('totals.in', t.total, finals.length)));
    const bars = el('div', 'bars');
    const num = (e) => (e.count == null ? '—' : X.fmtCount(e));
    const bar = (count, value, label, title, onClick) => {
      const b = button('bar' + (count == null ? ' none' : ''), null, onClick);
      b.title = title;
      b.style.flexGrow = String(count || 0);
      b.append(el('span', 'bar-c'), el('span', 'bar-n', value), el('span', 'bar-l', label));
      bars.append(b);
    };
    const cut = finals.length > MAX ? MAX - 1 : finals.length;
    const colon = I.lang === 'en' ? ': ' : '\u00a0: ';
    finals.slice(0, cut).forEach((e) => bar(e.count, num(e), e.platform,
      X.platformBase(e) + colon + (e.count == null ? T('count.none') : num(e)) + '\n' + e.equation, () => onPick(e)));
    const rest = finals.slice(cut);
    if (rest.length) {
      const known = rest.filter((e) => e.count != null);
      const sum = known.length ? known.reduce((a, e) => a + e.count, 0) : null;
      bar(sum, sum == null ? '—' : X.fmtNum(sum), T('totals.others', rest.length), T('totals.others.title'), onOthers);
    }
    const notes = [];
    if (t.missing.length) notes.push(T('totals.missing', t.missing.join(', ')));
    if (t.overlap.length && showOverlap) notes.push(T('totals.overlap', t.overlap.join(', ')));
    box.replaceChildren(head, bars, ...notes.map((n) => el('p', 'warn', '⚠ ' + n)));
  }

  globalThis.JRBand = { render };
})();

/* Helike — rapport complet (PRISMA-S), en pleine page à la place du journal : questions facultatives au centre,
   enregistrées au fil de la saisie ; état des 16 points et exports à droite. */
(function () {
  'use strict';
  const { el, button } = globalThis.JRDom;
  const S = globalThis.JRPrisma;
  const I = globalThis.JRI18n;
  const T = I.t;
  // points remplis par une réponse ; les autres viennent des recherches finales
  const ASKED = { 4: 'sites', 5: 'refs', 6: 'contacts', 7: 'other', 9: 'limits', 10: 'filter', 11: 'prior', 14: 'peer', 16: 'dedup' };

  /* box : élément à remplir ; answers : réponses déjà gardées ;
     data() : { list, all, scope } = recherches du rapport, tout le journal, portée affichée ;
     onSave(answers) ; onExport(format, answers) ; onClose().
     Rend { update(), close() } : update() quand le journal change, sans toucher aux champs en cours de saisie. */
  function open(box, { answers, data, onSave, onExport, onClose }) {
    const state = Object.assign({}, answers);
    let timer = null, lang, points, had;
    const flush = () => { if (timer) { clearTimeout(timer); timer = null; onSave(state); points(); } };
    const set = (k, v) => { state[k] = v; clearTimeout(timer); timer = setTimeout(flush, 400); };
    const onKey = (ev) => {
      if (ev.key === 'Escape' && !ev.isComposing && !ev.target.closest('.side') && !document.querySelector('.menu:not([hidden])')) close();
    };
    function close() {
      flush();
      document.removeEventListener('keydown', onKey, true);
      document.removeEventListener('visibilitychange', flush);
      box.hidden = true;
      box.replaceChildren();
      onClose();
    }

    const area = (k, label) => {
      const ta = el('textarea');
      ta.id = 'ps-' + k;
      ta.rows = 2;
      ta.maxLength = 3000;
      ta.value = state[k] || '';
      ta.setAttribute('aria-label', label);
      ta.addEventListener('input', () => set(k, ta.value));
      return ta;
    };
    // case à cocher : le champ n'apparaît que si elle est cochée ; décochée, la réponse est retirée
    const option = (k) => {
      const lab = el('label'), check = el('input'), ta = area(k, T('ps.opt.' + k));
      check.type = 'checkbox';
      check.checked = !!state[k] || (k === 'filter' && state.filterUsed === true);
      if (k === 'filter') ta.placeholder = T('ps.x.filter');
      ta.hidden = !check.checked;
      check.addEventListener('change', () => {
        ta.hidden = !check.checked;
        if (k === 'filter') state.filterUsed = check.checked;
        set(k, check.checked ? ta.value : '');
        flush();
        if (check.checked) ta.focus();
      });
      lab.append(check, T('ps.opt.' + k));
      const wrap = el('div', 'opt');
      wrap.append(lab, ta);
      return wrap;
    };

    function build() {
      lang = I.lang;
      had = S.limitsOf(data().list).length > 0;
      const form = el('section', 'ps-form');
      const h = el('h2', null, T('export.sec.full'));
      h.id = 'psTitle';
      const nofinal = el('p', 'nofinal', T('ps.lead.nofinal'));
      const yours = el('p', 'yours');
      let n = 0;
      const question = (title, ex, ...body) => {
        const q = el('section', 'q');
        q.append(el('h3', null, `${++n}. ${title}`), el('p', 'ex', ex), ...body);
        return q;
      };
      form.append(button('ps-back', '‹ ' + T('ps.back'), close), h, el('p', 'lead', T('ps.lead')), nofinal,
        question(T('ps.q.where'), T('ps.x.where'), ...['sites', 'refs', 'contacts', 'other'].map(option)));
      for (const k of ['limits', 'obstacles', 'prior', 'peer', 'dedup']) {
        if (k === 'limits' && !had) continue;
        form.append(question(T('ps.q.' + k), T('ps.x.' + k), ...(k === 'limits' ? [yours] : []), area(k, T('ps.q.' + k)), ...(k === 'prior' ? [option('filter')] : [])));
      }

      const num = el('span', 'band-n'), label = el('span');
      const count = el('div', 'ps-count'), bars = el('div', 'ps-bars'), card = el('div', 'ps-card'), ol = el('ol');
      count.append(num, label);
      bars.setAttribute('aria-hidden', 'true');
      card.append(count, bars);
      const acts = el('div', 'ps-acts');
      for (const [f, name] of [['docx', 'Word'], ['pdf', 'PDF'], ['csv', 'CSV']]) {
        const b = button(f === 'docx' ? 'primary' : null, name, () => { flush(); onExport(f, state); });
        b.id = 'full-' + f;
        acts.append(b);
      }
      const scope = el('p', 'ps-scope');
      const side = el('aside', 'ps-side');
      side.setAttribute('aria-label', T('ps.h'));
      side.append(card, ol, acts, scope);

      points = () => {
        const d = data(), a = S.clean(state), limits = S.limitsOf(d.list);
        nofinal.hidden = S.finals(d.list).length > 0;
        yours.textContent = T('ps.yours', limits.join(lang === 'en' ? '; ' : ' ; '));
        scope.textContent = d.scope;
        ['docx', 'pdf', 'csv'].forEach((f) => { acts.querySelector('#full-' + f).disabled = !d.list.length; });
        const items = S.items(d.list, d.all, state).map((it) => {
          // point 9 : le rapport écrit « À préciser » à la place de la justification absente
          const todo = !!it.todo || (it.n === 9 && limits.length > 0 && !a.limits);
          const said = !!a[ASKED[it.n]] && (it.n !== 9 || limits.length > 0);
          return { n: it.n, name: T('ps.names')[it.n - 1], cls: todo ? 'todo' : said ? 'said' : 'auto' };
        });
        const done = items.filter((it) => it.cls !== 'todo').length;
        num.textContent = String(done);
        label.textContent = T('ps.done', done);
        bars.replaceChildren(...items.map((it) => el('span', it.cls === 'todo' ? null : 'on')));
        ol.replaceChildren(...items.map((it) => {
          const li = el('li', it.cls);
          li.append(el('span', 'ps-n', String(it.n)), el('span', 'ps-name', it.name), el('span', 'ps-st', T('ps.' + it.cls)));
          return li;
        }));
      };
      points();
      box.replaceChildren(form, side);
    }

    build();
    box.setAttribute('aria-labelledby', 'psTitle');
    box.hidden = false;
    // en phase de capture : un menu ouvert se ferme d'abord, le rapport ensuite
    document.addEventListener('keydown', onKey, true);
    document.addEventListener('visibilitychange', flush); // onglet fermé pendant la saisie
    return {
      close,
      // langue changée, ou question sur les filtres à ajouter ou à retirer : la page est refaite, les réponses sont dans state
      update: () => (lang === I.lang && had === S.limitsOf(data().list).length > 0 ? points() : build()),
    };
  }

  globalThis.JRPrismaForm = { open };
})();

/*
 * Repère visuel d'une plateforme : l'icône d'onglet que le site fournit lui-même
 * (copiée en local à la capture), sinon une pastille colorée avec des initiales.
 */
(function () {
  'use strict';

  const BADGES = [
    [/^Sofia/, 'So', '#2f6fb3'],
    [/^ERIC/, 'ER', '#5d7f2a'],
    [/^Google Scholar/, 'GS', '#4a63c9'],
    [/^PubMed/, 'PM', '#2a7f8f'],
    [/^Europe PMC/, 'EPMC', '#1d6f6f'],
    [/^SciELO/, 'SE', '#e1532a'],
    [/^theses/, 'th', '#8e44ad'],
    [/^Papyrus|^Scholaris/, 'Pa', '#a0522d'],
    [/^Érudit/, 'Ér', '#b03a2e'],
    [/^Cairn/, 'Ca', '#1f7a6d'],
    [/^ProQuest/, 'PQ', '#2a6f8f'],
    [/^Consensus/, 'CS', '#6b4f8a'],
    [/^LeapSpace/, 'LS', '#e9711c'],
    [/^APA PsycNet/, 'APA', '#1f5fa8'],
    [/^HAL/, 'HA', '#c0561b'],
    [/^Isidore/, 'Is', '#3b6ea5'],
    [/^EBSCO/, 'EB', '#1d5a9e'],
    [/^Web of Science/, 'WoS', '#5e33bf'],
    [/^Scopus/, 'Sc', '#b5520f'],
    [/^Ovid/, 'Ov', '#0b6e4f'],
    [/^Cochrane/, 'Co', '#962d62'],
    [/^ClinicalTrials/, 'CT', '#205493'],
    [/^OpenEdition/, 'OE', '#c0392b'],
    [/^Persée/, 'Pe', '#8e5b2c'],
    [/^OpenAlex/, 'OA', '#d35400'],
    [/^Semantic Scholar/, 'S2', '#1857b6'],
    [/^The Lens/, 'Le', '#2e7d32'],
    [/^arXiv/, 'aX', '#b31b1b'],
    [/^IEEE/, 'IE', '#00629b'],
    [/^ACM/, 'AC', '#0d5c8c'],
    [/^JSTOR/, 'JS', '#9e2a2b'],
    [/^BVS/, 'BVS', '#2c3e8f'],
    [/^Trip/, 'Tr', '#5a2d6e'],
    [/^PEDro/, 'PD', '#2b7a3d'],
    [/^LiSSa/, 'Li', '#1f3f8f'],
    [/^CABI/, 'CA', '#1e7b34'],
    [/^OTseeker/, 'OT', '#e2711d'],
    [/^speechBITE/, 'SB', '#0b3d63'],
    [/^Pascal et Francis/, 'PF', '#8c6d46'],
    [/^PsychPorta/, 'PP', '#3b2a7a'],
    [/^Publimath/, 'PM', '#1a1aa6'],
    [/^Famili@/, 'Fa', '#c99700'],
    [/^PhilPapers/, 'PP', '#1b4f8a'],
    [/^zbMATH/, 'zb', '#2d2d2d'],
    [/^Bibliothèque et Archives Canada/, 'BAC', '#af3c43'],
    [/^MathSciNet/, 'MR', '#1f5aa6'],
    [/^ETS TestLink/, 'TL', '#0a6e8c'],
    [/^Dimensions/, 'Di', '#1d3f72'],
    [/^Engineering Village/, 'EV', '#e9711c'],
    [/^Overton/, 'Ov', '#e2584d'],
    [/^IPB/, 'IPB', '#1f3a5f'],
    [/^Sage Research Methods/, 'SR', '#2f7d4f'],
    [/^Brepolis/, 'Bp', '#3f6b2a'],
    [/^Klapp/, 'Kl', '#8b1a1a'],
    [/^BDSL/, 'BD', '#1d4f91'],
    [/^BLLDB/, 'BL', '#1d6f91'],
    [/^Primo/, 'Pr', '#4a4a8a'],
    [/^Asta$/, 'As', '#1f8a70'],
    [/^Narrative Sources/, 'NS', '#9b1d3a'],
    [/^Arctic Health/, 'AH', '#2a6f97'],
    [/^Références SST/, 'SST', '#b3122e'],
    [/^Pythia/, 'Py', '#8a5a1f'],
    [/^PEN$/, 'PN', '#1f7a5a'],
    [/^(RIBA|SirsiDynix)/, 'RB', '#5b2a86'],
    [/^(Omeka S|Bibliographie d’histoire du droit)/, 'HD', '#6b2e4a'],
    [/^(Syracuse|Centre IST)/, 'IST', '#2e7d32'],
    [/^CIRRELT/, 'CR', '#a3302b'],
    [/^(CIAO|Blacklight)/, 'CI', '#2b4f7a'],
    [/^CumInCAD/, 'CC', '#3a6b8a'],
    [/^OpenBibArt/, 'OB', '#8a5a2e'],
    [/^HAPI/, 'HA', '#b5462a'],
    [/^ROSA P/, 'RP', '#1f4e79'],
    [/^I-Portal/, 'IP', '#2e6b5a'],
    [/^Regesta Imperii/, 'RI', '#7a3b2e'],
    [/^OJS/, 'OJ', '#5a6b2e'],
    [/^NUMDAM/, 'Nd', '#6b4a8a'],
    [/^Biodiversity Heritage/, 'BH', '#4f7a3a'],
    [/^SciX/, 'Sx', '#1b3a6b'],
    [/^Wiley/, 'Wi', '#1f5c99'],
    [/^Project Euclid/, 'PE', '#3d6b4f'],
    [/^NBER/, 'NB', '#2b4c7e'],
    [/^CrimRxiv/, 'Cx', '#7a2e3b'],
    [/^Redalyc/, 'Rd', '#b5472d'],
    [/^OSF Preprints/, 'OS', '#214762'],
    [/^IDEAS/, 'RE', '#2d4e8b'],
    [/^Emerald/, 'Em', '#00755e'],
    [/^BioOne/, 'B1', '#2f6b3a'],
    [/^Annual Reviews/, 'AR', '#00467f'],
    [/^Project MUSE/, 'PM', '#1a3a6b'],
    [/^Taylor/, 'TF', '#13294b'],
    [/^(bioRxiv|medRxiv)/, 'bR', '#b31b1b'],
    [/^PLOS/, 'PL', '#b7006e'],
    [/^Brill/, 'Br', '#1b3d6d'],
    [/^Undermind/, 'Un', '#4b3ca7'],
    [/^(Archipel|Cognitio|Constellation|R-Libre|Sémaphore|Depositum|EPrints)/, 'EP', '#7a5c2e'],
  ];

  function dot(platform) {
    const hit = BADGES.find(([re]) => re.test(platform || ''));
    const span = document.createElement('span');
    span.className = 'pf-dot';
    span.textContent = hit ? hit[1] : (platform || '?').slice(0, 2);
    span.style.background = hit ? hit[2] : '#6b6b70';
    span.title = platform || '';
    span.setAttribute('aria-hidden', 'true');
    return span;
  }

  // moyenne de luminosité des pixels visibles de l'icône (copie locale, data:image : lisible sans requête)
  function isDark(img) {
    try {
      const c = document.createElement('canvas');
      c.width = c.height = 16;
      const g = c.getContext('2d');
      g.drawImage(img, 0, 0, 16, 16);
      const d = g.getImageData(0, 0, 16, 16).data;
      let sum = 0, n = 0;
      for (let i = 0; i < d.length; i += 4) {
        if (d[i + 3] < 128) continue;
        sum += (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255;
        n++;
      }
      return n > 0 && sum / n < 0.35;
    } catch (e) { return false; }
  }

  function platformBadge(platform, icon) {
    // Seules les icônes copiées en local (data:image/…) sont affichées : aucune requête vers les sites
    if (!icon || !/^data:image\//.test(icon)) return dot(platform);
    const img = document.createElement('img');
    img.className = 'pf-ico';
    img.alt = '';
    img.referrerPolicy = 'no-referrer';
    img.src = icon;
    img.addEventListener('error', () => img.replaceWith(dot(platform)), { once: true });
    // icône foncée (ex. PubMed) : repérée une fois chargée, pour lui donner un fond clair en thème sombre seulement
    img.addEventListener('load', () => { if (isDark(img)) img.classList.add('pf-dark'); }, { once: true });
    return img;
  }

  globalThis.JRBadges = { platformBadge };
})();

/* Helike — affichage d'une équation : les opérateurs booléens en capitales (AND, OR, NOT, ET, OU, SAUF)
   sont mis en évidence, sauf entre guillemets. Le texte lui-même n'est jamais modifié. */
(function () {
  'use strict';
  const RE = /"[^"]*"|«[^»]*»|“[^”]*”|(?<![\p{L}\p{N}_])(?:AND|OR|NOT|ET|OU|SAUF)(?![\p{L}\p{N}_])/gu;

  // from, to : ne rendre qu'une partie de l'équation, en tenant compte des guillemets ouverts avant
  function eqNodes(text, from = 0, to = text.length) {
    const out = [];
    // très longue : sans crénage, sinon un mot de plusieurs milliers de lettres prend des secondes à mettre en page
    const long = text.length > 5000;
    const push = (a, b, op) => {
      a = Math.max(a, from); b = Math.min(b, to);
      if (a >= b) return;
      if (!op && !long) { out.push(document.createTextNode(text.slice(a, b))); return; }
      const s = document.createElement('span');
      if (op) s.className = 'op';
      if (long) s.style.fontKerning = 'none';
      s.textContent = text.slice(a, b);
      out.push(s);
    };
    let at = 0;
    // plus longue que ce que Helike relève (sauvegarde modifiée) : texte simple, la recherche des opérateurs figerait la page
    if (text.length > 20000) { push(0, text.length, false); return out; }
    for (const m of text.matchAll(RE)) {
      if (!/^\p{L}/u.test(m[0])) continue; // expression entre guillemets
      push(at, m.index, false);
      push(m.index, m.index + m[0].length, true);
      at = m.index + m[0].length;
    }
    push(at, text.length, false);
    return out;
  }

  globalThis.JREquation = { eqNodes };
})();

/* Projet fictif : les équations sont plausibles, les nombres de résultats sont inventés.
   Les dates sont calculées à partir d'aujourd'hui pour que l'exemple reste vivant. */
globalThis.HelikeDemo = () => {
  const P = 'Sommeil et réussite scolaire';
  const at = (ago, h, m) => { const d = new Date(); d.setDate(d.getDate() - ago); d.setHours(h, m, 0, 0); return d.toISOString(); };
  const q = encodeURIComponent;
  const URLS = {
    'Érudit': (e) => 'https://www.erudit.org/fr/recherche/?basic_search=' + q(e),
    'ERIC.ed.gov (IES)': (e) => 'https://eric.ed.gov/?q=' + q(e),
    PubMed: (e) => 'https://pubmed.ncbi.nlm.nih.gov/?term=' + q(e),
    'Cairn.info': (e) => 'https://shs.cairn.info/resultats_recherche?searchTerm=' + q(e),
    'theses.fr': (e) => 'https://theses.fr/resultats?q=' + q(e),
  };
  const e = (id, t, platform, equation, count, o = {}) => ({
    id, project: P, platform, base: o.base || platform, equation, count, countRaw: '', createdAt: t, updatedAt: t,
    filters: (o.f || []).map(([label, value]) => ({ label, value })), final: !!o.final, note: o.note || '',
    url: URLS[platform] ? URLS[platform](equation) : '', icon: '', ...(o.ai ? { ai: o.ai } : {}),
  });
  const E = [
    e('e1', at(197, 13, 40), 'Érudit', 'sommeil', 1312),
    e('e2', at(197, 13, 52), 'Érudit', 'sommeil AND (réussite OR rendement)', 164, { final: true, f: [['Type', 'Articles']] }),
    e('e3', at(197, 14, 20), 'Cairn.info', 'sommeil adolescents', 873),
    e('e4', at(88, 9, 15), 'ERIC.ed.gov (IES)', 'sleep', 5120),
    e('e5', at(88, 9, 31), 'ERIC.ed.gov (IES)', 'sleep AND "academic achievement"', 612),
    e('e6', at(88, 10, 2), 'PubMed', 'sleep AND school', 9874, { note: 'Beaucoup trop large.' }),
    e('e7', at(61, 14, 5), 'PubMed', 'sleep AND ("academic performance" OR "school performance")', 1187),
    e('e8', at(61, 14, 26), 'PubMed', '("sleep duration" OR "sleep quality") AND ("academic performance" OR "school performance") AND adolescen*', 402),
    e('e9', at(61, 15, 10), 'Consensus', 'Does sleep duration affect academic achievement in teenagers?', null, { base: 'Outil IA', ai: { tool: 'Consensus', included: 20, eligible: 50, retrieved: 1012, position: 1, queries: [] } }),
    e('e10', at(33, 10, 12), 'ERIC.ed.gov (IES)', 'sleep AND "academic achievement" AND (adolescents OR "secondary school")', 208, { final: true, f: [['Peer reviewed', 'oui']] }),
    e('e11', at(33, 10, 45), 'ProQuest', 'sleep AND adolescen*', 14964, { base: 'Toutes les bases de données (45)', f: [['Limiter à', 'Texte intégral']], note: 'À resserrer.' }),
    e('e12', at(12, 13, 30), 'PubMed', '("sleep duration" OR "sleep quality") AND ("academic performance" OR "school performance") AND adolescen*', 129, { final: true, f: [['Dates de publication', '10 ans'], ['Type de document', 'Revue']] }),
    e('e13', at(12, 14, 8), 'ProQuest', 'ti(sleep) AND ab("academic performance") AND adolescen*', 731, { base: 'ERIC ; APA PsycInfo' }),
    e('e14', at(4, 15, 10), 'Cairn.info', 'sommeil AND adolescents AND école', 140, { final: true, f: [['Discipline', 'Sciences de l’éducation']] }),
    e('e15', at(4, 15, 32), 'theses.fr', 'sommeil AND adolescents', 155, { f: [['Statut', 'Soutenues']] }),
  ];
  const by = (id) => E.find((x) => x.id === id);
  const pin = (id, src, t, exp, title, authors, year, journal) => ({
    id, project: P, createdAt: t, updatedAt: t, exportedAt: exp, note: '', meta: { type: 'JOUR', title, authors, year, journal },
    sources: src.map((s) => ({ entryId: s, platform: by(s).platform, base: by(s).base, equation: by(s).equation, at: by(s).createdAt })),
  });
  const X = at(60, 9, 0);
  const pins = [
    pin('p1', ['e7', 'e10'], at(61, 14, 12), X, 'The influence of sleep quality, sleep duration and sleepiness on school performance in children and adolescents: A meta-analytic review', ['Dewald, J. F.', 'Meijer, A. M.', 'Oort, F. J.'], '2010', 'Sleep Medicine Reviews'),
    pin('p2', ['e7'], at(61, 14, 18), X, 'Sleep loss, learning capacity and academic performance', ['Curcio, G.', 'Ferrara, M.', 'De Gennaro, L.'], '2006', 'Sleep Medicine Reviews'),
    pin('p3', ['e8', 'e12'], at(61, 14, 40), X, 'Sleep and academic performance in later adolescence: results from a large population-based study', ['Hysing, M.', 'Harvey, A. G.'], '2016', 'Journal of Sleep Research'),
    pin('p4', ['e10', 'e12'], at(33, 10, 20), null, 'Sleep schedules and daytime functioning in adolescents', ['Wolfson, A. R.', 'Carskadon, M. A.'], '1998', 'Child Development'),
    pin('p5', ['e12'], at(12, 13, 41), null, 'Functional consequences of inadequate sleep in adolescents: A systematic review', ['Shochat, T.', 'Cohen-Zion, M.', 'Tzischinsky, O.'], '2014', 'Sleep Medicine Reviews'),
    pin('p6', ['e12'], at(12, 13, 50), null, 'Sleep, circadian rhythms, and delayed phase in adolescence', ['Crowley, S. J.', 'Acebo, C.', 'Carskadon, M. A.'], '2007', 'Sleep Medicine'),
    pin('p7', ['e6'], at(88, 10, 9), X, 'Sleep in adolescents: The perfect storm', ['Carskadon, M. A.'], '2011', 'Pediatric Clinics of North America'),
    pin('p8', ['e9'], at(61, 15, 16), X, 'Insufficient sleep in adolescents and young adults: An update on causes and consequences', ['Owens, J.'], '2014', 'Pediatrics'),
    pin('p9', ['e10'], at(33, 10, 28), null, 'Changing times: Findings from the first longitudinal study of later high school start times', ['Wahlstrom, K.'], '2002', 'NASSP Bulletin'),
    pin('p10', ['e10'], at(33, 10, 33), null, 'Sleepless in Chicago: Tracking the effects of adolescent sleep loss during the middle school years', ['Fredriksen, K.', 'Rhodes, J.', 'Reddy, R.', 'Way, N.'], '2004', 'Child Development'),
  ];
  return {
    data: { entries: E, pins }, project: P,
    plan: ['Érudit', 'Cairn.info', 'ERIC.ed.gov (IES)', 'PubMed', 'ProQuest', 'APA PsycNet', 'Web of Science', 'theses.fr'],
    goal: 20,
    flux: { dup: 187, screen: 424, lost: 2, why: [{ t: 'Autre population', n: 9 }, { t: 'Autre sujet', n: 7 }, { t: 'Pas de données sur la réussite scolaire', n: 4 }] },
    guide: {
      q: 'Quel est le lien entre le sommeil et la réussite scolaire ?',
      qs: [{ q: 'Quel est le lien entre le sommeil et la réussite scolaire chez les adolescents ?', at: at(61, 15, 20), why: 'Les études sur les adolescents sont les plus nombreuses.' }], bases: ['pubmed', 'eric', 'psy', 'scopus', 'wos'], own: {},
      concepts: [
        { name: 'Sommeil', terms: 'sleep quality, sleep duration, sleep depriv*, insomnia', mesh: 'Sleep', eric: 'Sleep', apa: 'Sleep' },
        { name: 'Réussite scolaire', terms: 'academic achievement, academic performance, school performance', mesh: 'Academic Performance', eric: 'Academic Achievement', apa: 'Academic Achievement' },
        { name: 'Adolescents', terms: 'adolescent, adolescents, adolescence, teenager*, high school students', mesh: 'Adolescent', eric: 'Adolescents', apa: '' },
      ],
    },
    wit: [
      { id: 'w1', title: 'Sleep loss, learning capacity and academic performance' },
      { id: 'w2', title: 'Sleep schedules and daytime functioning in adolescents' },
      { id: 'w3', title: 'Changing times: Findings from the first longitudinal study of later high school start times' },
    ],
    marks: { w1: { e12: 'oui', e10: 'na' }, w3: { e12: 'na' }, w2: { e2: 'na', e14: 'na' } },
    ps: { 5: { st: 'fait', txt: 'Références des 10 textes retenus parcourues à la main.' }, 3: { st: 'so' }, 10: { st: 'so' }, 11: { st: 'so' } },
    noteDay: at(4, 15, 0), note: 'Essayer « rythmes scolaires » dans Cairn.\nVoir avec la bibliothécaire pour le thésaurus de PsycNet.',
  };
};

/* Écrit une même recherche (concepts et synonymes) dans la syntaxe de chaque base.
   Des règles seulement, tirées de l'aide officielle des plateformes (consultée en décembre 2026) :
     PubMed          https://pubmed.ncbi.nlm.nih.gov/help/
     ERIC.ed.gov     https://eric.ed.gov/?advanced  (troncature absente de l'aide ; essayée le 2026-12-22 : « adolescen* » ne donne que 2 notices)
     ProQuest        https://www.proquest.com/help/academic/Search_Tips.html
     Ovid            https://site.ovid.com/help/documentation/osp/en/Content/syntax.htm et guide de la base APA PsycInfo
     Scopus          https://dev.elsevier.com/sc_search_tips.html
     Web of Science  https://webofscience.zendesk.com/hc/en-us/articles/25350084904721-Search-Rules
   Les descripteurs de thésaurus sont saisis par l'utilisateur, jamais proposés. */
const HelikeSyntaxe = (() => {
  // guillemets, parenthèses et crochets sont posés par les règles : on les retire de la saisie
  const tidy = (t) => String(t).replace(/["“”«»()[\]{}]/g, ' ').replace(/\s+/g, ' ').trim();
  const split = (t) => { const seen = new Set(); return String(t).split(/[\n,;]+/).map(tidy).filter((x) => /[\p{L}\p{N}]/u.test(x) && !seen.has(x.toLowerCase()) && seen.add(x.toLowerCase())); };
  const word = (t) => /^[\p{L}\p{N}]+\*?$/u.test(t);
  const q = (t) => (word(t) ? t : `"${t}"`);
  const or = (list) => list.join(' OR ');
  const group = (list) => (list.length > 1 ? `(${or(list)})` : list[0]);
  const stem = (min) => (t) => t.split(' ').every((w) => !w.includes('*') || w.indexOf('*') >= min);

  // base : nom de la plateforme dans le journal Helike ; th : thésaurus demandé ; ok : termes que la base accepte ; bloc : un concept
  const BASES = [
    { id: 'pubmed', name: 'PubMed', base: 'PubMed', th: 'mesh', ok: stem(4), why: 'PubMed demande au moins 4 lettres avant l’astérisque',
      where: 'Titre et résumé, plus les MeSH que vous avez saisis avec leurs termes plus précis.',
      bloc: (t, d) => group([...t.map((x) => `${q(x)}[tiab]`), ...d.map((x) => `"${x}"[mh]`)]) },
    { id: 'eric', name: 'ERIC', sur: 'ERIC.ed.gov', base: 'ERIC.ed.gov (IES)', th: 'eric', ok: (t) => !t.includes('*'), why: 'ERIC.ed.gov n’a pas de troncature : ajoutez les variantes en toutes lettres',
      where: 'Titre, auteur, source, résumé et descripteurs.',
      bloc: (t, d) => group([...t.map(q), ...d.map((x) => `descriptor:"${x}"`)]) },
    { id: 'eric-pq', name: 'ERIC', sur: 'ProQuest', base: 'ProQuest', th: 'eric', ok: stem(1), why: 'un astérisque ne peut pas commencer un mot',
      where: 'Titre et résumé, plus les descripteurs exacts. Choisissez la base ERIC avant de coller, dans la recherche avancée par ligne de commande.', bloc: pq },
    { id: 'psy', name: 'APA PsycInfo', sur: 'Ovid', base: 'Ovid', th: 'apa', ok: stem(1), why: 'un astérisque ne peut pas commencer un mot',
      where: 'Titre, résumé et concepts clés, plus les descripteurs avec leurs termes plus précis. Dans la recherche avancée d’Ovid, décochez « Map Term to Subject Heading » avant de coller.',
      bloc: (t, d) => { const l = [...(t.length ? [`(${or(t.map(ovid))}).ti,ab,id.`] : []), ...d.map((x) => `exp ${x}/`)]; return l.length > 1 ? `(${or(l)})` : l[0]; } },
    { id: 'psy-pq', name: 'APA PsycInfo', sur: 'ProQuest', base: 'ProQuest', th: 'apa', ok: stem(1), why: 'un astérisque ne peut pas commencer un mot',
      where: 'Titre et résumé, plus les descripteurs exacts. Choisissez la base APA PsycInfo avant de coller, dans la recherche avancée par ligne de commande.', bloc: pq },
    { id: 'scopus', name: 'Scopus', base: 'Scopus', ok: stem(3), why: 'Scopus demande au moins 3 lettres avant l’astérisque',
      where: 'Titre, résumé et mots-clés. À coller dans la recherche avancée.', bloc: (t) => (t.length ? `TITLE-ABS-KEY(${or(t.map(q))})` : '') },
    { id: 'wos', name: 'Web of Science', base: 'Web of Science', ok: stem(3), why: 'Web of Science demande au moins 3 lettres avant l’astérisque',
      where: 'Titre, résumé et mots-clés, dans Web of Science Core Collection. À coller dans la recherche avancée.', bloc: (t) => (t.length ? `TS=(${or(t.map(q))})` : '') },
  ];
  function pq(t, d) { return group([...(t.length ? [`TITLE,ABSTRACT(${or(t.map(q))})`] : []), ...d.map((x) => `SU.EXACT("${x}")`)]); }
  // Ovid lit une suite de mots comme une expression ; les guillemets ne servent que si un mot est aussi une commande
  function ovid(t) { return /\b(and|or|not|limit|map|route|scope|tree|use)\b|[^\p{L}\p{N}* ]/iu.test(t) && !t.includes('*') ? `"${t}"` : t; }

  // concepts : [{ name, terms, mesh, eric, apa }], en texte libre (virgules ou retours de ligne)
  function build(id, concepts) {
    const b = BASES.find((x) => x.id === id), warn = [], blocs = [], cut = [];
    concepts.forEach((c, i) => {
      const all = split(c.terms || ''), t = all.filter(b.ok), out = all.filter((x) => !b.ok(x));
      const d = b.th ? split(String(c[b.th] || '').replace(/,/g, '\u0001')).map((x) => x.replace(/\u0001\s*/g, ', ').replace(/[*/]/g, '')) : [];
      if (!all.length && !d.length) return;
      const name = (c.name || '').trim() || `concept ${i + 1}`;
      cut.push(...out);
      if (!t.length && !d.length) { warn.push(`Le concept « ${name} » n’est plus dans cette équation : il ne lui reste aucun terme.`); return; }
      blocs.push(b.bloc(t, d));
    });
    if (cut.length) warn.unshift(`${cut.join(', ')} : ${cut.length > 1 ? 'retirés' : 'retiré'}, car ${b.why}.`);
    return { text: blocs.filter(Boolean).join(` AND `), warn };
  }
  return { BASES, build, split };
})();

/* Listes de bases par discipline, pour commencer un plan de recherche.
   Chaque liste vient des guides de bibliothèques universitaires cités (consultés en décembre 2026), limités aux bases qu'Helike sait consigner.
   À vérifier avec sa bibliothèque : l'accès dépend de l'établissement. */
const HelikeListes = (() => {
  // Bases offertes sur une ou plusieurs plateformes : re les reconnaît dans « plateforme base » du journal, on = où les trouver.
  // Une base absente d'ici porte le nom de sa plateforme (JSTOR, Scopus…).
  const B = {
    __proto__: null,
    ERIC: [/\bERIC\b/, 'ERIC.ed.gov (IES)', 'ProQuest', 'EBSCOhost'],
    'Education Source': [/Education Source/i, 'EBSCOhost'],
    'APA PsycInfo': [/Psyc\s?Info|\(PsycNet\)/i, 'Ovid', 'APA PsycNet', 'ProQuest', 'EBSCOhost'],
    'Psychology and Behavioral Sciences Collection': [/Psychology (and|&) Behavioral/i, 'EBSCOhost'],
    'Child Development & Adolescent Studies': [/Child Development (&|and) Adolescent/i, 'EBSCOhost'],
    MEDLINE: [/MEDLINE|PubMed/i, 'PubMed', 'Ovid', 'EBSCOhost'],
    Embase: [/Embase/i, 'Ovid'],
    CINAHL: [/CINAHL/i, 'EBSCOhost'],
    SPORTDiscus: [/SPORTDiscus/i, 'EBSCOhost'],
    AMED: [/\bAMED\b/, 'Ovid', 'EBSCOhost'],
    'Cochrane Library': [/Cochrane/i, 'Cochrane Library', 'Ovid'],
    'Global Index Medicus': [/Global Index Medicus/i, 'BVS'],
    'Social Services Abstracts': [/Social Services Abstracts/i, 'ProQuest'],
    'Social Work Abstracts': [/Social Work Abstracts/i, 'EBSCOhost', 'Ovid'],
    'Sociological Abstracts': [/Sociological Abstracts/i, 'ProQuest'],
    SocINDEX: [/SocINDEX/i, 'EBSCOhost'],
    'International Bibliography of the Social Sciences (IBSS)': [/International Bibliography of the Social Sciences|\bIBSS\b/i, 'ProQuest'],
    'Criminal Justice Abstracts': [/Criminal Justice Abstracts/i, 'EBSCOhost'],
    'NCJRS Abstracts': [/NCJRS|National Criminal Justice Reference/i, 'ProQuest'],
    'Worldwide Political Science Abstracts': [/Worldwide Political Science/i, 'ProQuest'],
    'PAIS Index': [/\bPAIS\b/, 'ProQuest'],
    EconLit: [/EconLit/i, 'ProQuest', 'EBSCOhost'],
    'Business Source': [/Business Source/i, 'EBSCOhost'],
    'ABI/INFORM': [/ABI\s?\/\s?INFORM/i, 'ProQuest'],
    'Canadian Business & Current Affairs (CBCA)': [/\bCBCA\b|Canadian Business (&|and) Current Affairs/i, 'ProQuest'],
    'Historical Abstracts': [/Historical Abstracts/i, 'EBSCOhost'],
    'America: History and Life': [/America:? History (and|&) Life/i, 'EBSCOhost'],
    'International Medieval Bibliography': [/International Medieval Bibliography/i, 'Brepolis'],
    'Bibliography of British and Irish History': [/British and Irish History/i, 'Brepolis'],
    'L’Année philologique': [/Ann[ée]e philologique/i, 'Brepolis'],
    'MLA International Bibliography': [/\bMLA\b/, 'EBSCOhost', 'ProQuest'],
    'Klapp-Online': [/Klapp/i, 'Klapp-Online'],
    'Iter Bibliography': [/\bIter\b/, 'EBSCOhost'],
    'Linguistics and Language Behavior Abstracts (LLBA)': [/\bLLBA\b|Linguistics and Language Behaviou?r/i, 'ProQuest'],
    'Linguistic Bibliography': [/Linguistic Bibliography/i, 'Brill Bibliographies'],
    'Philosopher’s Index': [/Philosopher.?s Index/i, 'ProQuest'],
    'International Bibliography of Art': [/International Bibliography of Art\b/i, 'ProQuest'],
    'Bibliography of the History of Art (BHA)': [/Bibliography of the History of Art|\bBHA\b/i, 'Primo'],
    'Art Full Text': [/Art Full Text/i, 'EBSCOhost'],
    'ARTbibliographies Modern': [/ARTbibliographies/i, 'ProQuest'],
    'Avery Index to Architectural Periodicals': [/Avery Index/i, 'EBSCOhost'],
    RILM: [/\bRILM\b/, 'EBSCOhost'],
    'Music Index': [/Music Index/i, 'EBSCOhost'],
    Compendex: [/Compendex/i, 'Engineering Village'],
    Inspec: [/\bInspec\b/i, 'Engineering Village', 'EBSCOhost'],
    'CAB Abstracts': [/CAB Abstracts|CABI Digital Library/i, 'CABI Digital Library', 'Ovid'],
    AGRICOLA: [/AGRICOLA/i, 'NAL Search', 'EBSCOhost'],
    'BIOSIS Citation Index': [/BIOSIS/i, 'Web of Science'],
    'ProQuest Dissertations & Theses': [/Dissertations (&|and) Theses/i, 'ProQuest'],
  };
  // main : la base de départ ; more : selon le sujet ; from : guides suivis
  const D = [
    { name: 'Éducation', main: ['ERIC', 'Education Source', 'APA PsycInfo'], more: ['Canadian Business & Current Affairs (CBCA)'], from: [['Université de la Colombie-Britannique', 'https://guides.library.ubc.ca/education/articledatabases']] },
    { name: 'Psychologie', main: ['APA PsycInfo', 'MEDLINE'], more: ['Psychology and Behavioral Sciences Collection', 'Child Development & Adolescent Studies'], from: [['Université de l’Alberta', 'https://guides.library.ualberta.ca/bsj/arts-sciences-sociales/psychologie'], ['Université Laval', 'https://www.bibl.ulaval.ca/fichiers_site/portails/sciences_sociales/service_social/liste_bases_donnees_thematiques.pdf']] },
    { name: 'Médecine et santé publique', main: ['MEDLINE', 'Embase', 'Cochrane Library'], more: ['CINAHL', 'APA PsycInfo', 'ClinicalTrials.gov', 'Global Index Medicus'], from: [['Cochrane', 'https://www.cochrane.org/handbook/current/chapter-04'], ['McGill', 'https://libraryguides.mcgill.ca/epib619/selecting-databases']] },
    { name: 'Sciences infirmières', main: ['CINAHL', 'MEDLINE'], more: ['Cochrane Library', 'Embase', 'APA PsycInfo', 'Trip'], from: [['Université Laval', 'https://www7.bibl.ulaval.ca/sites/default/files/documents/disciplines/sciences-infirmieres/Tableau-bases-de-donnees.pdf']] },
    { name: 'Réadaptation (ergo, physio, orthophonie)', main: ['CINAHL', 'MEDLINE', 'Cochrane Library'], more: ['Embase', 'AMED', 'APA PsycInfo', 'OTseeker', 'PEDro', 'speechBITE', 'SPORTDiscus'], from: [['Université Laval', 'https://www.bibl.ulaval.ca/fichiers_site/portails/ergotherapie/ERG-1500.pdf'], ['Birmingham City University, physiothérapie', 'https://libguides.bcu.ac.uk/physiotherapy/key-databases'], ['orthophonie', 'https://libguides.bcu.ac.uk/speech-and-language-therapy/key-databases']] },
    { name: 'Travail social', main: ['Social Services Abstracts', 'Social Work Abstracts', 'Sociological Abstracts'], more: ['APA PsycInfo', 'MEDLINE', 'PAIS Index', 'Famili@'], from: [['Université de Toronto', 'https://guides.library.utoronto.ca/social-work'], ['Université Laval', 'https://www.bibl.ulaval.ca/fichiers_site/portails/sciences_sociales/service_social/liste_bases_donnees_thematiques.pdf']] },
    { name: 'Sociologie', main: ['Sociological Abstracts', 'SocINDEX'], more: ['International Bibliography of the Social Sciences (IBSS)', 'Social Services Abstracts', 'Social Work Abstracts', 'Criminal Justice Abstracts'], from: [['Université du Nouveau-Brunswick', 'https://lib.unb.ca/guides/sociology']] },
    { name: 'Criminologie', main: ['Criminal Justice Abstracts', 'NCJRS Abstracts', 'Sociological Abstracts'], more: ['APA PsycInfo', 'Canadian Business & Current Affairs (CBCA)'], from: [['Penn State', 'https://guides.libraries.psu.edu/criminaljustice'], ['Université du Nouveau-Brunswick', 'https://lib.unb.ca/guides/criminology']] },
    { name: 'Science politique', main: ['Worldwide Political Science Abstracts', 'PAIS Index'], more: ['JSTOR', 'Project MUSE'], from: [['Université du Minnesota', 'https://libguides.umn.edu/political-science']] },
    { name: 'Économie et gestion', main: ['EconLit', 'Business Source', 'ABI/INFORM'], more: ['PAIS Index', 'International Bibliography of the Social Sciences (IBSS)', 'Canadian Business & Current Affairs (CBCA)', 'JSTOR'], from: [['Université du Nouveau-Brunswick', 'https://lib.unb.ca/guides/economics'], ['Université Laval', 'https://www.bibl.ulaval.ca/fichiers_site/portails/administration/bases-donnees.pdf']] },
    { name: 'Histoire', main: ['Historical Abstracts', 'America: History and Life', 'JSTOR'], more: ['International Medieval Bibliography', 'Iter Bibliography', 'Bibliography of British and Irish History', 'L’Année philologique', 'HAPI'], from: [['Harvard', 'https://guides.library.harvard.edu/history/secondary']] },
    { name: 'Études littéraires', main: ['MLA International Bibliography', 'Klapp-Online'], more: ['JSTOR', 'Persée', 'OpenEdition', 'Iter Bibliography'], from: [['Université de Waterloo', 'https://subjectguides.uwaterloo.ca/french/articles']] },
    { name: 'Linguistique', main: ['Linguistics and Language Behavior Abstracts (LLBA)', 'MLA International Bibliography', 'Linguistic Bibliography'], more: ['BLLDB', 'ERIC'], from: [['McGill', 'https://libraryguides.mcgill.ca/linguistics']] },
    { name: 'Philosophie', main: ['Philosopher’s Index', 'PhilPapers'], more: ['JSTOR', 'Project MUSE'], from: [['Oklahoma State', 'https://info.library.okstate.edu/philosophy']] },
    { name: 'Arts et musique', main: ['International Bibliography of Art', 'Art Full Text'], more: ['Bibliography of the History of Art (BHA)', 'ARTbibliographies Modern', 'Avery Index to Architectural Periodicals', 'RILM', 'Music Index', 'JSTOR'], from: [['Johns Hopkins', 'https://guides.library.jhu.edu/art-history/researchtools/articles'], ['UMass Amherst', 'https://guides.library.umass.edu/music']] },
    { name: 'Génie et informatique', main: ['Compendex', 'IEEE Xplore', 'ACM Digital Library'], more: ['Inspec', 'arXiv', 'MathSciNet'], from: [['Smith College', 'https://libguides.smith.edu/computerscience'], ['Université d’Adélaïde', 'https://libguides.adelaide.edu.au/ecms']] },
    { name: 'Biologie et environnement', main: ['BIOSIS Citation Index', 'MEDLINE', 'BioOne'], more: ['CAB Abstracts', 'AGRICOLA', 'JSTOR'], from: [['Université du Nevada à Reno', 'https://guides.library.unr.edu/biology']] },
  ];
  const ALL = ['Scopus', 'Web of Science', 'Érudit', 'Cairn.info', 'ProQuest Dissertations & Theses', 'theses.fr'];
  const names = Object.keys(B), hit = (n, platform, base) => B[n][0].test(`${platform} ${base || ''}`);
  // bases de la liste de l'utilisateur auxquelles une recherche du journal correspond
  const match = (platform, base, plan) => plan.filter((n) => B[n] && hit(n, platform, base));
  // où la trouver ; rien à préciser quand elle a son propre site (Cochrane Library)
  const on = (n) => (B[n] && !B[n].includes(n) ? B[n].slice(1) : []);
  // déjà suivie sous ce nom, ou sous celui d'une plateforme qui n'offre que cette base (PubMed pour MEDLINE)
  const MANY = /^(ProQuest|EBSCOhost|Ovid|Web of Science|Brepolis|Primo|NAL Search|Brill Bibliographies|Engineering Village)$/;
  const same = (n, l) => n === l || (B[n] && !B[l] && !MANY.test(l) && B[n].includes(l));
  const has = (n, listed) => listed.some((l) => same(n, l) || same(l, n));
  // plateformes qui réunissent plusieurs bases : une ligne pour chacune
  const many = (p) => MANY.test(p) || p === 'APA PsycNet' || p === 'Pascal et Francis';
  return { many, D, ALL, names, match, on, has };
})();

/* Diagramme PRISMA 2020 (modèle « bases de données et registres »), d'après Page et al., 2021,
   https://doi.org/10.1136/bmj.n71 (CC BY 4.0). Libellés français de Helike : il ne s'agit pas d'une traduction officielle.
   Les résultats par base viennent des recherches finales ; les autres nombres sont saisis, et les soustractions se font ici.
   Un nombre absent n'est jamais deviné : il reste « n = ? » dans la figure, comme tout ce qui en dépend. */
globalThis.HelikeFlux = (() => {
  'use strict';
  const REG = ['ClinicalTrials.gov'], MAX = 1e8, NS = 'http://www.w3.org/2000/svg';
  const NUMS = ['dup', 'screen', 'lost'];
  const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
  const int = (v) => ((typeof v === 'number' || (typeof v === 'string' && /^\s*\d+\s*$/.test(v))) && Number.isInteger(+v) && +v >= 0 && +v <= MAX ? +v : null);
  const fmt = (n) => n.toLocaleString('fr-CA');

  function clean(a) {
    const o = obj(a), out = {};
    for (const k of NUMS) { const n = int(o[k]); if (n != null) out[k] = n; }
    const add = Object.entries(obj(o.add)).map(([k, v]) => [k.slice(0, 300), int(v)]).filter(([k, v]) => v != null && k !== '__proto__').slice(0, 200);
    if (add.length) out.add = Object.fromEntries(add);
    const why = (Array.isArray(o.why) ? o.why : []).map(obj).map((x) => ({ t: typeof x.t === 'string' ? x.t.slice(0, 200) : '', n: int(x.n) })).filter((x) => x.t.trim() || x.n != null).slice(0, 30);
    if (why.length) out.why = why;
    return out;
  }

  /* totals : JRExport.totals des recherches du projet ; a : réponses. bad : champs qui retirent plus que ce qui reste */
  function compute(totals, a) {
    const bad = new Set(), minus = (from, n, key) => { if (from == null || n == null) return null; if (n > from) { bad.add(key); return null; } return from - n; };
    const rows = totals.rows.map((r) => {
      const add = r.missing ? int(obj(a.add)[r.label]) : null;
      return { label: r.label, reg: REG.includes(r.platform), approx: r.approx, missing: r.missing, n: r.missing && add == null ? null : (r.count || 0) + (add || 0) };
    });
    const sum = (l) => (l.some((r) => r.n == null) ? null : l.reduce((s, r) => s + r.n, 0));
    const found = rows.length ? sum(rows) : null, dup = int(a.dup);
    const screened = minus(found, dup, 'dup');
    const sought = minus(screened, int(a.screen), 'screen'), assessed = minus(sought, int(a.lost), 'lost');
    const why = (a.why || []).filter((w) => w.t.trim() || w.n != null);
    const out = why.length && why.every((w) => w.n != null) ? why.reduce((s, w) => s + w.n, 0) : assessed === 0 ? 0 : null;
    const reports = minus(assessed, out, 'why');
    return { rows, sum, found, dup, screened, screen: int(a.screen), sought, lost: int(a.lost), assessed, why, out, reports, bad,
      full: reports != null, approx: rows.filter((r) => r.approx).map((r) => r.label) };
  }

  /* ---------- La figure ---------- */
  const W = 700, FS = 13, LH = 18, PAD = 10, FONT = 'Arial, Helvetica, sans-serif', INK = '#1c2230', LINE = '#5a6578';
  const ctx = document.createElement('canvas').getContext('2d');
  function wrap(text, width, bold) {
    ctx.font = `${bold ? 'bold ' : ''}${FS}px ${FONT}`;
    const lines = []; let cur = '';
    for (let w of text.split(/ +/)) { // les espaces insécables ne coupent pas
      const next = cur ? cur + ' ' + w : w;
      if (ctx.measureText(next).width <= width) { cur = next; continue; }
      if (cur) lines.push(cur);
      while (ctx.measureText(w).width > width) { let i = w.length - 1; while (i > 1 && ctx.measureText(w.slice(0, i)).width > width) i--; lines.push(w.slice(0, i)); w = w.slice(i); }
      cur = w;
    }
    return cur ? [...lines, cur] : lines;
  }
  const N = (v) => `(n\u00a0=\u00a0${v == null ? '?' : fmt(v)})`;
  function boxes(c) {
    const h = (t, n) => ({ t: `${t} ${N(n)}`, b: true }), li = (t, n) => ({ t: `${t} ${N(n)}`, i: 12 });
    const db = c.rows.filter((r) => !r.reg), reg = c.rows.filter((r) => r.reg), group = (t, l) => (l.length ? [h(t, c.sum(l)), ...l.map((r) => li(r.label, r.n))] : []);
    return [
      { stage: 'Identification', left: c.rows.length ? [...group('Résultats trouvés dans les bases de données', db), ...group('Résultats trouvés dans les registres', reg)] : [h('Résultats trouvés dans les bases de données', null)],
        right: [h('Doublons retirés', c.dup)] },
      { stage: 'Sélection', left: [h('Résultats triés sur le titre et le résumé', c.screened)], right: [h('Résultats exclus', c.screen)] },
      { stage: 'Sélection', left: [h('Textes complets recherchés', c.sought)], right: [h('Textes inaccessibles', c.lost)] },
      { stage: 'Sélection', left: [h('Textes complets lus et évalués', c.assessed)], right: [h('Textes exclus', c.out), ...c.why.map((w) => li(w.t.trim() || 'Motif à préciser', w.n))] },
      { stage: 'Inclusion', left: [h('Études incluses dans la revue', c.reports)] },
    ];
  }
  function svg(c, title) {
    const s = document.createElementNS(NS, 'svg'), add = (tag, at, text) => { const n = document.createElementNS(NS, tag); for (const k in at) n.setAttribute(k, at[k]); if (text != null) n.textContent = text; s.append(n); return n; };
    add('title', {}, title); const bg = add('rect', { x: 0, y: 0, width: W, fill: '#ffffff' });
    const LX = 40, LW = 310, RX = 396, RW = W - RX - 1, GAP = 26, stages = [];
    const measure = (lines, w) => { const l = lines.flatMap((x) => wrap(x.t, w - 2 * PAD - (x.i || 0), x.b).map((t) => ({ ...x, t }))); return { l, h: l.length * LH + 2 * PAD }; };
    const box = (x, y, w, m) => { add('rect', { x, y, width: w, height: m.h, fill: '#ffffff', stroke: LINE, 'stroke-width': 1 }); const off = m.mid ? (m.h - m.l.length * LH) / 2 : PAD; m.l.forEach((k, i) => add('text', { x: x + PAD + (k.i || 0), y: y + off + i * LH + 13, 'font-family': FONT, 'font-size': FS, 'font-weight': k.b ? 'bold' : 'normal', fill: INK }, k.t)); };
    const arrow = (x1, y1, x2, y2) => { const down = x1 === x2; add('line', { x1, y1, x2: down ? x2 : x2 - 6, y2: down ? y2 - 6 : y2, stroke: LINE, 'stroke-width': 1.3 }); add('path', { d: down ? `M${x2 - 4.5} ${y2 - 8}h9L${x2} ${y2}z` : `M${x2 - 8} ${y2 - 4.5}v9L${x2} ${y2}z`, fill: LINE }); };
    let y = 1, from = null;
    for (const r of boxes(c)) {
      const l = measure(r.left, LW), q = r.right && measure(r.right, RW), last = r.stage === 'Inclusion'; if (last || r.stage === 'Identification') l.h = Math.max(l.h, last ? 78 : 104), l.mid = last; // place du mot dans le bandeau
      const h = Math.max(l.h, q ? q.h : 0);
      if (from != null) arrow(LX + LW / 2, from, LX + LW / 2, y);
      box(LX, y, LW, l); if (q) { box(RX, y, RW, q); const m = y + Math.min(l.h, q.h) / 2; arrow(LX + LW, m, RX, m); }
      const st = stages.at(-1); if (st && st.t === r.stage) st.y2 = y + h; else stages.push({ t: r.stage, y1: y, y2: y + h });
      from = y + l.h; y += h + GAP;
    }
    const H = Math.ceil(y - GAP + 1);
    for (const g of stages) {
      const mid = (g.y1 + g.y2) / 2;
      add('rect', { x: 1, y: g.y1, width: 26, height: g.y2 - g.y1, rx: 4, fill: '#f3e6e4' });
      add('text', { x: 14, y: mid, transform: `rotate(-90 14 ${mid})`, dy: 4.5, 'text-anchor': 'middle', 'font-family': FONT, 'font-size': FS, 'font-weight': 'bold', fill: '#6d1727' }, g.t);
    }
    bg.setAttribute('height', H); for (const [k, v] of Object.entries({ viewBox: `0 0 ${W} ${H}`, width: W, height: H, role: 'img', 'aria-label': alt(c, title) })) s.setAttribute(k, v);
    return s;
  }
  const alt = (c, title) => `${title}. ${boxes(c).flatMap((r) => [...r.left, ...(r.right || [])]).map((x) => x.t).join(' ; ')}`;
  const code = (s) => new XMLSerializer().serializeToString(s);
  // image nette à l'impression : environ 300 points par pouce sur la largeur d'une page
  const png = (s) => new Promise((ok, ko) => {
    const im = new Image(), w = s.viewBox.baseVal.width, h = s.viewBox.baseVal.height, z = Math.min(3, 12000 / h);
    im.onload = () => { const c = document.createElement('canvas'); c.width = Math.round(w * z); c.height = Math.round(h * z); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); c.toBlob((b) => (b ? b.arrayBuffer().then((d) => ok(new Uint8Array(d)), ko) : ko(new Error('image'))), 'image/png'); };
    im.onerror = () => ko(new Error('image')); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(code(s));
  });

  const SOURCE = 'Diagramme de flux PRISMA 2020, adapté de Page et al. (2021), https://doi.org/10.1136/bmj.n71';
  const notes = (c) => [...(c.approx.length ? [`Nombre approximatif affiché par la base : ${c.approx.join(', ')}.`] : []), SOURCE + '.'];
  const PRINT = '@page { size: A4; margin: 0; } body { margin: 0; padding: 1.6cm 2cm; font: 10pt/1.4 "Times New Roman", Times, serif; color: #111; } h1 { font-size: 14pt; margin: 0 0 .8em; } svg { display: block; width: 100%; height: auto; max-height: 23cm; } p { margin: .8em 0 0; font-size: 9pt; color: #444; }';
  const esc = (t) => t.replace(/[&<>"]/g, (k) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[k]));
  const html = (s, c, title) => `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>${esc(title)}</title><style>${PRINT}</style></head><body><h1>${esc(title)}</h1>${code(s)}${notes(c).map((n) => `<p>${esc(n)}</p>`).join('')}</body></html>`;
  function docx(img, s, c, title) {
    const { zip, para, run, wrapDocument, CONTENT_TYPES, ROOT_RELS, DOC_RELS, STYLES, coreXML, xesc } = JRAnnex.parts, w = s.viewBox.baseVal.width, h = s.viewBox.baseVal.height;
    const k = Math.min(5943600 / w, 7600000 / h), cx = Math.round(w * k), cy = Math.round(h * k), A = 'http://schemas.openxmlformats.org/drawingml/2006/';
    const pic = `<w:r><w:drawing><wp:inline xmlns:wp="${A}wordprocessingDrawing" distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${cx}" cy="${cy}"/><wp:docPr id="1" name="Diagramme PRISMA" descr="${xesc(alt(c, title))}"/><a:graphic xmlns:a="${A}main"><a:graphicData uri="${A}picture"><pic:pic xmlns:pic="${A}picture"><pic:nvPicPr><pic:cNvPr id="1" name="diagramme-prisma.png"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rId9"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`;
    return zip([
      { name: '[Content_Types].xml', data: CONTENT_TYPES.replace('<Default Extension="xml"', '<Default Extension="png" ContentType="image/png"/><Default Extension="xml"') },
      { name: '_rels/.rels', data: ROOT_RELS }, { name: 'docProps/core.xml', data: coreXML(title) },
      { name: 'word/document.xml', data: wrapDocument([para(run(title, { bold: true }), { after: 160, keepNext: true }), para(pic, { after: 120 }), ...notes(c).map((n) => para(run(n, { size: 18, color: '444444' }), {}))]) },
      { name: 'word/_rels/document.xml.rels', data: DOC_RELS.replace('</Relationships>', '<Relationship Id="rId9" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/diagramme-prisma.png"/></Relationships>') },
      { name: 'word/styles.xml', data: STYLES() }, { name: 'word/media/diagramme-prisma.png', data: img },
    ]);
  }

  /* ---------- La fenêtre : les nombres à gauche, la figure à droite ---------- */
  const el = (tag, cls, ...kids) => { const n = document.createElement(tag); if (cls) n.className = cls; n.append(...kids.filter((k) => k != null)); return n; };
  const btn = (cls, t, fn) => { const b = el('button', cls, t); b.type = 'button'; b.addEventListener('click', fn); return b; };
  /* totals ; tried : bases consultées sans recherche finale ; ai : vrai si des outils IA ont servi ; answers ; onSave(a) ; onExport(format, svg, calcul) */
  /* box : élément à remplir, à la place du tableau de bord, comme le rapport complet ; rend { close() } */
  function open(box, { back, onClose, totals, tried, ai, answers, title, onSave, onExport }) {
    const a = structuredClone(answers), fig = el('div', 'fig'), msgs = {}; let calc, picture;
    const onKey = (ev) => { if (ev.key === 'Escape' && !ev.isComposing && !ev.target.closest('.side')) close(); };
    function close() { document.removeEventListener('keydown', onKey); box.hidden = true; box.classList.remove('flux'); box.replaceChildren(); onClose(); }
    const left = { dup: ['found', 'résultats trouvés'], screen: ['screened', 'résultats triés'], lost: ['sought', 'textes recherchés'], why: ['assessed', 'textes lus'] };
    const draw = () => {
      const c = compute(totals, clean(a)); calc = c; picture = svg(c, title); fig.replaceChildren(picture);
      for (const k in msgs) { const [from, name] = left[k], n = c[from]; msgs[k].hidden = !c.bad.has(k); msgs[k].textContent = c.bad.has(k) ? `C’est plus que les ${fmt(n)} ${name}. Vérifiez ce nombre.` : ''; }
      const many = (n, one, more) => `${fmt(n)}\u00a0${n > 1 ? more : one}`;
      kept.replaceChildren(...(c.full ? [`${many(c.assessed, 'texte lu', 'textes lus')} − ${many(c.out, 'exclu', 'exclus')} = `, el('b', '', many(c.reports, 'étude retenue', 'études retenues'))] : ['Ce nombre se calcule ici une fois les étapes 1 à 5 remplies.']));
      rest.textContent = c.full ? '' : 'Les nombres qui manquent restent « n = ? » dans la figure.'; rest.hidden = c.full;
    };
    const change = () => { onSave(clean(a)); draw(); };
    const input = (id, v, set, label) => { const i = Object.assign(el('input', 'nb'), { type: 'text', inputMode: 'numeric', id, value: v == null ? '' : v, maxLength: 9, autocomplete: 'off' }); if (label) i.setAttribute('aria-label', label); i.addEventListener('input', () => { const t = i.value.replace(/[^\d]/g, ''); if (t !== i.value) i.value = t; set(t === '' ? undefined : +t); change(); }); return i; };
    const field = (k, label, ex) => { const id = 'fx-' + k, l = label ? Object.assign(el('label', '', label), { htmlFor: id }) : null; msgs[k] = el('p', 'over'); msgs[k].setAttribute('role', 'alert'); msgs[k].hidden = true; return el('div', 'fld', el('div', '', l, ex ? el('p', 'ex', ex) : null), input(id, a[k], (v) => { a[k] = v; }), msgs[k]); };
    const sec = (t, ...kids) => el('section', 'q', el('h3', '', t), ...kids);
    // une seule case dans l'étape : le titre la nomme, sans le répéter
    const solo = (t, k, ex) => { const s = sec(t, field(k, '', ex)), h = s.firstChild; h.id = `fx-${k}-t`; s.querySelector('input').setAttribute('aria-labelledby', h.id); return s; };

    const list = el('ul', 'src', ...totals.rows.map((r) => {
      if (!r.missing) return el('li', '', el('span', '', r.label), el('b', '', (r.approx ? 'environ ' : '') + fmt(r.count || 0)));
      const known = r.count ? `${fmt(r.count)} + ` : '';
      return el('li', '', el('span', '', r.label, el('small', '', 'Nombre de résultats absent du journal, à écrire ici')), el('span', 'plus', known, input('', obj(a.add)[r.label], (v) => { a.add = { ...obj(a.add), [r.label]: v }; }, `Nombre de résultats manquant, ${r.label}`)));
    }));
    const hints = [];
    if (!totals.rows.length) hints.push('Aucune recherche finale pour l’instant. Marquez-les d’une étoile ★ dans le journal Helike : leurs résultats s’inscriront ici.');
    else if (tried.length) hints.push(`Pas encore de recherche finale dans : ${tried.join(', ')}. Ces bases n’apparaissent pas dans la figure.`);
    if (totals.overlap.length) hints.push(`Même équation lancée plusieurs fois dans : ${totals.overlap.join(', ')}. Comptez ces répétitions parmi les doublons.`);
    if (ai) hints.push('Les outils d’IA ne sont pas comptés.');

    const rows = el('div', 'why'), whys = Array.isArray(a.why) ? a.why : (a.why = []);
    const drawWhy = () => {
      if (!whys.length) whys.push({ t: '', n: null });
      rows.replaceChildren(...whys.map((w, i) => {
        const t = Object.assign(el('input'), { type: 'text', value: w.t, maxLength: 200, placeholder: i ? 'Autre motif' : 'ex. Autre population' }); t.setAttribute('aria-label', `Motif ${i + 1}`); t.addEventListener('input', () => { w.t = t.value; change(); });
        const x = btn('del', '✕', () => { whys.splice(i, 1); drawWhy(); change(); rows.querySelector('input').focus(); }); x.setAttribute('aria-label', `Retirer le motif ${i + 1}`); x.hidden = whys.length < 2;
        return el('div', 'row', t, input('', w.n, (v) => { w.n = v ?? null; }, `Nombre de textes, motif ${i + 1}`), x);
      }));
    };
    drawWhy(); msgs.why = el('p', 'over'); msgs.why.setAttribute('role', 'alert'); msgs.why.hidden = true;
    const rest = el('p', 'rest'), kept = el('p', 'kept');
    const form = el('div', 'nums',
      sec('1. Résultats trouvés dans les bases', el('p', 'ex', 'Repris de vos recherches finales.'), list, ...hints.map((t) => el('p', 'hint', t))),
      solo('2. Doublons', 'dup', 'Le même texte trouvé dans plusieurs bases. Zotero, EndNote ou Covidence vous aident à les repérer.'),
      solo('3. Exclusions d’après le titre et le résumé', 'screen', 'Les résultats écartés sans lire le texte complet, y compris à cause de la langue ou de l’année.'),
      solo('4. Textes inaccessibles', 'lost', 'Ceux que vous n’avez pas pu obtenir, même par votre bibliothèque. Écrivez 0 si vous les avez tous.'),
      sec('5. Exclusions après lecture complète', el('p', 'ex', 'Vous avez lu ces textes en entier, puis décidé de ne pas les garder. Indiquez combien, pour chaque motif d’exclusion.'),
        el('div', 'row cap', el('span', '', 'Motif d’exclusion'), el('span', 'r', 'Textes')), rows, btn('link', 'Ajouter un motif', () => { whys.push({ t: '', n: null }); drawWhy(); rows.lastElementChild.querySelector('input').focus(); }), msgs.why),
      sec('6. Études retenues', kept));
    const h = el('h2', '', 'Diagramme PRISMA'); h.id = 'fluxTitle';
    const acts = el('div', 'ps-acts', ...[['docx', 'Word'], ['pdf', 'PDF'], ['png', 'Image']].map(([f, t]) => { const b = btn(f === 'docx' ? 'primary' : '', t, () => onExport(f, picture, calc)); b.id = 'flux-' + f; return b; }));
    const nums = el('div', 'ps-form', btn('ps-back', '‹ ' + back, close), h, el('p', 'lead', 'Remplissez-le au fil de votre tri. Tout est gardé dans ce navigateur, et les soustractions se font seules.'), form);
    box.classList.add('flux'); box.setAttribute('aria-labelledby', 'fluxTitle');
    box.replaceChildren(nums, el('aside', 'ps-side', fig, acts, rest)); draw(); box.hidden = false;
    document.addEventListener('keydown', onKey);
    return { close };
  }
  return { clean, compute, svg, png, html, docx, open, PRINT };
})();

(async () => {
'use strict';
const X = JRExport, PN = JRPins, PR = JRPrisma, T = JRI18n.t, $ = (id) => document.getElementById(id);
const el = (tag, cls, ...kids) => { const n = document.createElement(tag); if (cls) n.className = cls; n.append(...kids.filter((k) => k != null)); return n; };
const btn = (cls, text, fn) => { const b = el('button', cls, text); b.type = 'button'; b.addEventListener('click', fn); return b; };
const num = (n) => n.toLocaleString('fr-CA');
const s = (n, one, many) => `${num(n)} ${n > 1 ? many || one + 's' : one}`;
const dayKey = (iso) => { const d = new Date(iso); return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-'); };
const dayDate = (k) => new Date(k + 'T12:00:00');
const fmt = (d, o) => new Date(d).toLocaleDateString('fr-CA', o);
const long = (d) => fmt(d, { day: 'numeric', month: 'long', year: 'numeric' });
const hour = (iso) => { const d = new Date(iso); return `${d.getHours()} h ${String(d.getMinutes()).padStart(2, '0')}`; };
const ago = (iso) => { const n = Math.round((dayDate(dayKey(new Date())) - dayDate(dayKey(iso))) / 864e5); return n <= 0 ? 'aujourd’hui' : n === 1 ? 'hier' : n < 60 ? `il y a ${n} jours` : `il y a ${Math.round(n / 30.4)} mois`; };
const STALE_MONTHS = 6;
const PLATFORMS = ["ACM Digital Library","Annual Reviews","APA PsycNet","Arctic Health","arXiv","Asta","BDSL Online","Bibliothèque et Archives Canada","Biodiversity Heritage Library","BioOne","bioRxiv","Blacklight","BLLDB","Brepolis","Brill Bibliographies","BVS","CABI Digital Library","Cairn.info","CIRRELT","ClinicalTrials.gov","Cochrane Library","Consensus","CrimRxiv","CumInCAD","Dimensions","EBSCOhost","Emerald Insight","Engineering Village","EPrints","ERIC.ed.gov (IES)","Érudit","ETS TestLink","Europe PMC","Famili@","Google Scholar","HAL","HAPI","I-Portal","IDEAS/RePEc","IEEE Xplore","IPB","Isidore","JSTOR","LeapSpace","LiSSa","MathSciNet","Narrative Sources","NBER","NUMDAM","OJS","Omeka S","OpenAlex","OpenBibArt","OpenEdition","OSF Preprints","OTseeker","Overton","Ovid","Papyrus / Scholaris (DSpace)","Pascal et Francis","PEDro","PEN","Persée","PhilPapers","PLOS","Primo","Project Euclid","Project MUSE","ProQuest","PsychPorta","Publimath","PubMed","Pythia","Redalyc","Références SST","Regesta Imperii","ROSA P","Sage Research Methods","SciELO","SciX (NASA ADS)","Scopus","Semantic Scholar","SirsiDynix","Sofia (WorldCat Discovery)","speechBITE","Syracuse","Taylor & Francis Online","The Lens","theses.fr","Trip","Undermind","VuFind","Web of Science","Wiley Online Library","zbMATH Open"];
// Accueil des bases les plus courantes, pour commencer d'un clic (les autres dépendent de l'accès de chaque bibliothèque)
const HOME = {
  __proto__: null,
  'Érudit': 'https://www.erudit.org/', 'Cairn.info': 'https://shs.cairn.info/', 'ERIC.ed.gov (IES)': 'https://eric.ed.gov/', PubMed: 'https://pubmed.ncbi.nlm.nih.gov/',
  'APA PsycNet': 'https://psycnet.apa.org/', 'Web of Science': 'https://www.webofscience.com/', Scopus: 'https://www.scopus.com/', ProQuest: 'https://www.proquest.com/',
  'theses.fr': 'https://theses.fr/', HAL: 'https://hal.science/', Isidore: 'https://isidore.science/', 'Persée': 'https://www.persee.fr/', JSTOR: 'https://www.jstor.org/',
  'Google Scholar': 'https://scholar.google.com/', 'Cochrane Library': 'https://www.cochranelibrary.com/', 'Europe PMC': 'https://europepmc.org/', OpenAlex: 'https://openalex.org/',
  'Semantic Scholar': 'https://www.semanticscholar.org/', OpenEdition: 'https://search.openedition.org/', arXiv: 'https://arxiv.org/', 'ClinicalTrials.gov': 'https://clinicaltrials.gov/',
};

/* ---------- Données ---------- */
const demo = HelikeDemo();
const PREF = 'helike-tableau-de-bord';
// ce que l'utilisateur écrit ici, rangé par nom de projet. Objets sans prototype : un projet peut s'appeler « constructor »
const KEYS = ['plan', 'skip', 'goal', 'notes', 'wit', 'marks', 'ps', 'guide', 'rapport', 'flux'];
const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
const own = (o, k) => (o && Object.hasOwn(o, k) ? o[k] : undefined);
const freshPrefs = (d) => ({ view: 'vue', ...obj(d), ...Object.fromEntries(KEYS.map((k) => [k, Object.assign(Object.create(null), obj(obj(d)[k]))])) });
let prefs = freshPrefs();
try { prefs = freshPrefs(JSON.parse(localStorage.getItem(PREF) || '{}')); } catch (_) { /* stockage indisponible */ }
// Thème : comme dans l'extension, automatique tant qu'on n'a rien choisi
const { svgIcon } = JRDom;
const THEME = {
  auto: [['circle', { cx: 12, cy: 12, r: 8 }], ['path', { d: 'M12 4a8 8 0 0 1 0 16z', fill: 'currentColor' }]],
  light: [['circle', { cx: 12, cy: 12, r: 4 }], ['path', { d: 'M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4' }]],
  dark: [['path', { d: 'M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z' }]],
};
function theme() {
  const t = own(THEME, prefs.theme) ? prefs.theme : 'auto', b = $('themeBtn');
  if (t === 'auto') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = t;
  b.replaceChildren(svgIcon(THEME[t])); b.title = T('theme.' + t); b.setAttribute('aria-label', b.title);
  return t;
}
theme();
let unsaved = false;
const UNSAVED = 'Vos derniers changements ne sont pas enregistrés : le stockage de ce navigateur est plein ou bloqué. Copiez ailleurs ce que vous venez d’écrire avant de fermer la page.';
const LI = HelikeListes, FX = HelikeFlux;
let disc = -1, discPick = new Set(); // liste par discipline ouverte, et cases cochées
const savePrefs = () => {
  try { localStorage.setItem(PREF, JSON.stringify(prefs)); if (unsaved) { unsaved = false; say(''); } } catch (_) { unsaved = true; say(UNSAVED); }
  return !unsaved;
};

// La sauvegarde ouverte reste dans ce navigateur (IndexedDB) ; rien n'est envoyé
const store = (mode, fn) => new Promise((ok) => {
  try {
    const r = indexedDB.open(PREF, 1);
    r.onupgradeneeded = () => r.result.createObjectStore('kv');
    r.onerror = () => ok(null);
    r.onsuccess = () => {
      const t = r.result.transaction('kv', mode);
      let q; try { q = fn(t.objectStore('kv')); } catch (_) { r.result.close(); ok(null); return; }
      t.oncomplete = () => { r.result.close(); ok(q.result); };
      t.onerror = t.onabort = () => { r.result.close(); ok(null); };
    };
  } catch (_) { ok(null); }
});

let opened = null; // rapport ou diagramme ouvert en pleine page
let entries = [], pins = [], answers = {}, source = { kind: 'demo' }, project = '', eqBase = '', allTodo = false;

// Mêmes contrôles que la restauration d'une sauvegarde dans l'extension, et une longueur d'équation que la page peut afficher sans figer
const EQ_MAX = 20000;
const fit = (e) => { if (e.equation.length > EQ_MAX) e.equation = e.equation.slice(0, EQ_MAX) + '…'; if (typeof e.icon !== 'string') e.icon = ''; return e; };
function clean(data) {
  const list = Array.isArray(data) ? data : data && data.entries;
  if (!Array.isArray(list)) throw new Error('format');
  return {
    entries: X.shareIcons(list.map(X.normalizeEntry).filter(Boolean)).map(fit).sort((a, b) => a.createdAt.localeCompare(b.createdAt)),
    pins: (Array.isArray(data.pins) ? data.pins : []).map(PN.normalizePin).filter(Boolean),
    // réponses du rapport complet données dans l'extension, présentes dans ses sauvegardes depuis la 0.47.4
    prisma: Object.fromEntries(Object.entries(obj(data.prisma)).slice(0, 2000).filter(([k]) => k !== '__proto__').map(([k, v]) => [k, PR.clean(v)])),
  };
}
function use(data, src, want) {
  const c = clean(data);
  if (!c.entries.length && !c.pins.length && src.kind === 'file') throw new Error('vide');
  if (src.kind !== 'live') closePage();
  entries = c.entries; pins = c.pins; answers = c.prisma; source = src;
  const names = projects();
  const last = entries.length ? entries[entries.length - 1].project : '';
  project = [want, project, prefs.project, last, names[0]].find((p) => p && names.includes(p)) || want || '';
  render(); if (opened && opened.update) opened.update();
}
// projets du journal, et ceux préparés ici avant la première recherche
const projects = () => [...new Set([...[...entries, ...pins].map((x) => x.project), ...Object.keys(prefs.guide)].filter(Boolean))].sort((a, b) => a.localeCompare(b, 'fr'));
const useDemo = () => use(demo.data, { kind: 'demo' }, prefs.project in prefs.guide ? prefs.project : demo.project);
// recherches et textes sans projet (journal ancien) : réunis à part, comme dans l'extension
const orphans = () => [...entries, ...pins].some((x) => !x.project);
const isDemo = () => source.kind === 'demo' && project === demo.project;
const planOf = () => prefs.plan[project] || (isDemo() ? demo.plan : []);
const setPlan = (list) => { prefs.plan[project] = [...new Set(list)]; savePrefs(); render(); };
const skipOf = () => prefs.skip[project] || [];
// écartée par son nom, ou avant que chaque base ait sa ligne : par celui de la plateforme, ou des bases de la liste
const isOff = (b) => { const k = skipOf(); return k.includes(b.name) || k.includes(b.pf) || (b.covers.length > 0 && b.covers.every((x) => k.includes(x))); };
const unskip = (bs, more = []) => { const l = [...more, ...bs.flatMap((b) => [b.name, b.pf, ...b.covers])]; return skipOf().filter((k) => !l.includes(k)); };
const setSkip = (list) => { prefs.skip[project] = [...new Set(list)]; savePrefs(); render(); };
// objectif de textes : repère personnel facultatif, jamais repris dans l'annexe
const goalOf = () => (project in prefs.goal ? prefs.goal[project] : isDemo() ? demo.goal : 0);
const noteOf = (day) => ((prefs.notes[project] || {})[day]) ?? (isDemo() && day === dayKey(demo.noteDay) ? demo.note : '');

// ce que l'utilisateur ajoute par projet, avec les valeurs du projet d'exemple tant qu'il n'a rien changé
const mine = (key, vide) => { if (!(project in prefs[key])) { const d = isDemo() ? demo[key] : null; return d ? structuredClone(d) : vide; } return prefs[key][project]; };
const setMine = (key, v, draw = true) => { prefs[key][project] = v; savePrefs(); if (draw) render(); };

/* ---------- Lecture du projet ---------- */
const sig = (e) => JSON.stringify([e.platform, e.base, e.equation.trim(), e.filters.filter((f) => !f.dom).map((f) => f.label + '=' + f.value).sort()]);
// Ligne du tableau où ranger une recherche
// comme les totaux de l'extension : « ProQuest — ERIC » ; une recherche lancée dans plusieurs bases à la fois garde une seule ligne.
// Ovid ajoute les années couvertes au nom de la base : retirées, sinon la ligne changerait à chaque mise à jour
const rowOf = (x) => (!x.ai && LI.many(x.platform) ? X.platformBase({ ...x, base: String(x.base || '').split(' ; ').map((b) => (x.platform === 'Ovid' ? b.replace(/[\s<(]*\b(1[89]|20)\d\d\b.*$/, '') : b).trim()).join(' ; ') }) : x.platform);
function read() {
  const es = entries.filter((e) => e.project === project), ps = pins.filter((p) => p.project === project);
  const days = [...new Set([...es, ...ps].map((x) => dayKey(x.createdAt)))].sort();
  const plan = planOf(), pinN = new Map();
  const used = new Set(es.map((e) => e.platform)), lists = new Map(), at = new Map(), covers = new Map(), names = new Set();
  es.forEach((e) => {
    const n = rowOf(e); at.set(e.id, n); if (!lists.has(n)) { lists.set(n, []); covers.set(n, new Set()); } lists.get(n).push(e);
    if (e.ai) return;
    LI.match(e.platform, e.base, plan).forEach((x) => covers.get(n).add(x)); // bases de la liste ainsi consultées
    [n, e.platform, ...LI.match(e.platform, e.base, LI.names)].forEach((x) => names.add(x));
  });
  const done = new Set([...covers.values()].flatMap((x) => [...x]));
  const from = new Map(ps.map((p) => [p, [...new Set(p.sources.filter((x) => x.platform).map((x) => at.get(x.entryId) || rowOf(x)))]]));
  from.forEach((names) => names.forEach((n) => pinN.set(n, (pinN.get(n) || 0) + 1)));
  const limit = new Date(); limit.setMonth(limit.getMonth() - STALE_MONTHS);
  const totals = X.totals(es);
  const bases = [...new Set([...lists.keys(), ...plan.filter((n) => !done.has(n) && !used.has(n))])].map((name) => {
    const list = lists.get(name) || [], fin = list.filter((e) => e.final && !e.ai);
    const ai = list.length > 0 && list.every((e) => e.ai);
    // une recherche finale est « à jour » si la même recherche a été relancée depuis moins de 6 mois
    const recent = new Set(fin.length ? list.filter((e) => new Date(e.createdAt) >= limit).map(sig) : []), old = fin.filter((f) => !recent.has(sig(f)));
    const own = X.totals(list), n = own.rows.filter((r) => r.count != null);
    const state = ai ? 'ai' : !list.length ? 'plan' : !fin.length ? 'open' : old.length ? 'old' : 'ok';
    return { name, list, fin, old, state, covers: [...(covers.get(name) || [])], count: n.length ? own.total : null, approx: own.approx, missing: own.missing.length, overlap: own.overlap.length > 0, pf: list.length ? list.at(-1).platform : LI.on(name)[0] || name, pins: pinN.get(name) || 0, icon: (list.find((e) => e.icon) || {}).icon };
  });
  const rank = { ok: 0, old: 1, open: 2, plan: 3, ai: 4 };
  bases.sort((a, b) => rank[a.state] - rank[b.state] || a.name.localeCompare(b.name, 'fr'));
  // la liste de l'utilisateur : bases prévues et bases déjà consultées, sauf celles qu'il en a retirées
  const listed = bases.filter((b) => b.state !== 'ai' && !isOff(b)), waiting = listed.filter((b) => b.state === 'plan');
  // progression : une recherche lancée dans ERIC et PsycInfo à la fois compte pour ces deux bases de la liste
  const count = (l) => new Set(l.flatMap((b) => (b.covers.length ? b.covers : [b.name]))).size;
  waiting.forEach((b) => names.add(b.name));
  return { es, ps, days, from, bases: bases.filter((b) => b.list.length), waiting, totals, listed, names: [...names],
    goal: count(listed), seen: count(listed.filter((b) => b.list.length)), final: count(listed.filter((b) => b.fin.length)) };
}

function todo(d) {
  const out = [], go = (b) => btn('act', 'Voir l’historique', () => { eqBase = b; show('equations'); });
  d.listed.filter((b) => b.state === 'old').forEach((b) => b.old.forEach((f) => {
    const a = f.url ? el('a', 'act', 'Relancer') : null;
    if (a) Object.assign(a, { href: f.url, target: '_blank', rel: 'noopener' });
    out.push([`Relancer la recherche finale dans ${b.name}`, `Elle date du ${long(f.createdAt)}, ${ago(f.createdAt)}. Des textes ont pu paraître depuis.`, a]);
  }));
  d.bases.filter((b) => b.missing).forEach((b) => out.push([`Saisir le nombre de résultats dans ${b.name}`, 'Une recherche finale n’a pas de nombre : elle manque au total.', go(b.name)]));
  d.bases.filter((b) => b.overlap).forEach((b) => out.push([`Vérifier les recherches finales dans ${b.name}`, 'Deux ont la même équation : leurs résultats se recoupent dans le total.', go(b.name)]));
  d.listed.filter((b) => b.state === 'open').forEach((b) => out.push([`Choisir la recherche finale dans ${b.name}`, `${s(b.list.length, 'recherche')}, aucune marquée d’une étoile dans Helike.`, go(b.name)]));
  const fresh = d.ps.filter((p) => !p.exportedAt).length;
  if (fresh) out.push([`Envoyer ${s(fresh, 'texte épinglé', 'textes épinglés')} dans Zotero ou EndNote`, 'Dans le journal Helike, bouton Exporter.', null]);
  return out;
}

/* ---------- Vues ---------- */
const STATE = {
  ok: ['ok', 'Recherche finale choisie'], old: ['warn', 'Recherche finale à relancer'], open: ['warn', 'Recherche finale à choisir'],
  plan: ['', 'À consulter'], ai: ['', 'Outil IA, hors du total'],
};
// Icône officielle : celle que l'extension a gardée de votre passage sur le site, tous projets confondus. Helike n'en fournit aucune
// (ce sont des marques, et plusieurs éditeurs exigent une autorisation écrite) : une base jamais visitée garde sa pastille.
const iconOf = (platform) => (entries.find((e) => e.icon && e.platform === platform) || {}).icon || '';
const logo = (platform) => JRBadges.platformBadge(platform, iconOf(platform));
const badge = (b) => JRBadges.platformBadge(b.pf || b.name, b.icon || iconOf(b.pf || b.name));
const where = (n) => { const l = LI.on(n); return l.length ? 'sur ' + (l.length > 1 ? l.slice(0, -1).join(', ') + ' ou ' + l.at(-1) : l[0]) : ''; };
const eqEl = (text) => el('span', 'eq', ...JREquation.eqNodes(text));

function tipFor(node, build) {
  const on = () => {
    const t = $('tip'); t.replaceChildren(...build()); t.hidden = false;
    const r = node.getBoundingClientRect(), w = t.offsetWidth, h = t.offsetHeight;
    t.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px';
    t.style.top = (r.top - h - 8 > 0 ? r.top - h - 8 : r.bottom + 8) + 'px';
  };
  const off = () => { $('tip').hidden = true; };
  node.addEventListener('mouseenter', on); node.addEventListener('focus', on);
  node.addEventListener('mouseleave', off); node.addEventListener('blur', off);
}

// Partir d'une liste par discipline (vue d'ensemble et préparation)
const KNOWN = [...new Set([...LI.names, ...PLATFORMS])].sort((a, b) => a.localeCompare(b, 'fr'));
// Ajouter une base par son nom
function addForm(d) {
  const inp = Object.assign(el('input'), { type: 'text', id: 'planInput', placeholder: 'Ajouter une base…' });
  inp.setAttribute('list', 'pfList'); inp.setAttribute('aria-label', 'Ajouter une base à consulter');
  const form = el('form', 'addb', inp, el('button', '', 'Ajouter'), el('datalist', ''));
  form.lastChild.id = 'pfList'; form.lastChild.append(...KNOWN.filter((p) => !d.names.includes(p)).map((p) => Object.assign(el('option'), { value: p })));
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const v = inp.value.trim().slice(0, 100); if (!v) return;
    const name = KNOWN.find((p) => p.toLowerCase() === v.toLowerCase()) || v;
    prefs.skip[project] = unskip(d.bases.filter((b) => b.name === name || b.covers.includes(name) || LI.match(b.pf, b.name, [name]).length), [name]);
    setPlan([...planOf(), name]); $('planInput').focus();
  });
  return form;
}
function discBox(d) {
  const listed = [...d.names, ...planOf()], D = LI.D[disc];
  const sel = el('select', '', Object.assign(el('option', '', 'Partir d’une discipline…'), { value: -1 }), ...LI.D.map((x, i) => [x, i]).sort((a, b) => a[0].name.localeCompare(b[0].name, 'fr')).map(([x, i]) => Object.assign(el('option', '', x.name), { value: i })));
  sel.id = 'disc'; sel.value = disc; sel.setAttribute('aria-label', 'Listes de bases par discipline');
  sel.addEventListener('change', () => { disc = Number(sel.value); discPick = new Set(LI.D[disc] ? LI.D[disc].main.filter((n) => !LI.has(n, listed)) : []); render(); $('disc').focus(); });
  const box = el('div', 'disc', sel); if (!D) return box;
  const add = btn('act main-act', '', () => {
    const l = [...discPick]; prefs.skip[project] = unskip(d.bases.filter((b) => l.some((n) => b.covers.includes(n) || LI.match(b.pf, b.name, [n]).length)), l);
    disc = -1; discPick = new Set(); setPlan([...planOf(), ...l]); $('disc').focus();
  });
  const count = () => { add.textContent = discPick.size ? `Ajouter ${s(discPick.size, 'base')}` : 'Aucune base cochée'; add.disabled = !discPick.size; };
  const group = (title, list) => el('fieldset', '', el('legend', '', title), ...list.map((n) => {
    const there = LI.has(n, listed), c = Object.assign(el('input'), { type: 'checkbox', checked: there || discPick.has(n), disabled: there });
    c.addEventListener('change', () => { if (c.checked) discPick.add(n); else discPick.delete(n); count(); });
    return el('label', there ? 'there' : '', c, el('span', '', n, el('em', '', there ? 'déjà dans votre liste' : where(n))));
  }));
  count();
  const links = D.from.flatMap(([n, href], i) => [i ? ', ' : '', Object.assign(el('a', '', n), { href, target: '_blank', rel: 'noopener' })]);
  box.append(el('div', 'discp', group('Pour commencer', D.main), group('Selon votre sujet', D.more), group('Dans toutes les disciplines', LI.ALL),
    el('p', 'muted', 'D’après les guides de : ', ...links, '. Les bases de la dernière section sont une suggestion d’Helike. L’accès dépend de votre bibliothèque : elle peut aussi vous conseiller.'),
    el('div', 'disca', add, btn('act', 'Fermer', () => { disc = -1; render(); $('disc').focus(); }))));
  return box;
}

// Question de recherche : modifiable en cours de route, chaque version gardée avec sa date (guide.q au départ, puis guide.qs)
let asking = false;
const askOf = (g) => (g ? (g.qs && g.qs.length ? g.qs.at(-1).q : g.q.trim()) : '');
function question(d) {
  const g = guideOf(), cur = askOf(g), old = g && g.qs ? g.qs : [];
  if (!asking) {
    const open = () => { asking = true; render(); $('askQ').focus(); };
    if (!cur) return btn('link ask0', '✎ Ajouter votre question de recherche', open);
    const pen = btn('x pen', '✎', open); pen.title = 'Affiner la question'; pen.setAttribute('aria-label', 'Affiner la question de recherche');
    const first = g.go || (d.es[0] || {}).createdAt, all = [{ q: g.q.trim(), at: first }, ...old].reverse();
    return el('div', 'ask', el('div', 'askl', el('p', '', cur), pen), old.length ? el('details', '', el('summary', '', `Affinée ${s(old.length, 'fois', 'fois')}, voir les versions`),
      el('ol', '', ...all.map((v, i) => el('li', i ? '' : 'now', el('span', 'muted', (v.at ? long(new Date(v.at)) : 'Au départ') + (i === all.length - 1 ? ', question de départ' : i ? '' : ', version actuelle')), el('p', '', v.q), v.why ? el('p', 'muted', v.why) : null)))) : null);
  }
  const q = Object.assign(el('textarea'), { id: 'askQ', rows: 2, value: cur, maxLength: 1000 }); q.setAttribute('aria-label', 'Question de recherche');
  const why = Object.assign(el('input'), { type: 'text', id: 'askWhy', maxLength: 300, placeholder: 'Pourquoi ce changement ? (facultatif)' }); why.setAttribute('aria-label', 'Pourquoi ce changement ?');
  const close = () => { asking = false; render(); };
  const save = (fix) => {
    const v = q.value.trim(), x = structuredClone(g || newGuide()); if (!v || v === cur) return close();
    if (!cur) x.q = v; else if (!fix) x.qs = [...(x.qs || []), { q: v, at: new Date().toISOString(), why: why.value.trim() }]; else if (old.length) x.qs.at(-1).q = v; else x.q = v;
    if (!x.go) x.go = (d.es[0] || d.ps[0] || { createdAt: new Date().toISOString() }).createdAt;
    asking = false; setMine('guide', x);
  };
  return el('div', 'ask', q, cur ? why : null, el('div', 'disca', btn('act main-act', cur ? 'Garder comme nouvelle version' : 'Enregistrer', () => save(false)), cur ? btn('act', 'Simple correction', () => save(true)) : null, btn('act', 'Annuler', close)),
    cur ? el('p', 'muted', 'La nouvelle version s’ajoute à l’historique. Une simple correction, comme une faute de frappe, remplace le texte sans laisser de trace.') : null);
}

// Menu ouvert par un bouton, placé sous lui (ou au-dessus s'il manque de place)
function drop(b, m) {
  m.popover = 'auto'; b.popoverTargetElement = m;
  const close = (ev) => { if (!m.contains(ev.target)) m.hidePopover(); };
  m.hidden = true; m.addEventListener('beforetoggle', (ev) => { m.hidden = ev.newState !== 'open'; });
  m.addEventListener('toggle', (ev) => {
    if (ev.newState !== 'open') { removeEventListener('scroll', close, true); return; }
    const r = b.getBoundingClientRect(), below = r.bottom + 4 + m.offsetHeight < innerHeight || r.top < m.offsetHeight;
    m.style.left = Math.max(8, r.right - m.offsetWidth) + 'px'; m.style.top = Math.max(8, Math.min(below ? r.bottom + 4 : r.top - 4 - m.offsetHeight, innerHeight - m.offsetHeight - 8)) + 'px'; m.classList.add('on');
    m.querySelector('button').focus({ preventScroll: true }); addEventListener('scroll', close, true);
  });
}
// Menu « ⋯ » d'une ligne : un seul choix pour l'instant
let asideOpen = false;
function dots(name) {
  const b = btn('dots', '⋯'), m = el('div', 'menu', btn('', 'Écarter cette base', () => { m.hidePopover(); asideOpen = false; setSkip([...skipOf(), name]); document.querySelector('.aside summary')?.focus(); }));
  b.title = 'Options'; b.setAttribute('aria-label', `Options pour ${name}`); drop(b, m);
  return el('div', '', b, m);
}
function vue(d) {
  const fresh = d.ps.filter((p) => !p.exportedAt).length, n = d.goal, goal = goalOf();
  const pct = (x, of) => (of ? Math.floor(x / of * 100) : 0);
  const meter = (label, x, of, sub, fin) => {
    const bar = el('div', 'meter' + (fin ? ' fin' : ''), el('i')); bar.firstChild.style.width = Math.min(100, pct(x, of)) + '%';
    bar.setAttribute('role', 'progressbar'); bar.setAttribute('aria-label', label); bar.setAttribute('aria-valuenow', Math.min(100, pct(x, of))); bar.setAttribute('aria-valuemin', 0); bar.setAttribute('aria-valuemax', 100);
    return el('div', '', el('span', '', label), el('b', '', num(pct(x, of)), el('small', '', ' %')), bar, el('em', '', `${num(x)} sur ${num(of)}`, sub ? ', ' + sub : ''));
  };
  const old = d.listed.filter((b) => b.state === 'old').length;
  const edit = btn('link', goal ? 'Modifier l’objectif' : 'Fixer un objectif', () => {
    const inp = Object.assign(el('input'), { type: 'number', id: 'goalInput', min: 0, max: 100000, value: goal || '', placeholder: 'ex. 40' });
    inp.setAttribute('aria-label', 'Nombre de textes épinglés visé, vide pour aucun');
    const f = el('form', 'goal', inp, el('button', '', 'OK'));
    f.addEventListener('submit', (ev) => { ev.preventDefault(); prefs.goal[project] = Math.max(0, Math.min(100000, Math.round(Number(inp.value) || 0))); savePrefs(); render(); });
    edit.replaceWith(f); inp.focus(); inp.select();
  });
  const texts = goal ? meter('Textes épinglés', d.ps.length, goal, '') : el('div', '', el('span', '', 'Textes épinglés'), el('b', '', num(d.ps.length)), el('em', '', fresh ? `${num(fresh)} à exporter` : d.ps.length ? 'tous exportés' : 'aucun pour l’instant'));
  texts.append(edit);
  const figs = el('div', 'figs',
    meter('Bases consultées', d.seen, n, ''),
    meter('Recherches finales choisies', d.final, n, old ? `${num(old)} à relancer` : '', true),
    texts);
  const band = el('div', 'band'); // le même que dans le journal, une barre par recherche finale
  JRBand.render(band, d.es, { showOverlap: false, onPick: (e) => { eqBase = rowOf(e); show('equations'); }, onOthers: () => $('parcours').scrollIntoView() });

  const items = todo(d), cut = allTodo ? items : items.slice(0, 5);
  const left = el('div', '', el('h2', '', 'À faire ensuite'),
    items.length ? el('ul', 'todo', ...cut.map(([t, why, a]) => el('li', '', el('div', '', el('b', '', t), el('span', '', why)), a))) : el('p', 'empty', !d.es.length ? 'Ouvrez une première base et lancez-y votre équation : Helike consigne la recherche.' : 'Rien en attente : chaque base consultée a une recherche finale récente.'));
  if (items.length > cut.length) left.append(btn('more', `Voir ${s(items.length - cut.length, 'autre')}`, () => { allTodo = true; render(); }));
  // Bases à consulter : la liste que l'utilisateur compose
  const wait = el('div', 'wait', el('h2', '', 'Bases à consulter'));
  const gd = guideOf();
  if (d.waiting.length) wait.append(el('ul', '', ...d.waiting.map((b) => {
    const x = btn('x', '✕', () => setPlan(planOf().filter((k) => k !== b.name))); x.title = 'Retirer de la liste'; x.setAttribute('aria-label', `Retirer ${b.name} de la liste`);
    const eq = gd && eqFor(b.name) ? pickOf(gd, [b.name]).find((y) => eqText(gd, y)) : null;
    const home = HOME[b.name] || (LI.on(b.name).length === 1 || ['ERIC', 'MEDLINE'].includes(b.name) ? HOME[LI.on(b.name)[0]] : null);
    const go = home ? Object.assign(el('a', 'act', 'Ouvrir'), { href: home, target: '_blank', rel: 'noopener' }) : null;
    return el('li', '', badge(b), el('div', 'nm', el('strong', '', b.name), where(b.name) ? el('span', 'tag', where(b.name)) : null, eq ? copyBtn('link', 'Copier l’équation' + (eq.sur ? ` (${eq.sur})` : ''), eqText(gd, eq), b.name) : null), go, x);
  })));
  else wait.append(el('p', 'empty', n ? 'Toutes les bases de votre liste ont été consultées.' : 'Ajoutez les bases que vous comptez consulter pour suivre votre progression.'));
  wait.append(addForm(d), discBox(d));
  const day = d.days.at(-1), right = el('div', 'last');
  if (day) {
    const es = d.es.filter((e) => dayKey(e.createdAt) === day), n = noteOf(day);
    right.append(el('div', '', el('h2', '', 'Dernière séance'), el('p', 'muted', `${long(dayDate(day))}, ${ago(dayDate(day).toISOString())}. ${[...new Set(es.map((e) => e.platform))].join(', ')}`)),
      el('p', n ? 'n' : 'empty', n || 'Aucune note pour la prochaine fois.'),
      btn('act', n ? 'Modifier la note' : 'Écrire une note', () => { sess = { project, day, month: monthOf(day) }; eqBase = ''; show('equations'); const t = document.querySelector('.sess textarea'); if (t) t.focus(); }));
  }

  // Une ligne par base ; le détail par date est dans Historique. Les bases écartées sont rangées sous le tableau
  const offs = d.bases.filter((b) => b.state !== 'ai' && isOff(b)), kept = d.bases.filter((b) => !offs.includes(b));
  const head = el('tr', '', el('th', '', 'Base'), el('th', 'r', 'Recherches'), el('th', 'r when', 'Dernière'), el('th', 'r', 'Résultats'), el('th', 'r wrap', 'Textes épinglés'), el('th', 'dotc'));
  const rows = kept.map((b) => {
    const [cls, label] = STATE[b.state];
    const first = el('div', 'base', badge(b), el('div', 'nm', el('strong', '', b.name), el('span', 'tag ' + cls, label)));
    const go = btn('num', num(b.list.length), () => { eqBase = b.name; show('equations'); }); go.title = 'Voir l’historique'; go.setAttribute('aria-label', `${b.name} : ${s(b.list.length, 'recherche')}, voir l’historique`);
    const last = new Date(b.list.at(-1).createdAt);
    return el('tr', '', el('td', '', first), el('td', 'r', go), el('td', 'r when', fmt(last, { day: 'numeric', month: 'short', ...(last.getFullYear() !== new Date().getFullYear() ? { year: 'numeric' } : {}) })),      el('td', 'r', b.count == null ? '–' : num(b.count) + (b.approx ? ' env.' : '')), el('td', 'r', b.pins ? num(b.pins) : '–'), el('td', 'dotc', b.state === 'ai' ? null : dots(b.name)));
  });
  const sc = el('div', 'scroll', el('table', '', el('thead', '', head), el('tbody', '', ...rows)));
  const aside = offs.length ? el('details', 'aside', el('summary', '', `Bases écartées (${num(offs.length)})`), el('ul', '', ...offs.map((b) => {
    const x = btn('act', 'Reprendre', () => { asideOpen = offs.length > 1; setSkip(unskip([b])); }); x.setAttribute('aria-label', `Reprendre ${b.name}`);
    return el('li', '', badge(b), el('div', 'nm', el('strong', '', b.name), el('span', 'tag', s(b.list.length, 'recherche'))), x);
  }))) : null;
  if (aside) { aside.open = asideOpen; aside.addEventListener('toggle', () => { asideOpen = aside.open; }); }
  const fin = el('p', 'muted finnote', el('b', '', 'Recherche finale : '), 'celle que vous retenez dans une base, une fois l’équation au point. Vous la marquez d’une étoile ★ dans le journal Helike.');
  return [question(d), d.totals.rows.length ? band : null, figs, fin, el('div', 'next', left, wait), day ? right : null, ...(d.bases.length ? [Object.assign(el('h2', '', 'Le parcours, base par base'), { id: 'parcours' }), kept.length ? sc : null, aside] : []), depart(d)].filter(Boolean);
}

/* Différence entre deux équations, mot à mot (plus longue suite commune) */
const toks = (t) => t.match(/"[^"]*"|«[^»]*»|“[^”]*”|[()]|[^\s()"«“]+|["«“]/g) || [];
function diff(a, b) {
  const A = toks(a).slice(0, 600), B = toks(b).slice(0, 600), L = Array.from({ length: A.length + 1 }, () => new Uint16Array(B.length + 1));
  for (let i = A.length - 1; i >= 0; i--) for (let j = B.length - 1; j >= 0; j--) L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const out = []; let i = 0, j = 0;
  while (i < A.length || j < B.length) {
    if (i < A.length && j < B.length && A[i] === B[j]) { out.push(['=', B[j]]); i++; j++; }
    else if (i < A.length && (j >= B.length || L[i + 1][j] >= L[i][j + 1])) out.push(['-', A[i++]]);
    else out.push(['+', B[j++]]);
  }
  return out;
}
function diffEl(prev, cur) {
  const box = el('div', 'eq'); let open = true;
  if (prev == null) { box.append(...JREquation.eqNodes(cur)); return box; }
  diff(prev, cur).forEach(([k, t]) => {
    const par = t === '(' || t === ')', op = /^(AND|OR|NOT|ET|OU|SAUF)$/.test(t);
    if (k === '-' && (par || op)) return; // seuls les mots retirés sont montrés
    if (!open && t !== ')') box.append(' ');
    open = t === '(';
    const inner = op ? el('span', 'op', t) : t;
    box.append(k === '=' || par || op ? inner : el(k === '+' ? 'ins' : 'del', '', inner));
  });
  return box;
}
// Ce qui a changé depuis la recherche p : équation, filtres, puis notes et textes épinglés
function change(e, p, runs, links) {
  const mid = el('div', '', diffEl(p && !e.ai ? p.equation : null, e.equation));
  const f = (l) => l.map((x) => `${x.label} : ${x.value}`), now = f(e.filters), was = p ? f(p.filters) : now;
  const fl = [...now.map((x) => (was.includes(x) ? x : el('ins', '', x))), ...was.filter((x) => !now.includes(x)).map((x) => el('del', '', x))];
  if (fl.length) { const box = el('div', 'f', 'Filtres : '); fl.forEach((x, k) => box.append(k ? ', ' : '', x)); mid.append(box); }
  const n = runs.reduce((a, x) => a + (links.get(x.id) || 0), 0);
  if (n) mid.append(el('div', 'f', `A mené à ${s(n, 'texte épinglé', 'textes épinglés')}.`));
  if (e.note) mid.append(el('div', 'why', '✎ ' + e.note));
  return mid;
}
function result(e, p, fin, max) {
  const right = el('div', 'num');
  if (e.ai) { right.append(el('b', '', e.ai.included == null ? '–' : num(e.ai.included)), el('span', '', 'articles retenus par l’outil')); return right; }
  const ch = p && p.count && e.count != null ? Math.round((e.count - p.count) / p.count * 100) : null;
  right.append(el('b', '', e.count == null ? '–' : num(e.count)), el('span', '', 'résultats' + (ch ? ` (${ch > 0 ? '+' : '−'}${num(Math.abs(ch))} %)` : '')));
  if (max && e.count != null) { const bar = el('div', 'rate' + (fin ? ' fin' : '')); bar.style.width = Math.max(.5, e.count / max * 100) + '%'; right.append(bar); }
  if (fin) right.append(el('div', 'fin-l', '★ Recherche finale'));
  return right;
}
const legend = (t) => el('p', 'dkey vers muted', el('ins', '', 'ajouté'), ' ou ', el('del', '', 'retiré'), ` par rapport à la recherche précédente${t}`);

/* ---------- Historique : le calendrier, puis l'évolution dans une base si on la demande ---------- */
function historique(d) { return eqBase && d.bases.some((b) => b.name === eqBase) ? evolution(d) : agenda(d); }
function evolution(d) {
  const b = d.bases.find((x) => x.name === eqBase);
  const back = btn('link back', '‹ Retour au calendrier', () => { eqBase = ''; render(); document.querySelector('.cal [aria-pressed=true]')?.focus(); });
  const chips = el('div', 'chips', ...d.bases.map((x) => { const c = btn(x === b ? 'on' : '', '', () => { eqBase = x.name; render(); }); c.append(badge(x), x.name, el('span', 'nb', num(x.list.length))); c.setAttribute('aria-label', `${x.name}, ${s(x.list.length, 'recherche')}`); c.setAttribute('aria-pressed', String(x === b)); return c; }));
  // relances de la même recherche regroupées
  const bySig = new Map();
  b.list.forEach((e) => { const k = sig(e); if (bySig.has(k)) bySig.get(k).runs.push(e); else bySig.set(k, { runs: [e] }); });
  const vs = [...bySig.values()], max = Math.max(1, ...b.list.map((e) => e.count || 0)), links = PN.countBySearch(d.ps);
  const lis = vs.map((v, i) => {
    const e = v.runs.at(-1), p = i ? vs[i - 1].runs.at(-1) : null, mid = change(e, p, v.runs, links);
    if (v.runs.length > 1) mid.append(el('div', 'f', 'Lancée ' + v.runs.length + ' fois : ' + v.runs.map((x) => `${long(x.createdAt)} (${x.count == null ? 'nombre inconnu' : num(x.count)})`).join(', ')));
    return el('li', '', el('time', '', fmt(v.runs[0].createdAt, { day: 'numeric', month: 'short', year: 'numeric' })), mid, result(e, p, v.runs.some((x) => x.final) && !e.ai, max));
  });
  return [back, chips, ...(vs.length > 1 && b.state !== 'ai' ? [legend('')] : []), el('ol', 'vers', ...lis)];
}

let sess = { project: '', day: '', month: 0 }; // séance affichée et mois du calendrier (année × 12 + mois)
const monthOf = (k) => +k.slice(0, 4) * 12 + +k.slice(5, 7) - 1;
const week0 = /-(CA|US)\b/.test(navigator.language) ? 0 : 1; // la semaine commence le dimanche au Canada, le lundi ailleurs
function agenda(d) {
  if (!d.days.length) return [el('p', 'empty', 'Aucune recherche consignée dans ce projet.')];
  if (sess.project !== project || !d.days.includes(sess.day)) sess = { project, day: d.days.at(-1), month: monthOf(d.days.at(-1)) };
  const cal = el('div', 'cal'), pane = el('div', 'pane');
  const go = (day) => { sess.day = day; sess.month = monthOf(day); draw(); };
  function draw() { cal.replaceChildren(...calendar(d, go, draw)); pane.replaceChildren(seance(d, sess.day, go)); }
  draw();
  return [el('div', 'agenda', cal, pane)];
}
function calendar(d, go, draw) {
  const y = Math.floor(sess.month / 12), m = sess.month % 12, key = (n) => `${String(y).padStart(4, '0')}-${String(m + 1).padStart(2, '0')}-${String(n).padStart(2, '0')}`;
  const first = dayDate(key(1)), blanks = (first.getDay() - week0 + 7) % 7, last = new Date(first); last.setMonth(m + 1, 0);
  const step = (cls, sign, label, by, off) => { const b = btn('mstep ' + cls, sign, () => { sess.month += by; draw(); const n = document.querySelector('.cal .' + cls); (n.disabled ? document.querySelector('.cal .mstep:not(:disabled)') : n)?.focus(); }); b.setAttribute('aria-label', label); b.disabled = off; return b; };
  const title = el('h2', '', fmt(first, { month: 'long', year: 'numeric' })); title.setAttribute('aria-live', 'polite');
  // bornes : de la première séance à aujourd'hui (ou à la dernière séance, si l'horloge de l'ordinateur retarde)
  const start = d.days[0], today = dayKey(new Date()), end = today > d.days.at(-1) ? today : d.days.at(-1);
  const cells = [];
  for (let i = 0; i < 7; i++) { const c = el('span', 'wd', fmt(new Date(2023, 0, 1 + week0 + i, 12), { weekday: 'narrow' })); c.setAttribute('aria-hidden', 'true'); cells.push(c); }
  for (let i = 0; i < blanks; i++) cells.push(el('span'));
  for (let n = 1; n <= last.getDate(); n++) {
    const k = key(n);
    if (!d.days.includes(k)) { const c = el('span', 'd' + (k < start || k > end ? ' out' : '') + (k === today ? ' today' : ''), String(n)); if (k === today) c.title = 'Aujourd’hui'; cells.push(c); continue; }
    const c = btn('d' + (noteOf(k).trim() ? ' noted' : '') + (k === today ? ' today' : ''), String(n), () => { go(k); document.querySelector('.cal [aria-pressed=true]')?.focus(); });
    c.setAttribute('aria-pressed', String(k === sess.day)); c.setAttribute('aria-label', `Séance du ${long(dayDate(k))}${noteOf(k).trim() ? ', avec une note' : ''}`);
    cells.push(c);
  }
  return [el('div', 'calhead', step('prev', '‹', 'Mois précédent', -1, sess.month <= monthOf(start)), title, step('next1', '›', 'Mois suivant', 1, sess.month >= monthOf(end))),
    el('div', 'grid', ...cells), el('p', 'calkey', 'Séance avec une note')];
}
function seance(d, day, go) {
  const es = d.es.filter((e) => dayKey(e.createdAt) === day), ps = d.ps.filter((p) => dayKey(p.createdAt) === day);
  const ts = [...es, ...ps].map((x) => x.createdAt).sort(), bases = new Set(es.map((e) => e.platform));
  const parts = [es.length ? `${s(es.length, 'recherche')} dans ${s(bases.size, 'base')}` : '', ps.length ? s(ps.length, 'texte épinglé', 'textes épinglés') : '', hour(ts[0]) + (hour(ts[0]) !== hour(ts.at(-1)) ? ' à ' + hour(ts.at(-1)) : '')];
  // les recherches du jour, par base ; une même recherche relancée dans la journée ne prend qu'une ligne
  const groups = new Map(), links = PN.countBySearch(d.ps);
  es.forEach((e) => {
    const bs = d.bases.filter((b) => b.list.includes(e)), k = bs.length === 1 ? bs[0].name : e.platform;
    if (!groups.has(k)) groups.set(k, { b: bs[0], bySig: new Map() });
    const m = groups.get(k).bySig, g = sig(e); if (m.has(g)) m.get(g).push(e); else m.set(g, [e]);
  });
  let changed = false;
  const secs = [...groups].map(([name, { b, bySig }]) => {
    const lis = [...bySig.values()].map((runs) => {
      const e = runs.at(-1), before = b.list.slice(0, b.list.indexOf(runs[0])), same = before.findLast((x) => sig(x) === sig(e)), p = same || before.at(-1) || null;
      const mid = change(e, p, runs, links); if (mid.querySelector('ins, del')) changed = true;
      if (same) mid.append(el('div', 'f', `Déjà lancée le ${long(same.createdAt)}.`));
      if (runs.length > 1) mid.append(el('div', 'f', `Lancée ${runs.length} fois ce jour-là.`));
      return el('li', '', mid, result(e, p, runs.some((x) => x.final) && !e.ai));
    });
    const head = el('div', 'gh', el('h3', '', badge(b), name));
    if (b.list.length > lis.length) { const all = btn('link', 'Voir l’évolution', () => { eqBase = b.name; render(); scrollTo(0, 0); document.querySelector('.back')?.focus(); }); all.setAttribute('aria-label', `Voir l’évolution des équations dans ${b.name}`); head.append(all); }
    return el('section', 'grp', head, el('ol', 'vers', ...lis));
  });
  if (ps.length) secs.push(el('section', 'grp', el('div', 'gh', el('h3', '', plural(ps.length, 'Texte épinglé', 'Textes épinglés'))), el('ul', 'pinned', ...ps.map((p) => el('li', '', p.meta.title)))));
  const ta = Object.assign(el('textarea'), { id: 'note-' + day, value: noteOf(day), placeholder: 'Où j’en suis, quoi essayer…', maxLength: 5000 });
  ta.addEventListener('input', () => { (prefs.notes[project] ||= {})[day] = ta.value; savePrefs(); document.querySelector('.cal [aria-pressed=true]')?.classList.toggle('noted', !!ta.value.trim()); });
  const lab = el('label', '', 'Pour la prochaine fois'); lab.htmlFor = ta.id;
  const i = d.days.indexOf(day), move = (label, k) => { const b = btn('link', label, () => { go(k); [...document.querySelectorAll('.sessnav button')].find((x) => x.textContent === label && !x.disabled)?.focus(); }); b.disabled = !k; return b; };
  return el('article', 'sess', el('h2', '', fmt(dayDate(day), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })), el('p', 'meta', parts.filter(Boolean).join(', ')), changed ? legend(' dans la même base') : null, ...secs, el('div', 'sessnote', lab, ta),
    ...(d.days.length > 1 ? [el('div', 'sessnav', move('Séance précédente', d.days[i - 1]), move('Séance suivante', d.days[i + 1]))] : []));
}

/* ---------- Rapports : les mêmes que dans l'extension, produits par le même code ---------- */
const saveFile = (name, data, type) => { const url = URL.createObjectURL(new Blob([data], { type })), a = Object.assign(el('a'), { href: url, download: name }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000); };
// le PDF passe par la fenêtre d'impression, depuis un cadre caché ; son titre donne le nom du fichier
function printPage(name, html) {
  document.getElementById('printFrame')?.remove();
  const f = Object.assign(el('iframe'), { id: 'printFrame', title: 'Rapport à imprimer' });
  f.addEventListener('load', () => { f.contentDocument.title = name; f.contentWindow.focus(); f.contentWindow.print(); }, { once: true });
  f.srcdoc = html; document.body.append(f);
}
function report(kind, format, a) {
  const d = read(), A = JRAnnex, name = (project || T('project.none')) + (isDemo() ? ' (projet d’exemple, nombres inventés)' : '');
  const file = `${T({ over: 'file.over', log: 'file.annex', full: 'file.full' }[kind])}-${(project || 'journal').replace(/[^\p{L}\p{N}]+/gu, '-').toLowerCase()}-${dayKey(new Date())}`;
  const make = {
    over: { docx: () => A.overviewDocx(d.es, name, d.ps), pdf: () => A.overviewHTML(d.es, name, d.ps), csv: () => A.overviewCSV(d.es, name, d.ps) },
    log: { docx: () => A.toDocx(d.es, name, entries, d.ps), pdf: () => A.toHTML(d.es, name, entries, d.ps), csv: () => X.toCSV(d.es) },
    full: { docx: () => A.fullDocx(d.es, name, entries, d.ps, a), pdf: () => A.fullHTML(d.es, name, entries, d.ps, a), csv: () => A.fullCSV(d.es, entries, a) },
  }[kind][format]();
  if (format === 'pdf') printPage(file, make);
  else saveFile(`${file}.${format}`, make, format === 'csv' ? 'text/csv;charset=utf-8' : 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
}
// Rapport complet et diagramme : en pleine page, à la place du tableau de bord
function page(open) {
  closePage(); const top = scrollY;
  opened = open($('report'), () => { opened = null; $('app').classList.remove('reporting'); scrollTo(0, top); $('exportBtn').focus({ preventScroll: true }); });
  $('app').classList.add('reporting'); $('report').scrollIntoView(); document.querySelector('.ps-back').focus({ preventScroll: true });
}
const closePage = () => { if (opened) opened.close(); };
function exportMenu() {
  const m = $('exportMenu'), go = (fn) => () => { m.hidePopover(); fn(); };
  const sec = (key, ...bs) => el('section', '', el('h3', '', T('export.sec.' + key)), el('p', '', T(`export.sec.${key}.d`)), el('div', 'fmt', ...bs));
  const three = (kind) => [['docx', 'Word'], ['pdf', 'PDF'], ['csv', 'CSV']].map(([f, label]) => { const b = btn(kind === 'log' && f === 'docx' ? 'dflt' : '', label, go(() => report(kind, f))); b.setAttribute('aria-label', `${T('export.sec.' + kind)}, ${label}`); return b; });
  m.append(sec('over', ...three('over')), sec('log', ...three('log')), sec('full', btn('', T('export.full.btn'), go(() => {
    const d = read(), at = project;
    page((box, onClose) => JRPrismaForm.open(box, { answers: PR.clean(at in prefs.rapport ? prefs.rapport[at] : at ? own(answers, at) : null),
      data: () => { const list = entries.filter((e) => e.project === at); return { list, all: entries, scope: `${at || T('project.none')} : ${s(list.length, 'recherche')}` }; },
      onSave: (a) => { prefs.rapport[at] = PR.clean(a); savePrefs(); }, onExport: (f, a) => report('full', f, a), onClose }));
  }))));
  m.append(el('section', '', el('h3', '', 'Diagramme PRISMA'), el('p', '', 'La figure du tri, pour une revue systématique'), el('div', 'fmt', btn('', 'Remplir et exporter…', go(flux)))));
  drop($('exportBtn'), m);
}
function flux() {
  const d = read(), at = project, title = `Diagramme PRISMA : ${at || T('project.none')}${isDemo() ? ' (projet d’exemple, nombres inventés)' : ''}`;
  const file = `helike-diagramme-prisma-${isDemo() ? 'exemple-' : ''}${(at || 'journal').replace(/[^\p{L}\p{N}]+/gu, '-').toLowerCase()}-${dayKey(new Date())}`;
  page((box, onClose) => FX.open(box, { title, back: T('ps.back'), onClose, totals: d.totals, tried: d.bases.filter((b) => b.state === 'open' && !isOff(b)).map((b) => b.name), ai: d.es.some((e) => e.ai),
    answers: FX.clean(mine('flux', {})), onSave: (a) => { prefs.flux[at] = a; savePrefs(); },
    onExport: async (f, s, c) => {
      if (f === 'pdf') { printPage(file, FX.html(s, c, title)); return; }
      try { const img = await FX.png(s); saveFile(`${file}.${f}`, f === 'png' ? img : FX.docx(img, s, c, title), f === 'png' ? 'image/png' : 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'); }
      catch (_) { closePage(); say('Ce navigateur n’a pas pu créer l’image. Essayez le format PDF.'); }
    } }));
}
exportMenu();

/* ---------- Affichage ---------- */

/* ---------- Statistiques ---------- */
const plural = (n, one, many) => (n > 1 ? many : one);
// colonnes verticales : une valeur par séance ou par année
function columns(rows, label) {
  const max = Math.max(1, ...rows.map((r) => r.n));
  return el('div', 'scroll', el('div', 'cols', ...rows.map((r) => {
    const bar = el('i'); bar.style.height = r.n / max * 130 + 'px';
    const c = el('div', 'col', el('b', '', num(r.n)), bar, el('span', '', r.name));
    c.tabIndex = 0; c.setAttribute('aria-label', `${r.name} : ${label(r.n)}`);
    if (r.tip) tipFor(c, r.tip);
    return c;
  })));
}
function stats(d) {
  if (!d.ps.length) return [el('p', 'empty', 'Les statistiques apparaîtront dès le premier texte épinglé dans Helike.')];
  const from = (p) => d.from.get(p);
  const names = [...new Set([...d.bases.map((b) => b.name), ...d.ps.flatMap(from)])];
  const rows = names.map((name) => {
    const ps = d.ps.filter((p) => from(p).includes(name)), only = ps.filter((p) => from(p).length === 1).length;
    const b = d.bases.find((x) => x.name === name);
    return { name, b, n: ps.length, only, runs: b ? b.list.length : 0 };
  }).sort((a, b) => b.n - a.n || a.name.localeCompare(b.name, 'fr'));
  const max = Math.max(...rows.map((r) => r.n));
  const orphan = d.ps.filter((p) => !p.sources.length).length, guessed = d.ps.filter((p) => p.sources.some((x) => x.guessed)).length;
  const baseT = el('table', 'yield', el('thead', '', el('tr', '', el('th', '', 'Base'), el('th', 'w', 'Textes épinglés'), el('th', 'r', 'Trouvés seulement ici'), el('th', 'r', 'Recherches'))),
    el('tbody', '', ...rows.map((r) => {
      const track = el('div', 'stack2'); const a = el('i', 'only'), c = el('i', 'also');
      a.style.width = r.only / max * 100 + '%'; c.style.width = (r.n - r.only) / max * 100 + '%';
      if (r.only) track.append(a); if (r.n - r.only) track.append(c);
      const cell = el('div', 'barcell', track, el('b', '', num(r.n)));
      return el('tr', '', el('td', '', el('div', 'base', r.b ? badge(r.b) : logo(r.name), el('strong', '', r.name))), el('td', 'w', cell), el('td', 'r', num(r.only)), el('td', 'r', num(r.runs)));
    })));
  const sw = (cls, t) => el('span', '', el('i', cls), t);
  const notes = [orphan ? `${s(orphan, 'texte épinglé', 'textes épinglés')} sans provenance connue.` : '', guessed ? `${s(guessed, 'provenance supposée', 'provenances supposées')} par Helike.` : ''].filter(Boolean).join(' ');

  // rendement par équation, relances regroupées
  const eqs = new Map();
  d.es.forEach((e) => { const k = sig(e); if (!eqs.has(k)) eqs.set(k, { e, ids: new Set() }); const g = eqs.get(k); g.ids.add(e.id); g.e = e; });
  const er = [...eqs.values()].map((g) => ({ ...g, n: d.ps.filter((p) => p.sources.some((x) => g.ids.has(x.entryId))).length })).sort((a, b) => b.n - a.n);
  const good = er.filter((x) => x.n), none = er.length - good.length, m2 = good.length ? good[0].n : 1;
  const eqList = el('ol', 'eqrank', ...good.slice(0, 8).map((x) => {
    const bar = el('div', 'rate' + (x.e.final && !x.e.ai ? ' fin' : '')); bar.style.width = x.n / m2 * 100 + '%';
    return el('li', '', el('div', '', el('strong', '', x.e.platform), x.e.final && !x.e.ai ? el('span', 'fin-l', '  ★ Recherche finale') : null, el('div', '', eqEl(x.e.equation))),
      el('div', 'num', el('b', '', num(x.n)), el('span', '', plural(x.n, 'texte épinglé', 'textes épinglés') + (x.e.count ? ` pour ${s(x.e.count, 'résultat')}` : '')), bar));
  }));

  const perDay = d.days.map((k) => { const ps = d.ps.filter((p) => dayKey(p.createdAt) === k); return { name: fmt(dayDate(k), { day: 'numeric', month: 'short' }), n: ps.length, tip: ps.length ? () => ps.map((p) => el('p', '', p.meta.title)) : null }; });
  const years = d.ps.map((p) => parseInt(p.meta.year, 10)).filter((y) => y > 1500 && y < 2200), yr = [];
  if (years.length) {
    const lo = Math.min(...years), hi = Math.max(...years), step = hi - lo > 60 ? 10 : hi - lo > 11 ? 5 : 1;
    for (let y = Math.floor(lo / step) * step; y <= hi; y += step) yr.push({ name: step > 1 ? `${y}-${y + step - 1}` : String(y), n: years.filter((v) => v >= y && v < y + step).length });
  }
  const jr = new Map(); d.ps.forEach((p) => { const j = p.meta.journal; if (j) jr.set(j, (jr.get(j) || 0) + 1); });
  const js = [...jr].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'fr')).slice(0, 6);
  const best = [...rows].sort((a, b) => b.only - a.only)[0];
  return [
    el('section', 'st', el('h2', '', 'Ce que rapporte chaque base'),
      el('p', 'lead', best.only ? `${best.name} a apporté ${s(best.only, 'texte épinglé', 'textes épinglés')} que vous n’avez pris nulle part ailleurs.` : 'Chaque texte a été épinglé depuis plusieurs bases.'),
      el('div', 'scroll', baseT), el('p', 'key', sw('only', 'épinglés depuis cette base seulement'), sw('also', 'épinglés aussi depuis une autre base')), notes ? el('p', 'muted', notes) : null),
    el('section', 'st', el('h2', '', 'Les équations qui ont mené à des textes épinglés'),
      good.length ? eqList : el('p', 'empty', 'Aucun texte épinglé n’est rattaché à une recherche.'),
      none ? el('p', 'muted', `${s(none, 'autre équation', 'autres équations')} sans texte épinglé.`) : null),
    el('section', 'st', el('h2', '', 'Textes épinglés par séance'), columns(perDay, (n) => s(n, 'texte épinglé', 'textes épinglés')),
      el('p', 'muted', 'Si le nombre reste bas alors que vous variez les bases et les équations, la recherche approche peut-être de la saturation.')),
    el('div', 'folds', el('details', 'fold', el('summary', '', 'Années de publication'), yr.length ? columns(yr, (n) => s(n, 'texte épinglé', 'textes épinglés')) : el('p', 'empty', 'Années inconnues.')),
      el('details', 'fold', el('summary', '', 'Revues les plus présentes'), js.length ? el('ul', 'plain', ...js.map(([j, n]) => el('li', '', el('span', '', j), el('b', '', num(n))))) : el('p', 'empty', 'Aucune revue connue.'))),
  ];
}

/* ---------- Vérifications : articles témoins et PRISMA-S ---------- */
// Onglet masqué pour le moment (pas dans VIEWS). Ce qui y a été saisi reste enregistré : prefs.wit, marks et ps.
const MARK = { '': ['?', 'pas encore vérifié'], oui: ['✓', 'trouvé'], non: ['✕', 'pas trouvé'], na: ['–', 'absent de cette base'] };
const NEXT = { '': 'oui', oui: 'non', non: 'na', na: '' };
const flat = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const doiOf = (t) => ((String(t).match(/10\.\d{4,9}\/\S+/) || [''])[0]).toLowerCase().replace(/[.,;)]+$/, '');
const pinOfWit = (d, w) => d.ps.find((p) => { const x = doiOf(w.title); return x ? p.meta.doi.toLowerCase() === x : flat(p.meta.title) === flat(w.title); });
function temoins(d) {
  const wit = mine('wit', []), marks = mine('marks', {});
  // une colonne par base classique : sa recherche finale, sinon la dernière lancée
  const cols = d.bases.filter((b) => b.state !== 'ai' && !isOff(b)).map((b) => ({ b, e: b.fin.at(-1) || b.list.at(-1) }));
  const state = (w, c) => {
    const hand = own(own(marks, w.id), c.e.id); if (hand !== undefined) return [hand, false];
    const p = pinOfWit(d, w), ids = c.b.list.filter((e) => sig(e) === sig(c.e)).map((e) => e.id);
    return p && p.sources.some((x) => !x.guessed && ids.includes(x.entryId)) ? ['oui', true] : ['', false];
  };
  const box = el('section', 'st', el('h2', '', 'Articles témoins'), el('p', 'lead', 'Des articles que votre recherche doit absolument retrouver. S’il en manque un, l’équation est sans doute à élargir.'));
  if (wit.length && cols.length) {
    const found = wit.filter((w) => cols.some((c) => state(w, c)[0] === 'oui')).length;
    const score = (c) => { const v = wit.map((w) => state(w, c)[0]).filter((x) => x === 'oui' || x === 'non'); return v.length ? `${v.filter((x) => x === 'oui').length} sur ${v.length}` : '–'; };
    const rows = wit.map((w) => {
      const x = btn('x skip', 'Retirer', () => { const m = { ...marks }; delete m[w.id]; prefs.marks[project] = m; setMine('wit', wit.filter((k) => k.id !== w.id)); }); x.setAttribute('aria-label', `Retirer ${w.title}`);
      const p = pinOfWit(d, w);
      return el('tr', '', el('td', '', el('div', 'base', el('div', 'nm', p && doiOf(w.title) ? p.meta.title : w.title), x)), ...cols.map((c) => {
        const [st, auto] = state(w, c), b = btn('mark m-' + (st || 'vide'), MARK[st][0], () => { setMine('marks', { ...marks, [w.id]: { ...marks[w.id], [c.e.id]: NEXT[st] } }); const again = document.getElementById(b.id); if (again) again.focus(); });
        b.id = `m-${w.id}-${c.e.id}`; b.title = MARK[st][1] + (auto ? ', d’après vos textes épinglés' : ''); b.setAttribute('aria-label', `${w.title}, ${c.b.name} : ${b.title}`);
        return el('td', '', b);
      }));
    });
    const foot = el('tr', 'foot', el('td', '', 'Trouvés parmi ceux vérifiés'), ...cols.map((c) => el('td', '', score(c))));
    box.append(el('p', '', el('b', '', `${num(found)} sur ${num(wit.length)}`), ` ${plural(wit.length, 'article témoin retrouvé', 'articles témoins retrouvés')} par au moins une base.`),
      el('div', 'scroll', el('table', 'wit', el('thead', '', el('tr', '', el('th', '', 'Article'), ...cols.map((c) => el('th', '', c.b.name, el('span', 'tag', c.b.fin.length ? '★ finale' : 'dernière'))))), el('tbody', '', ...rows, foot))),
      el('p', 'key', ...Object.entries(MARK).map(([k, [c, t]]) => el('span', '', el('span', 'mark m-' + (k || 'vide'), c), ' ' + t))),
      el('p', 'muted', 'Cliquez sur une case pour changer son état. Pour vérifier, relancez l’équation dans la base en y ajoutant le titre de l’article, avec Helike en pause pour ne pas consigner cet essai.'));
  } else if (wit.length) box.append(el('ul', 'plain', ...wit.map((w) => el('li', '', w.title))), el('p', 'muted', 'La grille apparaîtra après votre première recherche.'));
  const inp = Object.assign(el('input'), { type: 'text', id: 'witInput', placeholder: 'Titre ou DOI d’un article clé…', maxLength: 400 }); inp.setAttribute('aria-label', 'Titre ou DOI d’un article témoin'); inp.setAttribute('list', 'witList');
  const dl = el('datalist', '', ...d.ps.map((p) => Object.assign(el('option'), { value: p.meta.title }))); dl.id = 'witList';
  const f = el('form', 'addb half', inp, el('button', '', 'Ajouter'), dl);
  f.addEventListener('submit', (ev) => { ev.preventDefault(); const v = inp.value.trim(); if (!v || wit.some((w) => flat(w.title) === flat(v))) return; setMine('wit', [...wit, { id: 'w' + Date.now().toString(36), title: v }]); $('witInput').focus(); });
  box.append(f); return box;
}

// Les 16 éléments de PRISMA-S (Rethlefsen et al., 2021), formulés dans nos mots.
const PS = [
  [1, 'Nom des bases', 'Chaque base et la plateforme utilisée.'], [2, 'Bases interrogées ensemble', 'Si une plateforme a cherché dans plusieurs bases à la fois, les nommer toutes.'],
  [3, 'Registres d’études', 'Les registres consultés, comme ClinicalTrials.gov.'], [4, 'Ressources en ligne et dépouillement', 'Sites, sommaires de revues ou actes parcourus, et comment.'],
  [5, 'Recherche par citations', 'Références citées ou citantes examinées, et avec quel outil.'], [6, 'Contacts', 'Auteurs ou experts sollicités pour trouver d’autres études.'],
  [7, 'Autres méthodes', 'Toute autre source ou façon de chercher.'], [8, 'Équations complètes', 'Chaque équation telle qu’elle a été lancée.'],
  [9, 'Limites et restrictions', 'Les limites appliquées et leur justification, ou l’absence de limites.'], [10, 'Filtres de recherche publiés', 'Les filtres méthodologiques repris d’une publication, avec leur référence.'],
  [11, 'Travaux antérieurs', 'Les équations reprises ou adaptées d’une autre revue.'], [12, 'Mises à jour', 'Comment la recherche a été actualisée : relances, alertes.'],
  [13, 'Dates des recherches', 'La date de la dernière recherche dans chaque base.'], [14, 'Révision par les pairs', 'Si quelqu’un, comme un bibliothécaire, a révisé les équations.'],
  [15, 'Nombre de résultats', 'Le nombre de résultats de chaque base et de chaque autre source.'], [16, 'Dédoublonnage', 'La méthode et le logiciel utilisés pour retirer les doublons.'],
];
function psState(d) {
  const mineP = mine('ps', {}), fins = d.es.filter((e) => e.final && !e.ai), lim = fins.some((e) => e.filters.length);
  const ai = d.bases.filter((b) => b.state === 'ai').map((b) => b.name), reg = d.bases.some((b) => b.name === 'ClinicalTrials.gov');
  // une recherche finale lancée plus d'une fois
  const times = new Map(); if (fins.length) d.es.forEach((e) => { const k = sig(e); times.set(k, (times.get(k) || 0) + 1); });
  const rerun = fins.some((e) => times.get(sig(e)) > 1);
  return PS.map(([n, name, what]) => {
    const v = mineP[n] || {}; let auto = null, hint = '';
    if ([1, 8, 13, 15].includes(n)) {
      const lack = n === 15 && fins.some((e) => e.count == null);
      auto = fins.length > 0 && !lack;
      hint = !fins.length ? 'Choisissez d’abord vos recherches finales dans Helike.' : lack ? 'Une recherche finale n’a pas de nombre de résultats.' : 'Déjà dans l’annexe Helike.';
    }
    if (n === 9 && fins.length) hint = lim ? 'Les filtres sont dans l’annexe Helike. Il reste à les justifier.' : 'Aucun filtre dans vos recherches finales : dites-le.';
    if (n === 7 && ai.length) hint = `Vous avez utilisé ${ai.join(', ')} : à mentionner ici.`;
    if (n === 3 && reg) hint = 'Vous avez consulté ClinicalTrials.gov : à mentionner ici.';
    if (n === 12 && rerun) hint = 'Vous avez relancé des recherches finales : les dates sont dans le journal.';
    return { n, name, what, hint, auto, st: auto !== null ? (auto ? 'fait' : '') : v.st || '', txt: v.txt || '' };
  });
}
function prismas(d) {
  const list = psState(d), done = list.filter((x) => x.st).length;
  const setP = (n, patch, draw) => { const all = { ...mine('ps', {}) }; all[n] = { ...all[n], ...patch }; setMine('ps', all, draw); };
  const bar = el('div', 'meter', el('i')); bar.firstChild.style.width = done / 16 * 100 + '%';
  const copy = btn('act', 'Copier mes textes', async () => {
    const L = psState(d).filter((x) => x.txt.trim()).map((x) => `${x.name} : ${x.txt.trim()}`);
    try { await navigator.clipboard.writeText(L.join('\n')); copy.textContent = L.length ? 'Copié' : 'Rien à copier'; } catch (_) { copy.textContent = 'Copie refusée'; }
    setTimeout(() => { copy.textContent = 'Copier mes textes'; }, 1800);
  });
  const rows = list.map((x) => {
    const right = el('div', 'psr');
    if (x.auto !== null) right.append(el('span', x.auto ? 'tag ok' : 'tag warn', x.auto ? '✓ Fait par Helike' : 'À compléter'));
    else {
      const sel = el('select', '', ...[['', 'À faire'], ['fait', 'Fait'], ['so', 'Sans objet']].map(([v, t]) => Object.assign(el('option', '', t), { value: v })));
      sel.value = x.st; sel.id = 'ps-' + x.n; sel.setAttribute('aria-label', `${x.name} : état`);
      sel.addEventListener('change', () => { setP(x.n, { st: sel.value }); const again = $('ps-' + x.n); if (again) again.focus(); });
      right.append(sel);
    }
    const mid = el('div', '', el('b', '', x.name), el('span', '', x.what), x.hint && x.auto === null ? el('span', 'warm', x.hint) : x.auto === false ? el('span', 'warm', x.hint) : null);
    if (x.auto === null && x.st !== 'so') {
      const ta = Object.assign(el('textarea'), { id: 'pst-' + x.n, rows: 1, value: x.txt, placeholder: 'Ce que vous écrirez dans votre méthode…', maxLength: 3000 }); ta.setAttribute('aria-label', `${x.name} : votre texte`);
      ta.addEventListener('input', () => setP(x.n, { txt: ta.value }, false)); mid.append(ta);
    }
    return el('li', x.st ? 'done' : '', el('span', 'n', String(x.n)), mid, right);
  });
  const src = Object.assign(el('a', '', 'Rethlefsen et al., 2021'), { href: 'https://doi.org/10.1186/s13643-020-01542-z', target: '_blank', rel: 'noopener' });
  return el('section', 'st', el('div', 'sth', el('h2', '', 'Prêt pour PRISMA-S'), copy), el('p', 'lead', `${done} éléments sur 16 réglés.`), bar, el('ol', 'ps', ...rows),
    el('p', 'muted', 'D’après PRISMA-S (', src, '). Les descriptions sont résumées : consultez la source avant de remettre votre revue.'));
}
const verif = (d) => [temoins(d), prismas(d)];

/* ---------- Préparation : l'étape de départ d'une nouvelle recherche, figée une fois la recherche lancée (guide.go) ---------- */
const SY = HelikeSyntaxe, TH = { mesh: ['MeSH', 'https://www.ncbi.nlm.nih.gov/mesh/'], eric: ['ERIC', 'https://eric.ed.gov/?ti=all'], apa: ['APA', null] };
// Équations proposées pour la liste : une par base. ERIC et APA PsycInfo ont deux syntaxes au choix, gardées dans guide.bases.
const EQ = [['pubmed'], ['eric', 'eric-pq'], ['psy', 'psy-pq'], ['scopus'], ['wos']].map((ids) => ids.map((id) => SY.BASES.find((b) => b.id === id)));
const eqFor = (name) => EQ.find((v) => v.some((b) => b.name === name || (b.base === name && b.base !== 'ProQuest' && b.base !== 'Ovid')) || (name === 'MEDLINE' && v[0].id === 'pubmed'));
let thOpen = new Set(); // concepts dont les descripteurs sont dépliés
const newGuide = () => ({ q: '', bases: ['pubmed', 'eric', 'psy', 'scopus', 'wos'], own: {}, concepts: [{}, {}] });
const guideOf = () => prefs.guide[project] || (isDemo() ? demo.guide : null);
const preparing = (d) => (project in prefs.guide && !prefs.guide[project].go && !d.es.length && !d.ps.length);
const pickOf = (g, names) => EQ.filter((v) => names.some((n) => eqFor(n) === v)).map((v) => v.find((b) => g.bases.includes(b.id)) || v[0]);
const eqText = (g, b) => (typeof g.own[b.id] === 'string' ? g.own[b.id] : SY.build(b.id, g.concepts).text);
function copyBtn(cls, label, text, name) {
  const c = btn(cls, label, async () => {
    try { await navigator.clipboard.writeText(text); c.textContent = 'Copié'; } catch (_) { c.textContent = 'Copie refusée'; }
    setTimeout(() => { c.textContent = label; }, 1800);
  });
  c.setAttribute('aria-label', `Copier l’équation pour ${name}`); return c;
}
// Suppression d'un projet qui n'existe qu'ici, sans recherche consignée
const dropBtn = () => btn('link', 'Supprimer ce projet…', function () {
  const yes = btn('act danger', 'Supprimer', () => { KEYS.forEach((k) => delete prefs[k][project]); prefs.project = project = ''; savePrefs(); if (source.kind === 'demo') useDemo(); else { project = projects()[0] || ''; render(); } });
  this.replaceWith(el('p', '', `Supprimer « ${project} » et tout ce que vous y avez écrit ? `, yes, ' ', btn('act', 'Annuler', render))); yes.focus();
});
// Rappel de la préparation dans la vue d'ensemble, en lecture seule
function depart(d) {
  const g = guideOf(); if (!g) return null;
  const cs = g.concepts.filter((c) => (c.name || c.terms || '').trim()), eqs = pickOf(g, d.names).filter((b) => eqText(g, b));
  if (!g.q.trim() && !cs.length && !eqs.length && d.es.length) return null;
  return el('details', 'start', el('summary', '', 'Point de départ'),
    el('p', 'muted', 'Votre préparation, telle qu’au lancement. Pour ajuster une équation, modifiez-la dans la base : Helike garde chaque version.'),
    g.q.trim() ? el('p', 'q', g.q) : null,
    cs.length ? el('dl', '', ...cs.flatMap((c, i) => [el('dt', '', (c.name || '').trim() || `Concept ${i + 1}`), el('dd', '', c.terms || '–', ...Object.entries(TH).filter(([k]) => (c[k] || '').trim()).map(([k, [n]]) => el('span', 'muted', `${n} : ${c[k]}`)))])) : null,
    ...eqs.map((b) => el('div', 'eqc', el('div', 'eqh', logo(b.base), el('strong', '', b.name), b.sur ? el('span', 'muted', 'sur ' + b.sur) : null, el('div', 'eqa', copyBtn('act', 'Copier', eqText(g, b), b.name))), el('div', 'eqt', eqEl(eqText(g, b))), el('p', 'muted', b.where))),
    !d.es.length && !d.ps.length ? dropBtn() : null);
}
function prepa(d) {
  const g = mine('guide', newGuide()), keep = (draw = false) => setMine('guide', g, draw);
  const step = (n, title, ...kids) => el('section', 'st step', el('h2', '', el('span', 'n', String(n)), title), ...kids);
  const field = (label, node, cls) => { const l = el('label', cls || '', el('span', '', label), node); return l; };

  const q = Object.assign(el('textarea'), { id: 'gQ', rows: 2, value: g.q, maxLength: 1000, placeholder: 'ex. Quel est l’effet de… sur… chez… ?' }); q.setAttribute('aria-label', 'Question de recherche');
  q.addEventListener('input', () => { g.q = q.value; keep(); });

  const eqs = el('div', 'eqs');
  const names = d.listed.map((b) => b.name), picked = pickOf(g, names);
  // une équation écrite à la main reste visible même si sa base a quitté la liste
  const shown = () => SY.BASES.filter((b) => picked.includes(b) || typeof g.own[b.id] === 'string');
  const none = names.filter((n) => !eqFor(n));
  const drawEqs = () => eqs.replaceChildren(...(shown().length ? shown().map(card) : [el('p', 'empty', names.length ? 'Aucune base de votre liste n’a d’équation proposée.' : 'Ajoutez vos bases à l’étape 3 : leurs équations s’écriront ici.')]),
    ...(none.length || !names.length ? [el('p', 'muted', none.length ? `À écrire vous-même : ${none.join(', ')}. ` : '', 'Helike propose des équations pour PubMed, ERIC, APA PsycInfo, Scopus et Web of Science.')] : []));
  const lang = el('p', 'muted', 'Les équations proposées visent des bases surtout en anglais : écrivez vos termes en anglais.');
  const thBox = (i, n, rows) => {
    const x = el('details', 'thd', el('summary', '', n ? `Descripteurs (${n})` : 'Ajouter des descripteurs'), el('p', 'muted', 'Facultatif : le mot officiel de chaque base pour ce concept, à vérifier dans son thésaurus.'), ...rows);
    x.open = thOpen.has(i); x.addEventListener('toggle', () => { if (x.open) thOpen.add(i); else thOpen.delete(i); }); return x;
  };
  const cards = g.concepts.map((c, i) => {
    const inp = (k, tag, ph, label) => {
      const n = Object.assign(el(tag), { value: c[k] || '', placeholder: ph, maxLength: 3000, id: `c${i}-${k}` });
      if (tag === 'textarea') n.rows = 3; else n.type = 'text'; n.setAttribute('aria-label', `Concept ${i + 1}, ${label}`);
      n.addEventListener('input', () => { c[k] = n.value; keep(); drawEqs(); }); return n;
    };
    const th = Object.entries(TH).filter(([k]) => picked.some((b) => b.th === k)), filled = th.filter(([k]) => (c[k] || '').trim()).length;
    const head = el('div', 'ch', inp('name', 'input', `Concept ${i + 1}`, 'nom'));
    if (g.concepts.length > 1) { const x = btn('x skip', 'Retirer', () => { g.concepts.splice(i, 1); thOpen = new Set(); keep(true); }); x.setAttribute('aria-label', `Retirer le concept ${i + 1}`); head.append(x); }
    return el('div', 'concept', head, field('Termes et synonymes, séparés par des virgules', inp('terms', 'textarea', 'sleep quality, insomnia, sleep depriv*', 'termes')),
      th.length ? thBox(i, filled, th.map(([k, [name, url]]) => el('div', 'th', field(name, inp(k, 'input', 'facultatif ; séparés par ;', 'descripteurs ' + name)), url ? Object.assign(el('a', '', 'Chercher'), { href: url, target: '_blank', rel: 'noopener', ariaLabel: `Chercher dans le thésaurus ${name}` }) : null))) : null);
  });
  const add = btn('act', 'Ajouter un concept', () => { g.concepts.push({}); keep(true); const n = $(`c${g.concepts.length - 1}-name`); if (n) n.focus(); });

  const list = names.length ? el('ul', 'mine', ...d.listed.map((b) => {
    const x = btn('x', '✕', () => setPlan(planOf().filter((k) => k !== b.name))); x.title = 'Retirer de la liste'; x.setAttribute('aria-label', `Retirer ${b.name} de la liste`);
    return el('li', '', badge(b), el('span', '', b.name), x);
  })) : el('p', 'empty', 'Votre liste est vide. Partez d’une discipline ou ajoutez une base par son nom.');

  function card(b) {
    const r = SY.build(b.id, g.concepts), own = typeof g.own[b.id] === 'string', now = () => eqText(g, b);
    const box = el('div', 'eqt', now() ? eqEl(now()) : el('span', 'empty', 'Écrivez d’abord vos termes.'));
    const edit = btn('act', 'Modifier', () => {
      const ta = Object.assign(el('textarea'), { value: now(), maxLength: 20000, rows: 4 }); ta.setAttribute('aria-label', `Équation pour ${b.name}`);
      ta.addEventListener('input', () => { g.own[b.id] = ta.value; keep(); });
      box.replaceChildren(ta); ta.focus(); edit.replaceWith(btn('act', 'Terminé', drawEqs));
    });
    const v = EQ.find((x) => x.includes(b)); let sur = null;
    if (v.length > 1 && picked.includes(b)) {
      sur = el('select', 'sur', ...v.map((x) => Object.assign(el('option', '', 'sur ' + x.sur), { value: x.id }))); sur.value = b.id; sur.id = 'sur-' + v[0].id; sur.setAttribute('aria-label', `Plateforme pour ${b.name}`);
      sur.addEventListener('change', () => { const id = sur.value; g.bases = [...g.bases.filter((y) => !v.some((z) => z.id === y)), id]; keep(true); $('sur-' + v[0].id).focus(); });
    } else if (b.sur) sur = el('span', 'muted', 'sur ' + b.sur);
    return el('article', 'eqc', el('div', 'eqh', logo(b.base), el('strong', '', b.name), sur, el('div', 'eqa', edit)), box,
      own ? el('p', 'warm', 'Modifiée à la main : elle ne suit plus vos concepts. ', btn('link', picked.includes(b) ? 'Reprendre l’équation proposée' : 'Supprimer cette équation', () => { delete g.own[b.id]; keep(); drawEqs(); })) : null,
      ...(own ? [] : r.warn.map((w) => el('p', 'warm', w))), el('p', 'muted', b.where));
  }
  drawEqs();
  const goal = Object.assign(el('input'), { type: 'number', min: 0, max: 100000, value: goalOf() || '', placeholder: 'ex. 40', id: 'gGoal' });
  goal.addEventListener('input', () => { prefs.goal[project] = Math.max(0, Math.min(100000, Math.round(Number(goal.value) || 0))); savePrefs(); });
  return [
    step(1, 'Votre question', q),
    step(2, 'Vos concepts', el('p', 'lead', 'Un concept par idée de la question. Dans un concept, les termes sont reliés par OR ; les concepts sont reliés par AND.'), lang, el('div', 'concepts', ...cards), add),
    step(3, 'Vos bases', el('p', 'lead', 'Les bases que vous comptez consulter. Vous pourrez encore en ajouter ou en retirer après le lancement.'), list, el('div', 'half', addForm(d)), discBox(d)),
    step(4, 'Vos équations', el('p', 'lead', 'Relisez-les et corrigez-les au besoin. Après le lancement, vous les copierez depuis la vue d’ensemble pour les coller dans chaque base.'), eqs),
    step(5, 'Votre objectif', field('Nombre de textes épinglés visé (facultatif)', goal)),
    el('section', 'st launch', el('p', 'lead', 'Une fois la recherche lancée, les concepts et les équations de départ ne se modifient plus. Vous pourrez encore affiner la question et changer la liste des bases. D’ici là, tout s’enregistre au fur et à mesure : vous pouvez fermer la page et revenir.'),
      btn('act main-act', 'Lancer la recherche', () => { g.go = new Date().toISOString(); keep(); show('vue'); }), dropBtn()),
  ];
}

const VIEWS = { vue, equations: historique, stats }; // verif est masquée
function show(v) { asking = false; disc = -1; prefs.view = v; savePrefs(); render(); scrollTo(0, 0); }
function render() {
  if (prefs.view === 'seances') prefs.view = 'equations'; // ancien onglet Séances, réuni avec Historique
  const d = read(), v = VIEWS[prefs.view] ? prefs.view : 'vue';
  // des recherches consignées : la préparation est terminée, même sans le bouton
  const g = prefs.guide[project]; if (g && !g.go && (d.es.length || d.ps.length)) { g.go = (d.es[0] || d.ps[0]).createdAt; savePrefs(); }
  const prep = preparing(d); document.querySelector('.tabs').hidden = prep;
  document.querySelectorAll('.tabs button').forEach((b) => { b.classList.toggle('on', b.dataset.view === v); b.setAttribute('aria-selected', String(b.dataset.view === v)); });
  $('title').textContent = project || (orphans() ? T('project.none') : 'Aucun projet');
  $('sub').textContent = d.days.length ? `Recherche commencée le ${long(dayDate(d.days[0]))}, ${s(d.days.length, 'séance')}, dernière ${ago(dayDate(d.days.at(-1)).toISOString())}` : prep ? 'Préparation de la recherche' : (g && g.go ? `Recherche lancée le ${long(new Date(g.go))}. ` : '') + 'Aucune recherche consignée pour l’instant';
  $('sub').hidden = !$('sub').textContent || (!prep && v !== 'vue'); // utile une fois, pas dans chaque onglet
  $('exportBtn').hidden = prep || !d.es.length;
  // les projets, dans la colonne : chacun a sa page, jamais de vue qui les mélange
  JRSidebar.renderProjects({ names: projects(), orphans: orphans(), shown: project, active: null, count: (n) => entries.filter((e) => e.project === n).length, onShow: pick });
  const st = $('srcText'), b = (t) => el('b', '', t);
  if (source.kind === 'demo' && !isDemo()) st.replaceChildren(b(prep ? 'Recherche en préparation' : 'Recherche lancée'), 'Après vos premières recherches, cliquez sur Sauvegarde dans le journal Helike et ouvrez ici le fichier obtenu.');
  else if (source.kind === 'demo') st.replaceChildren(b('Projet d’exemple'), 'Nombres de résultats inventés. Pour voir vos recherches : dans le journal Helike, cliquez sur Sauvegarde, puis ouvrez ici le fichier obtenu.');
  else if (source.kind === 'live') st.replaceChildren(el('b', '', el('span', 'live-dot'), 'Relié à Helike'), 'Mis à jour à chaque recherche.');
  else st.replaceChildren(b('Sauvegarde ouverte'), `${source.name}, ouverte le ${long(source.at)}. Rien ne quitte cet ordinateur.`);
  $('openBtn').hidden = source.kind === 'live'; $('resetBtn').hidden = source.kind !== 'file';
  $('view').replaceChildren(...(prep ? prepa(d) : VIEWS[v](d)));
}
function pick(name) { closePage(); asking = false; disc = -1; project = prefs.project = name; eqBase = ''; allTodo = asideOpen = false; savePrefs(); say(''); render(); scrollTo(0, 0); }
const say = (t) => { $('msg').textContent = t; $('msg').hidden = !t; };

// Fichiers « helike-tableau » téléchargés avant le retrait du bouton « Enregistrer mes ajouts » : encore lisibles, contrôlés champ par champ
const text = (v, n) => (typeof v === 'string' ? v.slice(0, n) : '');
const OK = {
  plan: (v) => (Array.isArray(v) ? v.filter((x) => typeof x === 'string').map((x) => x.slice(0, 100)).slice(0, 300) : []),
  goal: (v) => Math.max(0, Math.min(100000, Math.round(Number(v) || 0))),
  notes: (v) => Object.fromEntries(Object.entries(obj(v)).map(([k, x]) => [k, text(x, 5000)])),
  wit: (v) => (Array.isArray(v) ? v.map(obj).filter((w) => typeof w.id === 'string' && text(w.title, 400)).map((w) => ({ id: w.id.slice(0, 40), title: text(w.title, 400) })).slice(0, 200) : []),
  marks: (v) => Object.fromEntries(Object.entries(obj(v)).map(([k, x]) => [k, Object.fromEntries(Object.entries(obj(x)).filter(([, m]) => typeof m === 'string' && Object.hasOwn(MARK, m)))])),
  ps: (v) => Object.fromEntries(PS.map(([n]) => [n, obj(obj(v)[n])]).map(([n, x]) => [n, { st: ['fait', 'so'].includes(x.st) ? x.st : '', txt: text(x.txt, 3000) }])),
};
OK.skip = OK.plan; OK.rapport = (v) => PR.clean(v); OK.flux = (v) => FX.clean(v);
OK.guide = (v) => {
  const g = obj(v), ids = SY.BASES.map((b) => b.id), c = (Array.isArray(g.concepts) ? g.concepts : []).map(obj).slice(0, 30);
  return { q: text(g.q, 1000), bases: ids.filter((i) => Array.isArray(g.bases) && g.bases.includes(i)), ...(typeof g.go === 'string' && !Number.isNaN(Date.parse(g.go)) ? { go: g.go.slice(0, 40) } : {}),
    qs: (Array.isArray(g.qs) ? g.qs : []).map(obj).filter((x) => text(x.q, 1000).trim() && typeof x.at === 'string' && !Number.isNaN(Date.parse(x.at))).slice(-200).map((x) => ({ q: text(x.q, 1000), at: x.at.slice(0, 40), why: text(x.why, 300) })), own: Object.fromEntries(ids.filter((i) => typeof obj(g.own)[i] === 'string').map((i) => [i, text(g.own[i], 20000)])),
    concepts: (c.length ? c : [{}, {}]).map((x) => Object.fromEntries(['name', 'terms', 'mesh', 'eric', 'apa'].map((k) => [k, text(x[k], 3000)]))) };
};
function restore(data) {
  for (const k of KEYS) for (const [name, v] of Object.entries(obj(obj(data.prefs)[k]))) if (name !== '__proto__') prefs[k][name] = OK[k](v);
  const kept = savePrefs(); render(); if (kept) say('Vos ajouts ont été repris.');
}

async function openFile(f) {
  if (!f) return;
  say('');
  try {
    const data = JSON.parse(await f.text());
    if (data && data.format === 'helike-tableau') { restore(data); return; }
    use(data, { kind: 'file', name: f.name, at: new Date().toISOString() });
    if (await store('readwrite', (o) => o.put({ data: { entries, pins, prisma: answers }, source }, 'sauvegarde')) === null) say('Sauvegarde affichée, mais ce navigateur n’a pas pu la garder : il faudra la rouvrir à la prochaine visite.');
  } catch (_) { say('Ce fichier n’est pas une sauvegarde Helike lisible. Dans le journal Helike, utilisez le bouton Sauvegarde, puis ouvrez ici le fichier .json obtenu.'); }
}
$('openBtn').addEventListener('click', () => $('file').click());
$('file').addEventListener('change', (ev) => { openFile(ev.target.files[0]); ev.target.value = ''; });
$('resetBtn').addEventListener('click', async () => { await store('readwrite', (o) => o.delete('sauvegarde')); project = ''; useDemo(); say('Sauvegarde retirée. Ce que vous avez écrit ici reste dans ce navigateur ; sur un ordinateur partagé, cliquez sur « Tout effacer ».'); });
// Tout effacer : la sauvegarde ouverte et tout ce qui a été écrit ici. Le journal de l'extension n'est pas touché.
const askWipe = (on) => { $('wipeAsk').hidden = !on; $('wipeBtn').hidden = on; $(on ? 'wipeNo' : 'wipeBtn').focus(); };
$('wipeBtn').addEventListener('click', () => askWipe(true));
$('wipeNo').addEventListener('click', () => askWipe(false));
$('wipeYes').addEventListener('click', async () => {
  closePage(); // d'abord : fermer un rapport enregistre ce qui vient d'y être écrit
  let done = await store('readwrite', (o) => o.clear()) !== null;
  try { localStorage.removeItem(PREF); } catch (_) { done = false; }
  prefs = freshPrefs(); theme(); unsaved = asking = allTodo = asideOpen = false; eqBase = project = ''; askWipe(false);
  if (source.kind === 'live') render(); else useDemo();
  say(done ? 'Tout a été effacé de ce navigateur.' : 'Ce navigateur a refusé l’effacement. Supprimez les données du site helike.ca dans ses réglages.');
});
// effacé depuis un autre onglet : celui-ci ne doit pas réécrire l'ancien contenu
addEventListener('storage', (ev) => { if (ev.key === PREF && ev.newValue === null) location.reload(); });
JRSidebar.bindNewProject((v) => {
  v = v.replace(/\s+/g, ' '); if (v === '__proto__') return;
  if (!projects().includes(v)) { prefs.guide[v] = newGuide(); prefs.view = 'vue'; thOpen = new Set(); }
  pick(v); setTimeout(() => $('gQ')?.focus({ preventScroll: true }));
});
$('themeBtn').addEventListener('click', () => { prefs.theme = { auto: 'light', light: 'dark', dark: 'auto' }[theme()]; theme(); savePrefs(); });
document.querySelectorAll('.tabs button').forEach((b) => b.addEventListener('click', () => { eqBase = ''; show(b.dataset.view); }));
let depth = 0;
const files = (ev) => ev.dataTransfer && [...ev.dataTransfer.types].includes('Files');
addEventListener('dragenter', (ev) => { if (files(ev)) { depth++; $('drop').hidden = false; } });
addEventListener('dragleave', (ev) => { if (files(ev) && --depth <= 0) { depth = 0; $('drop').hidden = true; } });
addEventListener('dragover', (ev) => { if (files(ev)) ev.preventDefault(); });
addEventListener('drop', (ev) => { if (!files(ev)) return; ev.preventDefault(); depth = 0; $('drop').hidden = true; openFile(ev.dataTransfer.files[0]); });

/* Lien en direct : un script de l'extension, présent seulement sur cette page, y dépose le journal.
   Tout se passe dans le navigateur ; la page n'a aucun moyen de modifier le journal. */
addEventListener('message', (ev) => {
  if (ev.source !== window || ev.origin !== location.origin || !ev.data || ev.data.type !== 'helike:journal') return;
  // ne pas redessiner sous les doigts de quelqu'un qui écrit une note
  const typing = document.activeElement && /^(TEXTAREA|INPUT|SELECT)$/.test(document.activeElement.tagName);
  const go = () => { try { use(ev.data, { kind: 'live' }, source.kind === 'live' ? project : ev.data.project); } catch (_) { /* message illisible */ } };
  if (typing) document.activeElement.addEventListener('blur', go, { once: true }); else go();
});

addEventListener('message', async (ev) => {
  if (ev.source !== window || ev.origin !== location.origin || !ev.data || ev.data.type !== 'helike:delie' || source.kind !== 'live') return;
  project = ''; useDemo();
});

useDemo();
const kept = await store('readonly', (o) => o.get('sauvegarde'));
if (kept && source.kind === 'demo') { try { project = ''; use(kept.data, kept.source); } catch (_) { /* copie illisible : exemple */ } }
window.postMessage({ type: 'helike:tableau-pret' }, location.origin === 'null' ? '*' : location.origin);
// installable et utilisable hors ligne (version en ligne seulement)
if (document.querySelector('link[rel=manifest]') && navigator.serviceWorker) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
