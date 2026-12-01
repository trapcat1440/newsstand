
import Image from "next/image"

const REVIEWS = [
  {
    id: 1,
    title: "The Future of Independent Print",
    magazine: "Magazine Name",
    category: "Culture & Design",
    date: "December 2026",
    rating: 5,
    cover: "/reviews/The Excellent Place(Edited) (Magazines (Large)).jpeg",
    excerpt:
      "A beautifully produced publication that celebrates independent thinking, striking photography and thoughtful editorial.",
    review:
      "This issue demonstrates everything that makes independent publishing special. The photography is excellent, the writing is engaging and the overall design makes it a pleasure to read.",
    verdict: "A brilliant addition to any magazine collection.",
    productLink: "/",
  },
  {
    id: 2,
    title: "A Fresh Perspective",
    magazine: "Another Magazine",
    category: "Art & Photography",
    date: "December 2026",
    rating: 4,
    cover: "/reviews/magazine-2.jpg",
    excerpt:
      "An interesting mix of visual storytelling, creative ideas and independent voices.",
    review:
      "A strong issue with plenty to explore. Its visual approach is particularly impressive, making this a publication worth discovering.",
    verdict: "Well worth picking up.",
    productLink: "/",
  },
]

export default function ReviewsPage() {
  return (
    <main className="min-h-screen bg-background px-4 py-14 md:px-6 md:py-20">
      <div className="mx-auto max-w-7xl">

        {/* PAGE HEADER */}
        <div className="border-b-2 border-foreground pb-10">
          <p className="mb-6 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-primary">
            <span className="size-2 bg-primary" />
            Independent Editorial
          </p>

          <h1 className="font-display text-7xl font-black uppercase leading-[0.85] tracking-tight md:text-9xl">
            Reviews<span className="text-primary">.</span>
          </h1>

          <div className="mt-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              Honest opinions. Great publications. Discover the magazines
              worth picking up, reading and collecting.
            </p>

            <p className="text-sm font-bold uppercase tracking-widest">
              The Newsstand Review Desk
            </p>
          </div>
        </div>

        {/* FEATURED REVIEW */}
        {REVIEWS[0] && (
          <section className="grid gap-8 border-b-2 border-foreground py-12 md:grid-cols-2 md:gap-12">
            <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden border-2 border-foreground bg-muted shadow-[10px_10px_0_#888]">
              <Image
                src={REVIEWS[0].cover}
                alt={`${REVIEWS[0].magazine} magazine cover`}
                fill
                priority
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            <div className="flex flex-col justify-center">
              <p className="mb-4 text-sm font-bold uppercase tracking-widest text-primary">
                Featured Review / {REVIEWS[0].category}
              </p>

              <h2 className="font-display text-4xl font-black uppercase leading-[0.95] md:text-6xl">
                {REVIEWS[0].title}
              </h2>

              <p className="mt-4 text-sm font-bold uppercase tracking-widest text-muted-foreground">
                {REVIEWS[0].magazine} · {REVIEWS[0].date}
              </p>

              <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
                {REVIEWS[0].excerpt}
              </p>

              <div className="mt-6">
                <p className="text-sm font-bold uppercase tracking-widest">
                  Our Rating
                </p>
                <p className="mt-2 text-2xl tracking-widest text-primary">
                  {"★".repeat(REVIEWS[0].rating)}
                  {"☆".repeat(5 - REVIEWS[0].rating)}
                </p>
              </div>

              <div className="mt-8 border-l-4 border-primary bg-muted p-5">
                <p className="text-sm font-bold uppercase tracking-widest">
                  The Verdict
                </p>
                <p className="mt-2 text-lg font-medium">
                  {REVIEWS[0].verdict}
                </p>
              </div>

              <a
                href={REVIEWS[0].productLink}
                className="mt-8 inline-flex w-fit border-2 border-foreground bg-foreground px-6 py-4 text-sm font-bold uppercase tracking-widest text-background shadow-[0_6px_0_#888] transition-all hover:-translate-y-1 hover:bg-primary hover:text-primary-foreground"
              >
                Discover This Magazine →
              </a>
            </div>
          </section>
        )}

        {/* ALL REVIEWS */}
        <section className="py-14">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-widest text-primary">
                Independent Opinions
              </p>
              <h2 className="font-display text-4xl font-black uppercase md:text-6xl">
                Latest Reviews
              </h2>
            </div>

            <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
              {REVIEWS.length} Reviews
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {REVIEWS.slice(1).map((review) => (
              <article key={review.id} className="group">
                <div className="relative aspect-[3/4] overflow-hidden border-2 border-foreground bg-muted shadow-[7px_7px_0_#888] transition-all group-hover:-translate-y-1 group-hover:shadow-[10px_10px_0_#888]">
                  <Image
                    src={review.cover}
                    alt={`${review.magazine} magazine cover`}
                    fill
                    className="object-contain transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>

                <div className="mt-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-primary">
                    {review.category} / {review.date}
                  </p>

                  <h3 className="mt-3 font-display text-3xl font-black uppercase leading-none">
                    {review.title}
                  </h3>

                  <p className="mt-2 text-sm font-bold uppercase tracking-widest text-muted-foreground">
                    {review.magazine}
                  </p>

                  <p className="mt-4 leading-relaxed text-muted-foreground">
                    {review.excerpt}
                  </p>

                  <p className="mt-4 text-lg tracking-widest text-primary">
                    {"★".repeat(review.rating)}
                    {"☆".repeat(5 - review.rating)}
                  </p>

                  <p className="mt-3 border-l-2 border-primary pl-4 text-sm font-medium">
                    {review.verdict}
                  </p>

                  <a
                    href={review.productLink}
                    className="mt-6 inline-block border-b-2 border-foreground pb-1 text-sm font-bold uppercase tracking-widest transition-colors hover:text-primary"
                  >
                    View Magazine →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* FOOTER STRIP */}
        <div className="border-y-2 border-foreground bg-primary px-6 py-8 text-center text-primary-foreground">
          <p className="font-display text-3xl font-black uppercase md:text-5xl">
            Independent. Original. Worth Reading.
          </p>
        </div>

      </div>
    </main>
  )
}

