
import React from 'react';
import { AppView } from '../types';

interface MenuProps {
  onSelect: (view: AppView) => void;
}

const Menu: React.FC<MenuProps> = ({ onSelect }) => {
  const options = [
    {
      id: AppView.EXAM_SIM,
      title: "Simulacro Completo",
      description: "Examen aleatorio de 100 preguntas con tiempo límite.",
      icon: "📝",
      color: "bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100"
    },
    {
      id: AppView.SECTION_PRACTICE,
      title: "Práctica por Sección",
      description: "Entrena áreas específicas: Lógica, General o Socioemocional.",
      icon: "🎯",
      color: "bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100"
    },
    {
      id: AppView.READING_STUDY,
      title: "Comprensión Lectora",
      description: "Lee textos seleccionados y responde preguntas de análisis.",
      icon: "📖",
      color: "bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100"
    }
  ];

  return (
    <div className="max-w-md mx-auto space-y-4 px-4 pb-12 animate-fadeIn">
      <p className="text-center text-gray-500 mb-8 font-medium">¿Qué deseas practicar hoy?</p>
      {options.map((opt) => (
        <button
          key={opt.id}
          onClick={() => onSelect(opt.id)}
          className={`w-full p-6 rounded-3xl border-2 ${opt.color} transition-all transform hover:-translate-y-1 hover:shadow-xl active:scale-95 text-left flex items-center space-x-6`}
        >
          <span className="text-5xl">{opt.icon}</span>
          <div>
            <h3 className="font-bold text-xl mb-1">{opt.title}</h3>
            <p className="text-sm opacity-80 leading-tight">{opt.description}</p>
          </div>
        </button>
      ))}
    </div>
  );
};

export default Menu;
