(function () {
  const USER = 'Unknown';
  const DEFAULT_BOT = 'NordicRP Bot';
  const DEFAULT_SERVER = 'NordicRP';

  const state = {
    tab: 'bot',
    feature: 'apply',
    botName: DEFAULT_BOT,
    serverName: DEFAULT_SERVER,
    preset: 'fivem',
    channelId: 'velkommen',
    appStatus: 'pending',
    ticketOpen: false,
    ticketClosed: false,
    transcriptSaved: false,
    xp: 340,
    xpMax: 500,
    level: 7,
    roles: { verified: false, gaming: false, news: false, giveaway: false },
    tryOpen: false,
    channelsOpen: false,
    membersOpen: false,
    channelScroll: 0,
    memberScroll: 0,
    fields: defaultFields('da'),
    fieldsTouched: false,
  };

  function lang() {
    return document.documentElement.lang === 'en' ? 'en' : 'da';
  }

  function defaultFields(l) {
    if (l === 'en') {
      return {
        playerId: '#142',
        age: '17 years',
        charName: USER,
        hours: '640 hours',
        experience: 'Former officer on 2 Danish RP servers',
        activity: '15–20 hours',
        why: 'I want to keep the city safe, take reports seriously, and play fair RP with both colleagues and citizens.',
        scenario: 'I stay calm, call backup on radio, note the plate, and follow at a safe distance without ramming.',
      };
    }
    return {
      playerId: '#142',
      age: '17 år',
      charName: USER,
      hours: '640 timer',
      experience: 'Tidligere betjent på 2 danske RP-servere',
      activity: '15–20 timer',
      why: 'Jeg vil gerne passe på byen, tage anmeldelser seriøst og spille fair RP både over for kolleger og borgere.',
      scenario: 'Jeg holder roen, kalder backup over radioen, noterer nummerpladen og følger efter i sikker afstand uden at ramme.',
    };
  }

  function copy() {
    const l = lang();
    return l === 'en' ? EN : DA;
  }

  const DA = {
    tabBot: '🤖 Prøv Discord-bot',
    tabServer: '🛠️ Se Discord-server',
    botNameLabel: 'Dit bot-/servernavn (live)',
    botNamePh: 'NordicRP Bot',
    serverNameLabel: 'Dit servernavn (live)',
    serverNamePh: 'NordicRP',
    featApply: '/ansøg — Ansøgninger',
    featApplyDesc: 'Fuld politiansøgning med godkend/afvis',
    featTicket: '/ticket — Support-system',
    featTicketDesc: 'Ticket-panel, luk og transcript',
    featRank: '/rank — XP & Voice-tid',
    featRankDesc: 'Level, progress og Top 3',
    featRoles: 'Knap-roller & Verificering',
    featRolesDesc: 'Verificér og vælg roller med ét klik',
    applyNote: 'Alle spørgsmål (inkl. Spiller-ID, alder, scenarier m.m.) tilpasses 100% til jeres server.',
    tryToggle: 'Prøv selv / Udfyld felter',
    reset: 'Nulstil demo',
    channelsToggle: '☰ Kanaler',
    membersToggle: '👥 Medlemmer',
    membersHead: 'Medlemmer',
    today: 'I dag kl. 18:42',
    botTag: 'BOT',
    applyTitle: 'Politi-ansøgning',
    applyFrom: 'Indsendt af Unknown',
    fPlayer: 'Spiller-ID / In-game ID',
    fAge: 'IRL-alder',
    fChar: 'Karakternavn',
    fHours: 'Timer i FiveM',
    fExp: 'Tidligere erfaring',
    fAct: 'Aktivitet pr. uge',
    fWhy: 'Hvorfor vil du være politi?',
    fScene: 'RP-scenarie: En bil flygter fra trafikstop',
    fStatus: 'Status',
    stPending: 'Afventer staff',
    stOk: 'Godkendt · Rolle tildelt',
    stBad: 'Afvist',
    btnApprove: '✅ Godkend & giv rolle',
    btnDeny: '❌ Afvis ansøgning',
    btnTicket: '💬 Åbn ticket',
    ticketOpened: 'Ticket åbnet med Unknown — staff kan følge op privat.',
    ticketPanelTitle: 'Support-tickets',
    ticketPanelDesc: 'Vælg en kategori for at åbne en privat ticket. Staff svarer hurtigst muligt.',
    ticketOpenTitle: 'ticket-0042 · Support',
    ticketOpenDesc: 'Unknown: Hej, jeg kan ikke joine serveren efter whitelist. Kan I hjælpe?',
    ticketClosed: 'Ticket lukket',
    ticketClosedDesc: 'Ticketen er lukket. Transcript kan gemmes til staff-logs.',
    btnClose: '🔒 Luk ticket',
    btnTranscript: '📄 Gem transcript',
    transcriptOk: 'Transcript gemt i #ticket-logs.',
    rankTitle: 'Rank · Unknown',
    rankLevel: 'Level',
    rankVoice: 'Voice-tid denne uge',
    voiceTime: '6t 12m',
    rankTop: 'Top 3 · XP',
    btnXp: '+25 XP (Test)',
    rolesTitle: 'Verificering & roller',
    rolesDesc: 'Klik for at verificere dig og vælge roller. Aktive roller vises med det samme.',
    roleVerify: '✅ Verificér',
    roleGaming: '🎮 Gaming',
    roleNews: '📢 Nyheder',
    roleGive: '🎉 Giveaways',
    rolesActive: 'Aktive roller',
    rolesNone: 'Ingen ekstra roller endnu',
    presetFivem: '🚓 FiveM-Discord (200 kr.)',
    presetGaming: '🎮 Gaming-server (150 kr.)',
    presetCommunity: '💬 Community-server (150 kr.)',
    statsFivem: '45+ kanaler & voice · 20+ roller m. permissions · 7 kategorier · 100% dansk & klar til brug',
    statsGaming: '30+ kanaler & voice · 20+ roller m. permissions · 6 kategorier · 100% dansk & klar til brug',
    statsCommunity: '28+ kanaler & voice · 20+ roller m. permissions · 5 kategorier · 100% dansk & klar til brug',
    voiceHint: 'Voice-kanal — medlemmer kan hoppe ind og snakke direkte.',
    lockedHint: 'Låst staff-kanal. Kun roller med rettigheder kan se indholdet.',
    welcomeLead: 'Velkommen til',
    fallbackLead: 'Kanalen er klar med færdigt embed og rettigheder.',
  };

  const EN = {
    tabBot: '🤖 Try Discord Bot',
    tabServer: '🛠️ Preview Discord Server',
    botNameLabel: 'Your bot/server name (live)',
    botNamePh: 'NordicRP Bot',
    serverNameLabel: 'Your server name (live)',
    serverNamePh: 'NordicRP',
    featApply: '/ansøg — Applications',
    featApplyDesc: 'Full police application with approve/deny',
    featTicket: '/ticket — Support system',
    featTicketDesc: 'Ticket panel, close, and transcript',
    featRank: '/rank — XP & Voice time',
    featRankDesc: 'Level, progress, and Top 3',
    featRoles: 'Button roles & Verification',
    featRolesDesc: 'Verify and pick roles in one click',
    applyNote: 'Every question (incl. Player ID, age, scenarios and more) is tailored 100% to your server.',
    tryToggle: 'Try it yourself / Fill in fields',
    reset: 'Reset demo',
    channelsToggle: '☰ Channels',
    membersToggle: '👥 Members',
    membersHead: 'Members',
    today: 'Today at 18:42',
    botTag: 'BOT',
    applyTitle: 'Police application',
    applyFrom: 'Submitted by Unknown',
    fPlayer: 'Player ID / In-game ID',
    fAge: 'IRL age',
    fChar: 'Character name',
    fHours: 'Hours in FiveM',
    fExp: 'Previous experience',
    fAct: 'Activity per week',
    fWhy: 'Why do you want to be police?',
    fScene: 'RP scenario: A car flees a traffic stop',
    fStatus: 'Status',
    stPending: 'Awaiting staff',
    stOk: 'Approved · Role assigned',
    stBad: 'Denied',
    btnApprove: '✅ Approve & give role',
    btnDeny: '❌ Deny application',
    btnTicket: '💬 Open ticket',
    ticketOpened: 'Ticket opened with Unknown — staff can follow up privately.',
    ticketPanelTitle: 'Support tickets',
    ticketPanelDesc: 'Pick a category to open a private ticket. Staff reply as soon as possible.',
    ticketOpenTitle: 'ticket-0042 · Support',
    ticketOpenDesc: 'Unknown: Hi, I cannot join the server after whitelist. Can you help?',
    ticketClosed: 'Ticket closed',
    ticketClosedDesc: 'The ticket is closed. A transcript can be saved to staff logs.',
    btnClose: '🔒 Close ticket',
    btnTranscript: '📄 Save transcript',
    transcriptOk: 'Transcript saved in #ticket-logs.',
    rankTitle: 'Rank · Unknown',
    rankLevel: 'Level',
    rankVoice: 'Voice time this week',
    voiceTime: '6h 12m',
    rankTop: 'Top 3 · XP',
    btnXp: '+25 XP (Test)',
    rolesTitle: 'Verification & roles',
    rolesDesc: 'Click to verify and pick roles. Active roles show up immediately.',
    roleVerify: '✅ Verify',
    roleGaming: '🎮 Gaming',
    roleNews: '📢 News',
    roleGive: '🎉 Giveaways',
    rolesActive: 'Active roles',
    rolesNone: 'No extra roles yet',
    presetFivem: '🚓 FiveM Discord (200 DKK)',
    presetGaming: '🎮 Gaming server (150 DKK)',
    presetCommunity: '💬 Community server (150 DKK)',
    statsFivem: '45+ channels & voice · 20+ roles w. permissions · 7 categories · ready to use',
    statsGaming: '30+ channels & voice · 20+ roles w. permissions · 6 categories · ready to use',
    statsCommunity: '28+ channels & voice · 20+ roles w. permissions · 5 categories · ready to use',
    voiceHint: 'Voice channel — members can jump in and talk directly.',
    lockedHint: 'Locked staff channel. Only roles with permission can see the content.',
    welcomeLead: 'Welcome to',
    fallbackLead: 'This channel is ready with a finished embed and permissions.',
  };

  function esc(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function initials(name) {
    const parts = String(name).trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return 'NB';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  function ch(id, emoji, da, en, extra) {
    return Object.assign({ id: id, emoji: emoji, da: da, en: en, type: 'text' }, extra || {});
  }

  const PRESETS = {
    fivem: {
      stats: 'statsFivem',
      categories: [
        { da: '📌 INFORMATION', en: '📌 INFORMATION', channels: [
          ch('velkommen', '👋', 'velkommen', 'welcome'),
          ch('regler', '📜', 'regler', 'rules'),
          ch('nyheder', '📢', 'nyheder', 'news', { badge: '2' }),
          ch('changelog', '🛠️', 'changelog', 'changelog'),
          ch('serverstatus', '🟢', 'serverstatus', 'server-status'),
          ch('faq', '❓', 'faq', 'faq'),
          ch('forbindelse', '🌐', 'forbindelse-ip', 'connect-ip'),
          ch('donate', '💎', 'donate-info', 'donate-info'),
        ]},
        { da: '📋 ANSØGNINGER & WHITELIST', en: '📋 APPLICATIONS & WHITELIST', channels: [
          ch('wl-info', '📝', 'whitelist-info', 'whitelist-info'),
          ch('wl-apply', '✅', 'whitelist-ansøgning', 'whitelist-apply'),
          ch('politi-apply', '🚓', 'politi-ansøgning', 'police-apply'),
          ch('ems-apply', '🚑', 'ems-ansøgning', 'ems-apply'),
          ch('mek-apply', '🔧', 'mekaniker-ansøgning', 'mechanic-apply'),
          ch('bande-apply', '🏴', 'bande-ansøgning', 'gang-apply'),
          ch('firma-apply', '🏢', 'firma-ansøgning', 'business-apply'),
          ch('staff-apply', '🛡️', 'staff-ansøgning', 'staff-apply'),
        ]},
        { da: '🎫 SUPPORT & TICKETS', en: '🎫 SUPPORT & TICKETS', channels: [
          ch('opret-ticket', '🎫', 'opret-ticket', 'open-ticket'),
          ch('bug', '🐛', 'bug-rapport', 'bug-report'),
          ch('klage', '⚖️', 'spiller-klage', 'player-report'),
          ch('unban', '🔓', 'unban-ansøgning', 'unban-appeal'),
          ch('refund', '💰', 'refund-anmodning', 'refund-request'),
        ]},
        { da: '💬 COMMUNITY & RP', en: '💬 COMMUNITY & RP', channels: [
          ch('snak', '💬', 'generel-snak', 'general-chat'),
          ch('rp-billeder', '📸', 'rp-billeder', 'rp-photos'),
          ch('videoer', '🎬', 'videoer-og-klip', 'videos-clips'),
          ch('memes', '😂', 'memes', 'memes'),
          ch('forslag', '💡', 'forslag', 'suggestions'),
          ch('giveaways', '🎉', 'giveaways', 'giveaways'),
          ch('afstemninger', '📊', 'afstemninger', 'polls'),
          ch('soeg-gruppe', '🤝', 'søg-gruppe', 'find-group'),
        ]},
        { da: '🚓 FRAKTIONER & FIRMAER', en: '🚓 FACTIONS & BUSINESSES', channels: [
          ch('politi-info', '🚓', 'politi-info', 'police-info'),
          ch('ems-info', '🚑', 'ems-info', 'ems-info'),
          ch('mek-info', '🔧', 'mekaniker-info', 'mechanic-info'),
          ch('bande-info', '🏴', 'bande-info', 'gang-info'),
          ch('firma-oversigt', '🏢', 'firma-oversigt', 'business-overview'),
        ]},
        { da: '🔊 VOICE & SUPPORT', en: '🔊 VOICE & SUPPORT', channels: [
          ch('lobby1', '🔊', 'Lobby 1', 'Lobby 1', { type: 'voice' }),
          ch('lobby2', '🔊', 'Lobby 2', 'Lobby 2', { type: 'voice' }),
          ch('afvent-support', '🔊', 'Afventer Support', 'Waiting for Support', { type: 'voice' }),
          ch('support1', '🔊', 'Support 1 🔒', 'Support 1 🔒', { type: 'voice', locked: true }),
          ch('support2', '🔊', 'Support 2 🔒', 'Support 2 🔒', { type: 'voice', locked: true }),
          ch('support3', '🔊', 'Support 3 🔒', 'Support 3 🔒', { type: 'voice', locked: true }),
          ch('support4', '🔊', 'Support 4 🔒', 'Support 4 🔒', { type: 'voice', locked: true }),
          ch('support5', '🔊', 'Support 5 🔒', 'Support 5 🔒', { type: 'voice', locked: true }),
          ch('support6', '🔊', 'Support 6 🔒', 'Support 6 🔒', { type: 'voice', locked: true }),
          ch('afvent-wl', '🔊', 'Afventer Whitelist', 'Waiting for Whitelist', { type: 'voice' }),
          ch('wl1', '🔊', 'Whitelist 1 🔒', 'Whitelist 1 🔒', { type: 'voice', locked: true }),
          ch('wl2', '🔊', 'Whitelist 2 🔒', 'Whitelist 2 🔒', { type: 'voice', locked: true }),
          ch('wl3', '🔊', 'Whitelist 3 🔒', 'Whitelist 3 🔒', { type: 'voice', locked: true }),
          ch('egen-voice', '➕', 'Opret egen voice', 'Create own voice', { type: 'voice' }),
        ]},
        { da: '🛡️ STAFF & LOGS', en: '🛡️ STAFF & LOGS', channels: [
          ch('staff-chat', '🛡️', 'staff-chat 🔒', 'staff-chat 🔒', { locked: true }),
          ch('staff-news', '📣', 'staff-nyheder 🔒', 'staff-news 🔒', { locked: true }),
          ch('mod-logs', '📋', 'mod-logs 🔒', 'mod-logs 🔒', { locked: true }),
          ch('join-logs', '🚪', 'join-leave-logs 🔒', 'join-leave-logs 🔒', { locked: true }),
          ch('ticket-logs', '🎫', 'ticket-logs 🔒', 'ticket-logs 🔒', { locked: true }),
          ch('msg-logs', '💬', 'besked-logs 🔒', 'message-logs 🔒', { locked: true }),
          ch('voice-logs', '🎙️', 'voice-logs 🔒', 'voice-logs 🔒', { locked: true }),
          ch('raid-logs', '🚨', 'anti-raid-logs 🔒', 'anti-raid-logs 🔒', { locked: true }),
        ]},
      ],
      roles: [
        { da: '👑 EJER', en: '👑 OWNER', color: '#f1c40f', members: 1 },
        { da: '⚡ LEDELSE', en: '⚡ MANAGEMENT', color: '#e67e22', members: 1 },
        { da: '🛡️ HEAD STAFF', en: '🛡️ HEAD STAFF', color: '#ff6b6b', members: 1 },
        { da: '🛡️ STAFF', en: '🛡️ STAFF', color: '#e74c3c', members: 2 },
        { da: '🎧 SUPPORT', en: '🎧 SUPPORT', color: '#1abc9c', members: 1 },
        { da: '🚓 POLITI-CHEF', en: '🚓 POLICE CHIEF', color: '#5dade2', members: 1 },
        { da: '🚓 POLITI', en: '🚓 POLICE', color: '#3498db', members: 2 },
        { da: '🚑 EMS-CHEF', en: '🚑 EMS CHIEF', color: '#f06292', members: 1 },
        { da: '🚑 EMS', en: '🚑 EMS', color: '#e91e63', members: 1 },
        { da: '🔧 MEKANIKER', en: '🔧 MECHANIC', color: '#bdc3c7', members: 1 },
        { da: '🏴 BANDELEDER', en: '🏴 GANG LEADER', color: '#bb8fce', members: 1 },
        { da: '🏴 BANDE', en: '🏴 GANG', color: '#9b59b6', members: 1 },
        { da: '🏢 FIRMA-EJER', en: '🏢 BUSINESS OWNER', color: '#48c9b0', members: 1 },
        { da: '🏢 FIRMA', en: '🏢 BUSINESS', color: '#1abc9c', members: 1 },
        { da: '💎 DONATOR', en: '💎 DONATOR', color: '#f39c12', members: 1 },
        { da: '⭐ VIP', en: '⭐ VIP', color: '#f4d03f', members: 1 },
        { da: '✅ WHITELIST', en: '✅ WHITELIST', color: '#2ecc71', members: 2 },
        { da: '👤 BORGER', en: '👤 CITIZEN', color: '#b5bac1', members: 2 },
        { da: '🆕 NY SPILLER', en: '🆕 NEW PLAYER', color: '#99aab5', members: 1 },
        { da: '🔇 TIMEOUT', en: '🔇 TIMEOUT', color: '#95a5a6', members: 1 },
        { da: '🤖 BOTS', en: '🤖 BOTS', color: '#5865f2', members: 2 },
      ],
    },
    gaming: {
      stats: 'statsGaming',
      categories: [
        { da: '📌 INFORMATION', en: '📌 INFORMATION', channels: [
          ch('velkommen', '👋', 'velkommen', 'welcome'),
          ch('regler', '📜', 'regler', 'rules'),
          ch('nyheder', '📢', 'nyheder', 'news', { badge: '1' }),
          ch('spilroller', '🎮', 'vælg-spilroller', 'pick-game-roles'),
          ch('changelog', '🛠️', 'changelog', 'changelog'),
          ch('faq', '❓', 'faq', 'faq'),
        ]},
        { da: '🎯 GAMING & LFG', en: '🎯 GAMING & LFG', channels: [
          ch('lfg', '🤝', 'find-hold-lfg', 'find-squad-lfg'),
          ch('cs2', '🔫', 'cs2', 'cs2'),
          ch('fortnite', '🏝️', 'fortnite', 'fortnite'),
          ch('valorant', '🎯', 'valorant', 'valorant'),
          ch('fivem', '🚗', 'gta-fivem', 'gta-fivem'),
          ch('minecraft', '⛏️', 'minecraft', 'minecraft'),
          ch('clips', '🎬', 'clips-og-highlights', 'clips-highlights'),
          ch('turneringer', '🏆', 'turneringer', 'tournaments'),
        ]},
        { da: '💬 FÆLLESSKAB', en: '💬 COMMUNITY', channels: [
          ch('snak', '💬', 'generel-snak', 'general-chat'),
          ch('setup', '🖥️', 'setup-billeder', 'setup-pics'),
          ch('memes', '😂', 'memes', 'memes'),
          ch('forslag', '💡', 'forslag', 'suggestions'),
          ch('giveaways', '🎉', 'giveaways', 'giveaways'),
          ch('afstemninger', '📊', 'afstemninger', 'polls'),
        ]},
        { da: '🎫 SUPPORT', en: '🎫 SUPPORT', channels: [
          ch('opret-ticket', '🎫', 'opret-ticket', 'open-ticket'),
          ch('faq-hjaelp', '❓', 'faq-hjælp', 'faq-help'),
          ch('report', '⚖️', 'report-spiller', 'report-player'),
        ]},
        { da: '🔊 VOICE', en: '🔊 VOICE', channels: [
          ch('lounge', '🔊', 'Gaming Lounge', 'Gaming Lounge', { type: 'voice' }),
          ch('duo1', '🔊', 'Duo 1', 'Duo 1', { type: 'voice' }),
          ch('duo2', '🔊', 'Duo 2', 'Duo 2', { type: 'voice' }),
          ch('trio', '🔊', 'Trio', 'Trio', { type: 'voice' }),
          ch('squad1', '🔊', 'Squad 1', 'Squad 1', { type: 'voice' }),
          ch('squad2', '🔊', 'Squad 2', 'Squad 2', { type: 'voice' }),
          ch('tourney-voice', '🔊', 'Turnering', 'Tournament', { type: 'voice' }),
          ch('afk', '🔊', 'AFK', 'AFK', { type: 'voice' }),
          ch('staff-voice', '🔊', 'Staff 🔒', 'Staff 🔒', { type: 'voice', locked: true }),
        ]},
        { da: '🛡️ STAFF & LOGS', en: '🛡️ STAFF & LOGS', channels: [
          ch('staff-chat', '🛡️', 'staff-chat 🔒', 'staff-chat 🔒', { locked: true }),
          ch('staff-news', '📣', 'staff-nyheder 🔒', 'staff-news 🔒', { locked: true }),
          ch('mod-logs', '📋', 'mod-logs 🔒', 'mod-logs 🔒', { locked: true }),
          ch('join-logs', '🚪', 'join-leave-logs 🔒', 'join-leave-logs 🔒', { locked: true }),
          ch('ticket-logs', '🎫', 'ticket-logs 🔒', 'ticket-logs 🔒', { locked: true }),
        ]},
      ],
      roles: [
        { da: '👑 EJER', en: '👑 OWNER', color: '#f1c40f', members: 1 },
        { da: '⚡ ADMIN', en: '⚡ ADMIN', color: '#e74c3c', members: 1 },
        { da: '🛡️ MODERATOR', en: '🛡️ MODERATOR', color: '#e67e22', members: 2 },
        { da: '🎧 HELPER', en: '🎧 HELPER', color: '#1abc9c', members: 1 },
        { da: '💎 VIP', en: '💎 VIP', color: '#f39c12', members: 1 },
        { da: '🔫 CS2', en: '🔫 CS2', color: '#de9b35', members: 2 },
        { da: '🏝️ FORTNITE', en: '🏝️ FORTNITE', color: '#9b59b6', members: 1 },
        { da: '🎯 VALORANT', en: '🎯 VALORANT', color: '#ff4655', members: 1 },
        { da: '🚗 FIVEM', en: '🚗 FIVEM', color: '#3498db', members: 1 },
        { da: '⛏️ MINECRAFT', en: '⛏️ MINECRAFT', color: '#2ecc71', members: 1 },
        { da: '🧱 ROBLOX', en: '🧱 ROBLOX', color: '#e74c3c', members: 1 },
        { da: '⚽ FIFA', en: '⚽ FIFA', color: '#27ae60', members: 1 },
        { da: '🎮 SPILLER', en: '🎮 GAMER', color: '#b5bac1', members: 2 },
        { da: '🏆 TURNERING', en: '🏆 TOURNAMENT', color: '#f1c40f', members: 1 },
        { da: '🎥 CLIPPER', en: '🎥 CLIPPER', color: '#e67e22', members: 1 },
        { da: '🎨 DESIGN', en: '🎨 DESIGN', color: '#af7ac5', members: 1 },
        { da: '⭐ AKTIV', en: '⭐ ACTIVE', color: '#58d68d', members: 1 },
        { da: '🆕 NY', en: '🆕 NEW', color: '#99aab5', members: 1 },
        { da: '🔇 TIMEOUT', en: '🔇 TIMEOUT', color: '#95a5a6', members: 1 },
        { da: '🤖 BOTS', en: '🤖 BOTS', color: '#5865f2', members: 2 },
      ],
    },
    community: {
      stats: 'statsCommunity',
      categories: [
        { da: '📌 INFORMATION', en: '📌 INFORMATION', channels: [
          ch('velkommen', '👋', 'velkommen', 'welcome'),
          ch('regler', '📜', 'regler', 'rules'),
          ch('nyheder', '📢', 'nyheder', 'news', { badge: '3' }),
          ch('roller', '🎭', 'roller', 'roles'),
          ch('faq', '❓', 'faq', 'faq'),
          ch('donate', '💎', 'donate-info', 'donate-info'),
        ]},
        { da: '💬 FÆLLESSKAB', en: '💬 COMMUNITY', channels: [
          ch('snak', '💬', 'generel-snak', 'general-chat'),
          ch('medier', '📸', 'medier-og-billeder', 'media'),
          ch('memes', '😂', 'memes', 'memes'),
          ch('forslag', '💡', 'forslag', 'suggestions'),
          ch('giveaways', '🎉', 'giveaways', 'giveaways'),
          ch('afstemninger', '📊', 'afstemninger', 'polls'),
          ch('bot-cmd', '🤖', 'bot-kommandoer', 'bot-commands'),
          ch('intro', '🪪', 'intro', 'intro'),
        ]},
        { da: '🎫 SUPPORT', en: '🎫 SUPPORT', channels: [
          ch('opret-ticket', '🎫', 'åbn-ticket', 'open-ticket'),
          ch('faq-hjaelp', '❓', 'faq-og-hjælp', 'faq-help'),
          ch('report', '⚖️', 'report', 'report'),
        ]},
        { da: '🔊 VOICE', en: '🔊 VOICE', channels: [
          ch('lounge1', '🔊', 'Lounge 1', 'Lounge 1', { type: 'voice' }),
          ch('lounge2', '🔊', 'Lounge 2', 'Lounge 2', { type: 'voice' }),
          ch('hygge', '🔊', 'Hyggesnak', 'Chill Hangout', { type: 'voice' }),
          ch('musik', '🔊', 'Musik / Chill', 'Music / Chill', { type: 'voice' }),
          ch('afk', '🔊', 'AFK', 'AFK', { type: 'voice' }),
          ch('staff-voice', '🔊', 'Staff 🔒', 'Staff 🔒', { type: 'voice', locked: true }),
        ]},
        { da: '🛡️ STAFF & LOGS', en: '🛡️ STAFF & LOGS', channels: [
          ch('staff-chat', '🛡️', 'staff-chat 🔒', 'staff-chat 🔒', { locked: true }),
          ch('staff-news', '📣', 'staff-annonceringer 🔒', 'staff-announcements 🔒', { locked: true }),
          ch('mod-logs', '📋', 'mod-logs 🔒', 'mod-logs 🔒', { locked: true }),
          ch('join-logs', '🚪', 'join-leave-logs 🔒', 'join-leave-logs 🔒', { locked: true }),
          ch('ticket-logs', '🎫', 'ticket-logs 🔒', 'ticket-logs 🔒', { locked: true }),
          ch('msg-logs', '💬', 'besked-logs 🔒', 'message-logs 🔒', { locked: true }),
        ]},
      ],
      roles: [
        { da: '👑 EJER', en: '👑 OWNER', color: '#f1c40f', members: 1 },
        { da: '⚡ ADMIN', en: '⚡ ADMIN', color: '#e74c3c', members: 1 },
        { da: '🛡️ MODERATOR', en: '🛡️ MODERATOR', color: '#e67e22', members: 2 },
        { da: '🤝 HELPER', en: '🤝 HELPER', color: '#3498db', members: 1 },
        { da: '💎 VIP', en: '💎 VIP', color: '#f39c12', members: 1 },
        { da: '🚀 BOOSTER', en: '🚀 BOOSTER', color: '#f47fff', members: 1 },
        { da: '⭐ AKTIV', en: '⭐ ACTIVE', color: '#2ecc71', members: 2 },
        { da: '🎉 EVENT', en: '🎉 EVENT', color: '#f5b041', members: 1 },
        { da: '📢 NYHEDER', en: '📢 NEWS', color: '#5dade2', members: 1 },
        { da: '🎁 GIVEAWAY', en: '🎁 GIVEAWAY', color: '#58d68d', members: 1 },
        { da: '👤 MEDLEM', en: '👤 MEMBER', color: '#b5bac1', members: 2 },
        { da: '🎨 KREATIV', en: '🎨 CREATIVE', color: '#e67e22', members: 1 },
        { da: '🎵 MUSIK', en: '🎵 MUSIC', color: '#9b59b6', members: 1 },
        { da: '📸 MEDIER', en: '📸 MEDIA', color: '#48c9b0', members: 1 },
        { da: '🌍 INTERNATIONAL', en: '🌍 INTERNATIONAL', color: '#85c1e9', members: 1 },
        { da: '🆕 NY', en: '🆕 NEW', color: '#99aab5', members: 1 },
        { da: '🔇 TIMEOUT', en: '🔇 TIMEOUT', color: '#95a5a6', members: 1 },
        { da: '🤖 BOTS', en: '🤖 BOTS', color: '#5865f2', members: 2 },
        { da: '📌 PINNET', en: '📌 PINNED', color: '#f4d03f', members: 1 },
        { da: '🛡️ VERIFICERET', en: '🛡️ VERIFIED', color: '#58d68d', members: 1 },
      ],
    },
  };

  function findChannel(preset, id) {
    const data = PRESETS[preset];
    for (let i = 0; i < data.categories.length; i += 1) {
      const cat = data.categories[i];
      for (let j = 0; j < cat.channels.length; j += 1) {
        if (cat.channels[j].id === id) return { channel: cat.channels[j], category: cat };
      }
    }
    return { channel: data.categories[0].channels[0], category: data.categories[0] };
  }

  function channelLabel(channel) {
    const name = lang() === 'en' ? channel.en : channel.da;
    if (channel.type === 'voice') return channel.emoji + ' ' + name;
    return channel.emoji + '│' + name;
  }

  function channelContent(preset, channel, category, server) {
    const l = lang();
    const t = copy();
    const name = server || DEFAULT_SERVER;
    const title = channelLabel(channel);
    const specific = CONTENT[preset] && CONTENT[preset][channel.id];
    if (specific) return specific(l, name, t);
    if (channel.type === 'voice') {
      return {
        title: title,
        desc: t.voiceHint + (channel.locked ? '\n' + t.lockedHint : ''),
        color: '',
      };
    }
    if (channel.locked) {
      return { title: title, desc: t.lockedHint + '\n' + t.fallbackLead, color: 'is-warn' };
    }
    return {
      title: title,
      desc: t.fallbackLead + '\n' + (l === 'en' ? 'Server: ' : 'Server: ') + name + '\n' + (l === 'en' ? category.en : category.da),
      color: '',
    };
  }

  const CONTENT = {
    fivem: {
      velkommen: function (l, name) {
        return l === 'en'
          ? { title: '👋 Welcome to ' + name, desc: 'Read the rules, apply for whitelist, and connect with the IP in #connect-ip.\nNeed help? Open a ticket.', color: '' }
          : { title: '👋 Velkommen til ' + name, desc: 'Læs reglerne, ansøg om whitelist, og forbind med IP’en i #forbindelse-ip.\nBrug for hjælp? Åbn en ticket.', color: '' };
      },
      regler: function (l, name) {
        return l === 'en'
          ? { title: '📜 RP rules · ' + name, desc: '1. Stay in character in RP channels.\n2. No RDM / VDM.\n3. Respect staff decisions.\n4. Use tickets for reports.', color: '' }
          : { title: '📜 RP-regler · ' + name, desc: '1. Bliv i karakter i RP-kanaler.\n2. Ingen RDM / VDM.\n3. Respektér staff-beslutninger.\n4. Brug tickets til rapporter.', color: '' };
      },
      nyheder: function (l, name) {
        return l === 'en'
          ? { title: '📢 News · ' + name, desc: 'Whitelist interviews this weekend.\nNew police fleet is live in the city.', color: 'is-ok' }
          : { title: '📢 Nyheder · ' + name, desc: 'Whitelist-samtaler i weekenden.\nNy politiflåde er live i byen.', color: 'is-ok' };
      },
      changelog: function (l) {
        return l === 'en'
          ? { title: '🛠️ Changelog', desc: '• Ticket transcripts saved automatically\n• Support 1–6 voice rooms\n• Faster whitelist role sync', color: '' }
          : { title: '🛠️ Changelog', desc: '• Ticket-transcripts gemmes automatisk\n• Support 1–6 voice-rum\n• Hurtigere whitelist-rollesync', color: '' };
      },
      serverstatus: function (l, name) {
        return l === 'en'
          ? { title: '🟢 Server status · ' + name, desc: 'Online · 64/128 players\nQueue: 0\nConnect: cfx.re/join/nordicrp', color: 'is-ok' }
          : { title: '🟢 Serverstatus · ' + name, desc: 'Online · 64/128 spillere\nKø: 0\nConnect: cfx.re/join/nordicrp', color: 'is-ok' };
      },
      faq: function (l) {
        return l === 'en'
          ? { title: '❓ FAQ', desc: 'How do I apply? Type /ansøg.\nHow do I get help? Open a ticket in #open-ticket.', color: '' }
          : { title: '❓ FAQ', desc: 'Hvordan ansøger jeg? Skriv /ansøg.\nHvordan får jeg hjælp? Åbn en ticket i #opret-ticket.', color: '' };
      },
      forbindelse: function (l, name) {
        return l === 'en'
          ? { title: '🌐 Connect · ' + name, desc: 'FiveM: F8 → connect cfx.re/join/nordicrp\nNeed whitelist first.', color: '' }
          : { title: '🌐 Forbindelse · ' + name, desc: 'FiveM: F8 → connect cfx.re/join/nordicrp\nWhitelist kræves først.', color: '' };
      },
      donate: function (l) {
        return l === 'en'
          ? { title: '💎 Donate', desc: 'Support the city. Donator perks never skip whitelist or RP rules.', color: 'is-warn' }
          : { title: '💎 Donate', desc: 'Støt byen. Donator-fordele springer aldrig whitelist eller RP-regler over.', color: 'is-warn' };
      },
      'wl-info': function (l) {
        return l === 'en'
          ? { title: '📝 Whitelist info', desc: 'Apply with /ansøg. Interviews happen in Whitelist 1–3.\nApproved players get the whitelist role automatically.', color: '' }
          : { title: '📝 Whitelist-info', desc: 'Ansøg med /ansøg. Samtaler sker i Whitelist 1–3.\nGodkendte spillere får whitelist-rollen automatisk.', color: '' };
      },
      'wl-apply': function (l) {
        return l === 'en'
          ? { title: '✅ Whitelist application', desc: 'Unknown submitted a whitelist form.\nStatus: Awaiting staff', color: 'is-warn' }
          : { title: '✅ Whitelist-ansøgning', desc: 'Unknown har indsendt en whitelist-formular.\nStatus: Afventer staff', color: 'is-warn' };
      },
      'politi-apply': function (l) {
        return l === 'en'
          ? { title: '🚓 Police application', desc: 'Unknown · Player ID #142\nUse /ansøg and pick Police. Staff approve or deny from the embed.', color: '' }
          : { title: '🚓 Politi-ansøgning', desc: 'Unknown · Spiller-ID #142\nBrug /ansøg og vælg Politi. Staff godkender eller afviser fra embedet.', color: '' };
      },
      'ems-apply': function (l) {
        return l === 'en'
          ? { title: '🚑 EMS application', desc: 'Apply with /ansøg → EMS. Include character name, hours, and a short RP scenario.', color: '' }
          : { title: '🚑 EMS-ansøgning', desc: 'Ansøg med /ansøg → EMS. Skriv karakternavn, timer og et kort RP-scenarie.', color: '' };
      },
      'mek-apply': function (l) {
        return l === 'en'
          ? { title: '🔧 Mechanic application', desc: 'Workshop roles are granted after staff approval.', color: '' }
          : { title: '🔧 Mekaniker-ansøgning', desc: 'Værkstedsroller tildeles efter staff-godkendelse.', color: '' };
      },
      'bande-apply': function (l) {
        return l === 'en'
          ? { title: '🏴 Gang application', desc: 'Gang concepts need a leader, lore, and activity plan.', color: '' }
          : { title: '🏴 Bande-ansøgning', desc: 'Bandekoncepter kræver leder, lore og aktivitetsplan.', color: '' };
      },
      'firma-apply': function (l) {
        return l === 'en'
          ? { title: '🏢 Business application', desc: 'Describe the company, location, and how it fits the city RP.', color: '' }
          : { title: '🏢 Firma-ansøgning', desc: 'Beskriv firmaet, lokation og hvordan det passer ind i byens RP.', color: '' };
      },
      'staff-apply': function (l) {
        return l === 'en'
          ? { title: '🛡️ Staff application', desc: 'Staff applicants must already be whitelisted and active.', color: '' }
          : { title: '🛡️ Staff-ansøgning', desc: 'Staff-ansøgere skal allerede være whitelistet og aktive.', color: '' };
      },
      'opret-ticket': function (l) {
        return l === 'en'
          ? { title: '🎫 Open a ticket', desc: 'Support · Player report · Unban · Refund\nA private channel is created for Unknown and staff.', color: 'is-ticket' }
          : { title: '🎫 Opret ticket', desc: 'Support · Spiller-klage · Unban · Refund\nDer oprettes en privat kanal til Unknown og staff.', color: 'is-ticket' };
      },
      bug: function (l) {
        return l === 'en'
          ? { title: '🐛 Bug report', desc: 'Unknown: Inventory UI froze after a restart. Steps to reproduce included.', color: 'is-warn' }
          : { title: '🐛 Bug-rapport', desc: 'Unknown: Inventory-UI frøs efter genstart. Trin til at genskabe fejlen er vedhæftet.', color: 'is-warn' };
      },
      klage: function (l) {
        return l === 'en'
          ? { title: '⚖️ Player report', desc: 'Reports stay private. Include clip, time, and character names.', color: '' }
          : { title: '⚖️ Spiller-klage', desc: 'Klager forbliver private. Vedhæft klip, tidspunkt og karakternavne.', color: '' };
      },
      unban: function (l) {
        return l === 'en'
          ? { title: '🔓 Unban appeal', desc: 'Explain what happened and why the ban should be lifted.', color: '' }
          : { title: '🔓 Unban-ansøgning', desc: 'Forklar hvad der skete, og hvorfor bannet bør ophæves.', color: '' };
      },
      refund: function (l) {
        return l === 'en'
          ? { title: '💰 Refund request', desc: 'Lost items after a crash can be reviewed with a clip or log ID.', color: '' }
          : { title: '💰 Refund-anmodning', desc: 'Mistede items efter crash kan vurderes med klip eller log-ID.', color: '' };
      },
      snak: function (l, name) {
        return l === 'en'
          ? { title: '💬 General chat', desc: 'Unknown: Anyone heading to the PD for the new briefing on ' + name + '?', color: '' }
          : { title: '💬 Generel snak', desc: 'Unknown: Er der nogen der tager til PD til den nye briefing på ' + name + '?', color: '' };
      },
      'rp-billeder': function (l) {
        return l === 'en'
          ? { title: '📸 RP photos', desc: 'Share screenshots from patrols, events, and city life.', color: '' }
          : { title: '📸 RP-billeder', desc: 'Del screenshots fra patruljer, events og byliv.', color: '' };
      },
      videoer: function (l) {
        return l === 'en'
          ? { title: '🎬 Videos & clips', desc: 'Post chase clips and event highlights. Keep it RP-friendly.', color: '' }
          : { title: '🎬 Videoer og klip', desc: 'Del chase-klip og event-highlights. Hold det RP-venligt.', color: '' };
      },
      memes: function (l) {
        return l === 'en'
          ? { title: '😂 Memes', desc: 'Light memes only. No harassment.', color: '' }
          : { title: '😂 Memes', desc: 'Kun lette memes. Ingen chikane.', color: '' };
      },
      forslag: function (l) {
        return l === 'en'
          ? { title: '💡 Suggestions', desc: 'Unknown: Add a civilian tow job near the docks.\nVotes: 12 up · 1 down', color: '' }
          : { title: '💡 Forslag', desc: 'Unknown: Tilføj et civilt tow-job ved havnen.\nStemmer: 12 op · 1 ned', color: '' };
      },
      giveaways: function (l) {
        return l === 'en'
          ? { title: '🎉 Giveaway', desc: 'Prize: Custom plate\nEnds in 2 days · Click to enter', color: 'is-ok' }
          : { title: '🎉 Giveaway', desc: 'Præmie: Custom nummerplade\nSlutter om 2 dage · Klik for at deltage', color: 'is-ok' };
      },
      afstemninger: function (l) {
        return l === 'en'
          ? { title: '📊 Poll', desc: 'Next city event?\n🚓 Police raid · 🏁 Street race · 🎉 Harbor party', color: '' }
          : { title: '📊 Afstemning', desc: 'Næste by-event?\n🚓 Politi-raid · 🏁 Gadeløb · 🎉 Havnefest', color: '' };
      },
      'soeg-gruppe': function (l) {
        return l === 'en'
          ? { title: '🤝 Find a group', desc: 'Unknown is looking for a patrol partner tonight.', color: '' }
          : { title: '🤝 Søg gruppe', desc: 'Unknown søger en patruljemakker i aften.', color: '' };
      },
      'politi-info': function (l) {
        return l === 'en'
          ? { title: '🚓 Police info', desc: 'Duty, radio codes, and application status for the PD.', color: '' }
          : { title: '🚓 Politi-info', desc: 'Vagt, radiokoder og ansøgningsstatus for PD.', color: '' };
      },
      'ems-info': function (l) {
        return l === 'en'
          ? { title: '🚑 EMS info', desc: 'Hospital shifts, revive rules, and EMS applications.', color: '' }
          : { title: '🚑 EMS-info', desc: 'Hospitalvagter, revive-regler og EMS-ansøgninger.', color: '' };
      },
      'mek-info': function (l) {
        return l === 'en'
          ? { title: '🔧 Mechanic info', desc: 'Workshop hours, tow rules, and price list.', color: '' }
          : { title: '🔧 Mekaniker-info', desc: 'Værkstedstider, tow-regler og prisliste.', color: '' };
      },
      'bande-info': function (l) {
        return l === 'en'
          ? { title: '🏴 Gang info', desc: 'Approved gangs, territory rules, and conflict RP.', color: '' }
          : { title: '🏴 Bande-info', desc: 'Godkendte bander, territorieregler og konflikt-RP.', color: '' };
      },
      'firma-oversigt': function (l) {
        return l === 'en'
          ? { title: '🏢 Business overview', desc: 'Open companies: taxi, mechanic, real estate, and news.', color: '' }
          : { title: '🏢 Firma-oversigt', desc: 'Åbne firmaer: taxa, mekaniker, ejendom og nyheder.', color: '' };
      },
      'staff-chat': function (l) {
        return l === 'en'
          ? { title: '🛡️ Staff chat', desc: 'Unknown: Two whitelist interviews waiting in Support.', color: 'is-warn' }
          : { title: '🛡️ Staff-chat', desc: 'Unknown: To whitelist-samtaler venter i Support.', color: 'is-warn' };
      },
      'staff-news': function (l) {
        return l === 'en'
          ? { title: '📣 Staff news', desc: 'New warn template is live. Use tickets for player reports.', color: '' }
          : { title: '📣 Staff-nyheder', desc: 'Ny warn-skabelon er live. Brug tickets til spillerklager.', color: '' };
      },
      'mod-logs': function (l) {
        return l === 'en'
          ? { title: '📋 Mod logs', desc: 'Unknown warned Unknown · Reason: Fail RP at traffic stop', color: 'is-warn' }
          : { title: '📋 Mod-logs', desc: 'Unknown advarede Unknown · Årsag: Fail RP ved trafikstop', color: 'is-warn' };
      },
      'join-logs': function (l) {
        return l === 'en'
          ? { title: '🚪 Join / leave', desc: 'Unknown joined · Unknown left', color: '' }
          : { title: '🚪 Join-leave-logs', desc: 'Unknown joined · Unknown left', color: '' };
      },
      'ticket-logs': function (l) {
        return l === 'en'
          ? { title: '🎫 Ticket logs', desc: 'ticket-0042 opened by Unknown · Support', color: 'is-ticket' }
          : { title: '🎫 Ticket-logs', desc: 'ticket-0042 åbnet af Unknown · Support', color: 'is-ticket' };
      },
      'msg-logs': function (l) {
        return l === 'en'
          ? { title: '💬 Message logs', desc: 'Deleted message from Unknown in #general-chat', color: '' }
          : { title: '💬 Besked-logs', desc: 'Slettet besked fra Unknown i #generel-snak', color: '' };
      },
      'voice-logs': function (l) {
        return l === 'en'
          ? { title: '🎙️ Voice logs', desc: 'Unknown joined Support 1 · Unknown left Lobby 2', color: '' }
          : { title: '🎙️ Voice-logs', desc: 'Unknown joined Support 1 · Unknown left Lobby 2', color: '' };
      },
      'raid-logs': function (l) {
        return l === 'en'
          ? { title: '🚨 Anti-raid', desc: 'Join spike detected · verification tightened for 10 minutes.', color: 'is-bad' }
          : { title: '🚨 Anti-raid-logs', desc: 'Join-spike registreret · verificering strammet i 10 minutter.', color: 'is-bad' };
      },
    },
    gaming: {
      velkommen: function (l, name) {
        return l === 'en'
          ? { title: '👋 Welcome to ' + name, desc: 'Pick game roles, find a squad in LFG, and jump into voice.', color: '' }
          : { title: '👋 Velkommen til ' + name, desc: 'Vælg spilroller, find et hold i LFG, og hop ind i voice.', color: '' };
      },
      regler: function (l) {
        return l === 'en'
          ? { title: '📜 Server rules', desc: 'No cheating, no hate, keep LFG posts clear.', color: '' }
          : { title: '📜 Serverregler', desc: 'Ingen snyd, ingen had, hold LFG-opslag tydelige.', color: '' };
      },
      nyheder: function (l, name) {
        return l === 'en'
          ? { title: '📢 News · ' + name, desc: 'Friday night tournament sign-up is open.', color: 'is-ok' }
          : { title: '📢 Nyheder · ' + name, desc: 'Tilmelding til fredagens turnering er åben.', color: 'is-ok' };
      },
      spilroller: function (l) {
        return l === 'en'
          ? { title: '🎮 Game roles', desc: 'Click to get CS2, Fortnite, VALORANT, FiveM or Minecraft pings.', color: '' }
          : { title: '🎮 Spilroller', desc: 'Klik for at få pings til CS2, Fortnite, VALORANT, FiveM eller Minecraft.', color: '' };
      },
      lfg: function (l) {
        return l === 'en'
          ? { title: '🤝 LFG', desc: 'Unknown: CS2 Premier · 2 slots · Need IGL', color: '' }
          : { title: '🤝 Find hold', desc: 'Unknown: CS2 Premier · 2 pladser · Mangler IGL', color: '' };
      },
      cs2: function (l) {
        return l === 'en' ? { title: '🔫 CS2', desc: 'Unknown: Faceit tonight, 20:30.', color: '' } : { title: '🔫 CS2', desc: 'Unknown: Faceit i aften, 20:30.', color: '' };
      },
      'opret-ticket': function (l) {
        return l === 'en'
          ? { title: '🎫 Open ticket', desc: 'Report a player or ask staff for help.', color: 'is-ticket' }
          : { title: '🎫 Opret ticket', desc: 'Rapportér en spiller eller bed staff om hjælp.', color: 'is-ticket' };
      },
    },
    community: {
      velkommen: function (l, name) {
        return l === 'en'
          ? { title: '👋 Welcome to ' + name, desc: 'Read the rules, pick roles, and say hi in general chat.', color: '' }
          : { title: '👋 Velkommen til ' + name, desc: 'Læs reglerne, vælg roller, og sig hej i generel snak.', color: '' };
      },
      regler: function (l) {
        return l === 'en'
          ? { title: '📜 Rules', desc: 'Be kind, no spam, keep NSFW out.', color: '' }
          : { title: '📜 Regler', desc: 'Vær venlig, ingen spam, hold NSFW ude.', color: '' };
      },
      nyheder: function (l, name) {
        return l === 'en'
          ? { title: '📢 News · ' + name, desc: 'Community night this Saturday in Lounge 1.', color: 'is-ok' }
          : { title: '📢 Nyheder · ' + name, desc: 'Fællesskabsaften på lørdag i Lounge 1.', color: 'is-ok' };
      },
      roller: function (l) {
        return l === 'en'
          ? { title: '🎭 Roles', desc: 'Verify, then pick ping roles for news and giveaways.', color: '' }
          : { title: '🎭 Roller', desc: 'Verificér, og vælg ping-roller til nyheder og giveaways.', color: '' };
      },
      snak: function (l) {
        return l === 'en'
          ? { title: '💬 General chat', desc: 'Unknown: Anyone up for a chill voice later?', color: '' }
          : { title: '💬 Generel snak', desc: 'Unknown: Er der nogen der vil i hygge-voice senere?', color: '' };
      },
      'opret-ticket': function (l) {
        return l === 'en'
          ? { title: '🎫 Open ticket', desc: 'Private support with staff. Close and save a transcript when done.', color: 'is-ticket' }
          : { title: '🎫 Åbn ticket', desc: 'Privat support med staff. Luk og gem transcript når I er færdige.', color: 'is-ticket' };
      },
      giveaways: function (l) {
        return l === 'en'
          ? { title: '🎉 Giveaway', desc: 'Nitro drop · Ends Sunday · Click to enter', color: 'is-ok' }
          : { title: '🎉 Giveaway', desc: 'Nitro-drop · Slutter søndag · Klik for at deltage', color: 'is-ok' };
      },
    },
  };

  function $(id) {
    return document.getElementById(id);
  }

  function setText() {
    const t = copy();
    document.querySelectorAll('[data-demo-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-demo-i18n');
      if (t[key]) el.textContent = t[key];
    });
    const botInput = $('demo-bot-name');
    const serverInput = $('demo-server-name');
    if (botInput) botInput.placeholder = t.botNamePh;
    if (serverInput) serverInput.placeholder = t.serverNamePh;
  }

  function renderBotPreview() {
    const t = copy();
    const bot = state.botName.trim() || DEFAULT_BOT;
    const ini = initials(bot);
    const root = $('demo-bot-preview');
    if (!root) return;

    let body = '';
    if (state.feature === 'apply') body = renderApply(t, bot, ini);
    else if (state.feature === 'ticket') body = renderTicket(t, bot, ini);
    else if (state.feature === 'rank') body = renderRank(t, bot, ini);
    else body = renderRoles(t, bot, ini);

    root.innerHTML = '<div class="dc-window dc-window-bot"><div class="dc-chat"><div class="dc-chat-head"># ' +
      (state.feature === 'apply' ? (lang() === 'en' ? 'police-apply' : 'politi-ansøgning')
        : state.feature === 'ticket' ? (lang() === 'en' ? 'open-ticket' : 'opret-ticket')
        : state.feature === 'rank' ? 'rank'
        : (lang() === 'en' ? 'roles' : 'roller')) +
      '</div><div class="dc-chat-scroll">' + body + '</div></div></div>';
  }

  function msgWrap(bot, ini, inner) {
    const t = copy();
    return '<article class="dc-msg"><div class="dc-avatar" data-bot-initials>' + esc(ini) + '</div><div>' +
      '<div class="dc-msg-meta"><span class="dc-bot-name" data-bot-name>' + esc(bot) + '</span>' +
      '<span class="dc-bot-tag">' + t.botTag + '</span><span class="dc-time">' + t.today + '</span></div>' +
      inner + '</div></article>';
  }

  function renderApply(t, bot, ini) {
    const f = state.fields;
    const status = state.appStatus === 'approved' ? t.stOk : state.appStatus === 'denied' ? t.stBad : t.stPending;
    const color = state.appStatus === 'approved' ? 'is-ok' : state.appStatus === 'denied' ? 'is-bad' : 'is-warn';
    const ticket = state.ticketOpen
      ? '<div class="dc-ticket-mini">' + esc(t.ticketOpened) + '</div>'
      : '';
    const embed = '<div class="dc-embed ' + color + '">' +
      '<p class="dc-embed-title">' + esc(t.applyTitle) + ' · ' + esc(bot) + '</p>' +
      '<p class="dc-embed-desc">' + esc(t.applyFrom) + '</p>' +
      '<div class="dc-fields">' +
      field(t.fPlayer, f.playerId, true) +
      field(t.fAge, f.age, true) +
      field(t.fChar, f.charName, true) +
      field(t.fHours, f.hours, true) +
      field(t.fExp, f.experience, true) +
      field(t.fAct, f.activity, true) +
      field(t.fWhy, f.why, true) +
      field(t.fScene, f.scenario, true) +
      field(t.fStatus, status, true, state.appStatus === 'approved' ? 'is-ok-text' : state.appStatus === 'denied' ? 'is-bad-text' : '') +
      '</div>' +
      '<p class="dc-footer" data-bot-name>' + esc(bot) + ' · FiveM Applications</p>' +
      '</div>' +
      '<div class="dc-actions">' +
      '<button type="button" class="dc-btn dc-btn-ok" data-demo-action="approve">' + t.btnApprove + '</button>' +
      '<button type="button" class="dc-btn dc-btn-bad" data-demo-action="deny">' + t.btnDeny + '</button>' +
      '<button type="button" class="dc-btn dc-btn-primary" data-demo-action="open-ticket">' + t.btnTicket + '</button>' +
      '</div>' + ticket +
      '<p class="demo-note">' + esc(t.applyNote) + '</p>';
    return msgWrap(bot, ini, embed);
  }

  function field(name, value, wide, extra) {
    return '<div class="' + (wide ? 'dc-field-wide' : '') + '"><div class="dc-field-name">' + esc(name) +
      '</div><div class="dc-field-value' + (extra ? ' ' + extra : '') + '">' + esc(value) + '</div></div>';
  }

  function formatXp(n) {
    return new Intl.NumberFormat(lang() === 'en' ? 'en-GB' : 'da-DK').format(n);
  }

  function roleLabel(role) {
    return lang() === 'en' ? role.en : role.da;
  }

  function renderTicket(t, bot, ini) {
    const closed = state.ticketClosed;
    const embed = '<div class="dc-embed is-ticket">' +
      '<p class="dc-embed-title">' + esc(t.ticketPanelTitle) + '</p>' +
      '<p class="dc-embed-desc">' + esc(t.ticketPanelDesc) + '</p>' +
      '<p class="dc-footer" data-bot-name>' + esc(bot) + '</p></div>' +
      '<div class="dc-embed ' + (closed ? 'is-bad' : 'is-ticket') + '" style="margin-top:12px">' +
      '<p class="dc-embed-title">' + esc(closed ? t.ticketClosed : t.ticketOpenTitle) + '</p>' +
      '<p class="dc-embed-desc">' + esc(closed ? t.ticketClosedDesc : t.ticketOpenDesc) + '</p>' +
      (state.transcriptSaved ? '<p class="dc-status-line">' + esc(t.transcriptOk) + '</p>' : '') +
      '<p class="dc-footer" data-bot-name>' + esc(bot) + ' · Tickets</p></div>' +
      '<div class="dc-actions">' +
      '<button type="button" class="dc-btn dc-btn-bad" data-demo-action="close-ticket">' + t.btnClose + '</button>' +
      '<button type="button" class="dc-btn dc-btn-ghost" data-demo-action="save-transcript">' + t.btnTranscript + '</button>' +
      '</div>';
    return msgWrap(bot, ini, embed);
  }

  function renderRank(t, bot, ini) {
    const pct = Math.max(0, Math.min(100, Math.round((state.xp / state.xpMax) * 100)));
    const embed = '<div class="dc-embed">' +
      '<p class="dc-embed-title">' + esc(t.rankTitle) + '</p>' +
      '<p class="dc-embed-desc">' + esc(t.rankLevel) + ' ' + state.level + ' · ' + state.xp + ' / ' + state.xpMax + ' XP\n' +
      esc(t.rankVoice) + ': ' + t.voiceTime + '</p>' +
      '<div class="dc-xp"><div class="dc-xp-bar"><div class="dc-xp-fill" style="width:' + pct + '%"></div></div></div>' +
      '<p class="dc-field-name" style="margin-top:10px">' + esc(t.rankTop) + '</p>' +
      '<ul class="dc-leader"><li><span>1. ' + USER + '</span><span>' + formatXp(1240) + ' XP</span></li>' +
      '<li><span>2. ' + USER + '</span><span>' + formatXp(980) + ' XP</span></li>' +
      '<li><span>3. ' + USER + '</span><span>' + formatXp(state.xp) + ' XP</span></li></ul>' +
      '<p class="dc-footer" data-bot-name>' + esc(bot) + ' · Rank</p></div>' +
      '<div class="dc-actions"><button type="button" class="dc-btn dc-btn-primary" data-demo-action="add-xp">' + t.btnXp + '</button></div>';
    return msgWrap(bot, ini, embed);
  }

  function renderRoles(t, bot, ini) {
    const active = [];
    if (state.roles.verified) active.push(t.roleVerify);
    if (state.roles.gaming) active.push(t.roleGaming);
    if (state.roles.news) active.push(t.roleNews);
    if (state.roles.giveaway) active.push(t.roleGive);
    const embed = '<div class="dc-embed">' +
      '<p class="dc-embed-title">' + esc(t.rolesTitle) + '</p>' +
      '<p class="dc-embed-desc">' + esc(t.rolesDesc) + '</p>' +
      '<p class="dc-field-name">' + esc(t.rolesActive) + '</p>' +
      '<p class="dc-field-value">' + esc(active.length ? USER + ' · ' + active.join(' · ') : t.rolesNone) + '</p>' +
      '<p class="dc-footer" data-bot-name>' + esc(bot) + '</p></div>' +
      '<div class="dc-actions">' +
      roleBtn('verified', t.roleVerify) +
      roleBtn('gaming', t.roleGaming) +
      roleBtn('news', t.roleNews) +
      roleBtn('giveaway', t.roleGive) +
      '</div>';
    return msgWrap(bot, ini, embed);
  }

  function roleBtn(key, label) {
    return '<button type="button" class="dc-btn dc-role-btn' + (state.roles[key] ? ' is-on' : '') +
      '" data-demo-action="toggle-role" data-role="' + key + '">' + label + '</button>';
  }

  function renderServerPreview() {
    const t = copy();
    const preset = PRESETS[state.preset];
    const server = state.serverName.trim() || DEFAULT_SERVER;
    const found = findChannel(state.preset, state.channelId);
    if (found.channel.id !== state.channelId) state.channelId = found.channel.id;
    const content = channelContent(state.preset, found.channel, found.category, server);
    const root = $('demo-server-preview');
    if (!root) return;
    const prevChannels = root.querySelector('.dc-channel-scroll');
    const prevMembers = root.querySelector('.dc-member-scroll');
    if (prevChannels) state.channelScroll = prevChannels.scrollTop;
    if (prevMembers) state.memberScroll = prevMembers.scrollTop;

    let channelsHtml = '';
    preset.categories.forEach(function (cat) {
      channelsHtml += '<div class="dc-cat">' + esc(lang() === 'en' ? cat.en : cat.da) + '</div>';
      cat.channels.forEach(function (channel) {
        channelsHtml += '<button type="button" class="dc-channel' + (channel.id === state.channelId ? ' is-active' : '') +
          '" data-channel="' + channel.id + '"><span class="dc-channel-name">' + esc(channelLabel(channel)) + '</span>' +
          (channel.badge ? '<span class="dc-badge">' + channel.badge + '</span>' : '') + '</button>';
      });
    });

    let membersHtml = '';
    preset.roles.forEach(function (role) {
      membersHtml += '<div class="dc-role-group" style="color:' + role.color + '">' + esc(roleLabel(role)) + ' — ' + role.members + '</div>';
      for (let i = 0; i < role.members; i += 1) {
        membersHtml += '<div class="dc-member"><span class="dc-avatar" style="background:' + role.color + '">U</span><span style="color:' + role.color + '">' + USER + '</span></div>';
      }
    });

    root.innerHTML =
      '<div class="demo-mobile-toggles">' +
      '<button type="button" class="demo-side-toggle" data-demo-action="toggle-channels">' + t.channelsToggle + '</button>' +
      '<button type="button" class="demo-side-toggle" data-demo-action="toggle-members">' + t.membersToggle + '</button>' +
      '</div>' +
      '<div class="dc-window' + (state.channelsOpen ? ' channels-open' : '') + (state.membersOpen ? ' members-open' : '') + '">' +
      '<aside class="dc-rail" aria-hidden="true">' +
      '<div class="dc-rail-icon dc-rail-home"><img src="assets/logo-mark.png" width="40" height="40" alt=""></div>' +
      '<div class="dc-rail-icon is-active" data-server-initials>' + esc(initials(server)) + '</div>' +
      '<div class="dc-rail-icon">RP</div></aside>' +
      '<aside class="dc-channels"><div class="dc-server-head" data-server-name>' + esc(server) + '</div>' +
      '<div class="dc-channel-scroll">' + channelsHtml + '</div></aside>' +
      '<section class="dc-chat"><div class="dc-chat-head">' + esc(channelLabel(found.channel)) + '</div>' +
      '<div class="dc-chat-scroll"><article class="dc-msg"><div class="dc-avatar">' + esc(initials(server)) + '</div><div>' +
      '<div class="dc-msg-meta"><span class="dc-bot-name" data-server-name>' + esc(server) + '</span>' +
      '<span class="dc-bot-tag">BOT</span><span class="dc-time">' + t.today + '</span></div>' +
      '<div class="dc-embed ' + (content.color || '') + '"><p class="dc-embed-title">' + esc(content.title) + '</p>' +
      '<p class="dc-embed-desc">' + esc(content.desc) + '</p>' +
      '<p class="dc-footer" data-server-name>' + esc(server) + '</p></div></div></article></div></section>' +
      '<aside class="dc-members"><div class="dc-members-head">' + esc(t.membersHead) + '</div>' +
      '<div class="dc-member-scroll">' + membersHtml + '</div></aside></div>' +
      '<p class="dc-stat-strip">' + esc(t[preset.stats]) + '</p>';

    const nextChannels = root.querySelector('.dc-channel-scroll');
    const nextMembers = root.querySelector('.dc-member-scroll');
    if (nextChannels) nextChannels.scrollTop = state.channelScroll;
    if (nextMembers) nextMembers.scrollTop = state.memberScroll;
  }

  function syncTryFields() {
    const map = {
      'demo-f-player': 'playerId',
      'demo-f-age': 'age',
      'demo-f-char': 'charName',
      'demo-f-hours': 'hours',
      'demo-f-exp': 'experience',
      'demo-f-act': 'activity',
      'demo-f-why': 'why',
      'demo-f-scene': 'scenario',
    };
    Object.keys(map).forEach(function (id) {
      const el = $(id);
      if (el) el.value = state.fields[map[id]];
    });
    const tryBox = $('demo-try');
    if (tryBox) tryBox.open = state.tryOpen;
  }

  function renderLiveDemo() {
    if (!state.fieldsTouched) state.fields = defaultFields(lang());
    setText();
    const botPanel = $('demo-panel-bot');
    const serverPanel = $('demo-panel-server');
    if (botPanel) botPanel.hidden = state.tab !== 'bot';
    if (serverPanel) serverPanel.hidden = state.tab !== 'server';
    document.querySelectorAll('[data-demo-tab]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-demo-tab') === state.tab);
    });
    document.querySelectorAll('[data-demo-feature]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-demo-feature') === state.feature);
    });
    document.querySelectorAll('[data-demo-preset]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-demo-preset') === state.preset);
    });
    const botInput = $('demo-bot-name');
    const serverInput = $('demo-server-name');
    if (botInput && botInput.value !== state.botName) botInput.value = state.botName;
    if (serverInput && serverInput.value !== state.serverName) serverInput.value = state.serverName;
    syncTryFields();
    renderBotPreview();
    renderServerPreview();
  }

  function resetDemo() {
    state.appStatus = 'pending';
    state.ticketOpen = false;
    state.ticketClosed = false;
    state.transcriptSaved = false;
    state.xp = 340;
    state.level = 7;
    state.roles = { verified: false, gaming: false, news: false, giveaway: false };
    state.fieldsTouched = false;
    state.fields = defaultFields(lang());
    renderLiveDemo();
  }

  function setupLiveDemo() {
    const root = $('live-demo');
    if (!root) return;

    root.addEventListener('click', function (event) {
      const tab = event.target.closest('[data-demo-tab]');
      if (tab) {
        state.tab = tab.getAttribute('data-demo-tab');
        renderLiveDemo();
        return;
      }
      const feature = event.target.closest('[data-demo-feature]');
      if (feature) {
        state.feature = feature.getAttribute('data-demo-feature');
        renderLiveDemo();
        return;
      }
      const preset = event.target.closest('[data-demo-preset]');
      if (preset) {
        state.preset = preset.getAttribute('data-demo-preset');
        state.channelId = 'velkommen';
        state.channelScroll = 0;
        state.memberScroll = 0;
        renderLiveDemo();
        return;
      }
      const channel = event.target.closest('[data-channel]');
      if (channel) {
        state.channelId = channel.getAttribute('data-channel');
        state.channelsOpen = false;
        renderLiveDemo();
        return;
      }
      const actionBtn = event.target.closest('[data-demo-action]');
      if (!actionBtn) return;
      const action = actionBtn.getAttribute('data-demo-action');
      if (action === 'approve') state.appStatus = 'approved';
      if (action === 'deny') state.appStatus = 'denied';
      if (action === 'open-ticket') state.ticketOpen = true;
      if (action === 'close-ticket') state.ticketClosed = true;
      if (action === 'save-transcript') state.transcriptSaved = true;
      if (action === 'add-xp') {
        state.xp += 25;
        if (state.xp >= state.xpMax) {
          state.xp -= state.xpMax;
          state.level += 1;
        }
      }
      if (action === 'toggle-role') {
        const role = actionBtn.getAttribute('data-role');
        state.roles[role] = !state.roles[role];
      }
      if (action === 'reset') resetDemo();
      if (action === 'toggle-channels') {
        state.channelsOpen = !state.channelsOpen;
        if (state.channelsOpen) state.membersOpen = false;
      }
      if (action === 'toggle-members') {
        state.membersOpen = !state.membersOpen;
        if (state.membersOpen) state.channelsOpen = false;
      }
      renderLiveDemo();
    });

    const botInput = $('demo-bot-name');
    const serverInput = $('demo-server-name');
    if (botInput) {
      botInput.addEventListener('input', function () {
        state.botName = botInput.value.slice(0, 40);
        renderBotPreview();
      });
    }
    if (serverInput) {
      serverInput.addEventListener('input', function () {
        state.serverName = serverInput.value.slice(0, 40);
        renderServerPreview();
      });
    }

    const tryBox = $('demo-try');
    if (tryBox) {
      tryBox.addEventListener('toggle', function () {
        state.tryOpen = tryBox.open;
      });
    }

    root.addEventListener('input', function (event) {
      const id = event.target.id;
      const map = {
        'demo-f-player': 'playerId',
        'demo-f-age': 'age',
        'demo-f-char': 'charName',
        'demo-f-hours': 'hours',
        'demo-f-exp': 'experience',
        'demo-f-act': 'activity',
        'demo-f-why': 'why',
        'demo-f-scene': 'scenario',
      };
      if (!map[id]) return;
      state.fieldsTouched = true;
      state.fields[map[id]] = event.target.value;
      if (id === 'demo-f-char') {
        state.fields.charName = USER;
        event.target.value = USER;
      }
      renderBotPreview();
    });

    window.renderLiveDemo = renderLiveDemo;
    renderLiveDemo();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupLiveDemo);
  } else {
    setupLiveDemo();
  }
})();
