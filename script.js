// Sæt jeres Discord-invite eller profil-link her. '#' er en pladsholder.
const DISCORD_LINK = 'https://discord.gg/mAXAzWcegF';
const ORDER_DISCORD_LINK = 'https://discord.gg/FUgG5eAFzs';

// Priser for Discord-servere og færdige bots, i kroner. Ret dem her.
// custom vises som "fra X kr." og tæller med som minimum i totalen.
const SERVER_PRICES = {
  community: 150,
  fivem: 200,
  gaming: 150,
  custom: 200,
};

const READY_BOT_PRICES = {
  gaming: 249,
  community: 249,
  fivem: 349,
};

// Senere priser vises som ærlig startpris-note. Checkout bruger READY_BOT_PRICES.
const READY_BOT_LATER_PRICES = {
  gaming: 299,
  community: 299,
  fivem: 399,
};

const LANG_STORAGE_KEY = 'fivebots_lang';
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const FEATURE_UNIT_PRICE = 49;
const FEATURE_DISCOUNT_MIN = 4;
const FEATURE_DISCOUNT_RATE = 0.8;
const FEATURE_PRICE_CAP = 299;

const TRANSLATIONS = {
  da: {
    pageTitle: 'Køb Discord bot & færdig Discord server — FiveM, skræddersyet bot | FiveBots.dk',
    pageDesc: 'Køb Discord bot og færdig Discord server hos FiveBots. Skræddersyet Discord bot fra 49 kr. pr. funktion, 20% rabat ved 4+ funktioner og max 299 kr. for alle. Færdige servere fra 150 kr., Server + Bot fra 249 kr. og FiveM Discord + Bot til 349 kr.',
    'nav.aria': 'Siden',
    'nav.demo': 'Live demo',
    'nav.features': 'Funktioner',
    'nav.servers': 'Servere',
    'nav.readyBots': 'Samlede pakker',
    'nav.how': 'Sådan virker det',
    'nav.reviews': 'Anmeldelser',
    'nav.faq': 'Spørgsmål',
    'nav.langAria': 'Vælg sprog',
    'nav.order': 'Forespørg',
    'hero.kicker': 'FiveM · Gaming · Community',
    'hero.tagline': 'Discord-bots og færdige Discord-servere. Engangskøb, intet abonnement.',
    'hero.lead': 'Sæt din egen bot sammen til 49 kr. pr. funktion. Vælg 4+ og få 20% rabat — alle funktioner koster max 299 kr. Du kan også vælge en samlet pakke med server + bot, eller købe en komplet Discord-server klar til brug. Engangsbetaling, intet abonnement.',
    'hero.ctaDemo': 'Prøv live demo',
    'hero.ctaBot': 'Sammensæt din bot',
    'demo.kicker': 'Live demo',
    'demo.title': 'Prøv botten og serveren live',
    'demo.subtitle': 'Skriv jeres navn, klik rundt i Discord-visningen og se ansøgninger, tickets, XP og færdige servere — uden at logge ind.',
    'demo.tabsAria': 'Live demo',
    'hero.ctaServer': 'Køb en Discord-server',
    'hero.ctaReady': 'Samlede pakker',
    'mock.badge': 'Eksempel',
    'mock.title': 'Serverstatus',
    'mock.online': 'Online',
    'mock.sub': 'Spillere vises på din server',
    'mock.tag1': 'Ansøgninger',
    'mock.tag2': 'Tickets',
    'mock.tag3': 'Whitelist',
    'why.kicker': 'FiveBots',
    'why.title': 'Derfor FiveBots',
    'why.c1.title': 'Din helt egen bot',
    'why.c1.desc': 'Eget navn, eget profilbillede/logo og ingen fremmed reklame.',
    'why.c2.title': '100% dansk & skræddersyet',
    'why.c2.desc': 'Alt sættes op på dansk og kan tilpasses præcis jeres server.',
    'why.c3.title': 'Engangskøb, intet abonnement',
    'why.c3.desc': 'Betal én gang med MobilePay (max 299 kr. for fuld bot) i stedet for dyre månedlige eller 700 kr.+ standard-bots.',
    'features.kicker': 'Konfigurator',
    'features.title': 'Vælg funktioner',
    'features.subtitle': 'Sæt flueben ved det, din server skal kunne. Prisen opdateres med det samme. Hver funktion koster 49 kr. Vælg 4+ og få 20% rabat. Alle funktioner koster max 299 kr. Engangsbetaling, intet abonnement.',
    'feat.applications.name': 'Ansøgninger',
    'feat.applications.desc': 'Politi, EMS, mekaniker og bander. Spillere skriver /ansøg på Discorden for at ansøge, og staff kan godkende eller afvise.',
    'feat.tickets.name': 'Ticket-system',
    'feat.tickets.desc': 'Support, rapporter og unban samlet i ét ticket-system.',
    'feat.status.name': 'Serverstatus',
    'feat.status.desc': 'Viser, om serveren er online eller offline, og hvor mange spillere der er på.',
    'feat.whitelist.name': 'Whitelist',
    'feat.whitelist.desc': 'Giver roller automatisk, når en spiller bliver godkendt.',
    'feat.logs.name': 'Logs',
    'feat.logs.desc': 'Bans, kicks og vigtige hændelser sendes til en staff-kanal.',
    'feat.welcome.name': 'Velkomstbesked',
    'feat.welcome.desc': 'Sender en velkomstbesked og giver automatisk en rolle.',
    'feat.staff.name': 'Staff-panel',
    'feat.staff.desc': 'Warn, ban og noter på spillere.',
    'feat.giveaways.name': 'Giveaways og afstemninger',
    'feat.giveaways.desc': 'Giveaways og afstemninger, som medlemmerne kan deltage i.',
    'feat.jobs.name': 'Jobpanel',
    'feat.jobs.desc': 'Politi, EMS og vagtplan.',
    'feat.xp.name': 'XP, Levels & voice-tid',
    'feat.xp.desc': 'Medlemmer optjener XP i tekst og voice med Top-lister og automatiske level-roller.',
    'feat.automod.name': 'Auto-mod & anti-spam',
    'feat.automod.desc': 'Blokerer automatisk spam, caps, uønskede links og giver automatisk timeout.',
    'feat.roles.name': 'Knap- & reaktionsroller',
    'feat.roles.desc': 'Medlemmer vælger selv spil, ping-roller og farver med ét klik på knapper.',
    'feat.tempvoice.name': 'Midlertidige voice-kanaler',
    'feat.tempvoice.desc': '"Join to Create"-kanaler, der automatisk opretter og rydder op efter medlemmers egne voice-rum.',
    'feat.suggestions.name': 'Forslagskanal med stemmer',
    'feat.suggestions.desc': 'Medlemmer indsender idéer med 👍/👎-afstemning, og staff kan markere Godkendt/Afvist.',
    'feat.commands.name': 'Custom kommandoer & embeds',
    'feat.commands.desc': 'Lav egne /kommandoer og flotte info-beskeder uden kodning.',
    'feat.verify.name': 'Verificering & anti-raid',
    'feat.verify.desc': 'Klik-verificering for nye medlemmer der holder spam-bots og raids ude.',
    'discount.hint': 'Vælg 4+ for 20% rabat · max 299 kr. for alle',
    'discount.active': '20% mængderabat aktiveret — du sparer {saved}',
    'discount.cap': 'Alt-i-én prisloft aktiveret — max 299 kr. (du sparer {saved})',
    'addon.heading': 'Tilvalg',
    'addon.setup.name': 'Hjælp til opsætning',
    'addon.setup.desc': 'Vi hjælper dig med at få botten kørende på din egen PC eller server via skærmdeling på Discord.',
    'servers.kicker': 'Discord-server',
    'servers.title': 'Køb en Discord-server',
    'servers.subtitle': 'Vælg en færdig server, eller beskriv en custom. Valget lægges sammen med bot-funktionerne i bestillingen. Du betaler én gang med MobilePay. Intet abonnement.',
    'servers.legend': 'Vælg en færdig Discord-server eller en custom',
    'srv.community.name': 'Færdig community-server',
    'srv.community.desc': 'Komplet dansk community-server klar til medlemmer fra dag ét.',
    'srv.community.b1': 'Strukturerede kategorier til info, fællesskab, medier, voice & support',
    'srv.community.b2': 'Tekst- og voice-kanaler inkl. #velkommen, #regler, #snak, #giveaways & Lounge',
    'srv.community.b3': 'Farvekodet rollehierarki med færdige rettigheder (Ejer, Staff, VIP, Medlem)',
    'srv.community.b4': 'Færdigskrevne regler-, velkomst- og info-embeds i pænt design',
    'srv.community.b5': 'Låst staff-område, log-kanaler og ticket-/support-opsætning',
    'srv.fivem.name': 'Færdig FiveM-Discord',
    'srv.fivem.desc': 'Færdig RP-server opsat fra bund til top til din FiveM-server.',
    'srv.fivem.b1': 'Kategorier til info, serverstatus, whitelist, ansøgninger, tickets & staff. Med botten skriver spillere /ansøg for at ansøge',
    'srv.fivem.b2': 'RP-kanaler til Politi, EMS, mekaniker, bander, nyheder & support-venterum',
    'srv.fivem.b3': 'Komplet rollehierarki med farver & rettigheder (Ledelse, Staff, Whitelist, Jobs)',
    'srv.fivem.b4': 'Færdigskrevne RP-regler, velkomst- og ansøgnings-embeds',
    'srv.fivem.b5': 'Privat staff-sektion med staff-chat, logs, rapporter & staff-voice',
    'srv.gaming.name': 'Færdig gaming-server',
    'srv.gaming.desc': 'Klar-til-kamp gaming-server bygget til squads, spilroller og voice.',
    'srv.gaming.b1': 'Kategorier til info, spilkanaler, LFG / find hold, clips & voice-rum',
    'srv.gaming.b2': 'Tekst- og voice-kanaler til Duo, Trio, Squad, Turneringer & AFK',
    'srv.gaming.b3': 'Farvekodede roller til spil, ranks, VIP, spillere og staff med rettigheder',
    'srv.gaming.b4': 'Færdigskrevne regler-, velkomst- og spilrolle-embeds',
    'srv.gaming.b5': 'Support-/ticket-kanal og låst staff-område med mod-logs',
    'srv.custom.heading': 'Eller beskriv den selv',
    'srv.custom.name': 'Custom Discord-server',
    'srv.custom.desc': 'Skriv navn, type og ønsker, så sætter vi serveren op efter det.',
    'srv.custom.fieldName': 'Navn på serveren',
    'srv.custom.phName': 'Hvad skal serveren hedde?',
    'srv.custom.fieldType': 'Servertype',
    'srv.custom.phType': 'F.eks. community, FiveM eller gaming',
    'srv.custom.fieldWishes': 'Ønsker',
    'srv.custom.phWishes': 'Kategorier, kanaler, roller og andet, du vil have med',
    'srv.clear': 'Fjern valgt server',
    'card.detailsBtn': 'Se alt der følger med →',
    'pkg.customizeKicker': 'Tilvalg',
    'pkg.customizeCard': 'Små tilpasninger & tilvalg fra 10 kr. Endelig pris aftales uforpligtende på Discord.',
    'pkg.customizeNote': 'Små tilpasninger & tilvalg fra 10 kr. — vil du have ekstra funktioner eller ændringer med, skriver vi den endelige pris på Discord. Forespørgslen er uforpligtende, indtil prisen er aftalt.',
    'bots.kicker': 'Samlede pakker',
    'bots.title': 'Samlede pakker: Server + Bot',
    'bots.subtitle': 'Få både den færdige Discord-server og en skræddersyet bot samlet i én pakke — engangskøb uden abonnement.',
    'bot.popular': 'Anbefalet',
    'bot.intro': 'Startpris',
    'bot.gaming.badge': 'Inkl. Færdig gaming-server (værdi 150 kr.)',
    'bot.gaming.name': 'Gaming-server + Bot',
    'bot.gaming.orderName': 'Gaming-server + Bot (samlet pakke)',
    'bot.gaming.desc': 'Komplet bundle: færdig gaming-server og skræddersyet bot i én pakke — serveren er inkluderet i prisen.',
    'bot.gaming.b1': 'Inkl. komplet færdig Discord gaming-server med alle kategorier, kanaler, voice-kanaler, roller & embeds — sammen med den skræddersyede bot',
    'bot.gaming.b2': 'Spil-roller via reaktioner og knapper',
    'bot.gaming.b3': 'Voice-tid, aktivitet & XP/level-system',
    'bot.gaming.b4': 'Velkomstbeskeder, auto-roller og auto-moderation',
    'bot.community.badge': 'Inkl. Færdig community-server (værdi 150 kr.)',
    'bot.community.name': 'Community-server + Bot',
    'bot.community.orderName': 'Community-server + Bot (samlet pakke)',
    'bot.community.desc': 'Komplet bundle: færdig community-server og skræddersyet bot i én pakke — serveren er inkluderet i prisen.',
    'bot.community.b1': 'Inkl. komplet færdig Discord community-server med alle kategorier, kanaler, voice-kanaler, roller & embeds — sammen med den skræddersyede bot',
    'bot.community.b2': 'Voice-statistik, Top 3-lister & XP/level-system',
    'bot.community.b3': 'Giveaways, ticket-support og forslagskanal',
    'bot.community.b4': 'Auto-moderation og komplette staff-logs',
    'bot.fivem.badge': 'Inkl. Færdig FiveM-Discord (værdi 200 kr.)',
    'bot.fivem.name': 'FiveM Discord + Bot',
    'bot.fivem.orderName': 'FiveM Discord + Bot (samlet pakke)',
    'bot.fivem.desc': 'Komplet bundle: færdig FiveM-Discord og skræddersyet bot i én pakke — serveren er inkluderet i prisen.',
    'bot.fivem.b1': 'Inkl. komplet færdig FiveM-Discord med alle kategorier, kanaler, voice-kanaler, roller & embeds — sammen med den skræddersyede bot',
    'bot.fivem.b2': 'Spillere skriver /ansøg på Discorden for at ansøge til whitelist, Politi, EMS, mekaniker m.fl.',
    'bot.fivem.b3': 'Whitelist-flow med /ansøg og automatisk rolletildeling',
    'bot.fivem.b4': 'Ticket-support, detaljerede logs & staff-kommandoer',
    'how.kicker': 'Forløb',
    'how.title': 'Sådan virker det',
    'how.subtitle': 'Fra flueben til en bot eller server, der kører. Fire trin, og du er i gang.',
    'how.s1.title': 'Vælg pakker',
    'how.s1.desc': 'Sæt flueben ved funktioner, en samlet pakke med server + bot eller en Discord-server.',
    'how.s2.title': 'Send en uforpligtende forespørgsel',
    'how.s2.desc': 'Kopiér teksten, og send den til os på Discord. Det er en uforpligtende forespørgsel, indtil vi har aftalt leveringen.',
    'how.s3.title': 'Betal med MobilePay',
    'how.s3.desc': 'Når vi er enige om leveringen, betaler du én gang med MobilePay. Intet abonnement.',
    'how.s4.title': 'Få leveret',
    'how.s4.desc': 'Du får botten med en nem guide og én config-fil, eller serveren overdraget klar til brug.',
    'order.kicker': 'Forespørgsel',
    'order.title': 'Send en uforpligtende forespørgsel',
    'order.subtitle': 'Skriv dit Discord-navn og servernavn. Kopiér teksten, og send den til os på Discord. Det er en uforpligtende forespørgsel, indtil vi har aftalt leveringen, og du har betalt én gang med MobilePay. Intet abonnement.',
    'order.discordLabel': 'Discord-navn',
    'order.discordPh': 'Dit navn på Discord',
    'order.serverLabel': 'Servernavn',
    'order.totalLabel': 'I alt',
    'order.onceNote': 'Engangsbetaling i kr. Intet abonnement. Beløbet betales først, når vi har aftalt leveringen.',
    'order.copyBtn': 'Kopiér forespørgsel',
    'order.copiedBtn': 'Kopieret',
    'order.discordBtn': 'Skriv til os på Discord',
    'order.fine': 'Teksten bliver kun kopieret til din udklipsholder. At sende den på Discord er en uforpligtende forespørgsel, indtil aftale og betaling med MobilePay.',
    'order.summaryTitle': 'Opsummering af forespørgslen',
    'reviews.kicker': 'Kundeanmeldelser',
    'reviews.title': 'Hvad kunderne siger',
    'reviews.subtitle': 'Kun verificerede anmeldelser fra kunder, der har købt hos FiveBots og givet samtykke til, at anmeldelsen vises her.',
    'reviews.empty': 'Ingen anmeldelser endnu — har du købt fra os? Brug /anmeldelse på vores Discord, så kommer din verificerede anmeldelse på siden (med dit samtykke).',
    'reviews.emptyCta': 'Skriv til os på Discord',
    'reviews.error': 'Anmeldelserne kunne ikke hentes lige nu. Prøv igen senere, eller skriv til os på Discord.',
    'reviews.verified': 'Verificeret kunde',
    'reviews.stars': '{n} ud af 5 stjerner',
    'faq.kicker': 'FAQ',
    'faq.title': 'Ofte stillede spørgsmål',
    'faq.q1': 'Hvad koster en skræddersyet Discord bot?',
    'faq.a1': 'En skræddersyet Discord bot koster 49 kr. pr. funktion i beregneren. Vælger du 4 eller flere funktioner, får du 20% mængderabat, og bot-funktionerne koster aldrig mere end 299 kr. i alt. Du kan også vælge en færdig Server + Bot-pakke fra 249 kr. Små tilpasninger starter fra 10 kr.',
    'faq.q2': 'Kan jeg købe en færdig Discord server til gaming, community eller FiveM?',
    'faq.a2': 'Ja. Færdige Discord-servere til gaming og community koster fra 150 kr., og en FiveM Discord server fra 200 kr. Komplette Server + Bot-pakker starter fra 249 kr., og FiveM Discord + Bot koster 349 kr.',
    'faq.q3': 'Hvad indeholder en FiveM Discord server?',
    'faq.a3': 'En FiveM Discord server indeholder opsatte kategorier og roller, Support 1–6 stemmerum og ticketsystem. Med FiveM-botten skriver spillere /ansøg for at ansøge til whitelist, Politi, EMS, mekaniker m.fl.',
    'faq.q4': 'Hvordan bestiller jeg, og er det bindende?',
    'faq.a4': 'Åbn en uforpligtende ticket på FiveBots Discord-serveren. Vi aftaler præcis ønsker og endelig pris, før noget er bindende.',
    'faq.q5': 'Kan I lave små tilpasninger eller tilvalg?',
    'faq.a5': 'Ja. Små tilpasninger og tilvalg starter fra 10 kr., og prisen aftales altid på forhånd på Discord.',
    'faq.q6': 'Hvordan virker mængderabat og Alt-i-én prisloftet?',
    'faq.a6': '1–3 bot-funktioner koster 49 kr. pr. stk. Fra 4 funktioner får du 20% mængderabat. Uanset hvor mange af de 16 funktioner du vælger, koster bot-funktionerne aldrig mere end 299 kr. Tilvalg som opsætningshjælp og en valgt Discord-server eller Server + Bot-pakke lægges stadig oveni.',
    'dock.aria': 'Din forespørgsel',
    'modal.close': 'Luk',
  },
  en: {
    pageTitle: 'Buy a Discord bot & ready-made Discord server — FiveM, custom bot | FiveBots.dk',
    pageDesc: 'Buy a Discord bot and ready-made Discord server from FiveBots. Custom Discord bot from 49 DKK per feature, 20% off with 4+ features, and max 299 DKK for all. Ready-made servers from 150 DKK, Server + Bot bundles from 249 DKK, and FiveM Discord + Bot for 349 DKK.',
    'nav.aria': 'Page navigation',
    'nav.demo': 'Live demo',
    'nav.features': 'Features',
    'nav.servers': 'Servers',
    'nav.readyBots': 'Complete bundles',
    'nav.how': 'How it works',
    'nav.reviews': 'Reviews',
    'nav.faq': 'FAQ',
    'nav.langAria': 'Choose language',
    'nav.order': 'Inquire',
    'hero.kicker': 'FiveM · Gaming · Community',
    'hero.tagline': 'Discord bots & ready-made Discord servers. One-time purchase, no subscription.',
    'hero.lead': 'Build your own bot at 49 DKK per feature. Pick 4+ and get 20% off — all features cost max 299 DKK. You can also choose a complete Server + Bot bundle, or get a complete Discord server ready from day one. One-time payment, no subscription.',
    'hero.ctaDemo': 'Try the live demo',
    'hero.ctaBot': 'Build your bot',
    'demo.kicker': 'Live demo',
    'demo.title': 'Try the bot and server live',
    'demo.subtitle': 'Type your name, click around the Discord preview, and see applications, tickets, XP, and ready-made servers — no login needed.',
    'demo.tabsAria': 'Live demo',
    'hero.ctaServer': 'Buy a Discord server',
    'hero.ctaReady': 'Complete bundles',
    'mock.badge': 'Preview',
    'mock.title': 'Server status',
    'mock.online': 'Online',
    'mock.sub': 'Live player count on your server',
    'mock.tag1': 'Applications',
    'mock.tag2': 'Tickets',
    'mock.tag3': 'Whitelist',
    'why.kicker': 'FiveBots',
    'why.title': 'Why FiveBots',
    'why.c1.title': 'Your own bot',
    'why.c1.desc': 'Your own name, profile picture/logo, and no third-party ads.',
    'why.c2.title': '100% Danish & tailored',
    'why.c2.desc': 'Everything is set up in Danish and can be tailored exactly to your server.',
    'why.c3.title': 'One-time purchase, no subscription',
    'why.c3.desc': 'Pay once with MobilePay (max 299 DKK for a full bot) instead of expensive monthly fees or 700 DKK+ standard bots.',
    'features.kicker': 'Configurator',
    'features.title': 'Pick features',
    'features.subtitle': 'Check the features your server needs. The total updates instantly. Every feature is 49 DKK. Pick 4+ and get 20% off. All features cost max 299 DKK. One-time payment, no subscription.',
    'feat.applications.name': 'Applications',
    'feat.applications.desc': 'Police, EMS, mechanic & gangs. Players type /ansøg on Discord — the slash-command to apply — and staff can approve or deny.',
    'feat.tickets.name': 'Ticket system',
    'feat.tickets.desc': 'Support, player reports, and unban appeals in one organized ticket system.',
    'feat.status.name': 'Server status',
    'feat.status.desc': 'Shows whether your server is online or offline along with the live player count.',
    'feat.whitelist.name': 'Whitelist',
    'feat.whitelist.desc': 'Automatically assigns roles as soon as a player is approved.',
    'feat.logs.name': 'Logs',
    'feat.logs.desc': 'Bans, kicks, and important server events sent straight to your staff log channel.',
    'feat.welcome.name': 'Welcome message',
    'feat.welcome.desc': 'Sends a custom welcome message and automatically assigns a starter role.',
    'feat.staff.name': 'Staff panel',
    'feat.staff.desc': 'Warnings, bans, and staff notes on players.',
    'feat.giveaways.name': 'Giveaways & polls',
    'feat.giveaways.desc': 'Interactive giveaways and polls for your community members.',
    'feat.jobs.name': 'Job panel',
    'feat.jobs.desc': 'Police, EMS, and duty roster management.',
    'feat.xp.name': 'XP, Levels & voice time',
    'feat.xp.desc': 'Members earn XP in text and voice with leaderboards and automatic level roles.',
    'feat.automod.name': 'Auto-mod & anti-spam',
    'feat.automod.desc': 'Automatically blocks spam, caps, unwanted links, and applies a timeout.',
    'feat.roles.name': 'Button & reaction roles',
    'feat.roles.desc': 'Members pick games, ping roles, and colors with one click on buttons.',
    'feat.tempvoice.name': 'Temporary voice channels',
    'feat.tempvoice.desc': '"Join to Create" channels that automatically create and clean up members\' own voice rooms.',
    'feat.suggestions.name': 'Suggestion channel with votes',
    'feat.suggestions.desc': 'Members submit ideas with 👍/👎 voting, and staff can mark Approved/Rejected.',
    'feat.commands.name': 'Custom commands & embeds',
    'feat.commands.desc': 'Create your own /commands and polished info messages without coding.',
    'feat.verify.name': 'Verification & anti-raid',
    'feat.verify.desc': 'Click verification for new members that keeps spam bots and raids out.',
    'discount.hint': 'Pick 4+ for 20% off · max 299 DKK for all',
    'discount.active': '20% volume discount active — you save {saved}',
    'discount.cap': 'All-in-one price cap active — max 299 DKK (you save {saved})',
    'addon.heading': 'Add-on',
    'addon.setup.name': 'Setup help',
    'addon.setup.desc': 'We help you get the bot running on your own PC or VPS over Discord screen share.',
    'servers.kicker': 'Discord server',
    'servers.title': 'Buy a Discord server',
    'servers.subtitle': 'Choose a ready-made server or describe a custom one. Your choice combines with any bot selection. One-time payment via MobilePay — no subscription.',
    'servers.legend': 'Choose a ready-made Discord server or a custom one',
    'srv.community.name': 'Ready-made Community Server',
    'srv.community.desc': 'Complete community Discord server ready for members from day one.',
    'srv.community.b1': 'Structured categories for info, community, media, voice & support',
    'srv.community.b2': 'Text & voice channels incl. #welcome, #rules, #chat, #giveaways & Lounge',
    'srv.community.b3': 'Color-coded role hierarchy with permissions (Owner, Staff, VIP, Member)',
    'srv.community.b4': 'Pre-written styled embeds for rules, welcome & server info',
    'srv.community.b5': 'Locked staff area, log channels & ticket/support setup',
    'srv.fivem.name': 'Ready-made FiveM Discord',
    'srv.fivem.desc': 'Ready-made RP Discord built from the ground up for your FiveM server.',
    'srv.fivem.b1': 'Categories for info, server status, whitelist, applications, tickets & staff. With the bot, players type /ansøg — the slash-command to apply',
    'srv.fivem.b2': 'RP channels for Police, EMS, mechanics, gangs, news & support waiting room',
    'srv.fivem.b3': 'Full color-coded role hierarchy & permissions (Management, Staff, Whitelist, Jobs)',
    'srv.fivem.b4': 'Pre-written RP rules, welcome & application embeds',
    'srv.fivem.b5': 'Private staff section with staff chat, logs, reports & staff voice',
    'srv.gaming.name': 'Ready-made Gaming Server',
    'srv.gaming.desc': 'Battle-ready gaming Discord built for squads, game roles & voice rooms.',
    'srv.gaming.b1': 'Categories for info, game channels, LFG / find squad, clips & voice rooms',
    'srv.gaming.b2': 'Text & voice channels for Duo, Trio, Squad, Tournaments & AFK',
    'srv.gaming.b3': 'Color-coded roles for games, ranks, VIP, players & staff with permissions',
    'srv.gaming.b4': 'Pre-written styled embeds for rules, welcome & game roles',
    'srv.gaming.b5': 'Support/ticket channel and locked staff area with mod logs',
    'srv.custom.heading': 'Or describe your own',
    'srv.custom.name': 'Custom Discord Server',
    'srv.custom.desc': 'Tell us your server name, type, and wishes — we build it to match.',
    'srv.custom.fieldName': 'Server name',
    'srv.custom.phName': 'What should the server be called?',
    'srv.custom.fieldType': 'Server type',
    'srv.custom.phType': 'E.g. community, FiveM or gaming',
    'srv.custom.fieldWishes': 'Wishes',
    'srv.custom.phWishes': 'Categories, channels, roles, and anything else you want included',
    'srv.clear': 'Remove selected server',
    'card.detailsBtn': 'View full details →',
    'pkg.customizeKicker': 'Add-on',
    'pkg.customizeCard': 'Small customizations & add-ons from 10 DKK. Final price agreed non-bindingly on Discord.',
    'pkg.customizeNote': 'Small customizations & add-ons from 10 DKK — want extra features or changes included? We\'ll confirm the final price on Discord. The inquiry is non-binding until the price is agreed.',
    'bots.kicker': 'Complete bundles',
    'bots.title': 'Complete Bundles: Server + Bot',
    'bots.subtitle': 'Get both the ready-made Discord server and a tailored Discord bot together in one bundle — one-time purchase, no subscription.',
    'bot.popular': 'Recommended',
    'bot.intro': 'Launch price',
    'bot.gaming.badge': 'Includes Ready-made Gaming Server (150 DKK value)',
    'bot.gaming.name': 'Gaming Server + Bot',
    'bot.gaming.orderName': 'Gaming Server + Bot (complete bundle)',
    'bot.gaming.desc': 'Complete bundle: ready-made Gaming Server and a tailored bot in one package — the server is included in the price.',
    'bot.gaming.b1': 'Includes the complete ready-made Discord Gaming Server: all categories, channels, voice channels, roles & embeds — together with the tailored bot',
    'bot.gaming.b2': 'Game roles via reactions and buttons',
    'bot.gaming.b3': 'Voice time tracking, activity & XP/level system',
    'bot.gaming.b4': 'Welcome messages, auto-roles & auto-moderation',
    'bot.community.badge': 'Includes Ready-made Community Server (150 DKK value)',
    'bot.community.name': 'Community Server + Bot',
    'bot.community.orderName': 'Community Server + Bot (complete bundle)',
    'bot.community.desc': 'Complete bundle: ready-made Community Server and a tailored bot in one package — the server is included in the price.',
    'bot.community.b1': 'Includes the complete ready-made Discord Community Server: all categories, channels, voice channels, roles & embeds — together with the tailored bot',
    'bot.community.b2': 'Voice stats, Top 3 leaderboards & XP/level system',
    'bot.community.b3': 'Giveaways, ticket support & suggestions channel',
    'bot.community.b4': 'Auto-moderation & detailed staff logs',
    'bot.fivem.badge': 'Includes Ready-made FiveM Discord (200 DKK value)',
    'bot.fivem.name': 'FiveM Discord + Bot',
    'bot.fivem.orderName': 'FiveM Discord + Bot (complete bundle)',
    'bot.fivem.desc': 'Complete bundle: ready-made FiveM Discord and a tailored bot in one package — the server is included in the price.',
    'bot.fivem.b1': 'Includes the complete ready-made FiveM Discord: all categories, channels, voice channels, roles & embeds — together with the tailored bot',
    'bot.fivem.b2': 'Players type /ansøg on Discord — the slash-command to apply — for whitelist, Police, EMS, mechanic & more',
    'bot.fivem.b3': 'Whitelist workflow with /ansøg and automatic role assignment',
    'bot.fivem.b4': 'Ticket support, detailed logs & staff commands',
    'how.kicker': 'Process',
    'how.title': 'How it works',
    'how.subtitle': 'From selection to a live bot or server in four simple steps.',
    'how.s1.title': 'Choose packages',
    'how.s1.desc': 'Select individual features, a complete Server + Bot bundle, or a Discord server.',
    'how.s2.title': 'Send a non-binding inquiry',
    'how.s2.desc': 'Copy the text and send it to us on Discord. This is a non-binding inquiry until we agree the delivery.',
    'how.s3.title': 'Pay with MobilePay',
    'how.s3.desc': 'Once we agree the delivery, you pay once via MobilePay. No subscription.',
    'how.s4.title': 'Get delivered',
    'how.s4.desc': 'Receive your bot with a clear guide and one config file, or your server handed over ready to use.',
    'order.kicker': 'Inquiry',
    'order.title': 'Send a non-binding inquiry',
    'order.subtitle': 'Enter your Discord username and server name. Copy the text and send it to us on Discord. This is a non-binding inquiry until we agree the delivery and you pay once via MobilePay. No subscription.',
    'order.discordLabel': 'Discord username',
    'order.discordPh': 'Your Discord username',
    'order.serverLabel': 'Server name',
    'order.totalLabel': 'Total',
    'order.onceNote': 'One-time payment in DKK. No subscription. You pay only after we agree the delivery.',
    'order.copyBtn': 'Copy inquiry',
    'order.copiedBtn': 'Copied',
    'order.discordBtn': 'Message us on Discord',
    'order.fine': 'The text is only copied to your clipboard. Sending it on Discord is a non-binding inquiry until agreement and MobilePay payment.',
    'order.summaryTitle': 'Inquiry summary',
    'reviews.kicker': 'Customer Reviews',
    'reviews.title': 'What customers say',
    'reviews.subtitle': 'Only verified reviews from customers who bought from FiveBots and agreed to have the review shown here.',
    'reviews.empty': 'No reviews yet — have you bought from us? Use /anmeldelse on our Discord, and your verified review will appear on the site (with your consent).',
    'reviews.emptyCta': 'Message us on Discord',
    'reviews.error': 'Reviews could not be loaded right now. Try again later, or message us on Discord.',
    'reviews.verified': 'Verified customer',
    'reviews.stars': '{n} out of 5 stars',
    'faq.kicker': 'FAQ',
    'faq.title': 'Frequently asked questions',
    'faq.q1': 'What does a custom Discord bot cost?',
    'faq.a1': 'A custom Discord bot costs 49 DKK per feature in the calculator. Pick 4 or more features and you get 20% volume discount, and the bot features never cost more than 299 DKK in total. You can also choose a ready-made Server + Bot bundle from 249 DKK. Small customizations start from 10 DKK.',
    'faq.q2': 'Can I buy a ready-made Discord server for gaming, community or FiveM?',
    'faq.a2': 'Yes. Ready-made Discord servers for gaming and community start from 150 DKK, and a FiveM Discord server from 200 DKK. Complete Server + Bot bundles start from 249 DKK, and FiveM Discord + Bot is 349 DKK.',
    'faq.q3': 'What does a FiveM Discord server include?',
    'faq.a3': 'A FiveM Discord server includes set-up categories and roles, Support 1–6 voice rooms and a ticket system. With the FiveM bot, players type /ansøg to apply for whitelist, Police, EMS, mechanic and more.',
    'faq.q4': 'How do I order, and is it binding?',
    'faq.a4': 'Open a non-binding ticket on the FiveBots Discord server. We agree the exact wishes and final price before anything is binding.',
    'faq.q5': 'Can you do small customizations or add-ons?',
    'faq.a5': 'Yes. Small customizations and add-ons start from 10 DKK, and the price is always agreed in advance on Discord.',
    'faq.q6': 'How do the volume discount and all-in-one price cap work?',
    'faq.a6': '1–3 bot features cost 49 DKK each. From 4 features you get 20% volume discount. No matter how many of the 16 features you pick, the bot features never cost more than 299 DKK. Add-ons such as setup help and a selected Discord server or Server + Bot bundle are still added on top.',
    'dock.aria': 'Your inquiry',
    'modal.close': 'Close',
  },
};

