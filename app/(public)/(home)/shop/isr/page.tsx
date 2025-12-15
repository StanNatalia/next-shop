import { ProductCard } from "@/app/components/ProductCard";
import { API_URL } from "@/src/constants";

export default async function ShopISRPage() {
  const response = await fetch(API_URL, {
    next: { revalidate: 300 },
  });
  const products = (await response.json()) as Product[];

  return (
    <div className="grid grid-cols-3 gap-4">
      {products.map((product) => (
        <ProductCard key={product.id} {...product} />
      ))}
    </div>
  );
}
