import ProductCard from '../components/ProductCard'

export default async function Page() {
  const res = await fetch('https://fakestoreapi.com/products');
  const products = await res.json()

  return (
    <section>
      <h1 className="text-2xl font-bold mb-4">Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  )
}
