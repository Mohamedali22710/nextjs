// src/app/products/page.tsx
import Image from 'next/image';
import { Suspense } from 'react';

// 1. تحديد الـ Interfaces بدقة أكبر للصور والأسعار
interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  category: string;
}

interface DummyJsonResponse {
  products: Product[];
}

// مكون منفصل لجلب البيانات (Server Component)
async function ProductList() {
  // استخدام cache: 'no-store' يحول الصفحة لـ SSR (بيانات طازجة دائماً)
  const res = await fetch('https://dummyjson.com/products', { cache: 'no-store' });
  const data: DummyJsonResponse = await res.json();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {data.products.map((product) => (
        <div key={product.id} className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-lg hover:border-blue-500/50 transition-colors group">
          <div className="relative h-48 w-full mb-4 overflow-hidden rounded-lg bg-slate-800">
            <Image 
              src={product.thumbnail} 
              alt={product.title}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-300"
            />
          </div>
          <h2 className="text-white font-bold text-lg mb-1">{product.title.toUpperCase()}</h2>
          <div className="flex justify-between items-center mt-4">
            <span className="text-blue-400 font-bold">${product.price}</span>
            <span className="text-xs text-slate-500 bg-slate-800 px-2 py-1 rounded">{product.category}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <div className="p-8 bg-slate-950 min-h-screen text-slate-200">
      <header className="mb-10 border-b border-slate-800 pb-6">
        <h1 className="text-3xl font-extrabold text-white tracking-tight">Marketplace</h1>
        <p className="text-slate-400 mt-2">Explore our latest items with real-time updates.</p>
      </header>

      {/* 2. الـ Suspense هو ما يمنع ريفريش الصفحة كاملة عند التحميل */}
      <Suspense fallback={<ProductSkeleton />}>
        <ProductList />
      </Suspense>
    </div>
  );
}

// شكل بسيط للتحميل (Loading State) يظهر مكان المنتجات فقط
function ProductSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="bg-slate-900 h-80 rounded-xl border border-slate-800"></div>
      ))}
    </div>
  );
}