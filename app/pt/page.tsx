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
import { TRIAL_DAYS } from "@/lib/trial"

const PATH = "pt/"
const TITLE = "App e Software para Academia de Jiu-Jitsu nos EUA | BJJ-US"
const DESCRIPTION =
  "BJJ-US é o app com a marca da sua academia de Jiu-Jitsu nos Estados Unidos: check-in confirmado, faixas e graus no sistema IBJJF, vídeos de técnicas, termos digitais e Stripe sem taxa extra (0,0%)."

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
    locale: "pt_BR",
    siteName: "BJJ-US",
    url: `/${PATH}`,
    title: "BJJ-US — O app para sua academia de Jiu-Jitsu nos EUA",
    description: DESCRIPTION,
    images: [
      {
        url: "/assets/og-banner.png",
        width: 1200,
        height: 630,
        alt: "BJJ-US — App e software para academias de Jiu-Jitsu nos Estados Unidos",
      },
    ],
  },
  twitter: { card: "summary_large_image", images: ["/assets/og-banner.png"] },
}

const FAQS: FaqItem[] = [
  {
    question: "O que é o BJJ-US?",
    answer:
      "BJJ-US é a plataforma e o aplicativo com a marca da sua academia feito exclusivamente para escolas de Brazilian Jiu-Jitsu nos Estados Unidos: horários, check-in confirmado, progresso de faixas e graus, biblioteca de vídeos, termos digitais e pagamentos via Stripe com 0,0% de taxa da plataforma.",
  },
  {
    question: "O aplicativo funciona em português, inglês e espanhol?",
    answer:
      "Sim. Cada aluno escolhe o idioma do app (Português, Inglês ou Espanhol) no próprio perfil, e as notificações seguem a preferência de cada membro.",
  },
  {
    question: "O BJJ-US cobra porcentagem sobre os pagamentos no Stripe?",
    answer:
      "Não. Os pagamentos com cartão vão para a conta Stripe da própria academia, com 0,0% de taxa extra da plataforma em produtos da loja, aulas particulares e seminários pagos. Você paga apenas as taxas padrão do Stripe.",
  },
  {
    question: "Como funciona o controle de faixas e graus?",
    answer:
      "O BJJ-US segue o sistema de faixas adulto e infantil da IBJJF por idade, contando dias de treino confirmados e meses na faixa atual. O painel mostra quem atingiu os critérios da academia, mas a decisão final de graduação é sempre do professor.",
  },
  {
    question: "O app já está disponível para iPhone e Android?",
    answer:
      "O aplicativo de alunos já está no ar na App Store para iPhone e iPad, e o painel administrativo web funciona em qualquer navegador em admin.bjj-us.com. A versão Android está chegando em breve.",
  },
]

const webPagePt = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: TITLE,
  url: `https://bjj-us.com/${PATH}`,
  description: DESCRIPTION,
  inLanguage: "pt",
  dateModified: "2026-12-16",
  isPartOf: { "@id": "https://bjj-us.com/#website" },
  publisher: { "@id": "https://bjj-us.com/#org" },
}

export default function PortuguesePage() {
  return (
    <div lang="pt">
      <ContentPage
        crumb="Português"
        eyebrow="Para academias de Jiu-Jitsu nos EUA"
        title="O app da sua academia de Jiu-Jitsu no bolso"
        intro={
          <p>
            O <strong>BJJ-US</strong> foi feito exclusivamente para academias de Brazilian Jiu-Jitsu nos Estados Unidos: aulas, check-ins confirmados, evolução de faixas e graus, vídeos de técnicas, termos digitais e pagamentos no Stripe com <strong>0,0% de taxa extra</strong>—tudo com o nome, o logo e as cores da sua escola.
          </p>
        }
        jsonLd={[breadcrumbJsonLd("Português", PATH), webPagePt, faqJsonLd(FAQS)]}
        cta={{
          title: "Vamos configurar sua academia hoje mesmo",
          text: `Toda academia começa com ${TRIAL_DAYS} dias grátis. Alunos sempre baixam o aplicativo gratuitamente. Agende uma demonstração ou envie os dados da sua escola.`,
        }}
      >
        <div className={prose}>
          <h2>Feito no tatame, pensado para professores brasileiros nos EUA</h2>
          <p>
            Sistemas genéricos de academia forçam escolas de Jiu-Jitsu em planilhas e modelos de musculação ou cross-training. O BJJ-US nasceu dentro de uma academia ativa nos Estados Unidos para resolver o dia a dia real de donos de academia, professores, pais e alunos.
          </p>
          <ul>
            <li>
              <strong>App com a marca da sua academia incluído:</strong> seus alunos baixam o BJJ-US grátis, entram com o código de convite da escola e passam a ver seu nome, logo e cores imediatamente—sem precisar publicar um app próprio na App Store.
            </li>
            <li>
              <strong>Português, Inglês e Espanhol nativos:</strong> cada aluno e responsável usa o app no idioma que preferir, inclusive nas notificações.
            </li>
            <li>
              <strong>Check-in confirmado (celular, chegada automática ou totem na recepção):</strong> o professor aprova quem faltou confirmar após a aula, e a localização do celular nunca sai do aparelho do aluno.
            </li>
            <li>
              <strong>Faixas e graus no padrão IBJJF:</strong> adulto (Branca a Preta, Coral e Vermelha) e infantil até 15 anos (Cinza a Verde), por idade, dias de treino confirmados e tempo mínimo de faixa. O professor sempre decide cada graduação.
            </li>
            <li>
              <strong>Vídeos de técnicas, foco semanal e cronômetro:</strong> biblioteca de aulas dos professores, foco da semana por turma (Gi, No-Gi, Feminino, Kids Gi, Kids No-Gi), glossário próprio da academia e cronômetro de rounds sem feed social nem anúncios.
            </li>
            <li>
              <strong>0,0% de taxa extra no Stripe:</strong> os pagamentos da loja, das aulas particulares e dos seminários vão para a conta Stripe da sua academia, sem repassar porcentagem para o software.
            </li>
            <li>
              <strong>Termos digitais (waivers) e contas de família:</strong> alunos experimentais assinam o termo online antes da primeira aula, e pais gerenciam filhos menores de 16 anos em um único login.
            </li>
          </ul>

          <h2>No ar no mesmo dia, com dados hospedados nos EUA</h2>
          <p>
            Envie o nome, logo, cor da marca e o e-mail do responsável. Configuramos sua escola no mesmo dia, você importa sua lista atual de alunos via planilha (CSV) em <strong>admin.bjj-us.com</strong>, e todos os dados permanecem hospedados nos Estados Unidos com isolamento por academia no banco de dados.
          </p>
        </div>

        <FaqSection title="Perguntas frequentes" items={FAQS} />

        <RelatedLinks
          links={[
            { href: "/", label: "English" },
            { href: "/es/", label: "Español" },
            { href: "/bjj-belt-tracking/", label: "Belt tracking" },
            { href: "/bjj-gym-billing/", label: "0.0% Stripe markup" },
            { href: "/bjj-round-timer/", label: "Free BJJ round timer" },
            { href: "/compare/", label: "Compare" },
          ]}
        />
      </ContentPage>
    </div>
  )
}
