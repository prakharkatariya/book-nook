import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 px-6 py-16 text-white shadow">
        <h1 className="text-3xl font-extrabold sm:text-4xl">
          Welcome to BookNook
        </h1>
        <p className="mt-3 max-w-2xl text-blue-100">
          A simple product manager to add, browse, edit, and delete items. Start by viewing the catalog or create a new product.
        </p>
        <div className="mt-6 flex gap-3">
          <Link
            href="/products"
            className="rounded bg-white px-5 py-2.5 text-sm font-medium text-blue-700 shadow hover:bg-blue-50"
          >
            Browse Products
          </Link>
          <Link
            href="/products"
            className="rounded bg-blue-500 px-5 py-2.5 text-sm font-medium text-white shadow hover:bg-blue-400"
          >
            Add Product
          </Link>
        </div>
      </section>


      {/* Secondary CTA */}
      <section className="rounded-lg border bg-white p-6 shadow">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h3 className="text-lg font-semibold">Ready to manage products?</h3>
            <p className="text-sm text-gray-600">
              Jump into the dashboard to add your first product or browse the list.
            </p>
          </div>
          <Link
            href="/products"
            className="rounded bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
          >
            Go to Products
          </Link>
        </div>
      </section>
    </div>
  );
}