const PACKAGE_DETAILS = {
  'server-community': {
    type: 'server',
    selector: '#servere input[data-package="community"]',
    price: SERVER_PRICES.community,
    da: {
      kicker: 'Færdig Discord-server · Engangskøb',
      title: 'Færdig community-server',
      selectLabel: 'Vælg denne pakke',
      selectedLabel: 'Valgt ✓ (klik for at lukke)',
      sections: [
        {
          title: 'Kategorier & tekstkanaler',
          items: [
            'INFO: #velkommen, #regler, #nyheder, #roller, #giveaways',
            'FÆLLESSKAB: #snak, #medier-og-billeder, #memes, #forslag, #bot-kommandoer',
            'SUPPORT: #åbn-ticket, #faq-og-hjælp',
            'STAFF (låst): #staff-chat, #staff-annonceringer, #mod-logs, #join-leave-logs',
          ],
        },
        {
          title: 'Voice-kanaler',
          items: [
            'Lounge 1, Lounge 2 og Hyggesnak',
            'Musik / Chill-rum og automatisk AFK-kanal',
            'Privat Staff-voice kun for moderatorer og ledelse',
          ],
        },
        {
          title: 'Roller & rettigheder',
          items: [
            'Farvekodet hierarki: Ejer, Admin, Moderator, Helper, VIP / Booster, Aktivt Medlem, Medlem & Bot',
            'Alle kanaler er låst og opsat med sikre rettigheder, så medlemmer kun kan se og skrive de rigtige steder',
          ],
        },
        {
          title: 'Færdigskrevne embeds',
          items: [
            'Pæne, færdige danske embeds til #regler, #velkommen, #roller og #åbn-ticket',
            'Overdrages klar til brug — eller få den inkluderet i den samlede pakke Community-server + Bot (249 kr.)',
          ],
        },
        {
          title: 'Tilpasninger & tilvalg',
          items: [
            'Små tilpasninger & tilvalg fra 10 kr. — vil du have ekstra funktioner eller ændringer med, skriver vi den endelige pris på Discord.',
            'Den viste pris dækker den færdige server. Ekstra arbejde starter fra 10 kr., og den endelige pris aftales uforpligtende på Discord, før du betaler.',
          ],
        },
      ],
    },
    en: {
      kicker: 'Ready-made Discord Server · One-time purchase',
      title: 'Ready-made Community Server',
      selectLabel: 'Select this package',
      selectedLabel: 'Selected ✓ (click to close)',
      sections: [
        {
          title: 'Categories & text channels',
          items: [
            'INFO: #welcome, #rules, #announcements, #roles, #giveaways',
            'COMMUNITY: #general-chat, #media, #memes, #suggestions, #bot-commands',
            'SUPPORT: #open-ticket, #faq-help',
            'STAFF (locked): #staff-chat, #staff-announcements, #mod-logs, #join-leave-logs',
          ],
        },
        {
          title: 'Voice channels',
          items: [
            'Lounge 1, Lounge 2, and Chill Hangout',
            'Music / Chill room and automatic AFK channel',
            'Private Staff voice channel for moderators and admins',
          ],
        },
        {
          title: 'Roles & permissions',
          items: [
            'Color-coded hierarchy: Owner, Admin, Moderator, Helper, VIP / Booster, Active Member, Member & Bot',
            'Every channel pre-configured with clean, safe permissions',
          ],
        },
        {
          title: 'Pre-written embeds',
          items: [
            'Clean styled embeds ready in #rules, #welcome, #roles, and #open-ticket',
            'Handed over ready to use — or get it included in the Community Server + Bot bundle (249 DKK)',
          ],
        },
        {
          title: 'Customizations & add-ons',
          items: [
            'Small customizations & add-ons from 10 DKK — want extra tweaks or changes included? We\'ll confirm the final price on Discord.',
            'The listed price covers the ready-made server. Extra work starts from 10 DKK, and the final price is agreed non-bindingly on Discord before you pay.',
          ],
        },
      ],
    },
  },
  'server-fivem': {
    type: 'server',
    selector: '#servere input[data-package="fivem"]',
    price: SERVER_PRICES.fivem,
    da: {
      kicker: 'Færdig Discord-server · Engangskøb',
      title: 'Færdig FiveM-Discord',
      selectLabel: 'Vælg denne pakke',
      selectedLabel: 'Valgt ✓ (klik for at lukke)',
      sections: [
        {
          title: 'Kategorier & tekstkanaler',
          items: [
            'INFO: #velkommen, #rp-regler, #nyheder, #changelog, #serverstatus',
            'WHITELIST & ANSØGNINGER: #whitelist-info, #ansøg-politi, #ansøg-ems, #ansøg-mekaniker, #ansøg-bande',
            'Med FiveM-botten skriver spillere bare /ansøg på Discorden for at ansøge til whitelist, Politi, EMS, mekaniker m.fl.',
            'COMMUNITY: #snak, #rp-billeder, #handelsplads, #forslag',
            'SUPPORT & STAFF (låst): #tickets, #rapporter, #staff-chat, #staff-logs, #ban-logs',
          ],
        },
        {
          title: 'Voice-kanaler',
          items: [
            'Support Venterum + Support 1–6',
            'Whitelist-samtale rum og Off-duty Lounge',
            'Låst Staff-voice og Ledelses-møderum',
          ],
        },
        {
          title: 'Roller & rettigheder',
          items: [
            'Komplet farvekodet RP-hierarki: Ejer, Ledelse, Head Staff, Staff, Support, Politi, EMS, Mekaniker, Bande, Whitelisted & Borger',
            'Fuldt opsatte rettigheder på alle job-, whitelist- og staff-kanaler',
          ],
        },
        {
          title: 'Færdigskrevne embeds',
          items: [
            'Færdige RP-regler, velkomstbesked, ansøgnings-info og ticket-besked i gennemført stil',
            'Bygget til at passe sammen med botten — eller få serveren inkluderet i den samlede pakke FiveM Discord + Bot (349 kr.)',
          ],
        },
        {
          title: 'Tilpasninger & tilvalg',
          items: [
            'Små tilpasninger & tilvalg fra 10 kr. — vil du have ekstra funktioner eller ændringer med, skriver vi den endelige pris på Discord.',
            'Den viste pris dækker den færdige server. Ekstra arbejde starter fra 10 kr., og den endelige pris aftales uforpligtende på Discord, før du betaler.',
          ],
        },
      ],
    },
    en: {
      kicker: 'Ready-made Discord Server · One-time purchase',
      title: 'Ready-made FiveM Discord',
      selectLabel: 'Select this package',
      selectedLabel: 'Selected ✓ (click to close)',
      sections: [
        {
          title: 'Categories & text channels',
          items: [
            'INFO: #welcome, #rp-rules, #announcements, #changelog, #server-status',
            'WHITELIST & APPLICATIONS: #whitelist-info, #apply-police, #apply-ems, #apply-mechanic, #apply-gang',
            'With the FiveM bot, players simply type /ansøg on Discord — the slash-command to apply — for whitelist, Police, EMS, mechanic & more',
            'COMMUNITY: #general-chat, #rp-media, #marketplace, #suggestions',
            'SUPPORT & STAFF (locked): #tickets, #reports, #staff-chat, #staff-logs, #ban-logs',
          ],
        },
        {
          title: 'Voice channels',
          items: [
            'Support Waiting Room + Support 1–6',
            'Whitelist Interview room and Off-duty Lounge',
            'Locked Staff Voice and Management Meeting room',
          ],
        },
        {
          title: 'Roles & permissions',
          items: [
            'Full color-coded RP hierarchy: Owner, Management, Head Staff, Staff, Support, Police, EMS, Mechanic, Gang, Whitelisted & Citizen',
            'Permissions locked down properly across all job, whitelist, and staff channels',
          ],
        },
        {
          title: 'Pre-written embeds',
          items: [
            'Styled RP rules, welcome embed, application info, and ticket panel ready to go',
            'Designed to pair seamlessly with the bot — or get the server included in the FiveM Discord + Bot bundle (349 DKK)',
          ],
        },
        {
          title: 'Customizations & add-ons',
          items: [
            'Small customizations & add-ons from 10 DKK — want extra tweaks or changes included? We\'ll confirm the final price on Discord.',
            'The listed price covers the ready-made server. Extra work starts from 10 DKK, and the final price is agreed non-bindingly on Discord before you pay.',
          ],
        },
      ],
    },
  },
  'server-gaming': {
    type: 'server',
    selector: '#servere input[data-package="gaming"]',
    price: SERVER_PRICES.gaming,
    da: {
      kicker: 'Færdig Discord-server · Engangskøb',
      title: 'Færdig gaming-server',
      selectLabel: 'Vælg denne pakke',
      selectedLabel: 'Valgt ✓ (klik for at lukke)',
      sections: [
        {
          title: 'Kategorier & tekstkanaler',
          items: [
            'INFO: #velkommen, #regler, #nyheder, #vælg-spilroller',
            'GAMING & LFG: #find-hold-lfg, #cs2, #fortnite, #valorant, #gta-fivem, #clips-og-highlights',
            'FÆLLESSKAB: #snak, #setup-billeder, #turneringer',
            'SUPPORT & STAFF (låst): #tickets, #staff-chat, #mod-logs',
          ],
        },
        {
          title: 'Voice-kanaler',
          items: [
            'Duo 1–2 (max 2), Trio (max 3), Squad 1–2 (max 4–5)',
            'Åben Gaming Lounge, Turnering-voice og AFK-kanal',
            'Låst Staff-voice',
          ],
        },
        {
          title: 'Roller & rettigheder',
          items: [
            'Farvekodede roller: Ejer, Admin, Moderator, VIP, Spiller samt spil-roller (CS2, Fortnite, VALORANT, FiveM m.fl.)',
            'Rettigheder og kanaladgang opsat fra start',
          ],
        },
        {
          title: 'Færdigskrevne embeds',
          items: [
            'Færdige embeds til regler, velkomst, spilroller og LFG-vejledning',
            'Passer 1:1 sammen med botten — eller få serveren inkluderet i den samlede pakke Gaming-server + Bot (249 kr.)',
          ],
        },
        {
          title: 'Tilpasninger & tilvalg',
          items: [
            'Små tilpasninger & tilvalg fra 10 kr. — vil du have ekstra funktioner eller ændringer med, skriver vi den endelige pris på Discord.',
            'Den viste pris dækker den færdige server. Ekstra arbejde starter fra 10 kr., og den endelige pris aftales uforpligtende på Discord, før du betaler.',
          ],
        },
      ],
    },
    en: {
      kicker: 'Ready-made Discord Server · One-time purchase',
      title: 'Ready-made Gaming Server',
      selectLabel: 'Select this package',
      selectedLabel: 'Selected ✓ (click to close)',
      sections: [
        {
          title: 'Categories & text channels',
          items: [
            'INFO: #welcome, #rules, #announcements, #pick-game-roles',
            'GAMING & LFG: #find-squad-lfg, #cs2, #fortnite, #valorant, #gta-fivem, #clips-highlights',
            'COMMUNITY: #general-chat, #setup-pics, #tournaments',
            'SUPPORT & STAFF (locked): #tickets, #staff-chat, #mod-logs',
          ],
        },
        {
          title: 'Voice channels',
          items: [
            'Duo 1–2 (max 2), Trio (max 3), Squad 1–2 (max 4–5)',
            'Open Gaming Lounge, Tournament voice & AFK channel',
            'Locked Staff voice',
          ],
        },
        {
          title: 'Roles & permissions',
          items: [
            'Color-coded roles: Owner, Admin, Moderator, VIP, Gamer plus game roles (CS2, Fortnite, VALORANT, FiveM & more)',
            'Permissions and channel access cleanly configured from the start',
          ],
        },
        {
          title: 'Pre-written embeds',
          items: [
            'Ready-made embeds for rules, welcome, game roles, and LFG guide',
            'Pairs 1:1 with the bot — or get the server included in the Gaming Server + Bot bundle (249 DKK)',
          ],
        },
        {
          title: 'Customizations & add-ons',
          items: [
            'Small customizations & add-ons from 10 DKK — want extra tweaks or changes included? We\'ll confirm the final price on Discord.',
            'The listed price covers the ready-made server. Extra work starts from 10 DKK, and the final price is agreed non-bindingly on Discord before you pay.',
          ],
        },
      ],
    },
  },
  'bot-gaming': {
    type: 'bot',
    selector: '#faerdige-bots input[data-bot-id="gaming"]',
    price: READY_BOT_PRICES.gaming,
    laterPrice: READY_BOT_LATER_PRICES.gaming,
    da: {
      kicker: 'Samlet pakke · Server + Bot · Engangskøb',
      title: 'Gaming-server + Bot',
      selectLabel: 'Vælg denne pakke',
      selectedLabel: 'Valgt ✓ (klik for at lukke)',
      sections: [
        {
          title: 'Inkluderet Discord-server',
          items: [
            'Den komplette færdige gaming-server er inkluderet i prisen (værdi 150 kr.) — du får server og bot som én samlet pakke',
            'Kategorier & tekstkanaler: INFO, GAMING & LFG, FÆLLESSKAB samt SUPPORT & STAFF (låst)',
            'Voice-kanaler: Duo, Trio, Squad, Gaming Lounge, Turnering-voice, AFK og låst Staff-voice',
            'Roller & rettigheder: farvekodede roller til spil, ranks, VIP, spillere og staff',
            'Færdigskrevne embeds til regler, velkomst, spilroller og LFG-vejledning',
          ],
        },
        {
          title: 'Kommandoer & funktioner',
          items: [
            'LFG / Find Hold (/lfg): Opret hold-opslag med spil, antal pladser og klik-knap for at joine',
            'Spil-roller (/spilroller): Klikbare knapper & reaktioner så spillere selv vælger CS2, Fortnite, VALORANT, FiveM m.fl.',
            'Voice-tid & aktivitet (/voicetid, /top): Tracker aktiv tid i voice-kanaler med leaderboard',
            'XP & Level-system (/rank, /leaderboard): Optjen XP i chat og voice med automatiske rank-roller',
            'Velkomstbeskeder & auto-rolle til nye medlemmer',
            'Auto-moderation: Anti-spam, anti-invite links, bad-word filter samt /warn, /mute og /clear',
          ],
        },
        {
          title: 'Tilpasninger & tilvalg',
          items: [
            'Små tilpasninger & tilvalg fra 10 kr. — vil du have ekstra funktioner eller ændringer med, skriver vi den endelige pris på Discord.',
            'Den viste pakkepris dækker den færdige server og bot. Ekstra arbejde starter fra 10 kr., og den endelige pris aftales uforpligtende på Discord, før du betaler.',
          ],
        },
        {
          title: 'Opsætning & betaling',
          items: [
            'Startpris: 249 kr. (senere 299 kr.). Engangskøb via MobilePay, intet månedligt abonnement',
            'Pakken indeholder både den færdige Discord gaming-server og den skræddersyede bot',
            'Leveres med dansk opsætningsguide og én simpel config-fil (valgfri opsætningshjælp via skærmdeling +50 kr.)',
          ],
        },
      ],
    },
    en: {
      kicker: 'Complete bundle · Server + Bot · One-time purchase',
      title: 'Gaming Server + Bot',
      selectLabel: 'Select this bundle',
      selectedLabel: 'Selected ✓ (click to close)',
      sections: [
        {
          title: 'Included Discord Server',
          items: [
            'The complete ready-made Gaming Server is included in the price (150 DKK value) — you get the server and bot as one bundle',
            'Categories & text channels: INFO, GAMING & LFG, COMMUNITY, plus locked SUPPORT & STAFF',
            'Voice channels: Duo, Trio, Squad, Gaming Lounge, Tournament voice, AFK, and locked Staff voice',
            'Roles & permissions: color-coded roles for games, ranks, VIP, players, and staff',
            'Pre-written embeds for rules, welcome, game roles, and the LFG guide',
          ],
        },
        {
          title: 'Commands & features',
          items: [
            'LFG / Find Squad (/lfg): Create squad posts with game, open slots, and a one-click join button',
            'Game Roles (/gameroles): Interactive buttons & reactions for CS2, Fortnite, VALORANT, FiveM & more',
            'Voice Time & Activity (/voicetime, /top): Tracks active voice channel hours with leaderboards',
            'XP & Level System (/rank, /leaderboard): Earn XP in chat and voice with automatic rank roles',
            'Welcome messages & automatic starter role for new members',
            'Auto-moderation: Anti-spam, anti-invite links, word filter plus /warn, /mute & /clear',
          ],
        },
        {
          title: 'Customizations & add-ons',
          items: [
            'Small customizations & add-ons from 10 DKK — want extra tweaks or changes included? We\'ll confirm the final price on Discord.',
            'The listed bundle price covers the ready-made server and bot. Extra work starts from 10 DKK, and the final price is agreed non-bindingly on Discord before you pay.',
          ],
        },
        {
          title: 'Setup & payment',
          items: [
            'Launch price: 249 DKK (later 299 DKK). One-time purchase via MobilePay, zero monthly subscription',
            'The bundle includes both the ready-made Discord Gaming Server and the tailored bot',
            'Delivered with a clear setup guide and one config file (optional screen-share setup help +50 DKK)',
          ],
        },
      ],
    },
  },
  'bot-community': {
    type: 'bot',
    selector: '#faerdige-bots input[data-bot-id="community"]',
    price: READY_BOT_PRICES.community,
    laterPrice: READY_BOT_LATER_PRICES.community,
    da: {
      kicker: 'Samlet pakke · Server + Bot · Engangskøb',
      title: 'Community-server + Bot',
      selectLabel: 'Vælg denne pakke',
      selectedLabel: 'Valgt ✓ (klik for at lukke)',
      sections: [
        {
          title: 'Inkluderet Discord-server',
          items: [
            'Den komplette færdige community-server er inkluderet i prisen (værdi 150 kr.) — du får server og bot som én samlet pakke',
            'Kategorier & tekstkanaler: INFO, FÆLLESSKAB, SUPPORT samt låst STAFF-område',
            'Voice-kanaler: Lounge 1, Lounge 2, Hyggesnak, Musik / Chill-rum, AFK og privat Staff-voice',
            'Roller & rettigheder: farvekodet hierarki med Ejer, Admin, Moderator, Helper, VIP / Booster, Medlem & Bot',
            'Færdigskrevne embeds til #regler, #velkommen, #roller og #åbn-ticket',
          ],
        },
        {
          title: 'Kommandoer & funktioner',
          items: [
            'Velkomstkort & auto-roller: Sender et flot velkomst-embed og giver automatisk start-rolle',
            'Voice-statistik & Top 3 (/voice, /top3): Live oversigt over mest aktive medlemmer i voice',
            'XP & Level-system (/level, /leaderboard): Belønner aktiv snak med levels og roller',
            'Giveaways (/giveaway): Opret giveaways med nedtælling, klik-knap og automatisk vindertrækning',
            'Ticket-system (/ticket-panel): Private support-kanaler med luk- og transskriptions-knap',
            'Forslagskanal (/forslag): Automatisk upvote/downvote-stemning og staff-status',
            'Auto-moderation & staff-logs (slettede beskeder, joins/leaves, warns & bans)',
          ],
        },
        {
          title: 'Tilpasninger & tilvalg',
          items: [
            'Små tilpasninger & tilvalg fra 10 kr. — vil du have ekstra funktioner eller ændringer med, skriver vi den endelige pris på Discord.',
            'Den viste pakkepris dækker den færdige server og bot. Ekstra arbejde starter fra 10 kr., og den endelige pris aftales uforpligtende på Discord, før du betaler.',
          ],
        },
        {
          title: 'Opsætning & betaling',
          items: [
            'Startpris: 249 kr. (senere 299 kr.). Engangskøb via MobilePay, intet månedligt abonnement',
            'Pakken indeholder både den færdige Discord community-server og den skræddersyede bot',
            'Leveres med dansk opsætningsguide og én simpel config-fil (valgfri opsætningshjælp via skærmdeling +50 kr.)',
          ],
        },
      ],
    },
    en: {
      kicker: 'Complete bundle · Server + Bot · One-time purchase',
      title: 'Community Server + Bot',
      selectLabel: 'Select this bundle',
      selectedLabel: 'Selected ✓ (click to close)',
      sections: [
        {
          title: 'Included Discord Server',
          items: [
            'The complete ready-made Community Server is included in the price (150 DKK value) — you get the server and bot as one bundle',
            'Categories & text channels: INFO, COMMUNITY, SUPPORT, plus a locked STAFF area',
            'Voice channels: Lounge 1, Lounge 2, Chill Hangout, Music / Chill room, AFK, and private Staff voice',
            'Roles & permissions: color-coded hierarchy with Owner, Admin, Moderator, Helper, VIP / Booster, Member & Bot',
            'Pre-written embeds for #rules, #welcome, #roles, and #open-ticket',
          ],
        },
        {
          title: 'Commands & features',
          items: [
            'Welcome Cards & Auto-roles: Styled welcome embed and automatic starter role on join',
            'Voice Stats & Top 3 (/voice, /top3): Live tracking of your most active voice members',
            'XP & Level System (/level, /leaderboard): Rewards active chatters with levels and roles',
            'Giveaways (/giveaway): Countdown giveaways with button entry and automatic winner draw',
            'Ticket System (/ticket-panel): Private support channels with close & transcript buttons',
            'Suggestions (/suggest): Automatic upvote/downvote reactions and staff status updates',
            'Auto-moderation & full staff logs (deleted messages, joins/leaves, warns & bans)',
          ],
        },
        {
          title: 'Customizations & add-ons',
          items: [
            'Small customizations & add-ons from 10 DKK — want extra tweaks or changes included? We\'ll confirm the final price on Discord.',
            'The listed bundle price covers the ready-made server and bot. Extra work starts from 10 DKK, and the final price is agreed non-bindingly on Discord before you pay.',
          ],
        },
        {
          title: 'Setup & payment',
          items: [
            'Launch price: 249 DKK (later 299 DKK). One-time purchase via MobilePay, zero monthly subscription',
            'The bundle includes both the ready-made Discord Community Server and the tailored bot',
            'Delivered with a clear setup guide and one config file (optional screen-share setup help +50 DKK)',
          ],
        },
      ],
    },
  },
  'bot-fivem': {
    type: 'bot',
    selector: '#faerdige-bots input[data-bot-id="fivem"]',
    price: READY_BOT_PRICES.fivem,
    laterPrice: READY_BOT_LATER_PRICES.fivem,
    da: {
      kicker: 'Anbefalet · Samlet pakke · Server + Bot · Engangskøb',
      title: 'FiveM Discord + Bot',
      selectLabel: 'Vælg denne pakke',
      selectedLabel: 'Valgt ✓ (klik for at lukke)',
      sections: [
        {
          title: 'Inkluderet Discord-server',
          items: [
            'Den komplette færdige FiveM-Discord er inkluderet i prisen (værdi 200 kr.) — du får server og bot som én samlet pakke',
            'Kategorier & tekstkanaler: INFO, WHITELIST & ANSØGNINGER, COMMUNITY samt SUPPORT & STAFF (låst)',
            'Voice-kanaler: Support Venterum, Support 1–6, Whitelist-samtale, Off-duty Lounge, låst Staff-voice og Ledelses-møderum',
            'Roller & rettigheder: komplet farvekodet RP-hierarki med Ledelse, Staff, Politi, EMS, Mekaniker, Bande, Whitelisted & Borger',
            'Færdigskrevne RP-regler, velkomstbesked, ansøgnings-info og ticket-besked',
          ],
        },
        {
          title: 'Kommandoer & funktioner',
          items: [
            'Live FiveM Serverstatus: Opdaterer automatisk online/offline-status, spillerantal, kø og direkte connect-knap',
            'Ansøgningssystem: Spillere skriver bare /ansøg på Discorden for at ansøge til fx whitelist, Politi, EMS, mekaniker og bander. Staff får formularen med Godkend / Afvis-knapper',
            'Whitelist-system: Spillere ansøger med /ansøg, og får automatisk whitelist-rollen ved godkendelse',
            'Ticket-support (/ticket-panel): Kategorier til Support, Spiller-rapport og Unban inkl. gemt transskription',
            'Detaljerede Staff-logs: Logger bans, kicks, warns, rolleforskel, slettede beskeder og tickets',
            'Staff-kommandoer: /warn, /ban, /kick, /note, /annonce og spiller-historik samlet ét sted',
          ],
        },
        {
          title: 'Tilpasninger & tilvalg',
          items: [
            'Små tilpasninger & tilvalg fra 10 kr. — vil du have ekstra funktioner eller ændringer med, skriver vi den endelige pris på Discord.',
            'Den viste pakkepris dækker den færdige server og bot. Ekstra arbejde starter fra 10 kr., og den endelige pris aftales uforpligtende på Discord, før du betaler.',
          ],
        },
        {
          title: 'Opsætning & betaling',
          items: [
            'Startpris: 349 kr. (senere 399 kr.). Engangskøb via MobilePay, intet månedligt abonnement',
            'Pakken indeholder både den færdige FiveM-Discord og den skræddersyede bot',
            'Leveres med dansk opsætningsguide og én simpel config-fil (valgfri opsætningshjælp via skærmdeling +50 kr.)',
          ],
        },
      ],
    },
    en: {
      kicker: 'Recommended · Complete bundle · Server + Bot · One-time purchase',
      title: 'FiveM Discord + Bot',
      selectLabel: 'Select this bundle',
      selectedLabel: 'Selected ✓ (click to close)',
      sections: [
        {
          title: 'Included Discord Server',
          items: [
            'The complete ready-made FiveM Discord is included in the price (200 DKK value) — you get the server and bot as one bundle',
            'Categories & text channels: INFO, WHITELIST & APPLICATIONS, COMMUNITY, plus locked SUPPORT & STAFF',
            'Voice channels: Support Waiting Room, Support 1–6, Whitelist Interview, Off-duty Lounge, locked Staff Voice, and Management Meeting room',
            'Roles & permissions: full color-coded RP hierarchy with Management, Staff, Police, EMS, Mechanic, Gang, Whitelisted & Citizen',
            'Pre-written RP rules, welcome embed, application info, and ticket panel',
          ],
        },
        {
          title: 'Commands & features',
          items: [
            'Live FiveM Server Status: Auto-updating online/offline embed, live player count, queue & direct connect button',
            'Application system: Players simply type /ansøg on Discord — the slash-command to apply — for whitelist, Police, EMS, mechanic, gangs & more. Staff get the form with Approve / Deny buttons',
            'Whitelist system: Players apply with /ansøg — the slash-command to apply — and get the whitelist role automatically when approved',
            'Ticket Support (/ticket-panel): Categories for Support, Player Reports, and Unban Appeals with saved transcripts',
            'Detailed Staff Logs: Logs bans, kicks, warns, role changes, deleted messages & ticket activity',
            'Staff Commands: /warn, /ban, /kick, /note, /announce and player history in one place',
          ],
        },
        {
          title: 'Customizations & add-ons',
          items: [
            'Small customizations & add-ons from 10 DKK — want extra tweaks or changes included? We\'ll confirm the final price on Discord.',
            'The listed bundle price covers the ready-made server and bot. Extra work starts from 10 DKK, and the final price is agreed non-bindingly on Discord before you pay.',
          ],
        },
        {
          title: 'Setup & payment',
          items: [
            'Launch price: 349 DKK (later 399 DKK). One-time purchase via MobilePay, zero monthly subscription',
            'The bundle includes both the ready-made FiveM Discord and the tailored bot',
            'Delivered with a clear setup guide and one config file (optional screen-share setup help +50 DKK)',
          ],
        },
      ],
    },
  },
};

