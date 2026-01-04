
import React, { useState } from 'react';
import { getQuestionsByCategory } from '../services/questionService';
import { Question, Category } from '../types';

const SectionPractice: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [currentQuestions, setCurrentQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAns, setSelectedAns] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const startPractice = (cat: Category) => {
    const questions = getQuestionsByCategory(cat);
    // Mezclamos un poco para que sea dinámico
    const shuffled = [...questions].sort(() => Math.random() - 0.5);
    setCurrentQuestions(shuffled);
    setSelectedCategory(cat);
    setCurrentIdx(0);
    setScore(0);
    setIsFinished(false);
    resetQuestionState();
  };

  const resetQuestionState = () => {
    setSelectedAns(null);
    setIsAnswered(false);
  };

  const handleCheck = () => {
    if (selectedAns === null) return;
    setIsAnswered(true);
    if (selectedAns === currentQuestions[currentIdx].correctAnswer) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < currentQuestions.length) {
      setCurrentIdx(currentIdx + 1);
      resetQuestionState();
    } else {
      setIsFinished(true);
    }
  };

  if (!selectedCategory) {
    return (
      <div className="max-w-2xl mx-auto p-4 animate-fadeIn">
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-emerald-100">
          <h2 className="text-3xl font-bold text-emerald-600 text-center mb-8">Selecciona una Categoría</h2>
          <div className="grid gap-4">
            {[
              { id: 'LOGIC', label: 'Razonamiento Lógico', icon: '🧠', color: 'hover:bg-blue-50 border-blue-100' },
              { id: 'GENERAL', label: 'Conocimientos Generales', icon: '🌍', color: 'hover:bg-purple-50 border-purple-100' },
              { id: 'SOCIO_EMOTIONAL', label: 'Habilidades Socioemocionales', icon: '🤝', color: 'hover:bg-pink-50 border-pink-100' }
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => startPractice(cat.id as Category)}
                className={`p-6 rounded-2xl border-2 text-left flex items-center space-x-4 transition-all hover:shadow-md ${cat.color}`}
              >
                <span className="text-3xl">{cat.icon}</span>
                <span className="font-bold text-gray-700 text-lg">{cat.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (isFinished) {
    return (
      <div className="max-w-xl mx-auto p-4 animate-fadeIn">
        <div className="bg-white p-10 rounded-3xl shadow-xl text-center border-4 border-emerald-50">
          <div className="text-6xl mb-4">🏆</div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">¡Práctica Finalizada!</h2>
          <p className="text-gray-500 mb-6">Has completado la sección de {selectedCategory}</p>
          <div className="text-5xl font-bold text-emerald-600 mb-8">{score} / {currentQuestions.length}</div>
          <button
            onClick={() => setSelectedCategory(null)}
            className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold hover:bg-emerald-700 transition-colors shadow-lg"
          >
            Volver a Categorías
          </button>
        </div>
      </div>
    );
  }

  const q = currentQuestions[currentIdx];

  return (
    <div className="max-w-2xl mx-auto p-4 animate-fadeIn">
      <div className="bg-white p-8 rounded-3xl shadow-xl border border-emerald-100 relative overflow-hidden">
        <div className="flex justify-between items-center mb-8">
          <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest">
            {selectedCategory}
          </span>
          <span className="text-gray-400 font-bold text-sm">Pregunta {currentIdx + 1} de {currentQuestions.length}</span>
        </div>

        <h3 className="text-xl font-bold text-gray-800 mb-8 leading-tight">{q.question}</h3>

        <div className="space-y-3">
          {q.options.map((opt, idx) => (
            <button
              key={idx}
              disabled={isAnswered}
              onClick={() => setSelectedAns(idx)}
              className={`w-full p-5 rounded-2xl border-2 text-left transition-all flex items-center space-x-4 ${
                isAnswered 
                  ? idx === q.correctAnswer 
                    ? 'border-green-500 bg-green-50 text-green-800 shadow-sm'
                    : idx === selectedAns 
                      ? 'border-red-500 bg-red-50 text-red-800'
                      : 'border-gray-50 opacity-50'
                  : selectedAns === idx 
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-700 shadow-md ring-2 ring-emerald-100'
                    : 'border-gray-100 hover:border-emerald-200 text-gray-600'
              }`}
            >
              <span className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${
                isAnswered && idx === q.correctAnswer ? 'bg-green-500 text-white' :
                isAnswered && idx === selectedAns ? 'bg-red-500 text-white' :
                selectedAns === idx ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-400'
              }`}>
                {String.fromCharCode(65 + idx)}
              </span>
              <span className="flex-1 font-medium">{opt}</span>
            </button>
          ))}
        </div>

        {isAnswered && q.explanation && (
          <div className="mt-6 p-4 bg-blue-50 rounded-2xl border border-blue-100 text-sm text-blue-800 italic animate-fadeIn">
            <strong>Explicación:</strong> {q.explanation}
          </div>
        )}

        <div className="mt-10">
          {!isAnswered ? (
            <button
              disabled={selectedAns === null}
              onClick={handleCheck}
              className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-emerald-700 disabled:opacity-50 shadow-lg transition-all"
            >
              Comprobar Respuesta
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="w-full bg-gray-800 text-white py-4 rounded-2xl font-bold text-lg hover:bg-black shadow-lg transition-all animate-bounce-short"
            >
              {currentIdx + 1 === currentQuestions.length ? "Ver Resultados" : "Siguiente Pregunta →"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default SectionPractice;
