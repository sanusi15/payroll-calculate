/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import PayrollForm from './components/PayrollForm';
import SalarySummary from './components/SalarySummary';
import { Calculator, Shield, HelpCircle, FileText, CheckCircle, Info, ExternalLink } from 'lucide-react';

export default function App() {
  const [showExplanation, setShowExplanation] = useState(true);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased">
      {/* HEADER SECTION */}
      <header id="main-header" className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <Calculator className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-800 font-display">
              Gaji<span className="text-indigo-600">Kita</span>
              <span className="text-[10px] font-bold px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded ml-2 border border-indigo-100">PRO</span>
            </span>
          </div>

          <nav className="hidden md:flex gap-6 text-sm font-medium text-slate-500">
            <a href="#" className="text-indigo-600 border-b-2 border-indigo-600 pb-5 pt-5">Payroll Calculator</a>
            <a href="#" className="hover:text-slate-800 transition-colors py-5">Employee Database</a>
            <a href="#" className="hover:text-slate-800 transition-colors py-5">Tax Reporting (SPT)</a>
            <a href="#" className="hover:text-slate-800 transition-colors py-5">Settings</a>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-right">
              <p className="text-xs font-semibold text-slate-700">Budi Santoso</p>
              <p className="text-[10px] text-slate-400 font-medium">HR Administrator</p>
            </div>
            <div className="w-9 h-9 bg-indigo-100 rounded-full border-2 border-white shadow-xs flex items-center justify-center font-bold text-xs text-indigo-700">
              BS
            </div>
          </div>
        </div>
      </header>

      {/* HERO HERO & EDUCATIONAL SUBBANNER */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold font-display text-slate-800 tracking-tight">
                Simulasi Payroll & Gaji Bersih Karyawan
              </h2>
              <p className="text-slate-500 text-sm mt-1">
                Hitung otomatis take home pay karyawan dengan regulasi tarif efektif rata-rata (TER) PPh 21 dan BPJS Ketenagakerjaan / Kesehatan.
              </p>
            </div>

            <button
              onClick={() => setShowExplanation(!showExplanation)}
              className="inline-flex items-center justify-center gap-1.5 text-xs text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 font-semibold px-4 py-2 rounded-xl transition-all cursor-pointer"
            >
              <HelpCircle className="h-4 w-4" />
              {showExplanation ? 'Sembunyikan Panduan Aturan' : 'Tampilkan Panduan Aturan'}
            </button>
          </div>

          {/* EDUCATIONAL/REGULATION EXPLANATION BANNER */}
          {showExplanation && (
            <div id="regulation-guide-banner" className="bg-indigo-50/50 rounded-2xl border border-indigo-100/60 p-5 grid grid-cols-1 md:grid-cols-3 gap-6 transition-all">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-indigo-800 font-semibold text-sm">
                  <CheckCircle className="h-4 w-4 text-indigo-600" />
                  <h4>BPJS Kesehatan (Pekerja)</h4>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Iuran ditanggung pekerja sebesar <span className="font-semibold text-slate-800">1%</span> dari upah sebulan, dengan batas maksimal upah bulanan sebesar <span className="font-semibold text-slate-800">Rp 12.000.000</span>.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-indigo-800 font-semibold text-sm">
                  <CheckCircle className="h-4 w-4 text-indigo-600" />
                  <h4>BPJS Ketenagakerjaan (Pekerja)</h4>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Iuran <span className="font-semibold text-slate-800">JHT sebesar 2%</span> dari upah kotor, ditambah iuran <span className="font-semibold text-slate-800">Jaminan Pensiun (JP) sebesar 1%</span> dengan batas maksimal upah <span className="font-semibold text-slate-800">Rp 10.043.800</span>.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-indigo-800 font-semibold text-sm">
                  <CheckCircle className="h-4 w-4 text-indigo-600" />
                  <h4>Pajak PPh 21 TER (2024)</h4>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Mulai 1 Januari 2024, pemotongan bulanan menggunakan <span className="font-semibold text-slate-800">Tarif Efektif Rata-rata (TER)</span> yang dibagi menjadi Kategori A, B, dan C berdasarkan status PTKP wajib pajak.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* CORE CALCULATOR SECTION (BENTO GRID) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Input Forms (7/12) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider font-display">
                Langkah 1: Input Komponen Gaji
              </span>
            </div>
            <PayrollForm />
          </div>

          {/* Right Column: Live Summary Output (5/12) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider font-display">
                Langkah 2: Ringkasan & Hasil Perhitungan
              </span>
            </div>
            <SalarySummary />
          </div>
        </div>

        {/* FOOTER & REGULATION DISCLAIMER */}
        <footer className="border-t border-slate-200 pt-8 pb-12 text-center space-y-4">
          <p className="text-xs text-slate-400 font-medium">
            GajiKita PRO • Kalkulator Payroll Indonesia • Sesuai Aturan Pajak No. 7/2021 & Perubahan TER Terbaru.
          </p>
          <div className="flex justify-center gap-6 text-xs text-indigo-500 font-semibold">
            <a
              href="https://www.pajak.go.id"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-indigo-600 inline-flex items-center gap-1 transition-colors"
            >
              Situs Resmi DJP
              <ExternalLink className="h-3 w-3" />
            </a>
            <span className="text-slate-300">•</span>
            <a
              href="https://www.bpjsketenagakerjaan.go.id"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-indigo-600 inline-flex items-center gap-1 transition-colors"
            >
              BPJS Ketenagakerjaan
              <ExternalLink className="h-3 w-3" />
            </a>
            <span className="text-slate-300">•</span>
            <a
              href="https://bpjs-kesehatan.go.id"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-indigo-600 inline-flex items-center gap-1 transition-colors"
            >
              BPJS Kesehatan
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
