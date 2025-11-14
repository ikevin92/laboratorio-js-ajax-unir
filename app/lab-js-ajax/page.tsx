"use client";

import AjaxInspector from "@/components/lab-js-ajax/AjaxInspector";
import NumberCompareCard from "@/components/lab-js-ajax/NumberCompareCard";
import PalindromeCard from "@/components/lab-js-ajax/PalindromeCard";
import VowelsCountCard from "@/components/lab-js-ajax/VowelsCountCard";
import VowelsListCard from "@/components/lab-js-ajax/VowelsListCard";
import Link from "next/link";

export default function LabJsAjaxPage() {
  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <Link
            href="/"
            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
          >
            ← Volver al inicio
          </Link>
        </div>

        <h1 className="text-4xl font-bold text-slate-800 mb-2">
          Laboratorio JavaScript + AJAX
        </h1>
        <p className="text-slate-600 mb-8">
          Ejercicios de JavaScript y módulo de inspección AJAX
        </p>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <div className="space-y-6">
            <PalindromeCard />
            <NumberCompareCard />
          </div>

          <div className="space-y-6">
            <VowelsListCard />
            <VowelsCountCard />
          </div>
        </div>

        <AjaxInspector />
      </div>
    </div>
  );
}