let currentLang = 'da';
let activeModalId = null;
let lastModalTrigger = null;

function getInitialLang() {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'da') return saved;
  } catch {
    // ignore storage errors
  }
  return 'da';
}

function t(key) {
  return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.da[key] || key;
}

function kroner(amount) {
  return new Intl.NumberFormat('da-DK').format(amount) + ' kr.';
}

function money(amount) {
  if (currentLang === 'en') {
    return new Intl.NumberFormat('en-GB').format(amount) + ' DKK';
  }
  return kroner(amount);
}

function priceLabel(amount, from) {
  const prefix = currentLang === 'en' ? 'from ' : 'fra ';
  return (from ? prefix : '') + money(amount);
}

function clean(value) {
  return value.replace(/\s+/g, ' ').trim();
}

function cleanBlock(value) {
  return value
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function itemLabel(input) {
  if (input.dataset.featureId) return t('feat.' + input.dataset.featureId + '.name');
  if (input.dataset.addonId) return t('addon.' + input.dataset.addonId + '.name');
  if (input.dataset.botId) return t('bot.' + input.dataset.botId + '.orderName');
  if (input.dataset.package) return t('srv.' + input.dataset.package + '.name');
  return input.dataset.label || '';
}

function selected(kind) {
  return [...document.querySelectorAll(`input[data-kind="${kind}"]:checked`)].map((input) => ({
    id: input.dataset.botId || input.dataset.featureId || input.dataset.addonId || '',
    label: itemLabel(input),
    price: Number(input.dataset.price),
  }));
}

function selectedServer() {
  const input = document.querySelector('#servere input[data-package]:checked');
  if (!input) return null;
  const id = input.dataset.package;
  const price = SERVER_PRICES[id];
  if (price == null) return null;
  return {
    id,
    label: itemLabel(input),
    price,
    from: id === 'custom',
  };
}

function featurePricing(count) {
  const raw = count * FEATURE_UNIT_PRICE;
  if (count <= 0) {
    return { count: 0, raw: 0, afterDiscount: 0, final: 0, savings: 0, kind: 'none' };
  }

  const afterDiscount = count >= FEATURE_DISCOUNT_MIN ? Math.round(raw * FEATURE_DISCOUNT_RATE) : raw;
  const final = Math.min(afterDiscount, FEATURE_PRICE_CAP);
  const savings = raw - final;
  let kind = 'full';
  if (afterDiscount > FEATURE_PRICE_CAP) kind = 'cap';
  else if (count >= FEATURE_DISCOUNT_MIN) kind = 'discount';
  else if (count >= 2) kind = 'hint';

  return { count, raw, afterDiscount, final, savings, kind };
}

function discountMessage(pricing) {
  if (!pricing || pricing.kind === 'none' || pricing.kind === 'full') return '';
  if (pricing.kind === 'hint') return t('discount.hint');
  if (pricing.kind === 'cap') return t('discount.cap').replace('{saved}', money(pricing.savings));
  return t('discount.active').replace('{saved}', money(pricing.savings));
}

function updateDiscountBanners(pricing) {
  const message = discountMessage(pricing);
  const kindClass = pricing.kind === 'hint' ? 'is-hint' : pricing.kind === 'discount' || pricing.kind === 'cap' ? 'is-active' : '';

  ['features-discount', 'order-discount'].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('is-hint', 'is-active');
    if (!message) {
      el.hidden = true;
      el.textContent = '';
      return;
    }
    el.hidden = false;
    el.textContent = message;
    if (kindClass) el.classList.add(kindClass);
  });
}

