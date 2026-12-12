/* Faltynek Games – sdílené překlady a přepínač jazyků pro návrhy webu */
{
const F = {
  cs:'<rect width="30" height="20" fill="#fff"/><rect y="10" width="30" height="10" fill="#d7141a"/><path d="M0 0L15 10L0 20z" fill="#11457e"/>',
  sk:'<rect width="30" height="20" fill="#fff"/><rect y="6.67" width="30" height="6.67" fill="#0b4ea2"/><rect y="13.33" width="30" height="6.67" fill="#ee1c25"/><path d="M7 4.6h8v7c0 3-4 4.6-4 4.6s-4-1.6-4-4.6z" fill="#ee1c25" stroke="#fff" stroke-width=".8"/><path d="M11 6.3v7M9 8.4h4M8.4 10.5h5.2" stroke="#fff" stroke-width=".9"/><path d="M7.5 13.3c1-1 2.3-1.1 3.5 0 1.2-1.1 2.5-1 3.5 0-.7 1.6-3.5 2.6-3.5 2.6s-2.8-1-3.5-2.6z" fill="#0b4ea2"/>',
  de:'<rect width="30" height="20" fill="#ffce00"/><rect width="30" height="13.33" fill="#dd0000"/><rect width="30" height="6.67" fill="#000"/>',
  it:'<rect width="30" height="20" fill="#ce2b37"/><rect width="20" height="20" fill="#fff"/><rect width="10" height="20" fill="#009246"/>',
  es:'<rect width="30" height="20" fill="#aa151b"/><rect y="5" width="30" height="10" fill="#f1bf00"/>',
  pl:'<rect width="30" height="20" fill="#dc143c"/><rect width="30" height="10" fill="#fff"/>',
  en:'<rect width="30" height="20" fill="#012169"/><path d="M0 0L30 20M30 0L0 20" stroke="#fff" stroke-width="4"/><path d="M0 0L30 20M30 0L0 20" stroke="#c8102e" stroke-width="1.5"/><path d="M15 0v20M0 10h30" stroke="#fff" stroke-width="6"/><path d="M15 0v20M0 10h30" stroke="#c8102e" stroke-width="3.4"/>',
  'pt-BR':'<rect width="30" height="20" fill="#009c3b"/><path d="M15 2.4L27.2 10L15 17.6L2.8 10z" fill="#ffdf00"/><circle cx="15" cy="10" r="4.7" fill="#002776"/><path d="M10.5 9.1c3-.9 6.3-.4 8.9 1.2" stroke="#fff" stroke-width=".8" fill="none"/>'
};
const LANGS = [
  ['cs','Čeština'],['sk','Slovenčina'],['de','Deutsch'],['it','Italiano'],
  ['es','Español'],['pl','Polski'],['en','English'],['pt-BR','Português (Brasil)']
];
const O = ['cs','sk','de','it','es','pl','en','pt-BR'];
const T = {
  nav_games:['Hry','Hry','Spiele','Giochi','Juegos','Gry','Games','Jogos'],
  nav_studio:['O studiu','O štúdiu','Über uns','Lo studio','El estudio','O studiu','About','O estúdio'],
  nav_contact:['Kontakt','Kontakt','Kontakt','Contatti','Contacto','Kontakt','Contact','Contato'],
  lang:['Jazyk','Jazyk','Sprache','Lingua','Idioma','Język','Language','Idioma'],
  hero_t:['Malé hry s velkým srdcem','Malé hry s veľkým srdcom','Kleine Spiele mit großem Herz','Piccoli giochi con un grande cuore','Juegos pequeños con un gran corazón','Małe gry z wielkim sercem','Small games with a big heart','Jogos pequenos com um coração enorme'],
  hero_p:['Nezávislé hry pro iPhone, iPad a Mac, vyladěné do posledního detailu.','Nezávislé hry pre iPhone, iPad a Mac, vyladené do posledného detailu.','Indie-Spiele für iPhone, iPad und Mac – bis ins letzte Detail liebevoll gestaltet.','Giochi indipendenti per iPhone, iPad e Mac, curati fin nei minimi dettagli.','Juegos independientes para iPhone, iPad y Mac, cuidados hasta el último detalle.','Niezależne gry na iPhone’a, iPada i Maca, dopracowane w najdrobniejszych szczegółach.','Independent games for iPhone, iPad and Mac, polished down to the last detail.','Jogos independentes para iPhone, iPad e Mac, caprichados até o último detalhe.'],
  out:['Již v App Storu','Už v App Store','Jetzt im App Store','Ora su App Store','Ya en la App Store','Już w App Store','Out now on the App Store','Já na App Store'],
  soon:['Připravujeme','Pripravujeme','In Entwicklung','In arrivo','Próximamente','Wkrótce','Coming soon','Em breve'],
  get:['Stáhnout v App Storu','Stiahnuť z App Store','Im App Store laden','Scarica su App Store','Descargar en la App Store','Pobierz z App Store','Download on the App Store','Baixar na App Store'],
  more:['Více o hře','Viac o hre','Mehr zum Spiel','Scopri il gioco','Más sobre el juego','Więcej o grze','About the game','Saiba mais'],
  notify:['Dejte mi vědět o vydání','Dajte mi vedieť o vydaní','Bei Release benachrichtigen','Avvisami all’uscita','Avísame cuando salga','Powiadom mnie o premierze','Notify me at launch','Me avise no lançamento'],
  all:['Všechny hry','Všetky hry','Alle Spiele','Tutti i giochi','Todos los juegos','Wszystkie gry','All games','Todos os jogos'],
  new:['Nová hra','Nová hra','Neu erschienen','Novità','Novedad','Nowość','New release','Lançamento'],
  rezi_meta:['Jednorázový nákup · bez reklam','Jednorazový nákup · bez reklám','Einmalkauf · ohne Werbung','Acquisto unico · senza pubblicità','Compra única · sin anuncios','Jednorazowy zakup · bez reklam','One-time purchase · no ads','Compra única · sem anúncios'],
  rezi_n:['Veverka Rézi: Rok v lese','Veverička Rézi: Rok v lese','Eichhörnchen Rézi im Wald','Lo scoiattolo Rézi nel bosco','La ardilla Rézi en el bosque','Wiewiórka Rézi: Rok w lesie','Rézi the Squirrel','Esquilo Rézi na floresta'],
  rezi_g:['Pohádková lesní plošinovka','Rozprávková lesná plošinovka','Märchenhaftes Jump ’n’ Run','Avventura platform da fiaba','Plataformas de cuento','Bajkowa leśna platformówka','A storybook forest platformer','Plataforma de conto de fadas'],
  rezi_d:["Pomoz malé veverce posbírat zásoby rozfoukané bouřkou dřív, než přijde zima. Pohádková skákačka pro celou rodinu.", "Pomôžte malej veveričke pozbierať zásoby, ktoré rozfúkala búrka, skôr než príde zima. Rozprávková plošinovka pre celú rodinu.", "Hilf dem kleinen Eichhörnchen, den Wintervorrat einzusammeln, den ein Sturm im ganzen Wald verstreut hat – bevor der Schnee kommt. Ein märchenhaftes Jump ’n’ Run für die ganze Familie.", "Aiuta la piccola scoiattolina a raccogliere le provviste per l’inverno che il temporale ha sparso per tutto il bosco, prima che arrivi la neve. Un platform da fiaba per tutta la famiglia.", "Ayuda a la pequeña ardilla a reunir las provisiones de invierno que la tormenta esparció por el bosque, antes de que llegue la nieve. Un juego de plataformas de cuento para toda la familia.", "Pomóż małej wiewiórce zebrać zapasy na zimę, które burza rozwiała po całym lesie, zanim spadnie śnieg. Bajkowa platformówka dla całej rodziny.", "Help a little squirrel gather the winter stores a storm has scattered across the forest – before the snow comes. A storybook platformer for the whole family.", "Ajude a esquilinha a juntar as provisões de inverno que a tempestade espalhou pela floresta, antes que a neve chegue. Um jogo de plataforma de conto de fadas para toda a família."],
  zyra_g:['Krystalová arkáda','Kryštálová arkáda','Kristall-Arcade','Arcade di cristallo','Arcade de cristal','Kryształowy arcade','Crystal arcade','Arcade de cristal'],
  zyra_d:['Krystalová arkáda na výšku. Odrážej zářící kouli obloukem, tříšti drahokamy a vrať světlo do staré Svatyně.','Kryštálová arkáda na výšku. Odrážaj žiariacu guľu oblúkom, rozbíjaj drahokamy a vráť svetlo do starej Svätyne.','Kristall-Arcade im Hochformat. Lenke die leuchtende Kugel mit deinem Bogen, zertrümmere Edelsteine und bring das Licht ins alte Heiligtum zurück.','Arcade di cristallo in verticale. Fai rimbalzare la sfera luminosa con l’arco, frantuma le gemme e riporta la luce nell’antico Santuario.','Arcade de cristal en vertical. Devuelve la esfera luminosa con tu arco, haz añicos las gemas y lleva de nuevo la luz al antiguo Santuario.','Kryształowy arcade w pionie. Odbijaj świetlistą kulę łukiem, rozbijaj klejnoty i przywróć światło dawnemu Sanktuarium.','A portrait crystal arcade. Bounce a glowing orb off your arc, shatter gems and bring light back to the ancient Sanctum.','Arcade de cristal na vertical. Rebata a esfera luminosa com o arco, estilhace as gemas e devolva a luz ao antigo Santuário.'],
  wick_g:['Noční akce ve světle lamp','Nočná akcia vo svetle lámp','Nächtliche Action im Laternenlicht','Azione notturna alla luce dei lampioni','Acción nocturna a la luz de los faroles','Nocna akcja w blasku latarni','Night-time action by lamplight','Ação noturna à luz dos lampiões'],
  wick_d:['Ponocný v deštivém viktoriánském Whitechapelu. Rozsvěcuj plynové lampy, vyrvi ulice tmě a nenech upíry světlo zhasnout.','Ponocný v daždivom viktoriánskom Whitechapeli. Zažínaj plynové lampy, vybojuj ulice späť z tmy a nedovoľ upírom zhasnúť svetlo.','Als Laternenanzünder im verregneten viktorianischen Whitechapel entzündest du Gaslaternen, entreißt der Dunkelheit Straße um Straße – und lässt die Vampire das Licht nicht löschen.','Un lampionaio nella Whitechapel vittoriana sotto la pioggia. Accendi i lampioni a gas, strappa le strade al buio e non lasciare che i vampiri spengano la luce.','Un farolero en el Whitechapel victoriano bajo la lluvia. Enciende las farolas de gas, recupera las calles de la oscuridad y no dejes que los vampiros apaguen la luz.','Latarnik w deszczowym, wiktoriańskim Whitechapel. Zapalaj gazowe latarnie, odbijaj ulice z rąk ciemności i nie pozwól wampirom zgasić światła.','A lamplighter in rain-soaked Victorian Whitechapel. Light the gas lamps, win the streets back from the dark and don’t let the vampires snuff out the light.','Um acendedor de lampiões na Whitechapel vitoriana, sob a chuva. Acenda os lampiões a gás, retome as ruas da escuridão e não deixe os vampiros apagarem a luz.'],
  drift_g:['Budování a obrana ostrovů','Budovanie a obrana ostrovov','Inselaufbau und Verteidigung','Costruzione e difesa di isole','Construcción y defensa de islas','Budowa i obrona wysp','Island building and defence','Construção e defesa de ilhas'],
  drift_d:['Létající ostrovy nad mraky. Postav osadu, braň Velký maják a odhal, kdo ho zhasnul.','Lietajúce ostrovy nad oblakmi. Postav osadu, bráň Veľký maják a odhaľ, kto ho zhasol.','Schwebende Inseln über den Wolken. Baue deine Siedlung auf, verteidige den Großen Leuchtturm und finde heraus, wer ihn gelöscht hat.','Isole volanti sopra le nuvole. Costruisci il tuo villaggio, difendi il Grande Faro e scopri chi l’ha spento.','Islas flotantes sobre las nubes. Levanta tu aldea, defiende el Gran Faro y descubre quién lo apagó.','Latające wyspy ponad chmurami. Zbuduj osadę, broń Wielkiej Latarni i odkryj, kto ją zgasił.','Floating islands above the clouds. Build your settlement, defend the Great Lighthouse and find out who put it out.','Ilhas flutuantes acima das nuvens. Construa seu vilarejo, defenda o Grande Farol e descubra quem o apagou.'],
  sept_g:['Izometrická logická hra','Izometrická logická hra','Isometrisches Rätselspiel','Puzzle isometrico','Lógica isométrica','Izometryczna gra logiczna','Isometric puzzle game','Quebra-cabeça isométrico'],
  sept_d:['Archeolog Adam sestupuje do mayské hrobky a sedm pečetí ho vede síň po síni až k pokladu krále.','Archeológ Adam zostupuje do mayskej hrobky a sedem pečatí ho vedie sieňou za sieňou až k pokladu kráľa.','Archäologe Adam steigt in ein Maya-Grab hinab, und sieben Siegel führen ihn Kammer für Kammer zum Schatz des Königs.','L’archeologo Adam scende in una tomba maya e sette sigilli lo guidano, sala dopo sala, fino al tesoro del re.','El arqueólogo Adam desciende a una tumba maya y siete sellos lo guían, sala tras sala, hasta el tesoro del rey.','Archeolog Adam schodzi do grobowca Majów, a siedem pieczęci prowadzi go komnata po komnacie do skarbu króla.','Archaeologist Adam descends into a Maya tomb, and seven seals guide him chamber by chamber to the king’s treasure.','O arqueólogo Adam desce a uma tumba maia, e sete selos o guiam, sala após sala, até o tesouro do rei.'],
  studio_t:['Jeden tvůrce, celé světy','Jeden tvorca, celé svety','Ein Entwickler, ganze Welten','Un autore, mondi interi','Un creador, mundos enteros','Jeden twórca, całe światy','One maker, whole worlds','Um criador, mundos inteiros'],
  studio_p:['Faltynek Games je nezávislé studio jednoho tvůrce z Česka. Každá hra vzniká v jedněch rukou – od první skici přes kód až po poslední zvuk.','Faltynek Games je nezávislé štúdio jedného tvorcu z Česka. Každá hra vzniká v jedných rukách – od prvej skice cez kód až po posledný zvuk.','Faltynek Games ist ein unabhängiges Ein-Personen-Studio aus Tschechien. Jedes Spiel entsteht aus einer Hand – von der ersten Skizze über den Code bis zum letzten Sound.','Faltynek Games è uno studio indipendente di una sola persona, nato in Repubblica Ceca. Ogni gioco nasce dalle stesse mani: dal primo schizzo al codice, fino all’ultimo suono.','Faltynek Games es un estudio independiente unipersonal de la República Checa. Cada juego sale de las mismas manos: del primer boceto al código y hasta el último sonido.','Faltynek Games to niezależne, jednoosobowe studio z Czech. Każda gra powstaje w jednych rękach – od pierwszego szkicu, przez kod, aż po ostatni dźwięk.','Faltynek Games is an independent one-person studio from the Czech Republic. Every game comes from a single pair of hands, from the first sketch through the code to the final sound.','A Faltynek Games é um estúdio independente de uma pessoa só, da República Tcheca. Cada jogo nasce das mesmas mãos: do primeiro rascunho ao código, até o último som.'],
  contact_t:['Napište mi','Napíšte mi','Schreib mir','Scrivimi','Escríbeme','Napisz do mnie','Get in touch','Fale comigo'],
  contact_p:['Tisk, spolupráce nebo jen pozdrav – ozvěte se.','Tlač, spolupráca alebo len pozdrav – ozvite sa.','Presse, Kooperationen oder einfach ein Hallo – ich freue mich auf deine Nachricht.','Stampa, collaborazioni o anche solo un saluto: scrivimi pure.','Prensa, colaboraciones o simplemente un saludo: escríbeme.','Prasa, współpraca czy zwykłe „cześć” – odezwij się.','Press, partnerships or just a hello – drop me a line.','Imprensa, parcerias ou só um oi – é só escrever.'],
  tm:['Apple, App Store, iPhone, iPad a Mac jsou ochranné známky společnosti Apple Inc.','Apple, App Store, iPhone, iPad a Mac sú ochranné známky spoločnosti Apple Inc.','Apple, App Store, iPhone, iPad und Mac sind Marken der Apple Inc.','Apple, App Store, iPhone, iPad e Mac sono marchi di Apple Inc.','Apple, App Store, iPhone, iPad y Mac son marcas comerciales de Apple Inc.','Apple, App Store, iPhone, iPad i Mac są znakami towarowymi Apple Inc.','Apple, App Store, iPhone, iPad and Mac are trademarks of Apple Inc.','Apple, App Store, iPhone, iPad e Mac são marcas comerciais da Apple Inc.'],
  nav_menu:['Menu','Menu','Menü','Menu','Menú','Menu','Menu','Menu'],
  nav_support:['Podpora','Podpora','Support','Assistenza','Soporte','Pomoc','Support','Suporte'],
  sup_t:['Jak vám můžeme pomoct?','Ako vám môžeme pomôcť?','Wie können wir helfen?','Come possiamo aiutarti?','¿Cómo podemos ayudarte?','Jak możemy pomóc?','How can we help?','Como podemos ajudar?'],
  sup_p:['Vyberte hru a najdete u ní odpovědi na časté otázky, kontakt i zásady ochrany soukromí.','Vyberte hru a nájdete pri nej odpovede na časté otázky, kontakt aj zásady ochrany súkromia.','Wähle ein Spiel – dort findest du Antworten auf häufige Fragen, unseren Kontakt und die Datenschutzerklärung.','Scegli un gioco: troverai le risposte alle domande frequenti, i contatti e l’informativa sulla privacy.','Elige un juego y encontrarás respuestas a las preguntas frecuentes, el contacto y la política de privacidad.','Wybierz grę – znajdziesz tam odpowiedzi na częste pytania, kontakt i politykę prywatności.','Pick a game to find answers to common questions, how to reach us and the privacy policy.','Escolha um jogo para ver respostas às perguntas frequentes, o contato e a política de privacidade.'],
  sup_go:['Podpora a soukromí','Podpora a súkromie','Hilfe & Datenschutz','Assistenza e privacy','Soporte y privacidad','Pomoc i prywatność','Support & privacy','Suporte e privacidade'],
  sup_wait:['Podporu připravujeme','Podporu pripravujeme','Support folgt in Kürze','Assistenza in arrivo','Soporte próximamente','Pomoc już wkrótce','Support coming soon','Suporte em breve'],
  sup_more_t:['Nenašli jste odpověď?','Nenašli ste odpoveď?','Keine Antwort gefunden?','Non hai trovato la risposta?','¿No encuentras la respuesta?','Nie ma tu odpowiedzi?','Didn’t find an answer?','Não encontrou a resposta?'],
  sup_more_p:['Napište nám, rádi poradíme.','Napíšte nám, radi poradíme.','Schreib uns, wir helfen gern.','Scrivici, ti aiutiamo volentieri.','Escríbenos y te ayudaremos encantados.','Napisz do nas, chętnie pomożemy.','Drop us a line, we’re happy to help.','Escreva para nós, teremos prazer em ajudar.'],
  sup_back:['Podpora všech her','Podpora všetkých hier','Support für alle Spiele','Assistenza per tutti i giochi','Soporte de todos los juegos','Pomoc do wszystkich gier','Support for all games','Suporte de todos os jogos'],
  sup_sub:['Podpora a ochrana soukromí','Podpora a ochrana súkromia','Hilfe und Datenschutz','Assistenza e privacy','Soporte y privacidad','Pomoc i prywatność','Support and privacy','Suporte e privacidade'],
  sup_faq:['Časté otázky','Časté otázky','Häufige Fragen','Domande frequenti','Preguntas frecuentes','Częste pytania','Frequently asked questions','Perguntas frequentes'],
  sup_plat:['Platformy','Platformy','Plattformen','Piattaforme','Plataformas','Platformy','Platforms','Plataformas'],
  sup_priv:['Zásady ochrany soukromí','Zásady ochrany súkromia','Datenschutzerklärung','Informativa sulla privacy','Política de privacidad','Polityka prywatności','Privacy policy','Política de privacidade'],
  sup_contact:['Kontakt','Kontakt','Kontakt','Contatti','Contacto','Kontakt','Contact','Contato'],
  sup_mail:['Napsat e-mail','Napísať e-mail','E-Mail schreiben','Scrivi un’e-mail','Enviar un correo','Napisz e-mail','Send an email','Enviar e-mail'],
  sup_tip:['Tip','Tip','Tipp','Consiglio','Consejo','Wskazówka','Tip','Dica'],
  sup_game:['Stránka hry','Stránka hry','Zur Spielseite','Pagina del gioco','Página del juego','Strona gry','Game page','Página do jogo'],
};
const flag = c => '<svg class="flag" viewBox="0 0 30 20" aria-hidden="true">' + F[c] + '</svg>';
let cur = 'cs';
function pick(){
  try { const s = localStorage.getItem('fg-lang'); if (s && O.includes(s)) return s; } catch(e) {}
  const n = (navigator.language || 'cs');
  if (/^pt/i.test(n)) return 'pt-BR';
  const b = n.slice(0,2).toLowerCase();
  return O.includes(b) ? b : 'en';
}
function apply(l){
  cur = l; const i = O.indexOf(l);
  document.documentElement.lang = l;
  document.querySelectorAll('[data-i]').forEach(e => { const r = T[e.dataset.i]; if (r) e.textContent = r[i]; });
  document.querySelectorAll('[data-cur-flag]').forEach(e => e.innerHTML = flag(l));
  document.querySelectorAll('[data-cur-name]').forEach(e => e.textContent = LANGS[i][1]);
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
  try { localStorage.setItem('fg-lang', l); } catch(e) {}
  document.dispatchEvent(new CustomEvent('fg-lang', {detail: l}));
}
function build(){
  document.querySelectorAll('[data-langs]').forEach(box => {
    box.innerHTML = LANGS.map(([c,n]) => '<button type="button" class="lng" data-lang="' + c + '" title="' + n + '">' + flag(c) + '<span>' + n + '</span></button>').join('');
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-lang]');
    if (b) { apply(b.dataset.lang); document.querySelectorAll('.lang-open').forEach(x => x.classList.remove('lang-open')); return; }
    const t = e.target.closest('[data-lang-toggle]');
    if (t) { t.parentElement.classList.toggle('lang-open'); return; }
    if (!e.target.closest('.lang-wrap')) document.querySelectorAll('.lang-open').forEach(x => x.classList.remove('lang-open'));
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('.lang-open').forEach(x => x.classList.remove('lang-open')); });
  apply(pick());
}
window.FG = { apply, flag, t: k => (T[k] || [])[O.indexOf(cur)] || '', get lang(){ return cur; } };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
}
