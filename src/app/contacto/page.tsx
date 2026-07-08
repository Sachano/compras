'use client';

import { useState } from 'react';

export default function Contacto() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: any) => {
    e.preventDefault();
    // Aquí iría la lógica para enviar el mensaje
    alert('Mensaje enviado (placeholder)');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Contacto</h1>
      <div className="max-w-md mx-auto">
        <form onSubmit={handleSubmit} className="bg-gradient-to-br from-white to-passion-red/5 p-6 rounded-lg shadow-sm border border-passion-red/30">
          <div className="mb-4">
            <label htmlFor="name" className="block text-gray-700">Nombre</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-passion-red"
            />
          </div>
          <div className="mb-4">
            <label htmlFor="email" className="block text-gray-700">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-passion-red"
            />
          </div>
          <div className="mb-4">
            <label htmlFor="message" className="block text-gray-700">Mensaje</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-passion-red"
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-passion-red to-passion-red-light text-white py-2 rounded hover:from-passion-red-dark hover:to-passion-red transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Enviar Mensaje
          </button>
        </form>
      </div>
    </div>
  );
}