function countLabel(featureCount, readyBotCount, hasSetup, hasServer) {
  const en = currentLang === 'en';
  if (featureCount === 0 && readyBotCount === 0 && !hasServer) {
    if (hasSetup) return en ? 'Setup help only' : 'Kun opsætning';
    return en ? 'Nothing selected yet' : 'Ingen funktioner valgt';
  }

  const parts = [];
  if (featureCount === 1) parts.push(en ? '1 feature' : '1 funktion');
  else if (featureCount > 1) parts.push(featureCount + (en ? ' features' : ' funktioner'));

  if (readyBotCount === 1) parts.push(en ? '1 complete bundle' : '1 samlet pakke');
  else if (readyBotCount > 1) parts.push(readyBotCount + (en ? ' complete bundles' : ' samlede pakker'));

  if (hasServer) parts.push(en ? 'Discord server' : 'Discord-server');
  if (hasSetup) parts.push(en ? 'setup' : 'opsætning');

  return parts.join(' + ');
}

function customDetails() {
  return {
    name: clean(document.getElementById('discord-server-name').value),
    type: clean(document.getElementById('discord-server-type').value),
    wishes: cleanBlock(document.getElementById('discord-server-wishes').value),
  };
}

function buildSummary() {
  const en = currentLang === 'en';
  const features = selected('feature');
  const readyBots = selected('ready-bot');
  const addons = selected('addon');
  const server = selectedServer();
  const discord = clean(document.getElementById('discord-name').value);
  const serverName = clean(document.getElementById('server-name').value);
  const details = server && server.from ? customDetails() : null;
  const pricing = featurePricing(features.length);
  const total =
    pricing.final +
    [...readyBots, ...addons].reduce((sum, item) => sum + item.price, 0) +
    (server ? server.price : 0);
  const from = Boolean(server && server.from);
  const lines = [en ? 'FiveBots inquiry' : 'FiveBots-forespørgsel'];

  if (features.length > 0 || (readyBots.length === 0 && !server)) {
    lines.push('', en ? 'Features:' : 'Funktioner:');
    if (features.length === 0) lines.push(en ? '- (none selected)' : '- (ingen valgt)');
    features.forEach((item) => lines.push('- ' + item.label + ' (' + money(item.price) + ')'));
    if (features.length > 0) {
      lines.push((en ? 'Features subtotal: ' : 'Funktioner i alt: ') + money(pricing.raw));
      if (pricing.kind === 'discount') {
        lines.push(
          (en ? 'Volume discount: 20% — you save ' : 'Mængderabat: 20% — du sparer ') + money(pricing.savings)
        );
        lines.push((en ? 'Features after discount: ' : 'Funktioner efter rabat: ') + money(pricing.final));
      } else if (pricing.kind === 'cap') {
        lines.push(
          (en
            ? 'All-in-one price cap: max 299 DKK — you save '
            : 'Alt-i-én prisloft: max 299 kr. — du sparer ') + money(pricing.savings)
        );
        lines.push((en ? 'Features after price cap: ' : 'Funktioner efter prisloft: ') + money(pricing.final));
      }
    }
  }

  if (readyBots.length > 0) {
    lines.push('', en ? 'Complete bundles (Server + Bot):' : 'Samlede pakker (Server + Bot):');
    readyBots.forEach((item) => lines.push('- ' + item.label + ' — ' + money(item.price)));
  }

  if (addons.length > 0) {
    lines.push('', en ? 'Add-ons:' : 'Tilvalg:');
    addons.forEach((item) => lines.push('- ' + item.label + ' (' + money(item.price) + ')'));
  }

  if (server) {
    lines.push('', en ? 'Discord server:' : 'Discord-server:');
    lines.push('- ' + server.label + ' (' + priceLabel(server.price, server.from) + ')');
    if (details) {
      lines.push((en ? '  Name: ' : '  Navn: ') + (details.name || '—'));
      lines.push('  Type: ' + (details.type || '—'));
      lines.push((en ? '  Wishes: ' : '  Ønsker: ') + (details.wishes ? details.wishes.replace(/\n/g, '\n  ') : '—'));
    }
  }

  lines.push(
    '',
    (en ? 'Total: ' : 'I alt: ') + priceLabel(total, from),
    en ? 'One-time payment. No subscription.' : 'Engangsbetaling. Intet abonnement.',
    '',
    (en ? 'Discord username: ' : 'Discord-navn: ') + (discord || '—'),
    (en ? 'Server: ' : 'Server: ') + (serverName || '—'),
    '',
    en
      ? 'Non-binding inquiry: nothing is agreed until we confirm the delivery on Discord and you pay once via MobilePay.'
      : 'Uforpligtende forespørgsel: intet er bindende, før vi har bekræftet leveringen på Discord, og du har betalt én gang med MobilePay.'
  );

  if (from) {
    lines.push(
      '',
      en
        ? 'Starting price: the final price may be higher and is confirmed on Discord before payment.'
        : 'Fra-pris: den endelige pris kan være højere og bekræftes på Discord, før der betales.'
    );
  }

  return { text: lines.join('\n'), total, from, features, readyBots, addons, server, details, discord, serverName, pricing };
}

