/* Regole e tabelle del gioco: competenze, lavori, case, hobby, svaghi,
   continenti, traguardi, difficoltà. Modificare qui per ribilanciare. */

G.CFG = {
  apMese: 4,                 // azioni di tempo libero al mese (weekend e serate)
  felStart: 70,
  annoInizio: 2027,
  linguaCosto: [0, 200, 300, 420, 600, 850],   // € per arrivare al livello 1..5 (A1..C1)
  linguaMesi: [0, 2, 2, 3, 3, 4],
  skillCosto: [0, 350, 650, 1100, 1800, 2800],
  skillMesi: [0, 2, 3, 4, 5, 6],
  trasloco: { base: 400, km: 0.8, interBase: 1200, interKm: 0.3 },
  cauzioneMesi: 2,
  bancarottaMesi: 6,         // debito oltre N mesi di spese fisse = fine partita
  sbloccoOgni: 5             // nazioni al 100% per sbloccare un continente
};

G.DIFFICOLTA = {
  facile: { n: 'Rilassata', soldi: 4000, stress: 0.8, costi: 0.9, respin: 2, d: 'Più risparmi e meno stress: per esplorare con calma.' },
  normale: { n: 'Normale', soldi: 2500, stress: 1, costi: 1, respin: 1, d: 'L’esperienza pensata: bisogna fare scelte.' },
  difficile: { n: 'Dura', soldi: 1500, stress: 1.15, costi: 1.05, respin: 0, d: 'Pochi risparmi, lavoro pesante, nessun secondo giro di roulette.' }
};

G.LANG_LV = ['—', 'A1', 'A2', 'B1', 'B2', 'C1', 'Madrelingua'];
G.SKILL_LV = ['—', 'Base', 'Intermedio', 'Avanzato', 'Esperto', 'Maestro'];

G.SKILLS = {
  informatica: { n: 'Informatica', ico: '💻', costo: 1.0, tempo: 1.0 },
  dati: { n: 'Analisi dati', ico: '📊', costo: 1.1, tempo: 1.0 },
  economia: { n: 'Economia e finanza', ico: '📈', costo: 1.0, tempo: 1.0 },
  marketing: { n: 'Marketing', ico: '📣', costo: 0.9, tempo: 0.9 },
  design: { n: 'Design', ico: '🎨', costo: 0.9, tempo: 1.0 },
  ristorazione: { n: 'Ristorazione', ico: '🍽️', costo: 0.8, tempo: 0.9 },
  turismo: { n: 'Turismo e ospitalità', ico: '🧳', costo: 0.8, tempo: 0.8 },
  sanita: { n: 'Sanità', ico: '🩺', costo: 1.6, tempo: 1.6 },
  didattica: { n: 'Didattica', ico: '📚', costo: 0.9, tempo: 1.0 },
  tecnica: { n: 'Tecnica e ingegneria', ico: '🔧', costo: 1.2, tempo: 1.2 },
  gestione: { n: 'Management', ico: '🧭', costo: 1.2, tempo: 1.0 }
};

/* Lavori. base = stipendio netto mensile a Roma. ling = livello minimo nella lingua
   locale (1=A1 … 5=C1). eng = inglese richiesto in più. intl = l'inglese può sostituire
   la lingua locale nei contesti internazionali. remoto = si può portare con sé traslocando.
   tier = livello professionale (influenza come lo stipendio varia tra paesi). */
