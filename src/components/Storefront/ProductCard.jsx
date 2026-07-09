import { useState } from 'react';
import { Eye, MessageCircle } from 'lucide-react';
import ProductModal from './ProductModal';

export default function ProductCard({ product }) {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md dark:shadow-gray-900 overflow-hidden hover:shadow-xl dark:hover:shadow-gray-900 transition-all duration-300 group flex flex-col">

        {/* Imagen con overlay "Ver" al hover */}
        <div className="relative w-full h-52 bg-cream-50 dark:bg-gray-700 overflow-hidden flex-shrink-0">
          <img
            src={product.rutaImagen}
            alt={product.nombre}
            loading="lazy"
            decoding="async"
            width={300}
            height={200}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/300x200/EDD9B0/B8781E?text=Producto';
            }}
          />

          {/* Badge categoría */}
          <span className="absolute top-3 left-3 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm text-cream-700 dark:text-cream-400 text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
            {product.categoria}
          </span>

          {/* Overlay con botón "Ver" al hover */}
          <div className="absolute inset-0 bg-gray-900/0 group-hover:bg-gray-900/30 transition-all duration-300 flex items-center justify-center">
            <button
              onClick={() => setShowModal(true)}
              className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm text-gray-800 dark:text-white text-sm font-bold px-5 py-2.5 rounded-xl shadow-lg flex items-center gap-2 hover:bg-white hover:scale-105"
            >
              <Eye size={16} />
              Ver producto
            </button>
          </div>

          {/* Overlay agotado */}
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-gray-900/50 flex items-center justify-center">
              <span className="bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 font-bold px-5 py-2 rounded-full text-sm shadow">
                Agotado
              </span>
            </div>
          )}
        </div>

        {/* Contenido */}
        <div className="p-5 flex flex-col flex-1">
          <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1 line-clamp-1">
            {product.nombre}
          </h3>

          {product.descripcion ? (
            <p className="text-sm text-gray-400 dark:text-gray-500 mb-3 line-clamp-2 flex-1">
              {product.descripcion}
            </p>
          ) : (
            <div className="flex-1" />
          )}

          <div className="flex justify-between items-center mb-4">
            <span className="text-2xl font-extrabold text-cream-600 dark:text-cream-400">
              ${product.precio.toLocaleString('es-MX', { minimumFractionDigits: 2 })}
            </span>
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
              product.stock > 10
                ? 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400'
                : product.stock > 0
                ? 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400'
                : 'bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400'
            }`}>
              {product.stock > 0 ? `${product.stock} disponibles` : 'Sin stock'}
            </span>
          </div>

          {/* Botones */}
          <div className="flex gap-2">
            <button
              onClick={() => setShowModal(true)}
              className="flex-1 py-2.5 px-3 rounded-xl border-2 border-cream-200 dark:border-gray-600 text-cream-700 dark:text-cream-400 hover:border-cream-500 hover:bg-cream-50 dark:hover:bg-gray-700 font-semibold text-sm flex items-center justify-center gap-1.5 transition-all duration-200"
            >
              <Eye size={15} />
              Ver
            </button>
            <button
              onClick={() => setShowModal(true)}
              disabled={product.stock === 0}
              className={`flex-[2] py-2.5 px-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-200 text-sm ${
                product.stock > 0
                  ? 'bg-[#25D366] hover:bg-[#1ebe5d] active:scale-95 text-white shadow-md shadow-green-200 dark:shadow-green-900'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed'
              }`}
            >
              <MessageCircle size={16} />
              {product.stock > 0 ? 'Pedir' : 'No disponible'}
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <ProductModal
          product={product}
          onClose={() => setShowModal(false)}
          onAddToCart={() => setShowModal(false)}
        />
      )}
    </>
  );
}
