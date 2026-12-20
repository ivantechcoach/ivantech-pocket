/**
 * Audio guide content — single source of truth for Phase 2.
 *
 * Each guide carries, per language (es/ca/en), a title, a short
 * description and the full narration script (~60–90 seconds spoken).
 * The scripts here are exactly what gets sent to ElevenLabs TTS; the
 * generated MP3s are then bundled as
 * `assets/audio/<guide>-<language>.mp3` (see guideAudio.ts) so
 * listening works offline and spends zero credits.
 *
 * Approved energetic style (Jaime, 20 Dec 2026 — modelled on his own
 * AI video with his cloned voice): short punchy sentences, pauses
 * marked by punctuation, a rising-tone question near the start,
 * numbered steps as beats ("Primero. … Segundo. …") and an energetic
 * close. Flat long sentences made the clone sound sleepy; this style
 * is the fix. The brand is written with a pause ("de Ivan. Tech
 * Coach." / "from Ivan. Tech Coach.") so the clone pronounces it
 * cleanly; Catalan keeps "d'Ivan Tech Coach", which Jaime approved
 * as perfect on Eleven v4. Ivan is always written without an accent.
 *
 * Approved ElevenLabs settings for generation (20 Dec 2026):
 * - es/en: Eleven Multilingual v2, speed 1.10, stability 0.30,
 *   similarity 0.75, style exaggeration 0.35, speaker boost on.
 * - ca: Eleven v4, stability 0.30, similarity 0.75 (v4 has no speed,
 *   style or speaker-boost controls); Jaime approved the Catalan
 *   sample as perfect with these settings.
 *
 * Script rules (support N1, safe by design):
 * - No step ever asks for a password, PIN or bank detail.
 * - No destructive step (no factory resets, no deleting data).
 * - Every script ends by escalating to Jaime when the steps do not fix it.
 */

import type { Language } from '../i18n/translations';

export type GuideId = 'wifi' | 'printer' | 'phishing' | 'backup';

export interface GuideContent {
  title: string;
  description: string;
  /** Full narration text. This is the TTS input — keep it speakable. */
  script: string;
}

export interface Guide {
  id: GuideId;
  content: Record<Language, GuideContent>;
}

