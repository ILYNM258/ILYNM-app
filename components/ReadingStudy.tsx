
import React, { useState } from 'react';
import { getReadingPassages } from '../services/questionService';
import { ReadingPassage, Question } from '../types';

const ReadingStudy: React.FC = () => {
  const passages = getReadingPassages();
  const [selectedPassage, setSelectedPassage] = useState<ReadingPassage | null>(null);
  const [currentQIdx, setCurrentQIdx] = useState(0);
  const [selectedAns, setSelectedAns] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  const startReading = (p: ReadingPassage) => {
    setSelectedPassage(p);
    setCurrentQIdx(0);
    setScore(0);
    setShowResult(false);
    setSelectedAns(null);
  };

  if (!selectedPassage) {
    return (
      <div className="max-w-4xl mx-auto p-4">
        <h2 className="text-3xl font-bold text-amber-600 text-center mb-8 italic">Selecciona un Texto para Estudiar</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {passages.map(p => (
            <button
              key={p.id}
              onClick={() => startReading(p)}
              className="p-6 bg-white rounded-2xl border-2 border-amber-100 hover:border-amber-400 hover:shadow-xl transition-all text-left flex items-center space-x-4 group"
            >
              <div className="bg-amber-100 p-3 rounded-full group-hover:bg-amber-500 group-hover:text-white transition-colors">
                📖
              </div>
              <div>
                <h3 className="font-bold text-gray-800">{p.title}</h3>
                <p className="text-sm text-gray-500">{p.questions.length} preguntas de comprensión</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const currentQuestion = selectedPassage.questions[currentQIdx];

  const handleNext = () => {
    if (selectedAns === currentQuestion.correctAnswer) {
      setScore(s => s + 1);
    }
    if (currentQIdx + 1 < selectedPassage.questions.length) {
      setCurrentQIdx(currentQIdx + 1);
      setSelectedAns(null);
    } else {
      setShowResult(true);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-4 flex flex-col lg:flex-row gap-8 animate-fadeIn">
      {/* Columna del Texto */}
      <div className="lg:w-1/2 bg-white p-8 rounded-3xl shadow-lg border border-amber-100 overflow-y-auto max-h-[70vh]">
        <h2 className="text-2xl font-bold text-amber-700 mb-4">{selectedPassage.title}</h2>
        <div className="prose prose-amber text-gray-700 leading-relaxed italic">
          {selectedPassage.text}
        </div>
      </div>

      {/* Columna de Preguntas */}
      <div className="lg:w-1/2">
        {!showResult ? (
          <div className="bg-white p-8 rounded-3xl shadow-lg border-2 border-amber-200">
            <div className="flex justify-between items-center mb-4">
               <span className="text-xs font-bold text-amber-500 uppercase">Pregunta {currentQIdx + 1} de {selectedPassage.questions.length}</span>
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-6">{currentQuestion.question}</h3>
            <div className="space-y-3">
              {currentQuestion.options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedAns(idx)}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                    selectedAns === idx 
                    ? 'border-amber-500 bg-amber-50 text-amber-700' 
                    : 'border-gray-50 hover:border-amber-200'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
            <button
              disabled={selectedAns === null}
              onClick={handleNext}
              className="mt-8 w-full bg-amber-600 text-white py-4 rounded-xl font-bold hover:bg-amber-700 disabled:opacity-50 shadow-md"
            >
              {currentQIdx + 1 === selectedPassage.questions.length ? "Finalizar Análisis" : "Continuar"}
            </button>
          </div>
        ) : (
          <div className="bg-white p-8 rounded-3xl shadow-lg text-center border-2 border-green-200">
            <h2 className="text-3xl font-bold text-green-600 mb-4">¡Lectura Completada!</h2>
            <div className="text-5xl font-bold text-gray-800 mb-6">{score} / {selectedPassage.questions.length}</div>
            <button
              onClick={() => setSelectedPassage(null)}
              className="w-full bg-amber-600 text-white py-4 rounded-xl font-bold hover:bg-amber-700"
            >
              Elegir otro texto
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReadingStudy;
