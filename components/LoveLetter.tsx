
import React, { useState } from 'react';
import { generateLoveLetter } from '../services/gemini';

const LoveLetter: React.FC = () => {
  const [target, setTarget] = useState('');
  const [tone, setTone] = useState('romántico y apasionado');
  const [context, setContext] = useState('');
  const [letter, setLetter] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await generateLoveLetter(target, tone, context);
      setLetter(result);
    } catch (error) {
      console.error(error);
      alert("Hubo un error generando tu carta.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4 animate-fadeIn">
      {!letter ? (
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-xl space-y-6 border border-pink-100">
          <h2 className="text-3xl font-romantic text-pink-600 text-center">Escribe desde el corazón</h2>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">¿Para quién es?</label>
            <input
              required
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-pink-400 focus:border-transparent outline-none"
              placeholder="Ej: Mi amada Sofía"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tono de la carta</label>
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-pink-400 outline-none"
            >
              <option value="romántico y apasionado">Romántico y Apasionado</option>
              <option value="dulce y tierno">Dulce y Tierno</option>
              <option value="divertido y juguetón">Divertido y Juguetón</option>
              <option value="profundo y poético">Profundo y Poético</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Contexto (Opcional)</label>
            <textarea
              value={context}
              onChange={(e) => setContext(e.target.value)}
              className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-pink-400 outline-none h-32"
              placeholder="Cuéntanos algún recuerdo o detalle especial..."
            />
          </div>
          <button
            disabled={loading}
            className="w-full bg-pink-500 text-white py-4 rounded-xl font-bold text-lg hover:bg-pink-600 transition-colors disabled:opacity-50"
          >
            {loading ? "Inspirándome..." : "Generar Carta Mágica"}
          </button>
        </form>
      ) : (
        <div className="bg-white p-10 rounded-3xl shadow-2xl border-4 border-double border-pink-200 animate-fadeIn scale-up">
          <div className="prose prose-pink max-w-none whitespace-pre-wrap font-serif text-gray-800 leading-relaxed italic">
            {letter}
          </div>
          <div className="mt-8 flex space-x-4">
            <button
              onClick={() => setLetter('')}
              className="flex-1 border-2 border-pink-500 text-pink-500 py-3 rounded-xl font-bold hover:bg-pink-50 transition-colors"
            >
              Escribir otra
            </button>
            <button
              onClick={() => {
                navigator.clipboard.writeText(letter);
                alert("Copiada al portapapeles");
              }}
              className="flex-1 bg-pink-500 text-white py-3 rounded-xl font-bold hover:bg-pink-600 transition-colors"
            >
              Copiar Carta
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LoveLetter;
