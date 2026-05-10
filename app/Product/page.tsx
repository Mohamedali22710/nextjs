import { Suspense } from "react";
;
import { Product } from "@/types/product";
import Filter from "../Components/Filter";
import ProductList from "../Components/productList";

// 1. دالة جلب البيانات من السيرفر
async function getProducts(): Promise<Product[]> {
  const res = await fetch("https://dummyjson.com/products", {
    next: { revalidate: 3600 }, // تحديث البيانات كل ساعة
  });

  if (!res.ok) throw new Error("Failed to fetch products");
  const data = await res.json();
  return data.products;
}

// 2. واجهة الـ Props لـ Next.js 15 (searchParams كـ Promise)
interface PageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function ProductsPage({ searchParams }: PageProps) {
  // جلب البيانات والـ Params في نفس الوقت (Server Side)
  const [products, params] = await Promise.all([getProducts(), searchParams]);
  
  const currentFilter = params.category ?? "all";

  // منطق الفلترة
  const filteredProducts = currentFilter === "all"
    ? products
    : products.filter((p) => p.category.toLowerCase() === currentFilter.toLowerCase());

  return (
    <div className="p-8 bg-slate-950 min-h-screen text-slate-200">
      {/* Header القسم العلوي */}
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-black text-white mb-4 tracking-tight uppercase">
          Marketplace
        </h1>
        <p className="text-slate-500 max-w-2xl mx-auto text-lg">
          Explore our premium collection of products with real-time filtering and high-fidelity design.
        </p>
      </header>

      {/* مكون الفلترة (Client Component) */}
      <Filter />

      {/* قائمة المنتجات مع Suspense للتحميل السلس */}
      <Suspense key={currentFilter} fallback={<ProductSkeleton />}>
        <ProductList products={filteredProducts} />
      </Suspense>
    </div>
  );
}

// 3. مكون الـ Skeleton (بيظهر وقت ما الداتا بتتحمل أو الفلتر بيتغير)
function ProductSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 animate-pulse">
      {[...Array(8)].map((_, i) => (
        <div 
          key={i} 
          className="bg-slate-900 border border-slate-800 h-[400px] rounded-2xl"
        >
          <div className="aspect-square bg-slate-800 rounded-t-2xl mb-4"></div>
          <div className="p-4 space-y-3">
            <div className="h-4 bg-slate-800 rounded w-3/4"></div>
            <div className="h-3 bg-slate-800 rounded w-full"></div>
            <div className="h-3 bg-slate-800 rounded w-5/6"></div>
            <div className="flex justify-between pt-4">
              <div className="h-6 bg-slate-800 rounded w-1/4"></div>
              <div className="h-6 bg-slate-800 rounded w-1/4"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}