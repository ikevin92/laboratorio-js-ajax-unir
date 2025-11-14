"use client";

import { countVowels } from "@/lib/lab-js-ajax/vowels";
import { useState } from "react";

export default function VowelsCountCard() {
  const [frase, setFrase] = useState("");
  const [conteo, setConteo] = useState<Record<string, number> | null>(null);

  const handleContar = () => {
    if (!frase.trim()) {
      setConteo(null);
      return;
    }

    const resultado = countVowels(frase);
    setConteo(resultado);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <h2 className="text-xl font-semibold text-slate-800 mb-4">
        Contar Vocales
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
          onClick={handleContar}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition-colors"
        >
          Contar vocales
        </button>
        {conteo && (
          <div className="p-3 bg-slate-50 rounded-lg">
            <p className="text-sm text-slate-600 mb-3">Conteo de vocales:</p>
            <div className="grid grid-cols-5 gap-2">
              {Object.entries(conteo).map(([vocal, cantidad]) => (
                <div
                  key={vocal}
                  className="text-center p-2 bg-white rounded border border-slate-200"
                >
                  <div className="text-lg font-bold text-blue-600 uppercase">
                    {vocal}
                  </div>
                  <div className="text-sm text-slate-600">{cantidad}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