function render() {
  const en = currentLang === 'en';
  const state = buildSummary();
  const totalText = priceLabel(state.total, state.from);
  document.getElementById('summary').textContent = state.text;
  document.getElementById('order-total').textContent = totalText;
  document.getElementById('dock-total').textContent = totalText;
  document.getElementById('dock-count').textContent = countLabel(
    state.features.length,
    state.readyBots.length,
    state.addons.length > 0,
    Boolean(state.server)
  );
  updateDiscountBanners(state.pricing);

  const hasSelection = state.features.length > 0 || state.readyBots.length > 0 || Boolean(state.server);
  const dockButton = document.getElementById('dock-go');
  if (hasSelection) {
    dockButton.textContent = en ? 'Inquire' : 'Forespørg';
    dockButton.dataset.target = 'bestilling';
  } else {
    dockButton.textContent = en ? 'Pick features' : 'Vælg funktioner';
    dockButton.dataset.target = 'funktioner';
  }

  document.getElementById('server-details').hidden = !(state.server && state.server.from);
  document.getElementById('clear-server').hidden = !state.server;
  syncServerAriaChecked();

  const hasFivem =
    state.features.length > 0 ||
    (state.server && state.server.id === 'fivem') ||
    state.readyBots.some((b) => b.id === 'fivem');
  document.getElementById('server-name').placeholder = hasFivem
    ? (en ? 'Name of your FiveM server' : 'Navnet på din FiveM-server')
    : (en ? 'Name of your Discord server' : 'Navnet på Discord-serveren');
}

