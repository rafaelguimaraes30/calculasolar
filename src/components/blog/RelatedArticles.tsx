import { TrackedCtaLink } from "@/components/analytics/TrackedCtaLink";
import {
  getClusterExploreLinks,
  getRelatedArticles,
  getRelatedMunicipioLinks,
} from "@/lib/blog/articles";
import Link from "next/link";

interface RelatedArticlesProps {
  slug: string;
}

export function RelatedArticles({ slug }: RelatedArticlesProps) {
  const related = getRelatedArticles(slug, 3);
  const explore = getClusterExploreLinks(slug);
  const municipios = getRelatedMunicipioLinks(slug, 3);

  if (related.length === 0 && explore.length === 0 && municipios.length === 0) {
    return null;
  }

  return (
    <section className="mt-12 rounded-2xl border border-navy-800/10 bg-white p-6">
      {related.length > 0 && (
        <>
          <h2 className="text-lg font-bold text-navy-900">Artigos relacionados</h2>
          <ul className="mt-4 space-y-3">
            {related.map((article) => (
              <li key={article.slug}>
                <Link
                  href={`/blog/${article.slug}`}
                  className="text-sm font-medium text-navy-800 transition-colors hover:text-solar-600"
                >
                  {article.title}
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}

      {municipios.length > 0 && (
        <div className={related.length > 0 ? "mt-6" : undefined}>
          <h3 className="text-sm font-bold uppercase tracking-wider text-navy-900">
            Energia solar por cidade
          </h3>
          <ul className="mt-3 flex flex-wrap gap-3 text-sm">
            {municipios.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-medium text-solar-600 hover:text-solar-600/80"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-5 flex flex-wrap gap-4 text-sm">
        {explore.map((link) =>
          link.href === "/simulador" ? (
            <TrackedCtaLink
              key={link.href}
              href={link.href}
              location="blog_related"
              className="font-medium text-solar-600 hover:text-solar-600/80"
            >
              {link.label}
            </TrackedCtaLink>
          ) : (
            <Link
              key={link.href}
              href={link.href}
              className="font-medium text-solar-600 hover:text-solar-600/80"
            >
              {link.label}
            </Link>
          ),
        )}
      </div>
    </section>
  );
}
