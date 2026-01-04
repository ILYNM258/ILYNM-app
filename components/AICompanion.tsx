
import React, { useState, useEffect, useRef } from 'react';
import { startAIChat } from '../services/gemini';
import { ChatMessage } from '../types';

const AICompanion: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatRef = useRef<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatRef.current = startAIChat();
    setMessages([{ role: 'model', text: '¡Hola! Soy tu compañero ILYNM. Estoy aquí para escucharte y apoyarte en lo que necesites hoy. ¿Cómo te sientes?' }]);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input || loading) return;
    
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const response = await chatRef.current.sendMessage({ message: userMsg });
      setMessages(prev => [...prev, { role: 'model', text: response.text || 'Me quedé sin palabras, pero aquí sigo para ti.' }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: 'Perdona, tuve un pequeño problema. Pero sigo queriendo escucharte.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto h-[70vh] flex flex-col bg-white rounded-3xl shadow-xl overflow-hidden border border-indigo-100 animate-fadeIn">
      <div className="bg-indigo-600 p-4 text-white flex items-center space-x-3">
        <div className="bg-white/20 p-2 rounded-full">🐾</div>
        <div>
          <h3 className="font-bold">Compañero ILYNM</h3>
          <p className="text-xs opacity-80">Siempre aquí para ti</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-4 rounded-2xl ${
              m.role === 'user' 
                ? 'bg-indigo-500 text-white rounded-tr-none' 
                : 'bg-gray-100 text-gray-800 rounded-tl-none border border-gray-200'
            }`}>
              {m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 p-4 rounded-2xl rounded-tl-none animate-pulse text-gray-400">
              Escribiendo...
            </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      <div className="p-4 border-t border-gray-100 bg-gray-50 flex space-x-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Escribe algo..."
          className="flex-1 p-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <button
          onClick={handleSend}
          disabled={loading || !input}
          className="bg-indigo-600 text-white p-3 rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-50"
        >
          Enviar
        </button>
      </div>
    </div>
  );
};

export default AICompanion;
