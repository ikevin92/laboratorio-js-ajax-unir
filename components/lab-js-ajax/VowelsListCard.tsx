"use client";

import { getDistinctVowels } from "@/lib/lab-js-ajax/vowels";
import { useState } from "react";

export default function VowelsListCard() {
  const [frase, setFrase] = useState("");
  const [vocales, setVocales] = useState<string[]>([]);

  const handleMostrar = () => {
    if (!frase.trim()) {
      setVocales([]);
      return;
    }

    const vocalesEncontradas = getDistinctVowels(frase);
    setVocales(vocalesEncontradas);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <h2 className="text-xl font-semibold text-slate-800 mb-4">
        Mostrar Vocales
      </h2>
      <div className="space-y-4">
        <textarea
          value={frase}
          onChange={(e) => setFrase(e.target.value)}
          placeholder="Ingresa una frase"
          rows={3}
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        />
        <button
          onClick={handleMostrar}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition-colors"
        >
          Mostrar vocales
        </button>
        {vocales.length > 0 && (
          <div className="p-3 bg-slate-50 rounded-lg">
            <p className="text-sm text-slate-600 mb-2">Vocales encontradas:</p>
            <p className="text-lg font-medium text-slate-800">
              {vocales.join(", ")}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
