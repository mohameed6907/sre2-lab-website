import fs from "fs";
import path from "path";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { newsData } from "@/lib/info_helper.server";
import { MarkdownContent } from "@/app/components/MarkdownContent";

const HONOUR_SLUG = "duet-distinguished-alumni-academician-excellence-award";
const MILESTONE_SLUG = "tubitak-nrf-2523-tribotronic-memory-award";

const DUET_LINKEDIN_POST_URL =
  "https://www.linkedin.com/posts/dr-qazi-muhammad-saqib-ph-d-b7202411b_honoured-to-receive-the-distinguished-alumni-activity-7544287220573212672-rVkz";
const SBTU_LINKEDIN_POST_URL =
  "https://www.linkedin.com/posts/sbt%C3%BCn%C3%BCn-t%C3%BCrkiye-g%C3%BCney-kore-ortak-ara%C5%9Ft%C4%B1rma-share-7541825891874549760-uvov";

export async function generateStaticParams() {
  return newsData.map((post) => ({
    slug: post.slug,
  }));
}

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata(props: BlogPostPageProps) {
  const params = await props.params;
  const slug = params.slug;

  let post = newsData.find((post) => post.slug === slug);

  if (!post) {
    post = newsData.find((post) => post.id.toString() === slug);
    if (post) {
      redirect(`/news/${post.slug}`);
    }
  }

  if (!post) {
    return {
      title: "Post Not Found",
      description: "The requested news post could not be found.",
    };
  }

  const postUrl = `https://sre2lab.org.tr/news/${post.slug}`;
  const imageUrl = post.img_file_name
    ? `https://sre2lab.org.tr/news/img/${post.img_file_name}`
    : "https://sre2lab.org.tr/Logo/SRE2_LAB_Logo_Primary.png";

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: postUrl,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: postUrl,
      type: "article",
      publishedTime: post.date,
      images: [
        {
          url: imageUrl,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [imageUrl],
    },
  };
}