G.JOBS = [
  { id: 'cameriere', n: 'Cameriere/a', ico: '🍽️', base: 1350, stress: 12, tier: 1, ling: 2, req: {}, st: { ristorazione: 1 } },
  { id: 'commesso', n: 'Commesso/a', ico: '🛍️', base: 1400, stress: 11, tier: 1, ling: 3, req: {}, st: { marketing: 1 } },
  { id: 'operaio', n: 'Operaio/a', ico: '🏭', base: 1500, stress: 13, tier: 1, ling: 2, req: { tecnica: 1 }, st: { tecnica: 1 } },
  { id: 'receptionist', n: 'Receptionist d’hotel', ico: '🛎️', base: 1400, stress: 10, tier: 1, ling: 2, eng: 3, req: { turismo: 1 }, st: { turismo: 1 }, stEn: 3 },
  { id: 'impiegato', n: 'Impiegato/a amministrativo/a', ico: '🗂️', base: 1650, stress: 10, tier: 2, ling: 4, req: { economia: 1 }, st: { economia: 2 } },
  { id: 'cuoco', n: 'Cuoco/a', ico: '🧑‍🍳', base: 1600, stress: 14, tier: 2, ling: 2, req: { ristorazione: 2 }, st: { ristorazione: 2 } },
  { id: 'grafico', n: 'Grafico/a', ico: '🖌️', base: 1550, stress: 9, tier: 2, ling: 3, intl: true, remoto: true, req: { design: 2 }, st: { design: 2 } },
  { id: 'insegnante', n: 'Insegnante', ico: '🏫', base: 1650, stress: 12, tier: 2, ling: 5, req: { didattica: 3 }, st: { didattica: 3 } },
  { id: 'infermiere', n: 'Infermiere/a', ico: '🩺', base: 1750, stress: 15, tier: 2, ling: 4, req: { sanita: 3 }, st: { sanita: 3 } },
  { id: 'dev_junior', n: 'Sviluppatore/trice junior', ico: '💻', base: 1800, stress: 11, tier: 2, ling: 3, intl: true, remoto: true, req: { informatica: 2 }, st: { informatica: 2 }, stEn: 3 },
  { id: 'guida', n: 'Guida turistica', ico: '🚩', base: 1550, stress: 8, tier: 2, ling: 4, eng: 3, req: { turismo: 2 }, luoghi: 3 },
  { id: 'prof_lingue', n: 'Insegnante di lingue', ico: '🗣️', base: 1450, stress: 9, tier: 2, ling: 2, req: { didattica: 1 }, special: 'lingue' },
  { id: 'marketing', n: 'Marketing specialist', ico: '📣', base: 1800, stress: 11, tier: 2, ling: 4, intl: true, req: { marketing: 2 } },
  { id: 'fotografo', n: 'Fotografo/a', ico: '📸', base: 1500, stress: 7, tier: 2, ling: 2, req: { design: 1 }, hobby: { foto: 3 } },
  { id: 'musicista', n: 'Musicista', ico: '🎻', base: 1400, stress: 6, tier: 2, ling: 1, req: {}, hobby: { musica: 4 } },
  { id: 'contabile', n: 'Contabile', ico: '🧾', base: 1900, stress: 11, tier: 3, ling: 4, req: { economia: 3 } },
  { id: 'tecnico', n: 'Tecnico/a specializzato/a', ico: '🔧', base: 1850, stress: 12, tier: 3, ling: 3, req: { tecnica: 3 } },
  { id: 'traduttore', n: 'Traduttore/trice', ico: '📖', base: 1700, stress: 8, tier: 3, ling: 0, remoto: true, req: {}, special: 'traduttore' },
  { id: 'chef', n: 'Chef', ico: '⭐', base: 2400, stress: 16, tier: 3, ling: 3, req: { ristorazione: 4, gestione: 1 } },
  { id: 'ux', n: 'UX/UI designer', ico: '📐', base: 2200, stress: 10, tier: 3, ling: 3, intl: true, remoto: true, req: { design: 4, informatica: 1 } },
  { id: 'ingegnere', n: 'Ingegnere/a', ico: '🏗️', base: 2250, stress: 13, tier: 4, ling: 4, intl: true, req: { tecnica: 5 } },
  { id: 'dev_senior', n: 'Sviluppatore/trice senior', ico: '🚀', base: 2700, stress: 12, tier: 4, ling: 3, intl: true, remoto: true, req: { informatica: 4 } },
  { id: 'data', n: 'Data scientist', ico: '🤖', base: 2600, stress: 11, tier: 4, ling: 3, intl: true, remoto: true, req: { dati: 4, informatica: 2 } },
  { id: 'controller', n: 'Controller', ico: '📊', base: 2600, stress: 13, tier: 4, ling: 4, intl: true, req: { economia: 4, dati: 2 } },
  { id: 'pm', n: 'Project manager', ico: '🗓️', base: 2600, stress: 14, tier: 4, ling: 4, intl: true, req: { gestione: 3 } },
  { id: 'mkt_manager', n: 'Marketing manager', ico: '📈', base: 2900, stress: 14, tier: 4, ling: 4, intl: true, req: { marketing: 4, gestione: 2 } },
  { id: 'medico', n: 'Medico/a', ico: '⚕️', base: 3600, stress: 17, tier: 5, ling: 5, req: { sanita: 5 } },
  { id: 'it_manager', n: 'Responsabile IT', ico: '🖥️', base: 3200, stress: 15, tier: 5, ling: 4, intl: true, req: { informatica: 4, gestione: 3 } },
  { id: 'direttore', n: 'Direttore/trice generale', ico: '👔', base: 4800, stress: 18, tier: 5, ling: 5, intl: true, req: { gestione: 5, economia: 3 } },
  { id: 'interprete', n: 'Interprete UE', ico: '🇪🇺', base: 4300, stress: 12, tier: 5, ling: 0, req: {}, special: 'interprete', solo: ['BE', 'LU'], fisso: true }
];
G.JOB = {}; G.JOBS.forEach(function (j) { G.JOB[j.id] = j; });
G.STARTERS = ['cameriere', 'commesso', 'operaio', 'receptionist', 'impiegato', 'cuoco', 'grafico', 'insegnante', 'infermiere', 'dev_junior'];

