import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { newsData } from "@/lib/info_helper.server";

export const metadata: Metadata = {
  title: "News & Announcements",
  description:
    "Official news, leadership honours, landmark research grants, international bilateral academic delegations, research milestones, and media announcements from the Sustainability & Renewable Energy Research Laboratory (SRE² Lab) at SBTÜ.",
  alternates: {
    canonical: "https://sre2lab.org.tr/news",
  },
  openGraph: {
    title: "News & Announcements | SRE² Lab",
    description:
      "Official news, leadership honours, landmark research grants, academic delegations, institutional milestones, and media announcements from SRE² Lab at SBTÜ.",
    url: "https://sre2lab.org.tr/news",
    images: [
      {
        url: "https://sre2lab.org.tr/Logo/SRE2_LAB_Logo_Primary.png",
        width: 1774,
        height: 561,
        alt: "SRE² Lab Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "News & Announcements | SRE² Lab",
    description:
      "Official news, leadership honours, landmark research grants, academic delegations, institutional milestones, and media announcements from SRE² Lab at SBTÜ.",
    images: ["https://sre2lab.org.tr/Logo/SRE2_LAB_Logo_Primary.png"],
  },
};

const FEATURED_HONOUR_SLUG = "duet-distinguished-alumni-academician-excellence-award";
const FEATURED_MILESTONE_SLUG = "tubitak-nrf-2523-tribotronic-memory-award";

// Map each news article to an optional verified external source link
const externalLinksMap: Record<string, { url: string; label: string }> = {
  "duet-distinguished-alumni-academician-excellence-award": {
    url: "https://www.linkedin.com/posts/dr-qazi-muhammad-saqib-ph-d-b7202411b_honoured-to-receive-the-distinguished-alumni-activity-7544287220573212672-rVkz",
    label: "Official LinkedIn Post"
  },
  "tubitak-nrf-2523-tribotronic-memory-award": {
    url: "https://www.linkedin.com/posts/sbt%C3%BCn%C3%BCn-t%C3%BCrkiye-g%C3%BCney-kore-ortak-ara%C5%9Ft%C4%B1rma-share-7541825891874549760-uvov",
    label: "Official SBTÜ LinkedIn Post"
  },
  "korea-turkiye-research-hydrogen-sensing": {
    url: "https://www.sbtu.edu.tr",
    label: "SBTÜ & JNU Research Alliances"
  },
  "korean-media-cej-mxene-energy": {
    url: "https://www.enewstoday.co.kr/news/articleView.html?idxno=2191086",
    label: "E-News Today Press Article"
  },
  "korean-media-advanced-science-mof": {
    url: "https://www.veritas-a.com/news/articleView.html?idxno=522211",
    label: "Veritas Alpha Press Article"
  },
  "korean-tv-broadcast-sargassum-electronics": {
    url: "https://doi.org/10.1016/j.nantod.2024.102379",
    label: "Nano Today Publication Source"
  },
  "korean-media-advanced-materials-3d-fal": {
    url: "https://www.enewstoday.co.kr/news/articleView.html?idxno=2094440",
    label: "E-News Today Press Article"
  },
  "korean-media-jejudomin-top-journals": {
    url: "https://www.jejudomin.co.kr/news/articleView.html?idxno=306689",
    label: "Jeju Domin Ilbo Press Article"
  },
  "korean-media-seagrass-nano-energy": {
    url: "https://www.headlinejeju.co.kr/news/articleView.html?idxno=462747",
    label: "Headline Jeju Press Article"
  },
  "korean-delegation-visit": {
    url: "https://www.sivas.edu.tr/hdetay/jeju-ulusal-universitesi-bk21-bigocean-arastirma-grubundan-sbtuye-ziyaret-1637",
    label: "Official SBTÜ Press Release"
  },
  "launching-sre-rc": {
    url: "https://www.sbtu.edu.tr",
    label: "SBTÜ Institutional Portal"
  }
};

export default function News() {
  const sortedNews = [...newsData].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  const featuredHonour =
    sortedNews.find((post) => post.slug === FEATURED_HONOUR_SLUG) ?? null;
  const featuredPost =
    sortedNews.find((post) => post.slug === FEATURED_MILESTONE_SLUG) ?? null;

  const excludedSlugs = new Set([FEATURED_HONOUR_SLUG, FEATURED_MILESTONE_SLUG]);
  const regularNews = sortedNews.filter((post) => !excludedSlugs.has(post.slug));

  return (
    <>
      {/* ── Page Header ─────────────────────────────────────── */}
      <section className="pt-32 pb-14 md:pt-40 md:pb-16 border-b border-slate-200 bg-white">
        <div className="container-custom">
          <div className="flex items-center gap-2 mb-3">
            <Link
              href="/"
              className="text-xs font-heading font-bold text-[#00549d] hover:underline"
            >
              Home
            </Link>
            <span className="text-slate-400">/</span>
            <span className="text-xs font-heading text-slate-600 uppercase tracking-wider font-semibold">
              News
            </span>
          </div>
          <h1 className="font-heading font-extrabold text-slate-900 text-3xl sm:text-4xl md:text-5xl tracking-tight leading-none">
            News &amp; <span className="text-[#00549d]">Announcements</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm md:text-base text-slate-600 font-body leading-relaxed">
            Leadership honours, landmark research grants, bilateral academic delegations, scientific milestones, and institutional press coverage from the Sustainability &amp; Renewable Energy Research Laboratory (SRE² Lab) at SBTÜ.
          </p>
        </div>
      </section>

      {/* ── Top Stories: Featured Honours & Flagship Milestones ── */}
      {(featuredHonour || featuredPost) && (
        <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
          <div className="container-custom max-w-5xl space-y-10">
            <div className="flex items-center gap-3">
              <span className="inline-block w-2 h-2 rounded-full bg-[#00549d]" />
              <p className="font-heading text-[11px] font-bold uppercase tracking-[0.28em] text-[#00549d]">
                Top Stories &middot; Flagship Honours &amp; Milestones
              </p>
            </div>

            {featuredHonour && (() => {
              const ext = externalLinksMap[featuredHonour.slug];
              const formattedDate = new Date(featuredHonour.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              });

              return (
                <article className="rounded-xl overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#132238] to-[#0a3a66] border border-amber-400/45 shadow-2xl shadow-slate-900/15 grid grid-cols-1 lg:grid-cols-12">
                  {featuredHonour.img_file_name && (
                    <div className="lg:col-span-5 bg-[#0f172a] flex items-center justify-center p-4 sm:p-6 lg:border-r lg:border-white/10">
                      <Link
                        href={`/news/${featuredHonour.slug}`}
                        className="block w-full overflow-hidden rounded-sm shadow-xl shadow-black/40 border border-amber-400/30"
                      >
                        <Image
                          src={`/news/img/${featuredHonour.img_file_name}`}
                          alt={featuredHonour.title}
                          width={800}
                          height={449}
                          priority
                          className="w-full h-auto block transition-transform duration-500 hover:scale-[1.02]"
                          sizes="(max-width: 1024px) 92vw, 380px"
                        />
                      </Link>
                    </div>
                  )}

                  <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-heading font-bold uppercase tracking-[0.18em] bg-amber-400/15 text-amber-200 border border-amber-300/45">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-300" />
                          {featuredHonour.category}
                        </span>
                        <time
                          dateTime={featuredHonour.date}
                          className="text-xs font-mono text-slate-300 font-medium"
                        >
                          {formattedDate}
                        </time>
                      </div>

                      <h2 className="font-heading font-extrabold text-xl sm:text-2xl md:text-3xl text-white leading-tight tracking-tight mb-4">
                        <Link
                          href={`/news/${featuredHonour.slug}`}
                          className="hover:text-amber-200 transition-colors"
                        >
                          {featuredHonour.title}
                        </Link>
                      </h2>

                      <p className="text-xs sm:text-sm md:text-base text-slate-200/90 font-body leading-relaxed mb-6">
                        {featuredHonour.excerpt}
                      </p>

                      <div className="grid grid-cols-3 gap-3 sm:gap-4 py-4 border-y border-white/15">
                        <div>
                          <p className="font-heading font-extrabold text-lg sm:text-2xl text-amber-200 leading-none">
                            1962
                          </p>
                          <p className="font-heading text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-slate-300 mt-1.5">
                            Alumni Generations
                          </p>
                        </div>
                        <div>
                          <p className="font-heading font-extrabold text-lg sm:text-2xl text-white leading-none">
                            DUET
                          </p>
                          <p className="font-heading text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-slate-300 mt-1.5">
                            Karachi &middot; Alma Mater
                          </p>
                        </div>
                        <div>
                          <p className="font-heading font-extrabold text-sm sm:text-lg text-white leading-tight">
                            Peer-Nominated
                          </p>
                          <p className="font-heading text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-slate-300 mt-1.5">
                            Youngest Cohort
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <Link
                        href={`/news/${featuredHonour.slug}`}
                        className="inline-flex items-center gap-2 bg-amber-300 text-[#0f172a] hover:bg-amber-200 px-5 py-2.5 rounded-sm font-heading font-bold uppercase tracking-wider text-xs transition-colors shadow-sm"
                      >
                        <span>Read Honour Story</span>
                        <span>&rarr;</span>
                      </Link>

                      {ext && (
                        <a
                          href={ext.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 border border-white/30 hover:border-amber-300 text-white/95 hover:text-amber-200 px-4 py-2.5 rounded-sm font-heading font-semibold uppercase tracking-wider text-xs transition-colors"
                        >
                          <span>{ext.label}</span>
                          <span>&nearr;</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })()}

            {featuredPost && (() => {
              const ext = externalLinksMap[featuredPost.slug];
              const formattedDate = new Date(featuredPost.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              });

              return (
                <article className="rounded-xl overflow-hidden bg-gradient-to-br from-[#051c33] via-[#072644] to-[#0a3a66] border border-[#0284c7]/40 shadow-2xl shadow-slate-900/15 grid grid-cols-1 lg:grid-cols-12">
                  {featuredPost.img_file_name && (
                    <div className="lg:col-span-5 bg-[#051c33] flex items-center justify-center p-4 sm:p-6 lg:border-r lg:border-white/10">
                      <Link
                        href={`/news/${featuredPost.slug}`}
                        className="block w-full max-w-[340px] lg:max-w-none overflow-hidden rounded-sm shadow-xl shadow-black/40 border border-sky-400/20"
                      >
                        <Image
                          src={`/news/img/${featuredPost.img_file_name}`}
                          alt={featuredPost.title}
                          width={800}
                          height={1001}
                          className="w-full h-auto block transition-transform duration-500 hover:scale-[1.02]"
                          sizes="(max-width: 1024px) 90vw, 380px"
                        />
                      </Link>
                    </div>
                  )}

                  <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-heading font-bold uppercase tracking-[0.18em] bg-sky-400/15 text-sky-200 border border-sky-300/40">
                          <span className="w-1.5 h-1.5 rounded-full bg-sky-300" />
                          {featuredPost.category}
                        </span>
                        <time
                          dateTime={featuredPost.date}
                          className="text-xs font-mono text-slate-300 font-medium"
                        >
                          {formattedDate}
                        </time>
                      </div>

                      <h2 className="font-heading font-extrabold text-xl sm:text-2xl md:text-3xl text-white leading-tight tracking-tight mb-4">
                        <Link
                          href={`/news/${featuredPost.slug}`}
                          className="hover:text-sky-200 transition-colors"
                        >
                          {featuredPost.title}
                        </Link>
                      </h2>

                      <p className="text-xs sm:text-sm md:text-base text-slate-200/90 font-body leading-relaxed mb-6">
                        {featuredPost.excerpt}
                      </p>

                      <div className="grid grid-cols-3 gap-3 sm:gap-4 py-4 border-y border-white/15">
                        <div>
                          <p className="font-heading font-extrabold text-lg sm:text-2xl text-white leading-none">
                            1 of 7
                          </p>
                          <p className="font-heading text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-sky-200/90 mt-1.5">
                            Funded Projects
                          </p>
                        </div>
                        <div>
                          <p className="font-heading font-extrabold text-lg sm:text-2xl text-white leading-none">
                            2523
                          </p>
                          <p className="font-heading text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-sky-200/90 mt-1.5">
                            TÜBİTAK–NRF Call
                          </p>
                        </div>
                        <div>
                          <p className="font-heading font-extrabold text-lg sm:text-2xl text-white leading-none">
                            TR &times; KR
                          </p>
                          <p className="font-heading text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-sky-200/90 mt-1.5">
                            SBTÜ &middot; SUNUM &middot; JNU
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <Link
                        href={`/news/${featuredPost.slug}`}
                        className="inline-flex items-center gap-2 bg-white text-[#072644] hover:bg-sky-100 px-5 py-2.5 rounded-sm font-heading font-bold uppercase tracking-wider text-xs transition-colors shadow-sm"
                      >
                        <span>Read Full Announcement</span>
                        <span>&rarr;</span>
                      </Link>

                      {ext && (
                        <a
                          href={ext.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 border border-white/30 hover:border-sky-300 text-white/95 hover:text-sky-200 px-4 py-2.5 rounded-sm font-heading font-semibold uppercase tracking-wider text-xs transition-colors"
                        >
                          <span>{ext.label}</span>
                          <span>&nearr;</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })()}
          </div>
        </section>
      )}

      {/* ── Main News Stream (Clean Vertical List) ───────────── */}
      <section id="press" className="py-14 sm:py-20 bg-slate-50/60 scroll-mt-20">
        <div className="container-custom max-w-5xl">
          <div className="flex items-center justify-between pb-4 mb-8 border-b border-slate-200">
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900">
              Laboratory Updates &amp; Events
            </h2>
            <span className="text-xs font-heading font-semibold text-slate-500 uppercase tracking-wider">
              {sortedNews.length} Stories
            </span>
          </div>

          <div className="space-y-6 sm:space-y-8">
            {regularNews.map((post) => {
              const ext = externalLinksMap[post.slug];
              const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              });

              return (
                <article
                  key={post.id}
                  className="group bg-white border border-slate-200/90 rounded-xl overflow-hidden hover:border-[#00549d]/50 hover:shadow-lg transition-all duration-300 flex flex-col md:flex-row items-stretch"
                >
                  {/* Left Column: Image (clean, NO text overlay) */}
                  {post.img_file_name && (
                    <div className="relative w-full md:w-80 md:min-h-[220px] aspect-[16/10] md:aspect-auto bg-slate-100 shrink-0 overflow-hidden">
                      <Image
                        src={`/news/img/${post.img_file_name}`}
                        alt={post.title}
                        fill
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
                        sizes="(max-width: 768px) 100vw, 320px"
                      />
                    </div>
                  )}

                  {/* Right Column: Content Details */}
                  <div className="p-6 sm:p-7 flex flex-col justify-between grow gap-4">
                    <div className="space-y-3">
                      {/* Meta row: Date + Event Type Badge */}
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-heading font-bold uppercase tracking-wider bg-[#00549d]/10 text-[#00549d] border border-[#00549d]/20">
                          {post.category}
                        </span>
                        <span className="text-slate-300">&bull;</span>
                        <time
                          dateTime={post.date}
                          className="text-xs font-mono text-slate-500 font-medium"
                        >
                          {formattedDate}
                        </time>
                      </div>

                      {/* Headline */}
                      <h3 className="font-heading font-bold text-lg sm:text-xl md:text-2xl text-slate-900 group-hover:text-[#00549d] transition-colors leading-snug">
                        <Link href={`/news/${post.slug}`}>
                          {post.title}
                        </Link>
                      </h3>

                      {/* Short Description */}
                      <p className="text-xs sm:text-sm md:text-base text-slate-600 font-body leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>

                    {/* Action Links Row */}
                    <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs font-heading font-bold">
                      <Link
                        href={`/news/${post.slug}`}
                        className="inline-flex items-center gap-1.5 text-[#00549d] hover:text-[#003366] transition-colors uppercase tracking-wider"
                      >
                        <span>Read Full Story</span>
                        <span>&rarr;</span>
                      </Link>

                      {ext && (
                        <a
                          href={ext.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-slate-500 hover:text-[#00549d] transition-colors font-medium"
                          title="View external verified source"
                        >
                          <span>{ext.label}</span>
                          <span className="text-xs">&nearr;</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
