"use client";

import { esPalindromo } from "@/lib/lab-js-ajax/palindrome";
import { useState } from "react";

export default function PalindromeCard() {
  const [texto, setTexto] = useState("");
  const [resultado, setResultado] = useState("");

  const handleComprobar = () => {
    if (!texto.trim()) {
      setResultado("Por favor ingresa un texto");
      return;
    }

    const esPali = esPalindromo(texto);
    setResultado(
      esPali
        ? `"${texto}" SÍ es un palíndromo`
        : `"${texto}" NO es un palíndromo`,
    );
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <h2 className="text-xl font-semibold text-slate-800 mb-4">
        Comprobar Palíndromo
      </h2>
      <div className="space-y-4">
        <input
          type="text"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Ingresa un texto"
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleComprobar}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition-colors"
        >
          Comprobar palíndromo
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
