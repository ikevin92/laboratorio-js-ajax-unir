"use client";

import { mapReadyState } from "@/lib/lab-js-ajax/ajaxStates";
import { useState } from "react";

export default function AjaxInspector() {
  const [url, setUrl] = useState(() => {
    if (typeof window !== "undefined") {
      return window.location.href;
    }
    return "";
  });
  const [loading, setLoading] = useState(false);
  const [readyStateHistory, setReadyStateHistory] = useState<string[]>([]);
  const [statusCode, setStatusCode] = useState<number | null>(null);
  const [statusText, setStatusText] = useState("");
  const [headers, setHeaders] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  const handleMostrarContenidos = () => {
    if (!url.trim()) {
      setError("Por favor ingresa una URL");
      return;
    }

    setLoading(true);
    setError("");
    setReadyStateHistory([]);
    setStatusCode(null);
    setStatusText("");
    setHeaders("");
    setContent("");

    const xhr = new XMLHttpRequest();

    xhr.onreadystatechange = () => {
      const stateText = mapReadyState(xhr.readyState);
      setReadyStateHistory((prev) => [...prev, stateText]);

      if (xhr.readyState === 2) {
        const allHeaders = xhr.getAllResponseHeaders();
        setHeaders(allHeaders || "Sin cabeceras");
      }

      if (xhr.readyState === 4) {
        setLoading(false);
        setStatusCode(xhr.status);
        setStatusText(xhr.statusText);

        if (xhr.status >= 200 && xhr.status < 300) {
          setContent(xhr.responseText);
        } else {
          setError(
            `Error HTTP ${xhr.status}: ${xhr.statusText || "Sin descripción"}`,
          );
        }
      }
    };

    xhr.onerror = () => {
      setLoading(false);
      setError("Error de red al realizar la petición");
    };

    const proxyUrl = `/api/lab-js-ajax/proxy?url=${encodeURIComponent(url)}`;

    try {
      xhr.open("GET", proxyUrl, true);
      xhr.send();
    } catch (err) {
      setLoading(false);
      setError(`Error al iniciar la petición: ${err}`);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <h2 className="text-2xl font-semibold text-slate-800 mb-6">
        Inspector AJAX (XMLHttpRequest)
      </h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            URL a consultar:
          </label>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://ejemplo.com"
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          onClick={handleMostrarContenidos}
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white font-medium py-3 rounded-lg transition-colors"
        >
          {loading ? "Cargando..." : "Mostrar contenidos"}
        </button>

        {readyStateHistory.length > 0 && (
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm font-medium text-blue-800 mb-2">
              Estados de la petición:
            </p>
            <div className="space-y-1">
              {readyStateHistory.map((state, index) => (
                <p
                  key={index}
                  className="text-xs text-blue-700 font-mono"
                >
                  {index + 1}. {state}
                </p>
              ))}
            </div>
          </div>
        )}

        {statusCode !== null && (
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-slate-50 rounded-lg">
              <p className="text-xs text-slate-600 mb-1">Código de estado:</p>
              <p className="text-lg font-bold text-slate-800">{statusCode}</p>
            </div>
            <div className="p-3 bg-slate-50 rounded-lg">
              <p className="text-xs text-slate-600 mb-1">Texto del estado:</p>
              <p className="text-lg font-bold text-slate-800">
                {statusText || "Sin texto"}
              </p>
            </div>
          </div>
        )}

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm font-medium text-red-800">Error:</p>
            <p className="text-sm text-red-700 mt-1">{error}</p>
          </div>
        )}

        {headers && (
          <div>
            <p className="text-sm font-medium text-slate-700 mb-2">
              Cabeceras HTTP:
            </p>
            <pre className="p-4 bg-slate-50 rounded-lg border border-slate-200 overflow-x-auto text-xs font-mono max-h-48 overflow-y-auto">
              {headers}
            </pre>
          </div>
        )}

        {content && (
          <div>
            <p className="text-sm font-medium text-slate-700 mb-2">
              Contenido de la respuesta:
            </p>
            <pre className="p-4 bg-slate-50 rounded-lg border border-slate-200 overflow-x-auto text-xs font-mono max-h-96 overflow-y-auto">
              {content}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