export default async function BlogPostPage(props: BlogPostPageProps) {
  const params = await props.params;
  const slug = params.slug;

  let post = newsData.find((post) => post.slug === slug);

  if (!post) {
    post = newsData.find((post) => post.id.toString() === slug);
    if (post) {
      redirect(`/news/${post.slug}`);
    }
  }

  if (!post) {
    notFound();
  }

  const isHonour =
    post.slug === HONOUR_SLUG ||
    (post.category ?? "").toLowerCase().includes("honour");
  const isMilestone =
    post.slug === MILESTONE_SLUG ||
    (post.category ?? "").toLowerCase().includes("landmark");

  const mdFilePath = path.join(
    process.cwd(),
    "public",
    "news",
    "md",
    post.md_file_name as string,
  );

  let mdContent;
  try {
    mdContent = fs.readFileSync(mdFilePath, "utf8");
  } catch (error) {
    console.error(`Error reading markdown file: ${error}`);
    notFound();
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    "headline": post.title,
    "description": post.excerpt,
    "datePublished": post.date,
    "dateModified": post.date,
    "mainEntityOfPage": `https://sre2lab.org.tr/news/${post.slug}`,
    "image": post.img_file_name
      ? [`https://sre2lab.org.tr/news/img/${post.img_file_name}`]
      : ["https://sre2lab.org.tr/Logo/SRE2_LAB_Logo_Primary.png"],
    "author": {
      "@type": "Person",
      "name": "Dr. Qazi Muhammad Saqib",
      "url": "https://sre2lab.org.tr/pi"
    },
    "publisher": {
      "@type": "ResearchOrganization",
      "name": "Sustainability & Renewable Energy Research Laboratory (SRE² Lab)",
      "url": "https://sre2lab.org.tr",
      "logo": {
        "@type": "ImageObject",
        "url": "https://sre2lab.org.tr/Logo/SRE2_LAB_Logo_Primary.png"
      }
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* ── Article Header ─────────────────────────────────────── */}
      {isHonour ? (
        <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 bg-gradient-to-br from-[#0f172a] via-[#132238] to-[#0a3a66] text-white border-b border-amber-400/40 overflow-hidden">
          <div className="container-custom max-w-4xl fade-up relative z-10">
            <Link
              href="/news"
              className="inline-flex items-center gap-3 text-xs font-heading tracking-[0.24em] uppercase text-slate-300 hover:text-amber-200 transition-colors mb-10 group"
            >
              <span className="h-px w-8 bg-white/30 group-hover:w-12 group-hover:bg-amber-300 transition-all duration-500" />
              Back to News
            </Link>

            <div className="flex flex-wrap items-center gap-4 mb-6">
              <span className="inline-flex items-center gap-1.5 bg-amber-400/15 border border-amber-300/45 px-3 py-1 text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-amber-200 rounded-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-300" />
                {post.category}
              </span>
              <span className="h-px w-8 bg-white/25" />
              <span className="font-heading text-[11px] font-medium tracking-[0.24em] uppercase text-slate-300">
                {new Date(post.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>

            <h1 className="font-heading font-extrabold text-white text-3xl sm:text-4xl md:text-5xl tracking-[-0.02em] leading-[1.12]">
              {post.title}
            </h1>

            {post.excerpt && (
              <p className="mt-7 text-base md:text-lg text-slate-200 font-body leading-relaxed max-w-3xl">
                {post.excerpt}
              </p>
            )}

            <div className="mt-10 pt-8 border-t border-white/15 grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <p className="font-heading font-extrabold text-xl sm:text-2xl text-amber-200 leading-none">
                  1962
                </p>
                <p className="font-heading text-[10px] font-semibold uppercase tracking-wider text-slate-300 mt-1.5">
                  Alumni Generations
                </p>
              </div>
              <div>
                <p className="font-heading font-extrabold text-xl sm:text-2xl text-white leading-none">
                  DUET
                </p>
                <p className="font-heading text-[10px] font-semibold uppercase tracking-wider text-slate-300 mt-1.5">
                  Karachi &middot; Alma Mater
                </p>
              </div>
              <div>
                <p className="font-heading font-extrabold text-lg sm:text-xl text-white leading-tight">
                  Peer-Nominated
                </p>
                <p className="font-heading text-[10px] font-semibold uppercase tracking-wider text-slate-300 mt-1.5">
                  Youngest Cohort
                </p>
              </div>
              <div>
                <p className="font-heading font-extrabold text-lg sm:text-xl text-white leading-none">
                  Dec 31, 2026
                </p>
                <p className="font-heading text-[10px] font-semibold uppercase tracking-wider text-slate-300 mt-1.5">
                  Announcement Date
                </p>
              </div>
            </div>
          </div>
        </section>
      ) : isMilestone ? (
        <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 bg-gradient-to-br from-[#051c33] via-[#072644] to-[#0a3a66] text-white border-b border-[#0284c7]/40 overflow-hidden">
          <div className="container-custom max-w-4xl fade-up relative z-10">
            <Link
              href="/news"
              className="inline-flex items-center gap-3 text-xs font-heading tracking-[0.24em] uppercase text-slate-300 hover:text-sky-200 transition-colors mb-10 group"
            >
              <span className="h-px w-8 bg-white/30 group-hover:w-12 group-hover:bg-sky-300 transition-all duration-500" />
              Back to News
            </Link>

            <div className="flex flex-wrap items-center gap-4 mb-6">
              <span className="inline-flex items-center gap-1.5 bg-sky-400/15 border border-sky-300/40 px-3 py-1 text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-sky-200 rounded-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-300" />
                {post.category}
              </span>
              <span className="h-px w-8 bg-white/25" />
              <span className="font-heading text-[11px] font-medium tracking-[0.24em] uppercase text-slate-300">
                {new Date(post.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>

            <h1 className="font-heading font-extrabold text-white text-3xl sm:text-4xl md:text-5xl tracking-[-0.02em] leading-[1.12]">
              {post.title}
            </h1>

            {post.excerpt && (
              <p className="mt-7 text-base md:text-lg text-slate-200 font-body leading-relaxed max-w-3xl">
                {post.excerpt}
              </p>
            )}

            {/* Institutional Milestone Summary Strip */}
            <div className="mt-10 pt-8 border-t border-white/15 grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <p className="font-heading font-extrabold text-xl sm:text-2xl text-white leading-none">
                  1 of 7
                </p>
                <p className="font-heading text-[10px] font-semibold uppercase tracking-wider text-sky-200 mt-1.5">
                  Projects Funded
                </p>
              </div>
              <div>
                <p className="font-heading font-extrabold text-xl sm:text-2xl text-white leading-none">
                  2523
                </p>
                <p className="font-heading text-[10px] font-semibold uppercase tracking-wider text-sky-200 mt-1.5">
                  TÜBİTAK–NRF Programme
                </p>
              </div>
              <div>
                <p className="font-heading font-extrabold text-xl sm:text-2xl text-white leading-none">
                  TR &times; KR
                </p>
                <p className="font-heading text-[10px] font-semibold uppercase tracking-wider text-sky-200 mt-1.5">
                  Bilateral Partnership
                </p>
              </div>
              <div>
                <p className="font-heading font-extrabold text-lg sm:text-xl text-white leading-none">
                  Dec 21, 2026
                </p>
                <p className="font-heading text-[10px] font-semibold uppercase tracking-wider text-sky-200 mt-1.5">
                  Official Results Date
                </p>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="pt-28 pb-12 md:pt-36 md:pb-16 border-b border-slate-200">
          <div className="container-custom max-w-4xl fade-up">
            <Link
              href="/news"
              className="inline-flex items-center gap-3 text-xs font-heading tracking-[0.24em] uppercase text-slate-600 hover:text-emerald-700 transition-colors mb-10 group"
            >
              <span className="h-px w-8 bg-slate-300 group-hover:w-12 group-hover:bg-emerald-600 transition-all duration-500" />
              Back to News
            </Link>

            <div className="flex items-center gap-4 mb-6">
              <span className="bg-emerald-700 px-2.5 py-1 text-[10px] font-heading font-semibold uppercase tracking-[0.18em] text-white rounded-sm">
                {post.category}
              </span>
              <span className="h-px w-8 bg-slate-300" />
              <span className="font-heading text-[11px] font-medium tracking-[0.24em] uppercase text-slate-500">
                {post.date}
              </span>
            </div>

            <h1 className="font-heading font-bold text-slate-900 text-3xl sm:text-4xl md:text-5xl tracking-[-0.02em] leading-[1.1]">
              {post.title}
            </h1>

            {post.excerpt && (
              <p className="mt-8 text-base md:text-lg text-slate-700 font-body leading-relaxed max-w-2xl">
                {post.excerpt}
              </p>
            )}
          </div>
        </section>
      )}

      {/* ── Article Body ───────────────────────────────────────── */}
      <article className="py-16 md:py-24 bg-white">
        <div className="container-custom max-w-3xl">
          {post.img_file_name && !isHonour && (
            isMilestone ? (
              <div className="max-w-lg mx-auto mb-12 md:mb-16 overflow-hidden rounded-md bg-[#051c33] shadow-2xl shadow-slate-900/20 border border-slate-200/80">
                <Image
                  src={`/news/img/${post.img_file_name}`}
                  alt={post.title}
                  width={800}
                  height={1001}
                  className="w-full h-auto block"
                  sizes="(max-width: 640px) 95vw, 512px"
                  priority
                />
              </div>
            ) : (
              <div className="relative aspect-[16/9] mb-12 md:mb-16 overflow-hidden rounded-sm bg-slate-100">
                <Image
                  src={`/news/img/${post.img_file_name}`}
                  alt={post.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 768px"
                  priority
                />
              </div>
            )
          )}

          <div className="prose prose-lg max-w-none text-slate-800 font-body">
            <MarkdownContent content={mdContent} />
          </div>

          <div className="mt-16 pt-10 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/news"
              className="inline-flex items-center gap-3 text-xs font-heading tracking-[0.24em] uppercase text-slate-600 hover:text-emerald-700 transition-colors group"
            >
              <span className="h-px w-8 bg-slate-300 group-hover:w-12 group-hover:bg-emerald-600 transition-all duration-500" />
              All News
            </Link>

            {post.slug === HONOUR_SLUG && (
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/pi"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-slate-200 hover:border-[#00549d] text-slate-700 hover:text-[#00549d] font-heading font-semibold text-xs uppercase tracking-wider transition-colors"
                >
                  <span>PI Profile</span>
                  <span>&rarr;</span>
                </Link>
                <a
                  href={DUET_LINKEDIN_POST_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[#0f172a] hover:bg-[#1e293b] text-amber-200 font-heading font-semibold text-xs uppercase tracking-wider transition-colors shadow-sm border border-amber-400/30"
                >
                  <span>Official LinkedIn Post</span>
                  <span>&nearr;</span>
                </a>
              </div>
            )}

            {post.slug === MILESTONE_SLUG && (
              <a
                href={SBTU_LINKEDIN_POST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[#072644] hover:bg-[#0a3a66] text-white font-heading font-semibold text-xs uppercase tracking-wider transition-colors shadow-sm"
              >
                <span>Official SBTÜ LinkedIn Post</span>
                <span>&nearr;</span>
              </a>
            )}
          </div>
        </div>
      </article>
    </>
  );
}
