/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { usePayrollStore } from '../store/usePayrollStore';
import { PTKPStatus, TipeKontrak, TaxMethod, JKKRiskLevel } from '../utils/payrollCalculator';
import { Plus, Trash2, Wallet, PlusCircle, MinusCircle, UserCheck, Percent, HelpCircle, Briefcase, Award, Clock, DollarSign, ShieldAlert } from 'lucide-react';

export default function PayrollForm() {
  const {
    gajiPokok,
    tunjanganList,
    potonganSukaRelaList,
    statusPTKP,
    jamLembur,
    tarifLemburSatuJam,
    bonus,
    tipeKontrak,
    jkkRiskLevel,
    taxMethod,
    setGajiPokok,
    addTunjangan,
    removeTunjangan,
    addPotonganSukaRela,
    removePotonganSukaRela,
    setStatusPTKP,
    setJamLembur,
    setTarifLemburSatuJam,
    setBonus,
    setTipeKontrak,
    setJkkRiskLevel,
    setTaxMethod,
    resetAll
  } = usePayrollStore();

  // Local state for dynamic adding
  const [allowanceName, setAllowanceName] = useState('');
  const [allowanceAmount, setAllowanceAmount] = useState('');

  const [deductionName, setDeductionName] = useState('');
  const [deductionAmount, setDeductionAmount] = useState('');

  // Handle Salary Change
  const handleGajiChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value) || 0;
    setGajiPokok(Math.max(0, value));
  };

  // Add Allowance
  const handleAddAllowance = (e: React.FormEvent) => {
    e.preventDefault();
    if (!allowanceName.trim()) return;
    const amount = parseFloat(allowanceAmount) || 0;
    addTunjangan(allowanceName, Math.max(0, amount));
    setAllowanceName('');
    setAllowanceAmount('');
  };

  // Add Voluntary Deduction
  const handleAddDeduction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!deductionName.trim()) return;
    const amount = parseFloat(deductionAmount) || 0;
    addPotonganSukaRela(deductionName, Math.max(0, amount));
    setDeductionName('');
    setDeductionAmount('');
  };

  // PTKP description mapping
  const ptkpDescriptions: Record<PTKPStatus, string> = {
    'TK/0': 'Status Tidak Kawin - Tanpa Tanggungan (Rp 54.000.000/tahun)',
    'TK/1': 'Status Tidak Kawin - 1 Tanggungan (Rp 58.500.000/tahun)',
    'TK/2': 'Status Tidak Kawin - 2 Tanggungan (Rp 63.000.000/tahun)',
    'TK/3': 'Status Tidak Kawin - 3 Tanggungan (Rp 72.000.000/tahun)',
    'K/0': 'Status Kawin - Tanpa Tanggungan (Rp 58.500.000/tahun)',
    'K/1': 'Status Kawin - 1 Tanggungan (Rp 63.000.000/tahun)',
    'K/2': 'Status Kawin - 2 Tanggungan (Rp 72.000.000/tahun)',
    'K/3': 'Status Kawin - 3 Tanggungan (Rp 81.000.000/tahun)',
  };

  // Risk Level labels
  const riskLabels: Record<JKKRiskLevel, string> = {
    sangat_rendah: 'Sangat Rendah (0.24%)',
    rendah: 'Rendah (0.54%)',
    sedang: 'Sedang (0.89%)',
    tinggi: 'Tinggi (1.27%)',
    sangat_tinggi: 'Sangat Tinggi (1.74%)',
  };

  // Recommended automatic overtime rate
  const autoOvertimeRate = Math.round(gajiPokok / 173);

  return (
    <div id="payroll-form-container" className="space-y-6">
      {/* SECTION 1: GAJI POKOK, PTKP & TIPE KONTRAK */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2">
            <Wallet className="h-4 w-4 text-slate-500" />
            Pendapatan Utama & Status Kerja
          </h2>
          <span className="text-[10px] uppercase tracking-wider text-indigo-600 font-bold bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100/50">Hubungan Kerja</span>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Gaji Pokok Input */}
            <div className="space-y-1.5 md:col-span-1">
              <label htmlFor="gaji-pokok" className="text-xs font-bold text-slate-600 uppercase tracking-wide">
                Gaji Pokok (Gross)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-semibold text-sm font-mono">Rp</span>
                <input
                  type="number"
                  id="gaji-pokok"
                  value={gajiPokok || ''}
                  onChange={handleGajiChange}
                  placeholder="Masukkan gaji pokok"
                  className="w-full h-12 pl-12 pr-4 bg-slate-50 border border-slate-200 rounded-lg font-mono text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-hidden text-slate-800 transition-all font-semibold"
                  min="0"
                />
              </div>
            </div>

            {/* Status PTKP Dropdown */}
            <div className="space-y-1.5 md:col-span-1">
              <label htmlFor="status-ptkp" className="text-xs font-bold text-slate-600 uppercase tracking-wide">
                Status PTKP
              </label>
              <div className="relative">
                <select
                  id="status-ptkp"
                  value={statusPTKP}
                  onChange={(e) => setStatusPTKP(e.target.value as PTKPStatus)}
                  className="block w-full h-12 rounded-lg border border-slate-200 py-2.5 px-4 text-slate-800 font-medium bg-slate-50 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-hidden text-sm transition-all"
                >
                  {Object.keys(ptkpDescriptions).map((status) => (
                    <option key={status} value={status}>
                      {status} - {status.startsWith('TK') ? 'Tidak Kawin' : 'Kawin'} ({status.slice(-1)} Tanggungan)
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Tipe Kontrak (PKWT vs PKWTT) */}
            <div className="space-y-1.5 md:col-span-2">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wide">
                Hubungan Kerja (Kontrak)
              </label>
              <div className="grid grid-cols-2 gap-3 h-12">
                <button
                  type="button"
                  onClick={() => setTipeKontrak('PKWTT')}
                  className={`flex items-center justify-center gap-2 rounded-lg border text-sm font-semibold transition-all cursor-pointer ${
                    tipeKontrak === 'PKWTT'
                      ? 'border-indigo-600 bg-indigo-50/70 text-indigo-700 shadow-xs'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Briefcase className="h-4 w-4 shrink-0" />
                  <span>PKWTT (Tetap)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTipeKontrak('PKWT')}
                  className={`flex items-center justify-center gap-2 rounded-lg border text-sm font-semibold transition-all cursor-pointer ${
                    tipeKontrak === 'PKWT'
                      ? 'border-indigo-600 bg-indigo-50/70 text-indigo-700 shadow-xs'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Clock className="h-4 w-4 shrink-0" />
                  <span>PKWT (Kontrak)</span>
                </button>
              </div>
            </div>
          </div>

          {/* PKWT Info banner */}
          {tipeKontrak === 'PKWT' && (
            <div className="bg-amber-50/70 rounded-xl p-4 border border-amber-200/50 flex items-start gap-3">
              <div className="p-2 bg-amber-600 rounded-lg text-white shrink-0 shadow-xs">
                <HelpCircle className="h-4 w-4" />
              </div>
              <div className="text-xs text-amber-950 leading-relaxed">
                <span className="font-bold">Skema Hukum PKWT (PP 35/2021): </span>
                Karyawan PKWT (Kontrak) berhak atas <span className="font-semibold text-amber-900">Uang Kompensasi PKWT</span> di akhir kontrak sebesar 1 bulan upah per tahun kerja. Sistem secara otomatis mencatat <span className="font-bold">akrual bulanan 1/12 gaji pokok (Rp {new Intl.NumberFormat('id-ID').format(autoOvertimeRate * 14.4)})</span> untuk cadangan kompensasi, serta mengabaikan BPJS Jaminan Pensiun (JP) pekerja jika opsional.
              </div>
            </div>
          )}

          {tipeKontrak === 'PKWTT' && (
            <div className="bg-indigo-50/60 rounded-xl p-4 border border-indigo-100/50 flex items-start gap-3">
              <div className="p-2 bg-indigo-600 rounded-lg text-white shrink-0 shadow-xs">
                <UserCheck className="h-4 w-4" />
              </div>
              <div className="text-xs text-indigo-950 leading-relaxed">
                <span className="font-bold">Status PTKP & Skema PKWTT: </span>
                {ptkpDescriptions[statusPTKP]}.
                <div className="mt-1 text-indigo-700/80 font-medium">
                  Mengikuti skema karyawan tetap lengkap dengan BPJS JHT, Kesehatan, Jaminan Pensiun (JP) pekerja (1%) & perusahaan (2%), serta perhitungan PPh 21 menggunakan TER progresif PMK-168/2023.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* SECTION 1.5: SKEMA PAJAK & TINGKAT RISIKO JKK */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2">
            <Percent className="h-4 w-4 text-slate-500" />
            Skema Pajak & BPJS Perusahaan
          </h2>
          <span className="text-[10px] uppercase tracking-wider text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100/50">Tax & Risk Settings</span>
        </div>

        <div className="p-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Tax Method (Gross, Gross Up, Net) */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wide">
                Metode Pemotongan Pajak PPh 21
              </label>
              <div className="grid grid-cols-3 gap-2 h-12">
                <button
                  type="button"
                  onClick={() => setTaxMethod('gross')}
                  className={`flex flex-col items-center justify-center rounded-lg border text-[11px] font-bold transition-all cursor-pointer ${
                    taxMethod === 'gross'
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-xs'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span className="uppercase text-[10px] tracking-wide">Gross</span>
                  <span className="text-[8px] font-medium opacity-75">Potong Gaji</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTaxMethod('gross_up')}
                  className={`flex flex-col items-center justify-center rounded-lg border text-[11px] font-bold transition-all cursor-pointer ${
                    taxMethod === 'gross_up'
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-xs'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span className="uppercase text-[10px] tracking-wide">Gross Up</span>
                  <span className="text-[8px] font-medium opacity-75">Tunjangan Pajak</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTaxMethod('net')}
                  className={`flex flex-col items-center justify-center rounded-lg border text-[11px] font-bold transition-all cursor-pointer ${
                    taxMethod === 'net'
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-xs'
                      : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span className="uppercase text-[10px] tracking-wide">Net</span>
                  <span className="text-[8px] font-medium opacity-75">Ditanggung Agt</span>
                </button>
              </div>
            </div>

            {/* JKK Risk Level Dropdown */}
            <div className="space-y-1.5">
              <label htmlFor="jkk-risk" className="text-xs font-bold text-slate-600 uppercase tracking-wide">
                Risiko Kerja JKK BPJS (Ditanggung Perusahaan)
              </label>
              <div className="relative">
                <select
                  id="jkk-risk"
                  value={jkkRiskLevel}
                  onChange={(e) => setJkkRiskLevel(e.target.value as JKKRiskLevel)}
                  className="block w-full h-12 rounded-lg border border-slate-200 py-2.5 px-4 text-slate-800 font-medium bg-slate-50 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-hidden text-sm transition-all"
                >
                  {Object.entries(riskLabels).map(([level, label]) => (
                    <option key={level} value={level}>
                      Tingkat {label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Tax explanation alerts */}
          <div className="text-xs text-slate-500 bg-slate-50 p-4 rounded-xl border border-slate-200/60 leading-relaxed font-medium">
            {taxMethod === 'gross' && (
              <span className="text-slate-700">
                📌 <strong className="text-slate-900">Gross:</strong> Pajak dihitung dari pendapatan bruto lalu dipotong langsung dari take-home pay karyawan. Paling umum digunakan.
              </span>
            )}
            {taxMethod === 'gross_up' && (
              <span className="text-indigo-950">
                🚀 <strong className="text-indigo-950">Gross Up (Tunjangan PPh 21):</strong> Perusahaan memberikan tunjangan pajak yang nilainya sama persis dengan beban PPh 21 karyawan (dihitung iteratif TER progresif), sehingga pajak karyawan ditanggung sepenuhnya oleh perusahaan tanpa menurunkan nominal gaji pokok yang disepakati.
              </span>
            )}
            {taxMethod === 'net' && (
              <span className="text-emerald-950">
                ✅ <strong className="text-emerald-950">Net (Natura/Kenikmatan):</strong> Perusahaan membayar pajak karyawan secara langsung tanpa menambahkan tunjangan pajak ke slip bruto (pajak ditanggung perusahaan sebagai Natura). Nilai take-home pay bersih utuh sebelum pemotongan pajak.
              </span>
            )}
          </div>
        </div>
      </div>

      {/* SECTION 2: LEMBUR & BONUS */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2">
            <Award className="h-4 w-4 text-slate-500" />
            Lembur & Bonus Karyawan
          </h2>
          <span className="text-[10px] uppercase tracking-wider text-amber-600 font-bold bg-amber-50 px-2 py-0.5 rounded border border-amber-100/50">Variabel Earnings</span>
        </div>

        <div className="p-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Jam Lembur */}
            <div className="space-y-1.5">
              <label htmlFor="jam-lembur" className="text-xs font-bold text-slate-600 uppercase tracking-wide">
                Jumlah Jam Lembur
              </label>
              <div className="relative">
                <input
                  type="number"
                  id="jam-lembur"
                  value={jamLembur || ''}
                  onChange={(e) => setJamLembur(Math.max(0, parseFloat(e.target.value) || 0))}
                  placeholder="0"
                  className="w-full h-12 pl-4 pr-14 bg-slate-50 border border-slate-200 rounded-lg font-mono text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-hidden text-slate-800 transition-all font-semibold"
                  min="0"
                  step="0.5"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-semibold text-xs tracking-wide">Jam</span>
              </div>
            </div>

            {/* Tarif Lembur */}
            <div className="space-y-1.5">
              <label htmlFor="tarif-lembur" className="text-xs font-bold text-slate-600 uppercase tracking-wide">
                Tarif Lembur per Jam
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-semibold text-xs font-mono">Rp</span>
                <input
                  type="number"
                  id="tarif-lembur"
                  value={tarifLemburSatuJam || ''}
                  onChange={(e) => setTarifLemburSatuJam(Math.max(0, parseInt(e.target.value) || 0))}
                  placeholder={`Auto: ${new Intl.NumberFormat('id-ID').format(autoOvertimeRate)}`}
                  className="w-full h-12 pl-11 pr-4 bg-slate-50 border border-slate-200 rounded-lg font-mono text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-hidden text-slate-800 transition-all font-semibold"
                  min="0"
                />
              </div>
            </div>

            {/* Bonus / THR */}
            <div className="space-y-1.5">
              <label htmlFor="bonus-nominal" className="text-xs font-bold text-slate-600 uppercase tracking-wide">
                Bonus, THR, atau Insentif
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-semibold text-xs font-mono">Rp</span>
                <input
                  type="number"
                  id="bonus-nominal"
                  value={bonus || ''}
                  onChange={(e) => setBonus(Math.max(0, parseInt(e.target.value) || 0))}
                  placeholder="0"
                  className="w-full h-12 pl-11 pr-4 bg-slate-50 border border-slate-200 rounded-lg font-mono text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-hidden text-slate-800 transition-all font-semibold"
                  min="0"
                />
              </div>
            </div>
          </div>

          {/* Aligned helper info banner */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/60 text-xs text-slate-500 leading-relaxed font-medium space-y-1.5">
            <div className="flex items-start gap-2">
              <span className="text-amber-500 shrink-0 select-none mt-0.5">⚡</span>
              <span className="text-slate-600">
                <strong className="text-slate-800">Perhitungan Lembur:</strong> Tarif otomatis Depnaker dihitung sebesar <span className="font-semibold text-slate-700 font-mono">Rp {new Intl.NumberFormat('id-ID').format(autoOvertimeRate)}/jam</span> (Gaji Pokok / 173). Input desimal diperbolehkan (misal: 10.5 jam).
              </span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-indigo-500 shrink-0 select-none mt-0.5">💵</span>
              <span className="text-slate-600">
                <strong className="text-slate-800">Komponen Bonus:</strong> Bonus, THR, dan komisi merupakan komponen taxable tidak teratur yang dihitung di dalam total bruto tahunan.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: TUNJANGAN DINAMIS */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2">
            <PlusCircle className="h-4 w-4 text-emerald-600" />
            Tunjangan Dinamis (Allowances)
          </h2>
          <span className="bg-emerald-50 text-emerald-700 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-emerald-100">
            {tunjanganList.length} Komponen
          </span>
        </div>

        <div className="p-6 space-y-4">
          {/* Form Tambah Tunjangan */}
          <form onSubmit={handleAddAllowance} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
            <div className="sm:col-span-6 space-y-1.5">
              <label htmlFor="tunjangan-name" className="text-xs font-bold text-slate-600 uppercase tracking-wide">Nama Tunjangan</label>
              <input
                type="text"
                id="tunjangan-name"
                placeholder="Misal: Tunjangan Jabatan, Makan"
                value={allowanceName}
                onChange={(e) => setAllowanceName(e.target.value)}
                className="block w-full h-11 rounded-lg border border-slate-200 px-3.5 bg-slate-50 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-hidden text-sm text-slate-800 transition-all placeholder:text-slate-400"
              />
            </div>
            <div className="sm:col-span-4 space-y-1.5">
              <label htmlFor="tunjangan-amount" className="text-xs font-bold text-slate-600 uppercase tracking-wide">Jumlah (Rp)</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-400">Rp</span>
                <input
                  type="number"
                  id="tunjangan-amount"
                  placeholder="1.000.000"
                  value={allowanceAmount}
                  onChange={(e) => setAllowanceAmount(e.target.value)}
                  className="block w-full h-11 rounded-lg border border-slate-200 pl-8 pr-3 bg-slate-50 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-hidden font-mono text-sm text-slate-800 transition-all placeholder:text-slate-400"
                  min="0"
                />
              </div>
            </div>
            <button
              type="submit"
              className="sm:col-span-2 h-11 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 rounded-lg text-sm flex items-center justify-center gap-1 shadow-xs hover:shadow-md transition-all cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Tambah
            </button>
          </form>

          {/* Daftar Tunjangan */}
          {tunjanganList.length > 0 ? (
            <div className="divide-y divide-slate-100 max-h-56 overflow-y-auto pr-1">
              {tunjanganList.map((item) => (
                <div key={item.id} className="py-3 flex items-center justify-between group hover:bg-slate-50/40 px-2 rounded-lg transition-all">
                  <div>
                    <p className="text-sm font-semibold text-slate-700">{item.name}</p>
                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Tunjangan Bulanan</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-sm font-semibold font-mono text-slate-800">
                      {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(item.amount)}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeTunjangan(item.id)}
                      className="p-1.5 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer transition-colors"
                      title="Hapus"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6 bg-slate-50 rounded-xl border border-dashed border-slate-200">
              <p className="text-xs text-slate-400 font-medium">Belum ada tunjangan tambahan dimasukkan</p>
            </div>
          )}
        </div>
      </div>

      {/* SECTION 4: POTONGAN TIDAK WAJIB */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2">
            <MinusCircle className="h-4 w-4 text-amber-600" />
            Potongan Tidak Wajib (Deductions)
          </h2>
          <span className="bg-amber-50 text-amber-700 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-amber-100">
            {potonganSukaRelaList.length} Komponen
          </span>
        </div>

        <div className="p-6 space-y-4">
          {/* Form Tambah Potongan Suka Rela */}
          <form onSubmit={handleAddDeduction} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
            <div className="sm:col-span-6 space-y-1.5">
              <label htmlFor="potongan-name" className="text-xs font-bold text-slate-600 uppercase tracking-wide">Nama Potongan</label>
              <input
                type="text"
                id="potongan-name"
                placeholder="Misal: Cicilan Kasbon, BPJS Mandiri"
                value={deductionName}
                onChange={(e) => setDeductionName(e.target.value)}
                className="block w-full h-11 rounded-lg border border-slate-200 px-3.5 bg-slate-50 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-hidden text-sm text-slate-800 transition-all placeholder:text-slate-400"
              />
            </div>
            <div className="sm:col-span-4 space-y-1.5">
              <label htmlFor="potongan-amount" className="text-xs font-bold text-slate-600 uppercase tracking-wide">Jumlah (Rp)</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-400">Rp</span>
                <input
                  type="number"
                  id="potongan-amount"
                  placeholder="250.000"
                  value={deductionAmount}
                  onChange={(e) => setDeductionAmount(e.target.value)}
                  className="block w-full h-11 rounded-lg border border-slate-200 pl-8 pr-3 bg-slate-50 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-hidden font-mono text-sm text-slate-800 transition-all placeholder:text-slate-400"
                  min="0"
                />
              </div>
            </div>
            <button
              type="submit"
              className="sm:col-span-2 h-11 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-4 rounded-lg text-sm flex items-center justify-center gap-1 shadow-xs hover:shadow-md transition-all cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Tambah
            </button>
          </form>

          {/* Daftar Potongan Suka Rela */}
          {potonganSukaRelaList.length > 0 ? (
            <div className="divide-y divide-slate-100 max-h-56 overflow-y-auto pr-1">
              {potonganSukaRelaList.map((item) => (
                <div key={item.id} className="py-3 flex items-center justify-between group hover:bg-slate-50/40 px-2 rounded-lg transition-all">
                  <div>
                    <p className="text-sm font-semibold text-slate-700">{item.name}</p>
                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Potongan Sukarela</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-sm font-semibold font-mono text-slate-800">
                      {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(item.amount)}
                    </span>
                    <button
                      type="button"
                      onClick={() => removePotonganSukaRela(item.id)}
                      className="p-1.5 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer transition-colors"
                      title="Hapus"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6 bg-slate-50 rounded-xl border border-dashed border-slate-200">
              <p className="text-xs text-slate-400 font-medium">Belum ada potongan sukarela dimasukkan</p>
            </div>
          )}
        </div>
      </div>

      {/* RESET ALL BUTTON */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={resetAll}
          className="text-xs text-slate-500 hover:text-rose-600 bg-slate-100 hover:bg-rose-50 px-3.5 py-1.5 rounded-lg font-bold cursor-pointer transition-all duration-150 border border-slate-200"
        >
          Reset Semua Form & Angka
        </button>
      </div>
    </div>
  );
}
