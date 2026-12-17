import type { Metadata } from "next"

import { pageMetadata } from "@/lib/page-metadata"
import { ContentPage, prose, RelatedLinks } from "@/components/content-page"

// The page we send to gym owners: the one-minute app video, with what their
// members and professors get. Shared by link only, so it stays out of search,
// the sitemap and llms.txt.
const PATH = "video/"
const TITLE = "See the BJJ-US app in one minute"
const DESCRIPTION =
  "What your members and professors get: check-ins, the week’s focus, belt progress, private lessons and the pro shop, under your gym’s name and logo."
const VIDEO = "/assets/video/bjj-us-app.mp4"
const POSTER = "/assets/video/bjj-us-app-poster.jpg"
const SHARE_IMAGE = {
  url: "/assets/video/bjj-us-app-share.jpg",
  width: 1200,
  height: 630,
  alt: "Your gym in your pocket: the BJJ-US app in one minute",
}

const base = pageMetadata({
  path: PATH,
  title: `${TITLE} | BJJ-US`,
  description: DESCRIPTION,
  ogTitle: TITLE,
})

export const metadata: Metadata = {
  ...base,
  robots: { index: false },
  openGraph: { ...base.openGraph, images: [SHARE_IMAGE] },
  twitter: { card: "summary_large_image", images: [SHARE_IMAGE.url] },
}

export default function VideoPage() {
  return (
    <ContentPage
      crumb="Video"
      eyebrow="For gym owners"
      title="See the app in one minute"
      intro={
        <p>
          This is what your members and professors get. In the app, your gym&rsquo;s name, logo and colors take the place of ours.
        </p>
      }
      cta={{ title: "Want this for your gym?" }}
    >
      <div className="grid items-center gap-10 md:grid-cols-[320px_1fr]">
        <video
          controls
          playsInline
          preload="metadata"
          poster={POSTER}
          width={1080}
          height={1920}
          aria-label="The BJJ-US app in one minute. The list on this page covers what it shows."
          className="mx-auto h-auto w-full max-w-[320px] rounded-2xl border border-white/10 bg-black"
        >
          <source src={VIDEO} type="video/mp4" />
          Your browser can&rsquo;t play this video. <a href={VIDEO}>Download it</a> instead.
        </video>

        <div className={`${prose} [&_h2:first-child]:mt-0 [&_h2]:mt-8 [&_h2]:text-xl`}>
          <h2>Your members</h2>
          <ul>
            <li>Check in with one tap, or just by arriving. Parents check in all their kids at once.</li>
            <li>See the week&rsquo;s focus, watch your lessons and keep class notes.</li>
            <li>Follow their classes, streaks and progress to the next stripe.</li>
            <li>Find your events and class photos, and book private lessons.</li>
            <li>Shop your gis, rash guards and belts.</li>
          </ul>
          <h2>Your professors</h2>
          <ul>
            <li>Set the week&rsquo;s focus and confirm who trained.</li>
            <li>Post class photos and award stripes, right from their phone.</li>
          </ul>
          <h2>Coming soon</h2>
          <ul>
            <li>Members manage their plan and payments in the app.</li>
          </ul>
        </div>
      </div>

      <RelatedLinks
        links={[
          { href: "/branded-gym-app/", label: "Your brand in the app" },
          { href: "/bjj-attendance-app/", label: "Attendance" },
          { href: "/bjj-belt-tracking/", label: "Belt tracking" },
          { href: "/compare/", label: "Compare" },
        ]}
      />
    </ContentPage>
  )
}
