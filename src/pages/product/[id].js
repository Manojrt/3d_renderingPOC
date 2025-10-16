import dynamic from "next/dynamic";
import { useRouter } from "next/router";

const ARViewer = dynamic(() => import("../../components/ARViewer"), {
  ssr: false,
});

export default function ProductPage() {
  const { query } = useRouter();
  const id = query.id || "chair-02";

  const glbUrl = `/models/${id}.glb`;
  const usdzUrl = `/models/${id}.usdz`; // make sure you export USDZ for iOS
  const altText = "3D Model of product";

  return (
    <main className="max-w-4xl mx-auto p-6">
      <h1 className="text-xl font-bold">Product: {id}</h1>

      {/* 3D Viewer (fallback) */}
      <div style={{ height: 600 }} className="mt-4 border rounded mb-6">
        <ARViewer glbSrc={glbUrl} usdzSrc={usdzUrl} alt={altText} />
      </div>

      {/* Buy button */}
      <div className="mt-4">
        <button className="px-4 py-2 bg-blue-600 text-white rounded">
          Add to cart
        </button>
      </div>
    </main>
  );
}
