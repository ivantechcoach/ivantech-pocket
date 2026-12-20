/**
 * Typed translations for IvanTechPocket (es / ca / en).
 *
 * Spanish is the source of truth: `TranslationKey` is derived from it, and
 * Catalan/English are typed as `Record<TranslationKey, string>`, so a missing
 * or misspelled key is a compile error. A unit test also verifies parity at
 * runtime (see __tests__/i18n.test.ts).
 *
 * Deliberately no i18next dependency in Phase 1: a typed dictionary plus
 * React context covers the skeleton with zero extra weight. Revisit if
 * pluralisation / ICU formatting is ever needed.
 */

export const es = {
  'app.name': 'IvanTechPocket',
  'app.byline': 'by Ivan Tech Coach',
  'app.tagline': 'Tu técnico de bolsillo por voz',
  'app.phase': 'Fase 4 · Agente de triaje por voz',

  'tab.home': 'Inicio',
  'tab.triage': 'Triaje',
  'tab.guides': 'Guías',
  'tab.demo': 'Demo',
  'tab.settings': 'Ajustes',

  'home.intro':
    'Soporte técnico N1–N2 y automatización con IA para particulares y pymes de Tarragona, en español, catalán e inglés.',
  'home.card.triage.title': 'Triaje por voz',
  'home.card.triage.body':
    'Describe tu problema hablando y recibe una guía paso a paso con resumen de ticket.',
  'home.card.guides.title': 'Guías en audio',
  'home.card.guides.body':
    'Wifi, impresora, phishing y copias de seguridad, narradas y disponibles sin conexión.',
  'home.card.demo.title': 'Demo para pymes',
  'home.card.demo.body':
    'ReforCAT DEMO: así captura una empresa de reformas solicitudes de presupuesto por voz.',
  'home.card.settings.title': 'Ajustes e idioma',
  'home.card.settings.body': 'Cambia el idioma de la app entre español, catalán e inglés.',
  'home.open': 'Abrir',

  'triage.title': 'Triaje por voz',
  'triage.body':
    'Habla en directo con el agente de triaje, deja una nota de voz o escribe tu problema: todo termina en un ticket estructurado.',
  'triage.status':
    'Estado honesto: nota de voz a ticket funcionando con backend real; el agente en vivo (Fase 4) necesita development build y agente configurado.',
  'triage.next':
    'Siguiente: ReforCAT DEMO en vivo con PIN de administrador (Fase 5).',

  'guides.title': 'Guías en audio',
  'guides.body':
    'Guías cortas pregeneradas con la voz clonada de Jaime: escucharlas no consume créditos y funcionan sin conexión. Toca una guía para leerla o escucharla.',
  'guides.status':
    'Estado honesto: los textos están listos en los tres idiomas; el audio se genera cuando Jaime valide el tono de su voz clonada.',
  'guides.audioPending':
    'Audio no disponible en esta versión. Puedes leer la guía completa aquí abajo.',
  'guides.play': 'Escuchar guía',
  'guides.pause': 'Pausar',
  'guides.replay': 'Escuchar de nuevo',
  'guides.offlineNote': 'Audio guardado en el dispositivo: funciona sin conexión.',
  'guides.duration': 'Duración aprox.',
  'guides.seconds': 'segundos',
  'guides.scriptTitle': 'Texto de la guía',
  'guides.back': 'Volver a las guías',
  'guides.open': 'Abrir guía',

  'demo.title': 'ReforCAT DEMO',
  'demo.notice':
    'DEMOSTRACIÓN: ReforCAT es una empresa ficticia de ejemplo. No se envía ninguna solicitud real y este recorrido público no usa el agente en vivo (coste cero).',
  'demo.intro':
    'Recorrido guiado: un cliente pide presupuesto hablando y la app lo convierte en una solicitud estructurada lista para la empresa.',
  'demo.conversation.title': 'Conversación de ejemplo',
  'demo.conversation.client':
    'Cliente: «Hola, quiero reformar el baño de casa, unos 6 metros, en El Vendrell. No hay prisa, pero me gustaría una visita la semana que viene».',
  'demo.conversation.agent':
    'Asistente: «Perfecto. ¿El baño necesita cambio de bañera por ducha? ¿Y a qué hora le viene bien la visita?»',
  'demo.conversation.client2':
    'Cliente: «Sí, ducha nueva. Por las mañanas, a partir de las 10».',
  'demo.summary.title': 'Solicitud de presupuesto generada',
  'demo.admin.title': 'Modo administrador',
  'demo.admin.body':
    'La demo en vivo con agente real solo la activa Jaime con su PIN, para enseñarla en persona sin gasto descontrolado. Llega en la Fase 5.',
  'demo.admin.pinLabel': 'PIN de administrador',
  'demo.admin.pinPlaceholder': '····',
  'demo.admin.button': 'Activar demo en vivo (Fase 5)',

  'quote.type': 'Tipo de reforma',
  'quote.size': 'Superficie aprox.',
  'quote.area': 'Zona',
  'quote.urgency': 'Urgencia',
  'quote.visit': 'Visita preferida',
  'quote.notes': 'Notas',

  'note.title': 'Nota de voz a ticket',
  'note.body': 'Graba tu problema en hasta 60 segundos, o escríbelo. Lo convertimos en un ticket estructurado guardado en tu dispositivo.',
  'note.demoNotice': 'MODO DEMO: sin backend conectado, la transcripción es un ejemplo editable y la clasificación es local. No se gasta ningún crédito.',
  'note.record': 'Grabar nota de voz',
  'note.stop': 'Detener grabación',
  'note.recording': 'Grabando…',
  'note.limit': 'Límite: 60 segundos',
  'note.play': 'Escuchar nota',
  'note.pause': 'Pausar nota',
  'note.delete': 'Borrar nota',
  'note.transcribe': 'Transcribir y crear ticket',
  'note.working': 'Transcribiendo y clasificando…',
  'note.permission': 'Sin permiso de micrófono no puedo grabar. Puedes escribir el problema abajo.',
  'note.error': 'Algo falló. Inténtalo de nuevo o escribe el problema abajo.',
  'note.writeLabel': 'O escribe tu problema',
  'note.writePlaceholder': 'Ej.: el wifi de la tienda se corta cada rato…',
  'note.createFromText': 'Crear ticket desde el texto',
  'note.transcriptLabel': 'Transcripción (editable)',
  'note.saveTicket': 'Guardar ticket',
  'note.saved': 'Ticket guardado en este dispositivo.',
  'ticket.listTitle': 'Mis tickets',
  'ticket.empty': 'Todavía no hay tickets guardados.',
  'ticket.category': 'Categoría',
  'ticket.urgency': 'Urgencia',
  'ticket.summary': 'Resumen',
  'ticket.detail': 'Detalle',
  'ticket.demo': 'DEMO: generado sin backend real.',
  'ticket.sendEmail': 'Enviar por correo a Jaime',
  'ticket.share': 'Compartir (WhatsApp u otra app)',
  'ticket.shareNote': 'WhatsApp: elige el contacto en el menú de compartir; la app no guarda ningún número.',
  'ticket.delete': 'Borrar ticket',
  'ticket.title': 'Ticket IvanTechPocket',
  'cat.wifi': 'Wifi / red',
  'cat.printer': 'Impresora',
  'cat.phishing': 'Phishing / seguridad',
  'cat.backup': 'Copias de seguridad',
  'cat.other': 'Otro',
  'urg.low': 'Baja',
  'urg.medium': 'Media',
  'urg.high': 'Alta',

  'agent.title': 'Agente de triaje en directo',
  'agent.body': 'Conversación por voz con la voz de Jaime siguiendo su runbook N1–N2. Al terminar se genera tu ticket automáticamente.',
  'agent.start': 'Hablar con el agente',
  'agent.end': 'Terminar conversación',
  'agent.idle': 'Listo para hablar',
  'agent.connecting': 'Conectando…',
  'agent.listening': 'Te escucho',
  'agent.speaking': 'El agente está hablando',
  'agent.finishing': 'Generando tu ticket…',
  'agent.done': 'Conversación terminada',
  'agent.notConfigured': 'Agente no configurado todavía: falta crear el agente y conectar el backend. La nota de voz sigue funcionando.',
  'agent.needsDevBuild': 'El agente en vivo necesita una development build (no funciona en Expo Go por el audio WebRTC nativo). La nota de voz y las guías sí funcionan aquí.',
  'agent.error': 'La conversación falló. Inténtalo de nuevo o deja una nota de voz.',
  'agent.limitNote': 'Sesión máxima: 3 minutos, con cuenta atrás visible y corte automático.',
  'agent.ticketSaved': 'Ticket generado desde la conversación y guardado en este dispositivo.',

  'settings.title': 'Ajustes',
  'settings.language': 'Idioma',
  'settings.language.body': 'El cambio se aplica al instante en toda la app.',
  'settings.about.title': 'Acerca de',
  'settings.about.body':
    'IvanTechPocket by Ivan Tech Coach. Contacto: contact@ivantechcoach.com · ivantechcoach.com',
  'settings.privacy.title': 'Privacidad y costes',
  'settings.privacy.body':
    'Ninguna clave de API viaja en la app. Las sesiones de voz futuras tendrán topes visibles para no gastar créditos sin control.',
} as const;