function showStatus(message, kind) {
  const status = document.getElementById('order-status');
  status.textContent = message;
  status.dataset.kind = kind;
}

function copyWithSelection(text) {
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.left = '-9999px';
  document.body.appendChild(area);
  area.select();
  const ok = document.execCommand('copy');
  area.remove();
  if (!ok) throw new Error('copy failed');
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      copyWithSelection(text);
      return;
    }
  }

  copyWithSelection(text);
}

function missingCustom(details) {
  const en = currentLang === 'en';
  if (!details.name) {
    return { id: 'discord-server-name', message: en ? 'Enter the Discord server name.' : 'Skriv navnet på Discord-serveren.' };
  }
  if (!details.type) {
    return { id: 'discord-server-type', message: en ? 'Enter which server type you want.' : 'Skriv, hvilken type server du vil have.' };
  }
  if (!details.wishes) {
    return { id: 'discord-server-wishes', message: en ? 'Describe what the server should include.' : 'Skriv, hvad serveren skal indeholde.' };
  }
  return null;
}

async function copyOrder() {
  const en = currentLang === 'en';
  const state = buildSummary();

  if (state.features.length === 0 && state.readyBots.length === 0 && !state.server) {
    showStatus(
      en
        ? 'Select at least one feature, complete bundle, or Discord server.'
        : 'Vælg mindst én funktion, en samlet pakke eller en Discord-server.',
      'err'
    );
    document.getElementById('funktioner').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    return;
  }

  if (state.server && state.server.from) {
    const missing = missingCustom(state.details);
    if (missing) {
      showStatus(missing.message, 'err');
      const details = document.getElementById('server-details');
      details.hidden = false;
      details.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      document.getElementById(missing.id).focus();
      return;
    }
  }

  const needsServerName = state.features.length > 0 || state.readyBots.length > 0 || (state.server && !state.server.from);

  if (!state.discord && needsServerName && !state.serverName) {
    showStatus(en ? 'Enter your Discord username and server name.' : 'Skriv dit Discord-navn og servernavn.', 'err');
    document.getElementById('discord-name').focus();
    return;
  }

  if (!state.discord) {
    showStatus(en ? 'Enter your Discord username.' : 'Skriv dit Discord-navn.', 'err');
    document.getElementById('discord-name').focus();
    return;
  }

  if (needsServerName && !state.serverName) {
    showStatus(en ? 'Enter the server name.' : 'Skriv servernavnet.', 'err');
    document.getElementById('server-name').focus();
    return;
  }

  try {
    await copyText(state.text);
    showStatus(
      en
        ? 'Inquiry copied. Send it to us on Discord. This is non-binding until we agree the delivery and you pay once via MobilePay.'
        : 'Forespørgslen er kopieret. Send den til os på Discord. Det er uforpligtende, indtil vi har aftalt leveringen, og du har betalt én gang med MobilePay.',
      'ok'
    );
    const button = document.getElementById('copy-btn');
    button.textContent = t('order.copiedBtn');
    window.setTimeout(() => {
      button.textContent = t('order.copyBtn');
    }, 1800);
  } catch {
    showStatus(
      en
        ? 'Could not copy automatically. Please select and copy the summary manually.'
        : 'Kunne ikke kopiere automatisk. Markér opsummeringen, og kopiér den selv.',
      'err'
    );
  }
}

