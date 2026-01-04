
import React, { useState, useEffect, useCallback } from 'react';
import { generateFullSimulacro } from '../services/questionService';
import { Question, ReadingPassage } from '../types';

const EXAM_TIME = 120 * 60; // 120 minutos en segundos

const ExamSimulation: React.FC = () => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [readingPassage, setReadingPassage] = useState<ReadingPassage | undefined>();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState<(number | null)[]>([]);
  const [timeLeft, setTimeLeft] = useState(EXAM_TIME);
  const [status, setStatus] = useState<'intro' | 'exam' | 'results'>('intro');

  const startExam = () => {
    const { questions: q, readingPassage: p } = generateFullSimulacro();
    if (q.length === 0) {
      alert("No hay preguntas disponibles en la base de datos.");
      return;
    }
    setQuestions(q);
    setReadingPassage(p);
    setUserAnswers(new Array(q.length).fill(null));
    setTimeLeft(EXAM_TIME);
    setStatus('exam');
    setCurrentIdx(0);
  };

  const finishExam = useCallback(() => {
    setStatus('results');
  }, []);

  useEffect(() => {
    let timer: number;
    if (status === 'exam' && timeLeft > 0) {
      timer = window.setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            finishExam();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [status, timeLeft, finishExam]);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleSelectAnswer = (ansIdx: number) => {
    const newAns = [...userAnswers];
    newAns[currentIdx] = ansIdx;
    setUserAnswers(newAns);
  };

  if (status === 'intro') {
    return (
      <div className="max-w-2xl mx-auto p-8 bg-white rounded-3xl shadow-xl text-center border border-blue-100 animate-fadeIn">
        <h2 className="text-4xl font-bold text-blue-600 mb-6 font-romantic">Simulacro de Examen ILYNM</h2>
        <div className="space-y-4 text-gray-600 mb-8 text-left bg-blue-50 p-6 rounded-2xl">
          <p>• <strong>Tiempo límite:</strong> 120 minutos (2 horas).</p>
          <p>• <strong>Estructura:</strong> 100 preguntas de opción múltiple.</p>
          <p>• <strong>Categorías:</strong> Lectura, Lógica, General y Socioemocional.</p>
          <p className="text-sm font-bold text-red-500 bg-red-50 p-2 rounded-lg mt-4">⚠️ No refresques la página durante el examen o perderás tu progreso.</p>
        </div>
        <button onClick={startExam} className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-xl hover:bg-blue-700 transition-all shadow-lg transform hover:scale-105">
          Comenzar Simulacro
        </button>
      </div>
    );
  }

  if (status === 'results') {
    const correctCount = userAnswers.reduce((acc, ans, idx) => (ans === questions[idx].correctAnswer ? acc + 1 : acc), 0);
    return (
      <div className="max-w-4xl mx-auto p-4 animate-fadeIn">
        <div className="bg-white p-8 rounded-3xl shadow-xl text-center border border-blue-100 mb-8">
          <h2 className="text-3xl font-bold text-blue-600 mb-4">¡Simulacro Terminado!</h2>
          <div className="text-6xl font-bold text-gray-800 mb-2">{correctCount} <span className="text-2xl text-gray-400">/ {questions.length}</span></div>
          <p className="text-gray-500 mb-6 font-medium">Calificación estimada: {((correctCount / questions.length) * 100).toFixed(1)}%</p>
          <button onClick={() => setStatus('intro')} className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 shadow-md">
            Intentar de Nuevo
          </button>
        </div>

        <div className="space-y-6 pb-12">
          <h3 className="text-2xl font-bold text-gray-800 ml-2">Revisión Detallada</h3>
          {questions.map((q, idx) => (
            <div key={idx} className={`p-6 rounded-2xl border-2 bg-white ${userAnswers[idx] === q.correctAnswer ? 'border-green-100' : 'border-red-100'} shadow-sm`}>
              <div className="flex items-center justify-between mb-4">
                <span className={`text-[10px] font-black px-2 py-1 rounded uppercase tracking-widest ${
                  q.category === 'READING' ? 'bg-amber-100 text-amber-700' :
                  q.category === 'LOGIC' ? 'bg-blue-100 text-blue-700' :
                  q.category === 'SOCIO_EMOTIONAL' ? 'bg-emerald-100 text-emerald-700' :
                  'bg-purple-100 text-purple-700'
                }`}>
                  {q.category}
                </span>
                {userAnswers[idx] === q.correctAnswer ? 
                  <span className="text-green-600 font-bold text-sm flex items-center">✓ Correcta</span> : 
                  <span className="text-red-600 font-bold text-sm flex items-center">✗ Incorrecta</span>
                }
              </div>
              <p className="font-bold text-gray-800 mb-4 text-lg">{idx + 1}. {q.question}</p>
              <div className="grid grid-cols-1 gap-2 mb-4">
                {q.options.map((opt, oIdx) => (
                  <div key={oIdx} className={`p-3 rounded-xl text-sm transition-all border ${
                    oIdx === q.correctAnswer ? 'bg-green-50 border-green-300 text-green-800 font-bold' :
                    oIdx === userAnswers[idx] ? 'bg-red-50 border-red-300 text-red-800' :
                    'bg-gray-50 border-gray-100 text-gray-500'
                  }`}>
                    <span className="mr-2 font-mono">{String.fromCharCode(65 + oIdx)})</span> {opt}
                  </div>
                ))}
              </div>
              {q.explanation && (
                <div className="bg-blue-50 p-4 rounded-xl text-sm text-blue-800 border border-blue-100 mt-2 italic">
                  <strong>Explicación:</strong> {q.explanation}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  const q = questions[currentIdx];
  const isReading = q?.category === 'READING';

  return (
    <div className="max-w-7xl mx-auto p-4 flex flex-col animate-fadeIn relative">
      {/* Barra de progreso y tiempo fija */}
      <div className="fixed top-0 left-0 w-full bg-white/95 backdrop-blur-md border-b z-50 px-6 py-4 flex justify-between items-center shadow-md">
        <div className="flex items-center space-x-6">
          <span className="text-2xl font-romantic text-pink-600 font-bold">ILYNM</span>
          <div className="hidden md:flex flex-col">
            <div className="h-2 w-48 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 transition-all duration-500" style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}></div>
            </div>
            <span className="text-[10px] font-bold text-gray-400 mt-1">PROGRESO: {currentIdx + 1} / {questions.length}</span>
          </div>
        </div>
        <div className={`font-mono font-bold text-xl px-6 py-2 rounded-2xl flex items-center space-x-2 ${timeLeft < 300 ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-blue-50 text-blue-600'}`}>
          <span className="text-sm">⏱</span>
          <span>{formatTime(timeLeft)}</span>
        </div>
      </div>

      <div className="pt-24 flex flex-col lg:flex-row gap-8 w-full">
        {/* Lado izquierdo: Texto de lectura */}
        {isReading && readingPassage && (
          <div className="lg:w-1/2 bg-white p-8 rounded-3xl shadow-lg border border-amber-100 h-fit lg:sticky lg:top-28 max-h-[75vh] overflow-y-auto custom-scrollbar">
            <div className="flex items-center justify-between mb-4">
               <h2 className="text-2xl font-bold text-amber-700">{readingPassage.title}</h2>
               <span className="text-xs bg-amber-50 text-amber-600 px-2 py-1 rounded font-bold">LECTURA REQUERIDA</span>
            </div>
            <div className="prose prose-amber text-gray-700 leading-relaxed italic whitespace-pre-wrap text-lg">
              {readingPassage.text}
            </div>
          </div>
        )}

        {/* Lado derecho: Pregunta */}
        <div className={`${isReading ? 'lg:w-1/2' : 'w-full max-w-3xl mx-auto'}`}>
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-blue-100 relative overflow-hidden min-h-[500px] flex flex-col">
            <div className="mb-8">
               <span className="bg-blue-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter">
                Sección: {q.category}
               </span>
               <h3 className="text-2xl font-bold text-gray-800 mt-6 leading-tight">
                 {currentIdx + 1}. {q.question}
               </h3>
            </div>
            
            <div className="space-y-4 flex-grow">
              {q.options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectAnswer(idx)}
                  className={`w-full p-5 rounded-2xl border-2 text-left transition-all flex items-center space-x-4 group ${
                    userAnswers[currentIdx] === idx 
                    ? 'border-blue-500 bg-blue-50 text-blue-800 shadow-md ring-2 ring-blue-100' 
                    : 'border-gray-100 hover:border-blue-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <span className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-colors ${
                    userAnswers[currentIdx] === idx ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-400 group-hover:bg-blue-100 group-hover:text-blue-500'
                  }`}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="flex-1 font-medium">{opt}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between mt-12 gap-4">
              <button
                onClick={() => setCurrentIdx(Math.max(0, currentIdx - 1))}
                disabled={currentIdx === 0}
                className="px-8 py-4 rounded-2xl border border-gray-200 font-bold text-gray-400 hover:bg-gray-50 disabled:opacity-0 transition-all"
              >
                Anterior
              </button>
              
              {currentIdx + 1 === questions.length ? (
                <button
                  onClick={finishExam}
                  className="flex-1 bg-red-500 text-white py-4 rounded-2xl font-bold text-xl hover:bg-red-600 shadow-lg transform transition-transform active:scale-95"
                >
                  Finalizar Simulacro
                </button>
              ) : (
                <button
                  onClick={() => setCurrentIdx(currentIdx + 1)}
                  className="flex-1 bg-blue-600 text-white py-4 rounded-2xl font-bold text-xl hover:bg-blue-700 shadow-lg transform transition-transform active:scale-95"
                >
                  Siguiente Pregunta
                </button>
              )}
            </div>
          </div>
          
          {/* Navegador rápido de preguntas inferior */}
          <div className="mt-10 flex flex-wrap gap-2 justify-center pb-20">
            {questions.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIdx(idx)}
                className={`w-9 h-9 rounded-xl text-[10px] font-bold transition-all shadow-sm ${
                  currentIdx === idx ? 'bg-blue-600 text-white ring-4 ring-blue-100 scale-110' :
                  userAnswers[idx] !== null ? 'bg-blue-100 text-blue-700' :
                  'bg-white text-gray-300 border border-gray-100 hover:border-blue-200'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExamSimulation;