G.HOUSING = [
  { n: 'Stanza in condivisione', ico: '🛏️', k: 0.42, fel: -3, d: 'Costa poco, ma la privacy è un lusso e i coinquilini non sempre aiutano.' },
  { n: 'Monolocale in periferia', ico: '🏠', k: 0.72, fel: 0, d: 'Tutto tuo, ma il centro è lontano.' },
  { n: 'Bilocale in centro', ico: '🏙️', k: 1.0, fel: 3, d: 'Comodo e luminoso, nel cuore della città.' }
];

/* Hobby: kit = costo dell'attrezzatura (una volta), sess = costo di una sessione
   in proporzione alle spese mensili della città. */
G.HOBBIES = {
  cucina: { n: 'Cucina', ico: '🍳', kit: 120, kitN: 'pentole e utensili', sess: 0.035,
    d: 'Impara le ricette tipiche: leggi la ricetta, scegli gli ingredienti giusti e metti in ordine i passaggi.' },
  tandem: { n: 'Tandem linguistico', ico: '🗣️', kit: 0, sess: 0.012,
    d: 'Un caffè con un madrelingua, nella lingua che scegli tu: prima una lezione con le frasi e la pronuncia, poi abbini le frasi al loro significato. Ti avvicina all’esame di livello.' },
  musica: { n: 'Musica', ico: '🎵', kit: 220, kitN: 'una tastiera usata', sess: 0,
    d: 'Impara la tradizione musicale del paese ripetendo melodie sempre più lunghe.' },
  foto: { n: 'Fotografia', ico: '📷', kit: 380, kitN: 'una fotocamera usata', sess: 0.008,
    d: 'Sviluppa gli scatti dei luoghi che hai visitato ricomponendo l’immagine.' },
  quiz: { n: 'Quiz al pub', ico: '🧠', kit: 0, sess: 0.025,
    d: 'Serata quiz su geografia, storia, cucina e tradizioni del paese.' }
};
G.HOBBY_LV = ['Principiante', 'Dilettante', 'Appassionato/a', 'Esperto/a', 'Maestro/a'];

G.SVAGHI = [
  { id: 'riposo', n: 'Giornata di riposo', v: 'Riposa', ico: '🛋️', costo: 0, fel: 2, d: 'Divano, serie TV e niente sveglia.' },
  { id: 'passeggiata', n: 'Passeggiata in città', v: 'Passeggia', ico: '🚶', costo: 0, fel: 2, d: 'Senza meta, scoprendo angoli nuovi.' },
  { id: 'amici', n: 'Cena con gli amici', v: 'Esci', ico: '🍷', costo: 0.07, fel: 5, d: 'Nuove amicizie fanno sentire a casa.' },
  { id: 'cinema', n: 'Cinema o concerto', v: 'Vai', ico: '🎬', costo: 0.05, fel: 4, d: 'Una serata di cultura in città.' }
];
/* Il weekend fuori porta non è più uno svago a un clic: è un viaggio da organizzare
   (js/ui/weekend.js), verso le mete del paese con le loro tappe (js/data/weekend*.js). */

