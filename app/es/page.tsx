import type { Metadata } from "next"

import {
  breadcrumbJsonLd,
  ContentPage,
  FaqSection,
  faqJsonLd,
  prose,
  RelatedLinks,
  type FaqItem,
} from "@/components/content-page"

const PATH = "es/"
const TITLE = "App y Software para Academias de Jiu-Jitsu en EE. UU. | BJJ-US"
const DESCRIPTION =
  "App para tu academia de Jiu-Jitsu en EE. UU.: check-in confirmado, cinturones IBJJF, videos de técnicas, waivers y pagos directo a tu cuenta de Stripe."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: `/${PATH}`,
    languages: {
      "en-US": "/",
      pt: "/pt/",
      es: "/es/",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "es_US",
    siteName: "BJJ-US",
    url: `/${PATH}`,
    title: "BJJ-US — La app para tu academia de Jiu-Jitsu en EE. UU.",
    description: DESCRIPTION,
    images: [
      {
        url: "/assets/og-banner.png",
        width: 1200,
        height: 630,
        alt: "BJJ-US — App y software para academias de Jiu-Jitsu en Estados Unidos",
      },
    ],
  },
  twitter: { card: "summary_large_image", images: ["/assets/og-banner.png"] },
}

const FAQS: FaqItem[] = [
  {
    question: "¿Qué es BJJ-US?",
    answer:
      "BJJ-US es una plataforma de gestión y app móvil con la marca de tu academia diseñada exclusivamente para escuelas de Brazilian Jiu-Jitsu en Estados Unidos: horarios, check-in confirmado, seguimiento de cinturones y rayas, biblioteca de videos, exenciones digitales y pagos de tienda, clases privadas y eventos con Stripe, directo a la cuenta de tu academia (0.0% de recargo de plataforma para los miembros fundadores).",
  },
  {
    question: "¿La app está disponible en español, inglés y portugués?",
    answer:
      "Sí. Cada alumno elige su idioma en su perfil (Español, Inglés o Portugués), y las notificaciones llegan automáticamente en el idioma elegido.",
  },
  {
    question: "¿BJJ-US cobra un porcentaje adicional sobre los pagos de Stripe?",
    answer:
      "No para los miembros fundadores. Los pagos con tarjeta van a la cuenta de Stripe de tu propia academia, y las primeras 5 academias pagan 0.0% de recargo de plataforma en la tienda, las clases privadas y los seminarios pagos: solo las comisiones estándar de Stripe. Para otras academias, escribe a support@bjj-us.com.",
  },
  {
    question: "¿Cómo funciona el seguimiento de cinturones y rayas?",
    answer:
      "BJJ-US sigue el sistema de cinturones adulto e infantil de la IBJJF por edad, contando días entrenados confirmados y meses en el cinturón actual. Muestra quién cumple los requisitos de tu academia, pero el profesor siempre toma la decisión final.",
  },
  {
    question: "¿Funciona en iPhone, Android y computadora?",
    answer:
      "La app para miembros ya está disponible en iPhone y iPad en el App Store, y el panel web para dueños y profesores funciona desde cualquier navegador en admin.bjj-us.com. La versión de Android está en fase de pruebas y llegará pronto.",
  },
]

const webPageEs = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: TITLE,
  url: `https://bjj-us.com/${PATH}`,
  description: DESCRIPTION,
  inLanguage: "es",
  dateModified: "2027-01-01",
  isPartOf: { "@id": "https://bjj-us.com/#website" },
  publisher: { "@id": "https://bjj-us.com/#org" },
}