function applyPrices() {
  document.querySelectorAll('[data-fixed-price]').forEach((el) => {
    const price = Number(el.dataset.fixedPrice);
    if (!Number.isFinite(price)) return;
    el.textContent = money(price);
  });

  document.querySelectorAll('[data-server-price]').forEach((el) => {
    const id = el.dataset.serverPrice;
    const price = SERVER_PRICES[id];
    if (price == null) return;
    el.textContent = priceLabel(price, id === 'custom');
  });

  document.querySelectorAll('[data-bot-price]').forEach((el) => {
    const id = el.dataset.botPrice;
    const price = READY_BOT_PRICES[id];
    if (price == null) return;
    el.textContent = money(price);
  });

  document.querySelectorAll('[data-bot-later-price]').forEach((el) => {
    const id = el.dataset.botLaterPrice;
    const price = READY_BOT_LATER_PRICES[id];
    if (price == null) return;
    el.textContent = currentLang === 'en' ? '(later ' + money(price) + ')' : '(senere ' + kroner(price) + ')';
  });

  document.getElementById('custom-price-note').textContent =
    currentLang === 'en'
      ? 'Pricing starts at ' + money(SERVER_PRICES.custom) + ' as a one-time payment. We confirm the final price on Discord before you pay. No subscription.'
      : 'Prisen starter ved ' + kroner(SERVER_PRICES.custom) + ' som engangsbetaling. Vi bekræfter den endelige pris på Discord, før du betaler. Intet abonnement.';
}

function renderModalContent(packageId) {
  const pkg = PACKAGE_DETAILS[packageId];
  if (!pkg) return;
  const copy = pkg[currentLang] || pkg.da;
  const targetInput = document.querySelector(pkg.selector);
  const isSelected = Boolean(targetInput && targetInput.checked);

  document.getElementById('modal-kicker').textContent = copy.kicker;
  document.getElementById('modal-title').textContent = copy.title;

  const modalPrice = document.getElementById('modal-price');
  const modalBadges = document.getElementById('modal-badges');
  const modalRecommended = document.getElementById('modal-recommended');
  const modalIntro = document.getElementById('modal-intro');
  modalPrice.replaceChildren();
  if (pkg.laterPrice) {
    const nowPrice = document.createElement('strong');
    nowPrice.className = 'price-now';
    nowPrice.textContent = money(pkg.price);
    const laterPrice = document.createElement('span');
    laterPrice.className = 'price-later';
    laterPrice.textContent =
      currentLang === 'en' ? '(later ' + money(pkg.laterPrice) + ')' : '(senere ' + kroner(pkg.laterPrice) + ')';
    modalPrice.append(nowPrice, document.createTextNode(' '), laterPrice);
    modalPrice.append(document.createTextNode(currentLang === 'en' ? ' — one-time purchase' : ' — engangskøb'));
    modalBadges.hidden = false;
    modalIntro.hidden = false;
    modalIntro.textContent = t('bot.intro');
    const isRecommended = packageId === 'bot-fivem';
    modalRecommended.hidden = !isRecommended;
    modalRecommended.textContent = isRecommended ? t('bot.popular') : '';
  } else {
    modalPrice.textContent =
      money(pkg.price) + (currentLang === 'en' ? ' — one-time purchase' : ' — engangskøb');
    modalBadges.hidden = true;
    modalIntro.hidden = true;
    modalIntro.textContent = '';
    modalRecommended.hidden = true;
    modalRecommended.textContent = '';
  }

  const body = document.getElementById('modal-body');
  body.innerHTML = '';
  copy.sections.forEach((sec) => {
    const box = document.createElement('section');
    box.className = 'modal-section';

    const h3 = document.createElement('h3');
    h3.textContent = sec.title;
    box.appendChild(h3);

    const ul = document.createElement('ul');
    ul.className = 'modal-list';
    sec.items.forEach((itemText) => {
      const li = document.createElement('li');
      li.textContent = itemText;
      ul.appendChild(li);
    });
    box.appendChild(ul);
    body.appendChild(box);
  });

  const selectBtn = document.getElementById('modal-select');
  selectBtn.textContent = isSelected ? copy.selectedLabel : copy.selectLabel;
}