/* Riquadri delle viste della mappa: [lon ovest, lat nord, lon est, lat sud] */
G.CONTINENTS = {
  EU: { n: 'Europa', ico: '🏰', box: [-25, 71.5, 45, 33.5] },
  AS: { n: 'Asia', ico: '🏯', box: [62, 50, 148, 2] },
  AF: { n: 'Africa', ico: '🦁', box: [-22, 38, 55, -36] },
  NA: { n: 'Nord e Centro America', ico: '🗽', box: [-128, 56, -58, 5] },
  SA: { n: 'Sud America', ico: '🦙', box: [-86, 14, -30, -56] },
  OC: { n: 'Oceania', ico: '🦘', box: [110, -6, 182, -48] },
  MONDO: { n: 'Mondo', ico: '🌍', box: [-170, 78, 190, -56] }
};
G.CONT_ORDER = ['EU', 'AS', 'AF', 'NA', 'SA', 'OC'];

/* Gruppi di paesi con cucine e musiche in comune (per non creare domande ambigue nei quiz) */
G.CLUSTERS = [
  ['RS', 'BA', 'ME', 'HR', 'MK', 'SI', 'BG', 'AL'], ['RO', 'MD'], ['CZ', 'SK'], ['DE', 'AT', 'CH', 'LU'],
  ['GR', 'CY'], ['DK', 'SE', 'NO', 'IS', 'FI'], ['EE', 'LV', 'LT', 'FI'], ['GB', 'IE'], ['BE', 'NL', 'LU', 'FR'],
  ['ES', 'PT'], ['MX', 'CR', 'AR', 'PE', 'CO'], ['US', 'CA'], ['AU', 'NZ'], ['MA', 'EG']
];

/* Icone per gli ingredienti (prima regola che corrisponde) */
G.EMOJI_RULES = [
  [/sciroppo d.acero/i, '🍁'], [/golden syrup|miele|zucchero di canna/i, '🍯'],
  [/pasta sfoglia|pasta fillo|pasta brisée/i, '🥐'], [/tortillas|lepinja|pita/i, '🫓'],
  [/spaghetti|tonnarelli|tagliatelle|pasta corta|^pasta$|fideos/i, '🍝'],
  [/riso/i, '🍚'], [/pane|panino|pangrattato|savoiardi|knedl/i, '🍞'], [/farina|semola|fecola|avena|orzo|amido|segale|zakwas/i, '🌾'],
  [/rutabaga|rape|ravanello|daikon|barbabietol|sedano/i, '🥕'],
  [/uov|tuorl|albumi/i, '🥚'], [/guanciale|pancetta/i, '🥓'], [/prosciutto|rete di maiale/i, '🍖'],
  [/salsicc|bratwurst|chorizo|rookworst/i, '🌭'], [/pollo/i, '🍗'], [/coniglio/i, '🐇'],
  [/manzo|vitello|carne|agnello|maiale|capra|costine|collo/i, '🥩'],
  [/gamberi/i, '🦐'], [/cozze/i, '🦪'], [/seppie/i, '🦑'],
  [/merluzzo|pesce|baccal|salmone|aringa|kilu|whitebait|acciughe|cernia|bonito/i, '🐟'],
  [/burro|ghee|strutto/i, '🧈'],
  [/formaggio|pecorino|parmigiano|gruy|vacherin|feta|mozzarella|cheddar|bryndza|sirene|brânz|twar|gjiz|kajmak|cagliata|brunost|ricotta|mascarpone/i, '🧀'],
  [/latte di cocco|cocco/i, '🥥'], [/latte|latticello|kefir|yogurt|panna|smântân|clotted|besciamella/i, '🥛'],
  [/olio|olive/i, '🫒'], [/aglio/i, '🧄'], [/cipoll|porro/i, '🧅'],
  [/pomodor|passata|ketchup|concentrato/i, '🍅'], [/patat|kūmara|manioca/i, '🥔'], [/carot/i, '🥕'],
  [/melanzan/i, '🍆'], [/zucchin|cetriol/i, '🥒'], [/peperoncin|ají|gochugaru|guajillo|serrano/i, '🌶️'],
  [/peperon/i, '🫑'], [/zucca/i, '🎃'], [/mais|polenta/i, '🌽'],
  [/cavol|crauti|verza|lattuga|spinaci|rucola|taro|sukuma|foglie di banano/i, '🥬'], [/funghi/i, '🍄'],
  [/ceci|fagiol|fave|lenticch|piselli|germogli di soia/i, '🫘'],
  [/mele|purea di mele/i, '🍎'], [/lime|limon/i, '🍋'], [/arancia/i, '🍊'], [/fragol/i, '🍓'], [/kiwi/i, '🥝'],
  [/ananas/i, '🍍'], [/avocado/i, '🥑'], [/platano|banan/i, '🍌'], [/uvetta/i, '🍇'], [/mirtill|frutto della passione/i, '🫐'],
  [/albicocc|prugn|umeboshi|chutney/i, '🍑'], [/marmellata|confettura/i, '🍓'],
  [/cioccolato|cacao/i, '🍫'], [/arachidi/i, '🥜'], [/pinoli|mandorle|noci/i, '🌰'],
  [/zucchero/i, '🍬'], [/vino/i, '🍷'], [/birra/i, '🍺'], [/kirsch/i, '🥃'],
  [/brodo|dashi/i, '🍲'], [/acqua/i, '💧'], [/sale|pepe/i, '🧂'],
  [/prezzemolo|aneto|coriandolo|basilico|salvia|rosmarino|timo|origano|maggiorana|alloro|menta|erba|erbe|guascas|citronella|lime kaffir|galanga|zenzero|pesto/i, '🌿'],
  [/cannella|cardamomo|vaniglia|noce moscata|cumino|curcuma|paprika|curry|garam|ras el hanout|zafferano|achiote|spezie/i, '🫙'],
  [/aceto|salsa|miso|gochujang|pasta di soia|tamarindo|senape|maionese|lizano|capperi/i, '🫙'],
  [/alga|nori|wakame/i, '🌊'], [/tofu/i, '⬜'], [/lievito|bicarbonato/i, '🥄'], [/pietre/i, '🪨']
];
G.emojiFor = function (ing) {
  for (var i = 0; i < G.EMOJI_RULES.length; i++) if (G.EMOJI_RULES[i][0].test(ing)) return G.EMOJI_RULES[i][1];
  return '🥄';
};