export const guides: readonly Guide[] = [
  {
    id: 'wifi',
    content: {
      es: {
        title: 'Wifi que no llega o se corta',
        description:
          'Tres comprobaciones seguras para recuperar la conexión sin tocar ajustes delicados.',
        script:
          "Hola, soy Jaime. De Ivan. Tech Coach. ¿Tu wifi va lento? ¿Se corta a cada rato? No te preocupes. Casi siempre tiene arreglo fácil. Vamos paso a paso. Son tres comprobaciones. Primero. Acércate al router. Comprueba si ahí la conexión funciona. ¿Cerca va bien y lejos no? Entonces es cobertura. No es tu equipo. Segundo. Reinicia el router. Desenchúfalo de la corriente. Espera treinta segundos. Vuelve a enchufarlo. Y dale tiempo. Tres o cuatro minutos. Hasta que las luces se estabilicen. Tercero. En tu móvil u ordenador, apaga el wifi. Espera diez segundos. Enciéndelo otra vez. Así se reconecta limpio. Un consejo. Router en alto. Y despejado. Lejos del microondas. Lejos de muebles metálicos. Todo eso debilita la señal. Y mucho ojo. Nunca compartas tu contraseña wifi con desconocidos. ¿Alguien te llama pidiéndotela? Cuelga. Ningún técnico serio te la pedirá por teléfono. ¿Sigue fallando después de esto? No toques más ajustes. Escríbeme a contact arroba ivantechcoach punto com. Y lo revisamos juntos. Hasta dejarlo funcionando.",
      },
      ca: {
        title: 'Wifi que no arriba o es talla',
        description:
          'Tres comprovacions segures per recuperar la connexió sense tocar ajustos delicats.',
        script:
          "Hola, soc en Jaime, d'Ivan Tech Coach. El teu wifi va lent? Es talla a cada estona? No et preocupis. Gairebé sempre té una solució fàcil. Anem pas a pas. Són tres comprovacions. Primer. Apropa't al router. Comprova si allà la connexió funciona. A prop va bé i lluny no? Aleshores és cobertura. No és el teu equip. Segon. Reinicia el router. Desendolla'l del corrent. Espera trenta segons. Torna a endollar-lo. I dona-li temps. Tres o quatre minuts. Fins que els llums s'estabilitzin. Tercer. Al mòbil o a l'ordinador, apaga el wifi. Espera deu segons. Torna a encendre'l. Així es reconnecta net. Un consell. Router en alt. I despejat. Lluny del microones. Lluny de mobles metàl·lics. Tot això debilita el senyal. I molt d'ull. Mai comparteixis la teva contrasenya wifi amb desconeguts. Algú et truca demanant-te-la? Penja. Cap tècnic seriós te la demanarà per telèfon. Continua fallant després d'això? No toquis més ajustos. Escriu-me a contact arroba ivantechcoach punt com. I ho revisem junts. Fins a deixar-ho funcionant.",
      },
      en: {
        title: 'Wi-Fi that drops or does not reach',
        description:
          'Three safe checks to get your connection back without touching delicate settings.',
        script:
          "Hi, I'm Jaime. From Ivan. Tech Coach. Is your Wi-Fi slow? Does it keep dropping? Don't worry. It's usually an easy fix. Let's go step by step. Three simple checks. First. Move close to the router. Check if the connection works there. Good nearby, bad far away? Then it's coverage. Not your device. Second. Restart the router. Unplug it from the power. Wait thirty seconds. Plug it back in. And give it time. Three or four minutes. Until the lights settle down. Third. On your phone or computer, turn Wi-Fi off. Wait ten seconds. Turn it back on. That reconnects it cleanly. One tip. Router up high. And unobstructed. Away from the microwave. Away from metal furniture. All of that weakens the signal. And listen carefully. Never share your Wi-Fi password with strangers. Someone calls asking for it? Hang up. No serious technician will ask for it by phone. Still failing after all this? Stop changing settings. Write to me at contact at ivantechcoach dot com. And we'll look at it together. Until it's working again.",
      },
    },
  },
  {
    id: 'printer',
    content: {
      es: {
        title: 'La impresora no imprime',
        description:
          'Papel, tinta, cola de impresión y reinicio limpio: el orden que resuelve la mayoría de casos.',
        script:
          "Hola, soy Jaime. De Ivan. Tech Coach. ¿La impresora no imprime? No te pelees con ella. Casi siempre es algo simple. Sigue este orden. Son cuatro pasos. Primero. Lo básico. ¿Está encendida? ¿Tiene papel bien colocado? ¿Alguna luz roja parpadeando? Abre la tapa. Mira si hay un papel atascado. ¿Lo hay? Retíralo suave. En la dirección de salida. Nunca a la fuerza. Segundo. Comprueba la red. Tu ordenador y la impresora, en la misma wifi. Es la causa más frecuente. En casa y en la oficina. Tercero. Cancela los trabajos atascados. Vacía la cola de impresión. Y envía una sola página de prueba. Cuarto. Apaga la impresora. Espera treinta segundos. Enciéndela de nuevo. Y reintenta. Un aviso importante. Nada de programas de páginas desconocidas. Prometen arreglarla. Y traen publicidad. O algo peor. ¿Aun así no imprime? Dime el modelo. Y qué luz o mensaje muestra. Escríbeme a contact arroba ivantechcoach punto com. Y seguimos desde ahí. Hasta que imprima.",
      },
      ca: {
        title: 'La impressora no imprimeix',
        description:
          "Paper, tinta, cua d'impressió i reinici net: l'ordre que resol la majoria de casos.",
        script:
          "Hola, soc en Jaime, d'Ivan Tech Coach. La impressora no imprimeix? No t'hi barallis. Gairebé sempre és una cosa simple. Segueix aquest ordre. Són quatre passos. Primer. El bàsic. Està encesa? Té paper ben col·locat? Algun llum vermell parpellejant? Obre la tapa. Mira si hi ha un paper encallat. N'hi ha? Retira'l suau. En la direcció de sortida. Mai a la força. Segon. Comprova la xarxa. L'ordinador i la impressora, a la mateixa wifi. És la causa més freqüent. A casa i a l'oficina. Tercer. Cancel·la els treballs encallats. Buida la cua d'impressió. I envia una sola pàgina de prova. Quart. Apaga la impressora. Espera trenta segons. Torna a encendre-la. I reintenta-ho. Un avís important. Res de programes de pàgines desconegudes. Prometen arreglar-la. I porten publicitat. O alguna cosa pitjor. Tot i així no imprimeix? Digue'm el model. I quin llum o missatge mostra. Escriu-me a contact arroba ivantechcoach punt com. I seguim des d'allà. Fins que imprimeixi.",
      },
      en: {
        title: 'The printer will not print',
        description:
          'Paper, ink, print queue and a clean restart: the order that fixes most cases.',
        script:
          "Hi, I'm Jaime. From Ivan. Tech Coach. Will the printer not print? Don't fight with it. It's usually something simple. Follow this order. Four steps. First. The basics. Is it switched on? Is the paper loaded properly? Any blinking red light? Open the cover. Check for a paper jam. Found one? Pull it out gently. In the direction it feeds. Never by force. Second. Check the network. Your computer and the printer, on the same Wi-Fi. That's the most common cause. At home and in the office. Third. Cancel the stuck jobs. Clear the print queue. And send a single test page. Fourth. Turn the printer off. Wait thirty seconds. Turn it back on. And try again. One important warning. No programs from unknown websites. They promise to fix it. And bring advertising. Or something worse. Still not printing? Tell me the model. And which light or message it shows. Write to me at contact at ivantechcoach dot com. And we'll take it from there. Until it prints.",
      },
    },
  },
  {
    id: 'phishing',
    content: {
      es: {
        title: 'Detectar correos de phishing',
        description:
          'Cómo reconocer el correo falso que roba contraseñas, antes de hacer clic.',
        script:
          "Hola, soy Jaime. De Ivan. Tech Coach. ¿Te llegó un correo raro? ¿De tu banco, supuestamente? Cuidado. Puede ser phishing. El correo falso que roba contraseñas. Aprende tres señales. Primera. Urgencia y miedo. Tu cuenta será bloqueada hoy. Así buscan que actúes sin pensar. Respira. Y no hagas clic. Segunda. El remitente. Mira la dirección completa. No solo el nombre. Una letra cambiada delata el engaño. Tercera. Enlaces y adjuntos inesperados. ¿No esperabas ese mensaje? No hagas clic. No descargues nada. Y ahora, la regla de oro. Tu banco nunca te pedirá la contraseña. Ni códigos. Ni por correo. Ni por mensaje. Ni por llamada. ¿Dudas? Entra tú mismo. Escribe la dirección oficial en el navegador. O llama al número de tu tarjeta. ¿Ya hiciste clic y diste datos? Actúa rápido. Cambia la contraseña desde un dispositivo seguro. Activa la verificación en dos pasos. Y avisa a tu banco. ¿Quieres que lo revise? Reenvíame el correo sospechoso. Sin abrir enlaces. A contact arroba ivantechcoach punto com. Y te digo si es real. O un fraude.",
      },
      ca: {
        title: 'Detectar correus de phishing',
        description:
          'Com reconèixer el correu fals que roba contrasenyes, abans de fer clic.',
        script:
          "Hola, soc en Jaime, d'Ivan Tech Coach. T'ha arribat un correu estrany? Del teu banc, suposadament? Compte. Pot ser phishing. El correu fals que roba contrasenyes. Aprèn tres senyals. Primer. Urgència i por. El teu compte serà bloquejat avui. Així busquen que actuïs sense pensar. Respira. I no facis clic. Segon. El remitent. Mira l'adreça completa. No només el nom. Una lletra canviada delata l'engany. Tercer. Enllaços i adjunts inesperats. No esperaves aquell missatge? No facis clic. No descarreguis res. I ara, la regla d'or. El teu banc mai et demanarà la contrasenya. Ni codis. Ni per correu. Ni per missatge. Ni per trucada. Dubtes? Entra tu mateix. Escriu l'adreça oficial al navegador. O truca al número de la teva targeta. Ja has fet clic i has donat dades? Actua ràpid. Canvia la contrasenya des d'un dispositiu segur. Activa la verificació en dos passos. I avisa el teu banc. Vols que ho revisi? Reenvia'm el correu sospitós. Sense obrir enllaços. A contact arroba ivantechcoach punt com. I et dic si és real. O un frau.",
      },
      en: {
        title: 'Spotting phishing emails',
        description:
          'How to recognise the fake email that steals passwords, before you click.',
        script:
          "Hi, I'm Jaime. From Ivan. Tech Coach. Did a strange email just arrive? From your bank, supposedly? Careful. It could be phishing. The fake email that steals passwords. Learn three signs. First. Urgency and fear. Your account will be blocked today. That's how they make you act without thinking. Breathe. And don't click. Second. The sender. Look at the full address. Not just the name. One changed letter gives the trick away. Third. Unexpected links and attachments. Weren't expecting that message? Don't click. Don't download anything. And now, the golden rule. Your bank will never ask for your password. Or codes. Not by email. Not by message. Not by phone. In doubt? Go there yourself. Type the official address into your browser. Or call the number on your card. Already clicked and shared details? Act fast. Change your password from a safe device. Turn on two-step verification. And alert your bank. Want me to check it? Forward me the suspicious email. Without opening its links. At contact at ivantechcoach dot com. And I'll tell you if it's real. Or a scam.",
      },
    },
  },
  {
    id: 'backup',
    content: {
      es: {
        title: 'Copias de seguridad sin miedo',
        description:
          'La regla 3-2-1 explicada fácil, para que un fallo nunca se lleve tus fotos ni documentos.',
        script:
          "Hola, soy Jaime. De Ivan. Tech Coach. ¿Y si mañana tu ordenador no enciende? ¿Tus fotos? ¿Tus documentos? Para eso está la copia de seguridad. Tu seguro digital. La regla es fácil. Tres, dos, uno. Tres copias de lo importante. En dos sitios distintos. Y una fuera de casa. O en la nube. Empieza por lo irremplazable. Fotos. Documentos. Facturas. Activa la copia automática en la nube de tu móvil. Y una vez al mes, copia a un disco externo. Luego desconéctalo. Desconectado, ningún virus puede tocarlo. Ojo con esto. Sincronizar no siempre es copiar. ¿Borras un archivo sincronizado? Puede borrarse en todas partes. Por eso la copia externa desconectada vale oro. Y la prueba final. De vez en cuando, restaura un archivo de prueba. Una copia nunca probada es solo una esperanza. Un último aviso. Nunca guardes contraseñas en un documento sin proteger. Usa un gestor de contraseñas. ¿Quieres montar tu sistema sin complicarte? Escríbeme a contact arroba ivantechcoach punto com. Y lo dejamos funcionando. Tranquilo y protegido.",
      },
      ca: {
        title: 'Còpies de seguretat sense por',
        description:
          "La regla 3-2-1 explicada fàcil, perquè una avaria mai s'emporti les teves fotos ni documents.",
        script:
          "Hola, soc en Jaime, d'Ivan Tech Coach. I si demà el teu ordinador no s'encén? Les teves fotos? Els teus documents? Per a això hi ha la còpia de seguretat. La teva assegurança digital. La regla és fàcil. Tres, dos, un. Tres còpies del que és important. En dos llocs diferents. I una fora de casa. O al núvol. Comença pel que és irreemplaçable. Fotos. Documents. Factures. Activa la còpia automàtica al núvol del mòbil. I un cop al mes, copia a un disc extern. Després desconnecta'l. Desconnectat, cap virus el pot tocar. Atenció amb això. Sincronitzar no sempre és copiar. Esborres un fitxer sincronitzat? Pot esborrar-se a tot arreu. Per això la còpia externa desconnectada val or. I la prova final. De tant en tant, restaura un fitxer de prova. Una còpia mai provada és només una esperança. Un últim avís. Mai guardis contrasenyes en un document sense protegir. Fes servir un gestor de contrasenyes. Vols muntar el teu sistema sense complicar-te? Escriu-me a contact arroba ivantechcoach punt com. I ho deixem funcionant. Tranquil i protegit.",
      },
      en: {
        title: 'Backups without fear',
        description:
          'The 3-2-1 rule explained simply, so a failure never takes your photos or documents.',
        script:
          "Hi, I'm Jaime. From Ivan. Tech Coach. What if your computer won't turn on tomorrow? Your photos? Your documents? That's what a backup is for. Your digital insurance. The rule is easy. Three, two, one. Three copies of what matters. In two different places. And one outside your home. Or in the cloud. Start with the irreplaceable. Photos. Documents. Invoices. Turn on automatic cloud backup on your phone. And once a month, copy to an external drive. Then disconnect it. Disconnected, no virus can touch it. Careful with this. Syncing is not always backing up. Delete a synced file? It can disappear everywhere. That's why the disconnected external copy is worth gold. And the final test. Every now and then, restore a test file. A backup never tested is only a hope. One last warning. Never keep passwords in an unprotected document. Use a password manager. Want your system set up without the headache? Write to me at contact at ivantechcoach dot com. And we'll get it working. Calm and protected.",
      },
    },
  },
] as const;

