import Link from "next/link";

export default function Home() {
  const products = [
    { id: "chair-02", title: "Modern Chair", price: 129 },
    { id: "lamp-01", title: "Desk Lamp", price: 49 },
  ];

  return (
    <main className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">3D Shop — Demo</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {products.map((p) => (
          // <Link key={p.id} href={`/product/${p.id}`}>
          //   <a className="border rounded p-4 hover:shadow">
          //     <h3 className="font-semibold">{p.title}</h3>
          //     <p>₹{p.price}</p>
          //   </a>
          // </Link>
          <Link
            key={p.id}
            href={`/product/${p.id}`}
            className="border rounded p-4 hover:shadow block"
          >
            <h3 className="font-semibold">{p.title}</h3>
            <p>₹{p.price}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
