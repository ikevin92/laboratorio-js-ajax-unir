"use client";

import { getMayor } from "@/lib/lab-js-ajax/numbers";
import { useState } from "react";

export default function NumberCompareCard() {
  const [numA, setNumA] = useState("");
  const [numB, setNumB] = useState("");
  const [resultado, setResultado] = useState("");

  const handleComparar = () => {
    const a = parseFloat(numA);
    const b = parseFloat(numB);

    if (isNaN(a) || isNaN(b)) {
      setResultado("Por favor ingresa dos números válidos");
      return;
    }

    const mayor = getMayor(a, b);

    if (mayor === "igual") {
      setResultado("Ambos números son iguales");
    } else if (mayor === "a") {
      setResultado(`El primer número (${a}) es mayor`);
    } else {
      setResultado(`El segundo número (${b}) es mayor`);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <h2 className="text-xl font-semibold text-slate-800 mb-4">
        Comparar Números
      </h2>
      <div className="space-y-4">
        <input
          type="number"
          value={numA}
          onChange={(e) => setNumA(e.target.value)}
          placeholder="Primer número"
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="number"
          value={numB}
          onChange={(e) => setNumB(e.target.value)}
          placeholder="Segundo número"
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleComparar}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition-colors"
        >
          Comparar números
        </button>
        {resultado && (
          <p className="text-sm text-slate-700 p-3 bg-slate-50 rounded-lg">
            {resultado}
          </p>
        )}
      </div>
    </div>
  );
}
