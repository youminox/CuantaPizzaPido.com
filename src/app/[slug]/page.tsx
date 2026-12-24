import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/ArticleLayout";
import ClusterHubView from "@/components/ClusterHubView";
import {
  getAllRenderableSlugs,
  getArticleBySlug,
  getPublishedArticlesByCluster,
  getRelatedPublishedArticles,
  isArticlePublished,
} from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateStaticParams() {
  const clusterSlugs = CLUSTERS.map((c) => ({ slug: c.id }));
  const articleSlugs = getAllRenderableSlugs().map((slug) => ({ slug }));
  return [...clusterSlugs, ...articleSlugs];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const cluster = CLUSTERS.find((c) => c.id === slug);
  if (cluster) {
    return {
      title: `${cluster.name} — Guías y Comparativas`,
      description: cluster.description,
      alternates: { canonical: `${SITE_URL}/${cluster.id}/` },
      robots: { index: true, follow: true },
      openGraph: {
        type: "website",
        locale: "es_ES",
        url: `${SITE_URL}/${cluster.id}/`,
        title: `${cluster.name} | ${SITE_DOMAIN}`,
        description: cluster.description,
      },
    };
  }

  const article = getArticleBySlug(slug);
  if (!article) {
    return { title: "Página no encontrada", robots: { index: false, follow: false } };
  }

  const published = isArticlePublished(article);
  const canonicalUrl = `${SITE_URL}/${article.slug}/`;

  return {
    title: { absolute: `${article.title} | ${SITE_DOMAIN}` },
    description: article.metaDescription,
    alternates: { canonical: canonicalUrl },
    robots: published ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      type: "article",
      locale: "es_ES",
      url: canonicalUrl,
      title: article.title,
      description: article.metaDescription,
      publishedTime: article.releaseAt,
      modifiedTime: article.updatedAt || article.releaseAt,
      ...(article.image ? { images: [`${SITE_URL}${article.image}`] } : {}),
    },
  };
}

export default async function DynamicSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const cluster = CLUSTERS.find((c) => c.id === slug);
  if (cluster) {
    const articles = getPublishedArticlesByCluster(cluster.id);
    return <ClusterHubView cluster={cluster} articles={articles} page={1} />;
  }

  const article = getArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const published = isArticlePublished(article);
  const related = getRelatedPublishedArticles(
    article.slug,
    article.cluster,
    article.relatedSlugs || [],
    6
  );

  return <ArticleLayout article={article} related={related} isPublished={published} />;
}