export type TranslationKey = keyof typeof es;
export type Language = 'es' | 'ca' | 'en';

export const ca: Record<TranslationKey, string> = {
  'app.name': 'IvanTechPocket',
  'app.byline': 'by Ivan Tech Coach',
  'app.tagline': 'El teu tècnic de butxaca per veu',
  'app.phase': 'Fase 4 · Agent de triatge per veu',

  'tab.home': 'Inici',
  'tab.triage': 'Triatge',
  'tab.guides': 'Guies',
  'tab.demo': 'Demo',
  'tab.settings': 'Ajustos',

  'home.intro':
    'Suport tècnic N1–N2 i automatització amb IA per a particulars i pimes de Tarragona, en espanyol, català i anglès.',
  'home.card.triage.title': 'Triatge per veu',
  'home.card.triage.body':
    'Descriu el teu problema parlant i rep una guia pas a pas amb el resum del tiquet.',
  'home.card.guides.title': 'Guies en àudio',
  'home.card.guides.body':
    'Wifi, impressora, phishing i còpies de seguretat, narrades i disponibles sense connexió.',
  'home.card.demo.title': 'Demo per a pimes',
  'home.card.demo.body':
    'ReforCAT DEMO: així captura una empresa de reformes sol·licituds de pressupost per veu.',
  'home.card.settings.title': 'Ajustos i idioma',
  'home.card.settings.body': "Canvia l'idioma de l'app entre espanyol, català i anglès.",
  'home.open': 'Obrir',

  'triage.title': 'Triatge per veu',
  'triage.body':
    "Parla en directe amb l'agent de triatge, deixa una nota de veu o escriu el teu problema: tot acaba en un tiquet estructurat.",
  'triage.status':
    "Estat honest: nota de veu a tiquet funcionant amb backend real; l'agent en directe (Fase 4) necessita development build i agent configurat.",
  'triage.next':
    'Següent: ReforCAT DEMO en directe amb PIN d\'administrador (Fase 5).',

  'guides.title': 'Guies en àudio',
  'guides.body':
    "Guies curtes pregenerades amb la veu clonada d'en Jaime: escoltar-les no consumeix crèdits i funcionen sense connexió. Toca una guia per llegir-la o escoltar-la.",
  'guides.status':
    "Estat honest: els textos estan a punt en els tres idiomes; l'àudio es genera quan en Jaime validi el to de la seva veu clonada.",
  'guides.audioPending':
    "Àudio no disponible en aquesta versió. Pots llegir la guia completa aquí sota.",
  'guides.play': 'Escoltar la guia',
  'guides.pause': 'Pausar',
  'guides.replay': 'Escoltar de nou',
  'guides.offlineNote': "Àudio desat al dispositiu: funciona sense connexió.",
  'guides.duration': 'Durada aprox.',
  'guides.seconds': 'segons',
  'guides.scriptTitle': 'Text de la guia',
  'guides.back': 'Tornar a les guies',
  'guides.open': 'Obrir la guia',

  'demo.title': 'ReforCAT DEMO',
  'demo.notice':
    "DEMOSTRACIÓ: ReforCAT és una empresa fictícia d'exemple. No s'envia cap sol·licitud real i aquest recorregut públic no fa servir l'agent en directe (cost zero).",
  'demo.intro':
    "Recorregut guiat: un client demana pressupost parlant i l'app ho converteix en una sol·licitud estructurada a punt per a l'empresa.",
  'demo.conversation.title': "Conversa d'exemple",
  'demo.conversation.client':
    'Client: «Hola, vull reformar el bany de casa, uns 6 metres, al Vendrell. No hi ha pressa, però m\'agradaria una visita la setmana que ve».',
  'demo.conversation.agent':
    'Assistent: «Perfecte. El bany necessita canvi de banyera per dutxa? I a quina hora li va bé la visita?»',
  'demo.conversation.client2':
    'Client: «Sí, dutxa nova. Als matins, a partir de les 10».',
  'demo.summary.title': 'Sol·licitud de pressupost generada',
  'demo.admin.title': 'Mode administrador',
  'demo.admin.body':
    "La demo en directe amb agent real només l'activa en Jaime amb el seu PIN, per ensenyar-la en persona sense despesa descontrolada. Arriba a la Fase 5.",
  'demo.admin.pinLabel': "PIN d'administrador",
  'demo.admin.pinPlaceholder': '····',
  'demo.admin.button': 'Activar demo en directe (Fase 5)',

  'quote.type': 'Tipus de reforma',
  'quote.size': 'Superfície aprox.',
  'quote.area': 'Zona',
  'quote.urgency': 'Urgència',
  'quote.visit': 'Visita preferida',
  'quote.notes': 'Notes',

  'note.title': 'Nota de veu a tiquet',
  'note.body': 'Grava el teu problema en fins a 60 segons, o escriu-lo. El convertim en un tiquet estructurat desat al teu dispositiu.',
  'note.demoNotice': 'MODE DEMO: sense backend connectat, la transcripció és un exemple editable i la classificació és local. No es gasta cap crèdit.',
  'note.record': 'Gravar nota de veu',
  'note.stop': 'Aturar la gravació',
  'note.recording': 'Gravant…',
  'note.limit': 'Límit: 60 segons',
  'note.play': 'Escoltar la nota',
  'note.pause': 'Pausar la nota',
  'note.delete': 'Esborrar la nota',
  'note.transcribe': 'Transcriure i crear el tiquet',
  'note.working': 'Transcrivint i classificant…',
  'note.permission': 'Sense permís de micròfon no puc gravar. Pots escriure el problema a sota.',
  'note.error': 'Alguna cosa ha fallat. Torna-ho a provar o escriu el problema a sota.',
  'note.writeLabel': 'O escriu el teu problema',
  'note.writePlaceholder': 'Ex.: el wifi de la botiga es talla cada estona…',
  'note.createFromText': 'Crear tiquet des del text',
  'note.transcriptLabel': 'Transcripció (editable)',
  'note.saveTicket': 'Desar el tiquet',
  'note.saved': 'Tiquet desat en aquest dispositiu.',
  'ticket.listTitle': 'Els meus tiquets',
  'ticket.empty': 'Encara no hi ha tiquets desats.',
  'ticket.category': 'Categoria',
  'ticket.urgency': 'Urgència',
  'ticket.summary': 'Resum',
  'ticket.detail': 'Detall',
  'ticket.demo': 'DEMO: generat sense backend real.',
  'ticket.sendEmail': 'Enviar per correu a en Jaime',
  'ticket.share': 'Compartir (WhatsApp o una altra app)',
  'ticket.shareNote': "WhatsApp: tria el contacte al menú de compartir; l'app no desa cap número.",
  'ticket.delete': 'Esborrar el tiquet',
  'ticket.title': 'Tiquet IvanTechPocket',
  'cat.wifi': 'Wifi / xarxa',
  'cat.printer': 'Impressora',
  'cat.phishing': 'Phishing / seguretat',
  'cat.backup': 'Còpies de seguretat',
  'cat.other': 'Altre',
  'urg.low': 'Baixa',
  'urg.medium': 'Mitjana',
  'urg.high': 'Alta',

  'agent.title': 'Agent de triatge en directe',
  'agent.body': "Conversa per veu amb la veu d'en Jaime seguint el seu runbook N1–N2. En acabar es genera el teu tiquet automàticament.",
  'agent.start': "Parlar amb l'agent",
  'agent.end': 'Acabar la conversa',
  'agent.idle': 'A punt per parlar',
  'agent.connecting': 'Connectant…',
  'agent.listening': "T'escolto",
  'agent.speaking': "L'agent està parlant",
  'agent.finishing': 'Generant el teu tiquet…',
  'agent.done': 'Conversa acabada',
  'agent.notConfigured': "Agent no configurat encara: falta crear l'agent i connectar el backend. La nota de veu continua funcionant.",
  'agent.needsDevBuild': "L'agent en directe necessita una development build (no funciona a Expo Go per l'àudio WebRTC natiu). La nota de veu i les guies sí que funcionen aquí.",
  'agent.error': 'La conversa ha fallat. Torna-ho a provar o deixa una nota de veu.',
  'agent.limitNote': 'Sessió màxima: 3 minuts, amb compte enrere visible i tall automàtic.',
  'agent.ticketSaved': 'Tiquet generat des de la conversa i desat en aquest dispositiu.',

  'settings.title': 'Ajustos',
  'settings.language': 'Idioma',
  'settings.language.body': "El canvi s'aplica a l'instant a tota l'app.",
  'settings.about.title': 'Quant a',
  'settings.about.body':
    'IvanTechPocket by Ivan Tech Coach. Contacte: contact@ivantechcoach.com · ivantechcoach.com',
  'settings.privacy.title': 'Privadesa i costos',
  'settings.privacy.body':
    "Cap clau d'API viatja a l'app. Les sessions de veu futures tindran límits visibles per no gastar crèdits sense control.",
};

