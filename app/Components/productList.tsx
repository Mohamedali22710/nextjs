// components/ProductList.tsx

import { Product } from "@/types/product";
import Image from "next/image";

interface ProductListProps {
  products: Product[];
}

export default function ProductList({ products }: ProductListProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-slate-500">
        <p className="text-xl font-medium">No products found in this category</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <div
          key={product.id}
          className="group bg-slate-900 border border-slate-800 p-4 rounded-2xl shadow-lg hover:border-blue-500/50 hover:shadow-blue-500/5 transition-all duration-300 flex flex-col"
        >
          {/* الصورة مع Container ثابت */}
          <div className="relative aspect-square mb-4 overflow-hidden rounded-xl bg-slate-800">
            <Image
              src={product.thumbnail}
              alt={product.title}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            />
          </div>

          {/* النصوص والبيانات */}
          <div className="flex flex-col flex-grow">
            <div className="flex justify-between items-start mb-2">
              <h2 className="font-bold text-white text-lg line-clamp-1 group-hover:text-blue-400 transition-colors">
                {product.title}
              </h2>
            </div>
            
            <p className="text-slate-400 text-sm line-clamp-2 mb-4 flex-grow">
              {product.description}
            </p>

            <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-800">
              <span className="text-blue-400 font-bold text-xl">
                ${product.price}
              </span>
              <span className="text-[10px] uppercase tracking-tighter text-slate-500 bg-slate-950 px-2 py-1 rounded border border-slate-800">
                {product.category}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}