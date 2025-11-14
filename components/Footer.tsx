export default function Footer() {
  return (
    <footer className="py-6 text-center text-sm text-slate-600 border-t border-slate-200 bg-white">
      <p>
        Hecho por{" "}
        <span className="font-semibold text-slate-800">Kevin Echeverri</span>
      </p>
      <p className="mt-1 text-xs text-slate-500">
        © {new Date().getFullYear()}
      </p>
    </footer>
  );
}