G.ACHIEVEMENTS = [
  { id: 'primo_trasloco', n: 'Valigia pronta', ico: '🧳', d: 'Trasferisciti per la prima volta.' },
  { id: 'nomade', n: 'Nomade', ico: '🗺️', d: 'Vivi in 5 nazioni diverse.' },
  { id: 'poliglotta', n: 'Poliglotta', ico: '🗣️', d: 'Raggiungi il B1 in 3 lingue straniere.' },
  { id: 'chef', n: 'Chef giramondo', ico: '🧑‍🍳', d: 'Impara 10 ricette.' },
  { id: 'esploratore', n: 'Esploratore/trice', ico: '🧭', d: 'Visita 25 luoghi.' },
  { id: 'fotografo', n: 'Occhio da fotografo/a', ico: '📷', d: 'Sviluppa 10 foto.' },
  { id: 'melomane', n: 'Orecchio fino', ico: '🎵', d: 'Impara 5 tradizioni musicali.' },
  { id: 'cervellone', n: 'Cervellone', ico: '🧠', d: 'Supera 5 quiz.' },
  { id: 'formichina', n: 'Formichina', ico: '🐷', d: 'Metti da parte 10.000 €.' },
  { id: 'patrimonio', n: 'Patrimonio', ico: '💰', d: 'Metti da parte 50.000 €.' },
  { id: 'zen', n: 'Zen', ico: '🧘', d: 'Raggiungi 95 di felicità.' },
  { id: 'carriera', n: 'Carriera', ico: '💼', d: 'Guadagna almeno 3.000 € netti al mese.' },
  { id: 'prima_bandiera', n: 'Prima bandiera', ico: '🏁', d: 'Completa una nazione al 100%.' },
  { id: 'cinque_stelle', n: 'Cinque stelle', ico: '🌟', d: 'Completa 5 nazioni al 100%.' },
  { id: 'oltre', n: 'Oltre l’Europa', ico: '✈️', d: 'Sblocca un nuovo continente.' },
  { id: 'festaiolo', n: 'Festaiolo/a', ico: '🎉', d: 'Partecipa a 5 feste tradizionali.' },
  { id: 'nomade_digitale', n: 'Nomade digitale', ico: '🛰️', d: 'Trasferisciti portando con te il lavoro da remoto.' },
  { id: 'rialzarsi', n: 'Rialzarsi', ico: '🌱', d: 'Supera un burnout.' }
];
