import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-slate-800 mb-6">
          Bienvenido al Laboratorio
        </h1>
        <Link
          href="/lab-js-ajax"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Ir al laboratorio JS + AJAX
        </Link>
      </div>
    </div>
  );
}