export default function SpanishPage() {
  return (
    <div lang="es">
      <ContentPage
        lang="es"
        crumb="Español"
        eyebrow="Para academias de Jiu-Jitsu en EE. UU."
        title="La app que pone tu academia de Jiu-Jitsu en tu bolsillo"
        intro={
          <p>
            <strong>BJJ-US</strong> está creado exclusivamente para academias de Brazilian Jiu-Jitsu en Estados Unidos: horarios, check-ins confirmados, progreso de cinturones y rayas, videos de técnicas, exenciones digitales y pagos de tienda y eventos directo a la cuenta de Stripe de tu academia—todo con el nombre, logo y colores de tu escuela.
          </p>
        }
        jsonLd={[breadcrumbJsonLd("Español", PATH), webPageEs, faqJsonLd(FAQS)]}
      >
        <div className={prose}>
          <h2 id="funciones" className="scroll-mt-24">Diseñado desde el tatami para academias de BJJ</h2>
          <p>
            El software genérico de gimnasios obliga a las escuelas de Jiu-Jitsu a adaptarse a plantillas de fitness. BJJ-US se construye y se usa a diario en una academia activa en Estados Unidos, alineado con cómo realmente operan profesores, dueños, padres y alumnos.
          </p>
          <ul>
            <li>
              <strong>App con la marca de tu academia incluida:</strong> tus alumnos descargan BJJ-US gratis, ingresan el código de invitación de tu gimnasio y ven tu nombre, logo y colores al instante—sin mantener tu propia app en el App Store.
            </li>
            <li>
              <strong>Español, Inglés y Portugués en vivo:</strong> cada miembro y padre elige su idioma en el perfil, incluyendo las notificaciones.
            </li>
            <li>
              <strong>Check-in confirmado (celular, llegada automática o quiosco en recepción):</strong> cada asistencia se confirma y cuenta hacia la siguiente raya o cinturón, mientras la ubicación del teléfono nunca sale del dispositivo del alumno.
            </li>
            <li>
              <strong>Cinturones y rayas según la IBJJF:</strong> sistema adulto (Blanco a Negro, Coral y Rojo) e infantil hasta los 15 años (Gris a Verde) por edad, días entrenados confirmados y tiempo mínimo en cada grado. El profesor siempre decide.
            </li>
            <li>
              <strong>Videos de técnicas, enfoque semanal y temporizador:</strong> biblioteca de lecciones de tus profesores, enfoque semanal por programa (Gi, No-Gi, Mujeres, Kids Gi, Kids No-Gi), glosario privado de tu academia y temporizador de rounds—sin anuncios ni redes sociales.
            </li>
            <li>
              <strong>0.0% de recargo para los miembros fundadores:</strong> los pagos de la tienda, las clases privadas y los seminarios van a la cuenta de Stripe de tu academia, y las primeras 5 academias reciben 6 meses gratis y no pierden ningún porcentaje en comisiones de software.
            </li>
            <li>
              <strong>Pagos en recepción:</strong> anota el efectivo, cheque, Zelle, Venmo o transferencia que recibe tu academia, y mira quién está atrasado, a quién le toca pagar en los próximos 7 días y cuánto debe cada alumno. BJJ-US no le cobra a nadie ahí: solo registra lo que recibió tu academia. También puedes congelar una membresía entre dos fechas.
            </li>
            <li>
              <strong>Cuotas automáticas:</strong> las configuramos contigo cuando tu academia empieza. Cada alumno o padre acepta el monto, la frecuencia y la primera fecha en su propia página y agrega una tarjeta o cuenta bancaria; Stripe cobra a tiempo, directo en la cuenta de Stripe de tu academia. Las primeras 5 academias, nuestros miembros fundadores, tienen 0.0% de recargo de BJJ-US en las cuotas.
            </li>
            <li>
              <strong>Exenciones digitales (waivers) y cuentas familiares:</strong> estudiantes de prueba firman online antes de su primera clase, y los padres gestionan a sus hijos menores de 16 años desde un solo inicio de sesión.
            </li>
          </ul>

          <h2>En marcha el mismo día y datos alojados en EE. UU.</h2>
          <p>
            Envíanos el nombre, logo, color de marca y correo del dueño. Configuramos tu academia el mismo día, importas tu lista actual mediante hoja de cálculo (CSV) en <strong>admin.bjj-us.com</strong>, y toda la información se almacena en Estados Unidos con aislamiento por gimnasio a nivel de base de datos.
          </p>
        </div>

        <FaqSection id="preguntas" title="Preguntas frecuentes" items={FAQS} />

        <RelatedLinks
          label="Más sobre BJJ-US (en inglés):"
          links={[
            { href: "/bjj-belt-tracking/", label: "Belt tracking" },
            { href: "/bjj-gym-billing/", label: "Shop & event payments" },
            { href: "/bjj-membership-dues/", label: "Membership dues" },
            { href: "/bjj-round-timer/", label: "Free BJJ round timer" },
            { href: "/compare/", label: "Compare" },
          ]}
        />
      </ContentPage>
    </div>
  )
}
