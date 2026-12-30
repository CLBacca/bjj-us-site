import type { Lang } from "@/lib/i18n"
import { TRIAL_DAYS } from "@/lib/trial"

type TrialText = {
  eyebrow: string
  title: string
  intro: string
  demoFirst: string
  demo: string
  // "Members always [download the app] for free."
  app: [before: string, link: string, after: string]
  pricing: string
  academy: string
  academyHint: string
  owner: string
  ownerHint: string
  email: string
  emailHint: string
  students: string
  // Shown for the last size; what's sent stays "141 or more".
  orMore: string
  missing: string
  badEmail: string
  submit: string
  sending: string
  tooMany: string
  failed: string
  openEmail: string
  copy: string
  copied: string
  sendTo: string
  note: string
  privacy: string
  doneTitle: string
  // "We'll write to [ana@gym.com], usually the same day…"
  done: [before: string, after: string]
  change: string
}

export const TRIAL_TEXT: Record<Lang, TrialText> = {
  en: {
    eyebrow: `${TRIAL_DAYS}-day free trial`,
    title: "Let’s set up your gym",
    intro:
      "Send us your gym’s name, logo, brand color and the owner’s email. We create your gym the same day, the owner adds the schedule and plans, and members join with their invite codes. A member list is optional; we can invite everyone in bulk.",
    demoFirst: "Prefer to see it first? Book a 30-minute demo.",
    demo: "Book a Demo",
    app: ["Members always ", "download the app", " for free."],
    pricing: "Pricing or questions?",
    academy: "Academy Name",
    academyHint: "Your academy's name",
    owner: "Head Coach / Owner",
    ownerHint: "Your full name",
    email: "Work Email",
    emailHint: "coach@youracademy.com",
    students: "Active Students",
    orMore: "141 or more",
    missing: "Please complete your academy name, coach name, and work email.",
    badEmail: "Please enter a valid work email address.",
    submit: "Set Up My Gym",
    sending: "Sending…",
    tooMany: "We’ve had several requests from your connection. Please email us instead:",
    failed: "We couldn’t send your request. Please try again, or email us instead:",
    openEmail: "Open my email app",
    copy: "Copy the details",
    copied: "Copied",
    sendTo: "Send it to",
    note: "We use these details only to answer you and set up your gym.",
    privacy: "Privacy",
    doneTitle: "Got it. We have your request",
    done: [
      "We’ll write to ",
      ", usually the same day. A confirmation email is on its way; if you don’t see it, check your spam folder.",
    ],
    change: "Wrong email? Change it",
  },
  pt: {
    eyebrow: `${TRIAL_DAYS} dias grátis`,
    title: "Vamos configurar sua academia",
    intro:
      "Envie o nome, o logo e a cor da sua academia e o e-mail do dono. Criamos sua academia no mesmo dia, o dono adiciona os horários e planos, e os alunos entram com o código de convite. A lista de alunos é opcional; podemos convidar todos de uma vez.",
    demoFirst: "Prefere ver antes? Agende uma demonstração de 30 minutos.",
    demo: "Agendar demonstração",
    app: ["Os alunos sempre ", "baixam o app", " de graça."],
    pricing: "Preços ou dúvidas?",
    academy: "Nome da academia",
    academyHint: "Nome da sua academia",
    owner: "Professor / dono",
    ownerHint: "Seu nome completo",
    email: "E-mail",
    emailHint: "professor@suaacademia.com",
    students: "Alunos ativos",
    orMore: "141 ou mais",
    missing: "Preencha o nome da academia, o seu nome e o e-mail.",
    badEmail: "Digite um e-mail válido.",
    submit: "Configurar minha academia",
    sending: "Enviando…",
    tooMany: "Recebemos vários pedidos da sua conexão. Envie um e-mail para nós:",
    failed: "Não foi possível enviar seu pedido. Tente de novo ou envie um e-mail para nós:",
    openEmail: "Abrir meu e-mail",
    copy: "Copiar os dados",
    copied: "Copiado",
    sendTo: "Envie para",
    note: "Usamos estes dados só para responder a você e configurar sua academia.",
    privacy: "Privacidade (em inglês)",
    doneTitle: "Pronto! Recebemos seu pedido",
    done: [
      "Vamos escrever para ",
      ", normalmente no mesmo dia. Um e-mail de confirmação está a caminho; se não aparecer, veja a pasta de spam.",
    ],
    change: "E-mail errado? Corrigir",
  },
  es: {
    eyebrow: `${TRIAL_DAYS} días gratis`,
    title: "Configuremos tu academia",
    intro:
      "Envíanos el nombre, el logo y el color de tu academia y el correo del dueño. Creamos tu academia el mismo día, el dueño agrega los horarios y planes, y los alumnos entran con su código de invitación. La lista de alumnos es opcional; podemos invitar a todos a la vez.",
    demoFirst: "¿Prefieres verlo antes? Agenda una demostración de 30 minutos.",
    demo: "Agendar demostración",
    app: ["Los alumnos siempre ", "descargan la app", " gratis."],
    pricing: "¿Precios o preguntas?",
    academy: "Nombre de la academia",
    academyHint: "Nombre de tu academia",
    owner: "Profesor / dueño",
    ownerHint: "Tu nombre completo",
    email: "Correo electrónico",
    emailHint: "profesor@tuacademia.com",
    students: "Alumnos activos",
    orMore: "141 o más",
    missing: "Completa el nombre de la academia, tu nombre y tu correo.",
    badEmail: "Escribe un correo válido.",
    submit: "Configurar mi academia",
    sending: "Enviando…",
    tooMany: "Recibimos varias solicitudes desde tu conexión. Escríbenos por correo:",
    failed: "No pudimos enviar tu solicitud. Inténtalo de nuevo o escríbenos por correo:",
    openEmail: "Abrir mi correo",
    copy: "Copiar los datos",
    copied: "Copiado",
    sendTo: "Envíalo a",
    note: "Usamos estos datos solo para responderte y configurar tu academia.",
    privacy: "Privacidad (en inglés)",
    doneTitle: "¡Listo! Recibimos tu solicitud",
    done: [
      "Te escribiremos a ",
      ", normalmente el mismo día. Un correo de confirmación va en camino; si no lo ves, revisa la carpeta de spam.",
    ],
    change: "¿Correo equivocado? Cámbialo",
  },
}
