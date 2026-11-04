import { categories, isCollection, products, type Category, type Product } from '@/data/products';

type Props = { category?: Category; product?: Product };

/**
 * /products/[slug]/ serves both multi-product collections (e.g. /products/pamp/) and
 * individual products (e.g. /products/pamp-100g/, /products/tt-bar/).
 */
export function productStaticPaths() {
  const collections = categories
    .filter((c) => isCollection(c.slug))
    .map((c) => ({ params: { slug: c.slug }, props: { category: c } satisfies Props }));
  const items = products.map((p) => ({ params: { slug: p.slug }, props: { product: p } satisfies Props }));
  return [...collections, ...items];
}
