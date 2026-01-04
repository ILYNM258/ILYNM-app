
import React, { useState } from 'react';
import { visualizeDream } from '../services/gemini';

const DreamVisualizer: React.FC = () => {
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleVisualize = async () => {
    if (!description) return;
    setLoading(true);
    try {
      const img = await visualizeDream(description);
      setImage(img);
    } catch (error) {
      console.error(error);
      alert("Error al generar la imagen.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-4 animate-fadeIn">
      <div className="bg-white p-8 rounded-3xl shadow-xl border border-purple-100">
        <h2 className="text-3xl font-romantic text-purple-600 text-center mb-6">Pintando tus Recuerdos</h2>
        
        {image ? (
          <div className="space-y-6">
            <img src={image} alt="Visualización" className="w-full rounded-2xl shadow-lg border-4 border-purple-200" />
            <p className="text-center italic text-gray-600">"{description}"</p>
            <button
              onClick={() => { setImage(''); setDescription(''); }}
              className="w-full border-2 border-purple-500 text-purple-500 py-3 rounded-xl font-bold"
            >
              Visualizar otro recuerdo
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <p className="text-gray-600 text-center">
              Describe un momento especial que hayas vivido con tu persona amada y la IA lo convertirá en arte.
            </p>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-4 rounded-xl border-2 border-purple-50 border focus:border-purple-300 outline-none h-40"
              placeholder="Ej: Caminando por la playa al atardecer, cogidos de la mano bajo un cielo color lavanda..."
            />
            <button
              disabled={loading || !description}
              onClick={handleVisualize}
              className="w-full bg-purple-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-purple-700 transition-colors disabled:opacity-50"
            >
              {loading ? "Pintando tu recuerdo..." : "Visualizar Recuerdo"}
            </button>
            {loading && (
              <div className="flex flex-col items-center space-y-2 mt-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
                <p className="text-sm text-purple-600 animate-pulse">Mezclando colores mágicos...</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default DreamVisualizer;