function openModal(packageId, triggerEl) {
  if (!PACKAGE_DETAILS[packageId]) return;
  activeModalId = packageId;
  lastModalTrigger = triggerEl || document.activeElement;
  renderModalContent(packageId);

  const modal = document.getElementById('details-modal');
  modal.hidden = false;
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  document.getElementById('modal-body').scrollTop = 0;
  document.getElementById('modal-close').focus();
}

function closeModal() {
  const modal = document.getElementById('details-modal');
  if (modal.hidden) return;
  modal.hidden = true;
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  activeModalId = null;
  if (lastModalTrigger && typeof lastModalTrigger.focus === 'function') {
    lastModalTrigger.focus();
  }
  lastModalTrigger = null;
}

function setupDetailsModal() {
  document.querySelectorAll('.details-btn[data-details]').forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      openModal(btn.dataset.details, btn);
    });
  });

  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-dismiss').addEventListener('click', closeModal);

  document.getElementById('details-modal').addEventListener('click', (event) => {
    if (event.target === event.currentTarget) closeModal();
  });

  document.getElementById('modal-select').addEventListener('click', () => {
    if (!activeModalId) return;
    const pkg = PACKAGE_DETAILS[activeModalId];
    const targetInput = pkg && document.querySelector(pkg.selector);
    if (targetInput && !targetInput.checked) {
      targetInput.checked = true;
      render();
    }
    closeModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && activeModalId) {
      closeModal();
    }
  });
}

function applyLanguage(lang) {
  currentLang = lang === 'en' ? 'en' : 'da';
  document.documentElement.lang = currentLang;
  document.title = t('pageTitle');

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', t('pageDesc'));

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    const val = t(key);
    if (val) el.textContent = val;
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    const val = t(key);
    if (val) el.setAttribute('placeholder', val);
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.dataset.i18nAria;
    const val = t(key);
    if (val) el.setAttribute('aria-label', val);
  });

  document.querySelectorAll('.lang-btn[data-lang]').forEach((btn) => {
    const active = btn.dataset.lang === currentLang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, currentLang);
  } catch {
    // ignore storage errors
  }

  applyPrices();
  if (activeModalId) renderModalContent(activeModalId);
  render();
  renderReviews();
  if (typeof window.renderLiveDemo === 'function') window.renderLiveDemo();
}

function setupLanguageSwitcher() {
  document.querySelectorAll('.lang-btn[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.dataset.lang);
    });
  });
}

function serverPackageInputs() {
  return [...document.querySelectorAll('#servere input[name="discord-server"]')];
}

function syncServerAriaChecked() {
  serverPackageInputs().forEach((input) => {
    input.setAttribute('aria-checked', input.checked ? 'true' : 'false');
  });
}

function clearServerSelection() {
  serverPackageInputs().forEach((input) => {
    input.checked = false;
  });
  render();
}

function selectServerPackage(input) {
  serverPackageInputs().forEach((other) => {
    other.checked = other === input;
  });
  render();
}

function setupServerPicker() {
  const radios = serverPackageInputs();
  let checkedOnPointerDown = null;

  radios.forEach((input) => {
    input.addEventListener('pointerdown', () => {
      checkedOnPointerDown = input.checked ? input : null;
    });

    input.addEventListener('click', () => {
      if (checkedOnPointerDown === input) {
        input.checked = false;
        render();
      }
      checkedOnPointerDown = null;
    });

    input.addEventListener('keydown', (event) => {
      if (event.key !== ' ' && event.key !== 'Enter') return;

      if (input.checked) {
        event.preventDefault();
        input.checked = false;
        render();
        return;
      }

      if (event.key === 'Enter') {
        event.preventDefault();
        selectServerPackage(input);
      }
    });
  });

  document.getElementById('clear-server').addEventListener('click', clearServerSelection);
}

function setupDiscordLinks() {
  document.querySelectorAll('[data-discord-link]').forEach((link) => {
    const href = link.closest('#bestilling') ? ORDER_DISCORD_LINK : DISCORD_LINK;
    const realLink = /^https?:///i.test(href);
    link.href = href;
    if (realLink) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      return;
    }
    link.classList.add('is-pending');
    link.addEventListener('click', (event) => event.preventDefault());
  });
}

let reviewsState = { status: 'loading', items: [] };

function normalizeReview(entry) {
  if (!entry || typeof entry !== 'object') return null;
  const author = typeof entry.author === 'string' ? entry.author.trim() : '';
  const text = typeof entry.text === 'string' ? entry.text.trim() : '';
  const ratingRaw = Number(entry.rating != null ? entry.rating : entry.stars);
  const rating = Number.isFinite(ratingRaw) ? Math.round(ratingRaw) : 0;
  if (!author || !text || rating < 1 || rating > 5) return null;
  return {
    author,
    text,
    rating,
    date: typeof entry.date === 'string' ? entry.date.trim() : '',
    verified: entry.verified === true,
  };
}

function formatReviewDate(value) {
  if (!value) return '';
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleDateString(currentLang === 'en' ? 'en-GB' : 'da-DK', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function createDiscordCta(labelKey) {
  const link = document.createElement('a');
  link.className = 'btn btn-ghost';
  link.href = DISCORD_LINK;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = t(labelKey);
  return link;
}

function renderReviewStars(rating) {
  const wrap = document.createElement('div');
  wrap.className = 'review-stars';
  wrap.setAttribute('aria-label', t('reviews.stars').replace('{n}', String(rating)));
  for (let i = 1; i <= 5; i += 1) {
    const star = document.createElement('span');
    star.textContent = '★';
    star.setAttribute('aria-hidden', 'true');
    if (i > rating) star.className = 'is-empty';
    wrap.appendChild(star);
  }
  return wrap;
}

function renderReviewCard(review) {
  const card = document.createElement('article');
  card.className = 'panel review-card';

  const top = document.createElement('div');
  top.className = 'review-card-top';
  top.appendChild(renderReviewStars(review.rating));
  if (review.verified) {
    const badge = document.createElement('span');
    badge.className = 'review-badge';
    badge.textContent = t('reviews.verified');
    top.appendChild(badge);
  }
  card.appendChild(top);

  const text = document.createElement('p');
  text.className = 'review-text';
  text.textContent = review.text;
  card.appendChild(text);

  const meta = document.createElement('div');
  meta.className = 'review-meta';
  const author = document.createElement('span');
  author.className = 'review-author';
  author.textContent = review.author;
  meta.appendChild(author);
  const dateLabel = formatReviewDate(review.date);
  if (dateLabel) {
    const date = document.createElement('time');
    if (/^\d{4}-\d{2}-\d{2}/.test(review.date)) date.dateTime = review.date;
    date.textContent = dateLabel;
    meta.appendChild(date);
  }
  card.appendChild(meta);
  return card;
}

function renderReviewsMessage(messageKey) {
  const box = document.createElement('div');
  box.className = 'panel reviews-empty';
  const message = document.createElement('p');
  message.textContent = t(messageKey);
  box.appendChild(message);
  box.appendChild(createDiscordCta('reviews.emptyCta'));
  return box;
}

function renderReviews() {
  const root = document.getElementById('reviews-root');
  if (!root) return;
  root.replaceChildren();

  if (reviewsState.status === 'loading') return;

  if (reviewsState.status === 'error') {
    root.appendChild(renderReviewsMessage('reviews.error'));
    return;
  }

  if (!reviewsState.items.length) {
    root.appendChild(renderReviewsMessage('reviews.empty'));
    return;
  }

  const grid = document.createElement('div');
  grid.className = 'reviews-grid';
  reviewsState.items.forEach((review) => {
    grid.appendChild(renderReviewCard(review));
  });
  root.appendChild(grid);
}

function loadReviews() {
  reviewsState = { status: 'loading', items: [] };
  renderReviews();
  fetch('reviews.json?v=' + Date.now(), { cache: 'no-store' })
    .then((response) => {
      if (!response.ok) throw new Error('reviews fetch failed');
      return response.json();
    })
    .then((data) => {
      const items = Array.isArray(data) ? data.map(normalizeReview).filter(Boolean) : [];
      reviewsState = { status: 'ready', items };
      renderReviews();
    })
    .catch(() => {
      reviewsState = { status: 'error', items: [] };
      renderReviews();
    });
}

function setupReveal() {
  const items = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('in'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -32px 0px' });

  items.forEach((item) => observer.observe(item));
}

function visitReferrer() {
  const raw = document.referrer;
  if (!raw) return 'Direkte';
  try {
    const host = new URL(raw).hostname;
    if (!host || host === window.location.hostname) return 'Direkte';
    return host;
  } catch {
    return 'Direkte';
  }
}

function logVisit() {
  try {
    if (sessionStorage.getItem('fivebots_visit_logged')) return;
    sessionStorage.setItem('fivebots_visit_logged', '1');
  } catch {
    // sessionStorage blocked: still send once for this page load
  }

  try {
    fetch('https://fivebots-visits.fcym9zbbr4.workers.dev', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        path: window.location.pathname + window.location.hash,
        lang: currentLang === 'en' ? 'en' : 'da',
        device: window.innerWidth <= 768 ? 'Mobil' : 'PC',
        ref: visitReferrer(),
      }),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // ignore logging errors so the page stays unaffected
  }
}

document.getElementById('order-form').addEventListener('submit', (event) => {
  event.preventDefault();
  copyOrder();
});

document.getElementById('funktioner').addEventListener('change', render);
document.getElementById('servere').addEventListener('change', render);
document.getElementById('servere').addEventListener('input', render);
document.getElementById('faerdige-bots').addEventListener('change', render);
['discord-name', 'server-name'].forEach((id) => {
  document.getElementById(id).addEventListener('input', render);
});

document.getElementById('dock-go').addEventListener('click', () => {
  const target = document.getElementById(document.getElementById('dock-go').dataset.target);
  target.scrollIntoView({
    behavior: reduceMotion ? 'auto' : 'smooth',
    block: target.id === 'bestilling' ? 'center' : 'start',
  });
});

setupServerPicker();
setupDiscordLinks();
setupDetailsModal();
setupLanguageSwitcher();
setupReveal();
applyLanguage(getInitialLang());
loadReviews();
logVisit();