export const guideIds: readonly GuideId[] = guides.map((guide) => guide.id);

export function getGuide(id: GuideId): Guide {
  const guide = guides.find((candidate) => candidate.id === id);
  if (!guide) {
    throw new Error(`Unknown guide: ${id}`);
  }
  return guide;
}

/** Bundled audio file name for a guide + language, e.g. `wifi-es.mp3`. */
export function guideAudioFileName(id: GuideId, language: Language): string {
  return `${id}-${language}.mp3`;
}

/** Repo-relative path where the generated MP3 must be placed. */
export function guideAudioAssetPath(id: GuideId, language: Language): string {
  return `assets/audio/${guideAudioFileName(id, language)}`;
}

/**
 * Rough spoken duration estimate for UI labelling (~150 words/minute,
 * a calm support pace). The real duration comes from the MP3 itself.
 */
export function estimateNarrationSeconds(script: string): number {
  const words = script.trim().split(/\s+/).filter(Boolean).length;
  return Math.round((words / 150) * 60);
}

/** Total script characters — the ElevenLabs TTS cost driver (1 credit/char). */
export function totalScriptCharacters(language?: Language): number {
  return guides.reduce((sum, guide) => {
    const languages: Language[] = language ? [language] : ['es', 'ca', 'en'];
    return (
      sum +
      languages.reduce(
        (inner, lang) => inner + guide.content[lang].script.length,
        0,
      )
    );
  }, 0);
}
