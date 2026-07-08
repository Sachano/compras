'use client';

import { useState, useEffect } from 'react';

export default function Blog() {
  const [articulos, setArticulos] = useState([]);

  useEffect(() => {
    fetch('/api/blog')
      .then(res => res.json())
      .then(data => setArticulos(data.articulos))
      .catch(err => console.error('Error fetching blog:', err));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Blog</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {articulos.map((articulo: any) => (
          <div key={articulo.id} className="bg-gradient-to-br from-white to-passion-red/5 p-6 rounded-lg shadow-sm border border-passion-red/30 hover:border-passion-red/50 transition-all duration-300 animate-slideUp">
            <h3 className="text-lg font-medium text-gray-900">{articulo.titulo}</h3>
            <p className="text-gray-600 mt-2">{articulo.resumen}</p>
            <p className="text-sm text-gray-500 mt-4">{articulo.fecha}</p>
            <a href={`/blog/${articulo.id}`} className="text-passion-red mt-4 inline-block font-medium hover:underline">Leer más</a>
          </div>
        ))}
      </div>
    </div>
  );
}