export const en: Record<TranslationKey, string> = {
  'app.name': 'IvanTechPocket',
  'app.byline': 'by Ivan Tech Coach',
  'app.tagline': 'Your pocket technician, by voice',
  'app.phase': 'Phase 4 · Voice triage agent',

  'tab.home': 'Home',
  'tab.triage': 'Triage',
  'tab.guides': 'Guides',
  'tab.demo': 'Demo',
  'tab.settings': 'Settings',

  'home.intro':
    'Level 1–2 IT support and AI automation for individuals and SMEs in Tarragona, in Spanish, Catalan and English.',
  'home.card.triage.title': 'Voice triage',
  'home.card.triage.body':
    'Describe your problem out loud and get step-by-step guidance with a ticket summary.',
  'home.card.guides.title': 'Audio guides',
  'home.card.guides.body':
    'Wi-Fi, printers, phishing and backups, narrated and available offline.',
  'home.card.demo.title': 'SME demo',
  'home.card.demo.body':
    'ReforCAT DEMO: how a renovation company captures quote requests by voice.',
  'home.card.settings.title': 'Settings & language',
  'home.card.settings.body': 'Switch the app language between Spanish, Catalan and English.',
  'home.open': 'Open',

  'triage.title': 'Voice triage',
  'triage.body':
    'Talk live with the triage agent, leave a voice note or type your problem: everything ends as a structured ticket.',
  'triage.status':
    'Honest status: voice-note-to-ticket works with the real backend; the live agent (Phase 4) needs a development build and a configured agent.',
  'triage.next':
    'Next: live ReforCAT DEMO with admin PIN (Phase 5).',

  'guides.title': 'Audio guides',
  'guides.body':
    "Short pre-generated guides in Jaime's cloned voice: listening spends no credits and they work offline. Tap a guide to read or listen to it.",
  'guides.status':
    'Honest status: the texts are ready in all three languages; the audio is generated once Jaime validates his cloned voice tone.',
  'guides.audioPending':
    'Audio not available in this build. You can read the full guide below.',
  'guides.play': 'Listen to guide',
  'guides.pause': 'Pause',
  'guides.replay': 'Listen again',
  'guides.offlineNote': 'Audio stored on the device: it works offline.',
  'guides.duration': 'Approx. length',
  'guides.seconds': 'seconds',
  'guides.scriptTitle': 'Guide text',
  'guides.back': 'Back to guides',
  'guides.open': 'Open guide',

  'demo.title': 'ReforCAT DEMO',
  'demo.notice':
    'DEMONSTRATION: ReforCAT is a fictional example business. No real request is sent and this public tour does not use the live agent (zero cost).',
  'demo.intro':
    'Guided tour: a customer asks for a quote by speaking and the app turns it into a structured request ready for the business.',
  'demo.conversation.title': 'Sample conversation',
  'demo.conversation.client':
    'Customer: “Hi, I want to renovate my bathroom at home, about 6 square metres, in El Vendrell. No rush, but I would like a visit next week.”',
  'demo.conversation.agent':
    'Assistant: “Perfect. Does the bathroom need the tub replaced with a shower? And what time suits you for the visit?”',
  'demo.conversation.client2':
    'Customer: “Yes, a new shower. Mornings, from 10 onwards.”',
  'demo.summary.title': 'Generated quote request',
  'demo.admin.title': 'Admin mode',
  'demo.admin.body':
    'The live demo with a real agent is only activated by Jaime with his PIN, to show it in person without uncontrolled spend. It arrives in Phase 5.',
  'demo.admin.pinLabel': 'Admin PIN',
  'demo.admin.pinPlaceholder': '····',
  'demo.admin.button': 'Enable live demo (Phase 5)',

  'quote.type': 'Renovation type',
  'quote.size': 'Approx. size',
  'quote.area': 'Area',
  'quote.urgency': 'Urgency',
  'quote.visit': 'Preferred visit',
  'quote.notes': 'Notes',

  'note.title': 'Voice note to ticket',
  'note.body': 'Record your problem in up to 60 seconds, or type it. We turn it into a structured ticket stored on your device.',
  'note.demoNotice': 'DEMO MODE: with no backend connected, the transcript is an editable sample and classification is local. No credits are spent.',
  'note.record': 'Record voice note',
  'note.stop': 'Stop recording',
  'note.recording': 'Recording…',
  'note.limit': 'Limit: 60 seconds',
  'note.play': 'Play note',
  'note.pause': 'Pause note',
  'note.delete': 'Delete note',
  'note.transcribe': 'Transcribe and create ticket',
  'note.working': 'Transcribing and classifying…',
  'note.permission': 'Without microphone permission I cannot record. You can type the problem below.',
  'note.error': 'Something failed. Try again or type the problem below.',
  'note.writeLabel': 'Or type your problem',
  'note.writePlaceholder': 'E.g. the shop Wi-Fi keeps dropping…',
  'note.createFromText': 'Create ticket from text',
  'note.transcriptLabel': 'Transcript (editable)',
  'note.saveTicket': 'Save ticket',
  'note.saved': 'Ticket saved on this device.',
  'ticket.listTitle': 'My tickets',
  'ticket.empty': 'No saved tickets yet.',
  'ticket.category': 'Category',
  'ticket.urgency': 'Urgency',
  'ticket.summary': 'Summary',
  'ticket.detail': 'Detail',
  'ticket.demo': 'DEMO: generated without a real backend.',
  'ticket.sendEmail': 'Email it to Jaime',
  'ticket.share': 'Share (WhatsApp or another app)',
  'ticket.shareNote': 'WhatsApp: pick the contact in the share menu; the app stores no phone number.',
  'ticket.delete': 'Delete ticket',
  'ticket.title': 'IvanTechPocket ticket',
  'cat.wifi': 'Wi-Fi / network',
  'cat.printer': 'Printer',
  'cat.phishing': 'Phishing / security',
  'cat.backup': 'Backups',
  'cat.other': 'Other',
  'urg.low': 'Low',
  'urg.medium': 'Medium',
  'urg.high': 'High',

  'agent.title': 'Live triage agent',
  'agent.body': "Voice conversation in Jaime's voice following his N1–N2 runbook. Your ticket is generated automatically when it ends.",
  'agent.start': 'Talk to the agent',
  'agent.end': 'End conversation',
  'agent.idle': 'Ready to talk',
  'agent.connecting': 'Connecting…',
  'agent.listening': 'Listening to you',
  'agent.speaking': 'The agent is speaking',
  'agent.finishing': 'Generating your ticket…',
  'agent.done': 'Conversation ended',
  'agent.notConfigured': 'Agent not configured yet: the agent still needs creating and the backend connecting. Voice notes keep working.',
  'agent.needsDevBuild': 'The live agent needs a development build (it cannot run in Expo Go due to native WebRTC audio). Voice notes and guides do work here.',
  'agent.error': 'The conversation failed. Try again or leave a voice note.',
  'agent.limitNote': 'Maximum session: 3 minutes, with a visible countdown and automatic cut-off.',
  'agent.ticketSaved': 'Ticket generated from the conversation and saved on this device.',

  'settings.title': 'Settings',
  'settings.language': 'Language',
  'settings.language.body': 'The change applies instantly across the whole app.',
  'settings.about.title': 'About',
  'settings.about.body':
    'IvanTechPocket by Ivan Tech Coach. Contact: contact@ivantechcoach.com · ivantechcoach.com',
  'settings.privacy.title': 'Privacy & costs',
  'settings.privacy.body':
    'No API key ever ships in the app. Future voice sessions will have visible caps so credits are never spent uncontrolled.',
};

export const translations: Record<Language, Record<TranslationKey, string>> = {
  es,
  ca,
  en,
};

export const languageNames: Record<Language, string> = {
  es: 'Español',
  ca: 'Català',
  en: 'English',
};

export function translate(language: Language, key: TranslationKey): string {
  return translations[language][key] ?? translations.es[key] ?? key;
}
