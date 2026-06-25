/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { usePayrollStore } from '../store/usePayrollStore';
import { formatRupiah, terbilang } from '../utils/payrollCalculator';
import { 
  TrendingUp, 
  ShieldCheck, 
  CreditCard, 
  Sparkles, 
  Download, 
  Info, 
  Printer, 
  X, 
  FileText, 
  Check,
  Building,
  User,
  Calendar,
  Briefcase
} from 'lucide-react';

export default function SalarySummary() {
  const { payrollResult, tunjanganList, potonganSukaRelaList } = usePayrollStore();

  const {
    gajiPokok,
    totalTunjangan,
    jamLembur,
    tarifLemburSatuJam,
    totalLembur,
    bonus,
    tipeKontrak,
    jkkRiskLevel,
    jkkRate,
    jkkAmount,
    jkmRate,
    jkmAmount,
    bpjsKesehatanPerusahaan,
    bpjsKetenagakerjaanJHTPerusahaan,
    bpjsKetenagakerjaanJPPerusahaan,
    totalBPJSPerusahaan,
    penghasilanTunaiBruto,
    penghasilanBrutoPajak,
    bpjsKetenagakerjaanJHT,
    bpjsKetenagakerjaanJP,
    bpjsKesehatan,
    totalBPJSPekerja,
    ptkpStatus,
    terCategory,
    pph21Tarif,
    pph21Amount,
    pph21Tunjangan,
    taxMethod,
    kompensasiPKWT,
    totalPotonganWajib,
    totalPotonganSukaRela,
    totalPotongan,
    takeHomePay,
  } = payrollResult;

  // Modal & Slip Personalization State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [employeeName, setEmployeeName] = useState('Budi Santoso');
  const [employeeId, setEmployeeId] = useState('EMP-20260601');
  const [position, setPosition] = useState('Senior Software Engineer');
  const [department, setDepartment] = useState('Product & Technology');
  const [companyName, setCompanyName] = useState('PT GajiKita Solusi Nusantara');
  const [period, setPeriod] = useState('Juni 2026');
  const [printDate, setPrintDate] = useState(() => {
    const d = new Date();
    const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
  });

  // Calculate percentages for visual indicator bar
  const safeBruto = penghasilanTunaiBruto || 1;
  const thpPercent = Math.min(100, Math.max(0, (takeHomePay / safeBruto) * 100));
  const taxPercent = Math.min(100, Math.max(0, (pph21Amount / safeBruto) * 100));
  const bpjsPercent = Math.min(100, Math.max(0, (totalBPJSPekerja / safeBruto) * 100));
  const otherDeductPercent = Math.min(100, Math.max(0, (totalPotonganSukaRela / safeBruto) * 100));

  // Cost to Company (CTC)
  const costToCompany = penghasilanTunaiBruto + totalBPJSPerusahaan + (tipeKontrak === 'PKWT' ? kompensasiPKWT : 0);

  // Handler to open export modal
  const handlePrintSlip = () => {
    setIsModalOpen(true);
  };

  // Handler to trigger native browser print (and Save to PDF)
  const handleTriggerPrint = () => {
    window.print();
  };

  // Risk Level labels
  const riskLabels: Record<string, string> = {
    sangat_rendah: 'Sangat Rendah (0.24%)',
    rendah: 'Rendah (0.54%)',
    sedang: 'Sedang (0.89%)',
    tinggi: 'Tinggi (1.27%)',
    sangat_tinggi: 'Sangat Tinggi (1.74%)',
  };

  return (
    <div id="salary-summary-container" className="space-y-6">
      {/* CARD 1: TAKE HOME PAY (RINGKASAN UTAMA) */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 rounded-xl p-6 text-white border border-slate-800 shadow-md relative overflow-hidden">
        {/* Abstract background blobs for premium feel */}
        <div className="absolute -right-12 -top-12 w-40 h-40 bg-indigo-500 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute -left-12 -bottom-12 w-40 h-40 bg-emerald-500 rounded-full blur-3xl opacity-10"></div>

        <div className="relative z-10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="bg-indigo-500/20 text-indigo-200 border border-indigo-400/20 text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1.5 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-indigo-300" />
              Estimasi Take Home Pay (THP)
            </span>
            <button
              onClick={handlePrintSlip}
              className="text-xs bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-1.5 px-3 rounded-lg flex items-center gap-1 cursor-pointer transition-all hover:scale-105 active:scale-95 shadow-md border border-indigo-500"
            >
              <Download className="h-3.5 w-3.5" />
              Export to PDF
            </button>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] text-indigo-300/80 uppercase font-black tracking-widest">Gaji Bersih Karyawan</span>
            <h3 className="text-4xl font-bold font-display tracking-tight text-white select-all">
              {formatRupiah(takeHomePay)}
            </h3>
            <p className="text-xs text-indigo-200/80 font-medium">
              Gaji bersih yang ditransfer ke rekening karyawan setelah potongan wajib/sukarela{taxMethod === 'gross_up' && ', termasuk tunjangan PPh 21'}.
            </p>
          </div>

          {/* Visual Breakdown Progress Bar */}
          <div className="space-y-1.5 pt-2">
            <div className="flex justify-between text-[11px] text-indigo-200/90 font-medium">
              <span>Alokasi Pendapatan Tunai</span>
              <span>{thpPercent.toFixed(1)}% Gaji Bersih</span>
            </div>
            <div className="w-full h-2.5 bg-indigo-950/80 rounded-full overflow-hidden flex">
              <div style={{ width: `${thpPercent}%` }} className="bg-emerald-400 h-full transition-all duration-350" title="Take Home Pay"></div>
              <div style={{ width: `${taxPercent}%` }} className="bg-rose-400 h-full transition-all duration-350" title="PPh 21"></div>
              <div style={{ width: `${bpjsPercent}%` }} className="bg-amber-400 h-full transition-all duration-350" title="BPJS"></div>
              <div style={{ width: `${otherDeductPercent}%` }} className="bg-slate-400 h-full transition-all duration-350" title="Potongan Sukarela"></div>
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-indigo-200/70 pt-1">
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Gaji Bersih ({formatRupiah(takeHomePay)})
              </div>
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-rose-400"></span> PPh 21 ({formatRupiah(pph21Amount)})
              </div>
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-amber-400"></span> BPJS ({formatRupiah(totalBPJSPekerja)})
              </div>
              {totalPotonganSukaRela > 0 && (
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-slate-400"></span> Sukarela ({formatRupiah(totalPotonganSukaRela)})
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* CARD 2: PENDAPATAN KOTOR (BRUTO) & TUNJANGAN */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-emerald-600" />
            Rincian Pendapatan Tunai (Gross Earnings)
          </h2>
          <span className="text-[10px] uppercase tracking-wider text-indigo-600 font-bold bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100/50">
            Skema {taxMethod.toUpperCase()}
          </span>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex justify-between items-center">
            <div className="space-y-0.5">
              <span className="text-slate-700 font-semibold text-sm">Gaji Pokok Bulanan</span>
              <p className="text-xs text-slate-400">Gaji pokok dasar (sebelum tunjangan & bonus).</p>
            </div>
            <span className="text-slate-800 font-bold font-mono text-base">{formatRupiah(gajiPokok)}</span>
          </div>

          {/* Tunjangan Dinamis */}
          <div className="flex justify-between items-center border-t border-slate-100/50 pt-3">
            <div className="space-y-0.5">
              <span className="text-slate-700 font-semibold text-sm">Total Tunjangan Tambahan</span>
              <p className="text-xs text-slate-400">Akumulasi dari {tunjanganList.length} tunjangan dinamis.</p>
            </div>
            <span className="text-slate-800 font-bold font-mono text-base">+{formatRupiah(totalTunjangan)}</span>
          </div>

          {/* Lembur (Overtime) */}
          {jamLembur > 0 && (
            <div className="flex justify-between items-center border-t border-slate-100/50 pt-3">
              <div className="space-y-0.5">
                <span className="text-slate-700 font-semibold text-sm flex items-center gap-1.5">
                  Upah Lembur Kerja
                  <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-mono font-bold">
                    {jamLembur} Jam
                  </span>
                </span>
                <p className="text-xs text-slate-400">
                  Perhitungan: {jamLembur} jam x {formatRupiah(tarifLemburSatuJam)}/jam
                </p>
              </div>
              <span className="text-emerald-600 font-bold font-mono text-base">+{formatRupiah(totalLembur)}</span>
            </div>
          )}

          {/* Bonus / THR */}
          {bonus > 0 && (
            <div className="flex justify-between items-center border-t border-slate-100/50 pt-3">
              <div className="space-y-0.5">
                <span className="text-slate-700 font-semibold text-sm">Bonus, THR, & Insentif</span>
                <p className="text-xs text-slate-400">Pendapatan brutto tidak teratur.</p>
              </div>
              <span className="text-emerald-600 font-bold font-mono text-base">+{formatRupiah(bonus)}</span>
            </div>
          )}

          {/* Gross-up Allowance */}
          {taxMethod === 'gross_up' && pph21Amount > 0 && (
            <div className="flex justify-between items-center border-t border-slate-100/50 pt-3 bg-indigo-50/40 p-3 rounded-lg border border-indigo-100/50">
              <div className="space-y-0.5">
                <span className="text-indigo-900 font-semibold text-sm flex items-center gap-1">
                  Tunjangan PPh 21 (Gross-Up)
                </span>
                <p className="text-xs text-indigo-700/80">
                  Tunjangan pajak khusus bernilai sama dengan kewajiban pajak karyawan.
                </p>
              </div>
              <span className="text-indigo-600 font-bold font-mono text-base">+{formatRupiah(pph21Tunjangan)}</span>
            </div>
          )}

          <div className="flex justify-between items-center border-t border-slate-200 pt-3 text-slate-800 font-extrabold font-display">
            <div className="space-y-0.5">
              <span>Total Pendapatan Tunai Bruto</span>
              <p className="text-[11px] text-slate-400 font-normal">
                {taxMethod === 'gross_up' ? 'Gaji Pokok + Tunjangan + Lembur + Bonus + Tunjangan Pajak' : 'Gaji Pokok + Tunjangan + Lembur + Bonus'}
              </p>
            </div>
            <span className="text-lg font-mono text-indigo-700">{formatRupiah(penghasilanBrutoPajak)}</span>
          </div>
        </div>
      </div>

      {/* CARD 3: POTONGAN WAJIB & BPJS PEKERJA */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-rose-600" />
            Potongan Wajib & BPJS Karyawan
          </h2>
          <span className="bg-rose-50 text-rose-700 text-[10px] font-bold px-2.5 py-0.5 rounded border border-rose-100/50 uppercase tracking-wider">
            Potong dari Bruto
          </span>
        </div>

        <div className="p-6 space-y-4">
          {/* BPJS Ketenagakerjaan */}
          <div className="flex justify-between items-center">
            <div className="space-y-0.5">
              <span className="text-slate-700 font-semibold flex items-center gap-1.5 text-sm">
                BPJS TK - Jaminan Hari Tua (JHT)
                <span className="text-[10px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-500 font-bold">2%</span>
              </span>
              <p className="text-[11px] text-slate-400">Iuran hari tua pekerja, ditarik dari gaji bulanan.</p>
            </div>
            <span className="text-slate-800 font-bold font-mono text-sm shrink-0">-{formatRupiah(bpjsKetenagakerjaanJHT)}</span>
          </div>

          {/* BPJS Jaminan Pensiun */}
          {bpjsKetenagakerjaanJP > 0 && (
            <div className="flex justify-between items-center border-t border-slate-100/50 pt-3">
              <div className="space-y-0.5">
                <span className="text-slate-700 font-semibold flex items-center gap-1.5 text-sm">
                  BPJS TK - Jaminan Pensiun (JP)
                  <span className="text-[10px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-500 font-bold">1%</span>
                </span>
                <p className="text-[11px] text-slate-400">Batas maksimal upah bulanan: Rp 10.043.800.</p>
              </div>
              <span className="text-slate-800 font-bold font-mono text-sm shrink-0">-{formatRupiah(bpjsKetenagakerjaanJP)}</span>
            </div>
          )}

          {/* BPJS Kesehatan */}
          <div className="flex justify-between items-center border-t border-slate-100/50 pt-3">
            <div className="space-y-0.5">
              <span className="text-slate-700 font-semibold flex items-center gap-1.5 text-sm">
                BPJS Kesehatan (Kes)
                <span className="text-[10px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-500 font-bold">1%</span>
              </span>
              <p className="text-[11px] text-slate-400">Iuran jaminan kesehatan mandiri pekerja (Batas upah: Rp 12jt).</p>
            </div>
            <span className="text-slate-800 font-bold font-mono text-sm shrink-0">-{formatRupiah(bpjsKesehatan)}</span>
          </div>

          {/* PPh 21 TER */}
          <div className="space-y-2 border-t border-slate-100/50 pt-3 bg-rose-50/50 p-4 rounded-xl border border-rose-100/40">
            <div className="flex justify-between items-start">
              <div className="space-y-0.5">
                <span className="text-slate-800 font-bold flex items-center gap-1.5 text-sm">
                  PPh Pasal 21 (TER PMK 168/2023)
                  <span className="text-[10px] bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded font-bold uppercase border border-indigo-200/50">
                    Kategori {terCategory}
                  </span>
                </span>
                <p className="text-xs text-indigo-700 font-semibold">
                  Tarif Efektif: {(pph21Tarif * 100).toFixed(2)}% dari Pendapatan Bruto Pajak
                </p>
              </div>
              <span className="text-rose-600 font-extrabold font-mono text-base">-{formatRupiah(pph21Amount)}</span>
            </div>
            <div className="flex items-start gap-1.5 text-[10px] text-slate-500 mt-1.5">
              <Info className="h-3.5 w-3.5 text-indigo-500 mt-0.5 shrink-0" />
              <span className="leading-relaxed">
                PPh 21 dihitung dari bruto pajak senilai <span className="font-semibold text-slate-800">{formatRupiah(penghasilanBrutoPajak)}</span> menggunakan TER kategori <span className="font-bold text-slate-700">{terCategory}</span> sesuai status PTKP (<span className="font-semibold text-slate-700">{ptkpStatus}</span>).
              </span>
            </div>
          </div>

          {/* Subtotal Potongan Wajib */}
          <div className="flex justify-between items-center border-t border-slate-200 pt-3 text-slate-800 font-extrabold font-display">
            <span>Total Potongan Wajib Karyawan</span>
            <span className="text-rose-600 font-mono text-lg">{formatRupiah(totalPotonganWajib)}</span>
          </div>
        </div>
      </div>

      {/* CARD 4: BEBAN JAMINAN & BPJS DITANGGUNG PERUSAHAAN (PEMBERI KERJA) */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2">
            <Briefcase className="h-4 w-4 text-indigo-600" />
            Jaminan & BPJS Ditanggung Perusahaan
          </h2>
          <span className="bg-indigo-50 text-indigo-700 text-[10px] font-bold px-2.5 py-0.5 rounded border border-indigo-100/50 uppercase tracking-wider">
            Benefit Pemberi Kerja (Non-Cash)
          </span>
        </div>

        <div className="p-6 space-y-4">
          <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-200/60 text-xs text-slate-600 leading-relaxed font-medium">
            💡 <strong className="text-slate-800">BPJS Pemberi Kerja:</strong> Nilai ini merupakan kewajiban perusahaan di luar gaji pokok karyawan dan <strong className="text-slate-800">tidak memotong gaji take-home pay</strong> karyawan. Ini adalah kontribusi tunai langsung dari kas perusahaan untuk kesejahteraan pekerja.
          </div>

          {/* JKK */}
          <div className="flex justify-between items-center">
            <div className="space-y-0.5">
              <span className="text-slate-700 font-semibold flex items-center gap-1.5 text-sm">
                Jaminan Kecelakaan Kerja (JKK)
                <span className="text-[10px] bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded font-mono font-bold">
                  {(jkkRate * 100).toFixed(2)}%
                </span>
              </span>
              <p className="text-[11px] text-slate-400">Dihitung berdasarkan tingkat risiko kerja: {riskLabels[jkkRiskLevel] || jkkRiskLevel}.</p>
            </div>
            <span className="text-slate-800 font-bold font-mono text-sm shrink-0">{formatRupiah(jkkAmount)}</span>
          </div>

          {/* JKM */}
          <div className="flex justify-between items-center border-t border-slate-100/50 pt-3">
            <div className="space-y-0.5">
              <span className="text-slate-700 font-semibold flex items-center gap-1.5 text-sm">
                Jaminan Kematian (JKM)
                <span className="text-[10px] bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded font-mono font-bold">0.3%</span>
              </span>
              <p className="text-[11px] text-slate-400">Iuran flat jaminan kematian untuk pekerja.</p>
            </div>
            <span className="text-slate-800 font-bold font-mono text-sm shrink-0">{formatRupiah(jkmAmount)}</span>
          </div>

          {/* BPJS Kesehatan Perusahaan */}
          <div className="flex justify-between items-center border-t border-slate-100/50 pt-3">
            <div className="space-y-0.5">
              <span className="text-slate-700 font-semibold flex items-center gap-1.5 text-sm">
                BPJS Kesehatan Perusahaan
                <span className="text-[10px] bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded font-mono font-bold">4%</span>
              </span>
              <p className="text-[11px] text-slate-400">Kontribusi iuran jaminan kesehatan pemberi kerja (Batas upah: Rp 12jt).</p>
            </div>
            <span className="text-slate-800 font-bold font-mono text-sm shrink-0">{formatRupiah(bpjsKesehatanPerusahaan)}</span>
          </div>

          {/* BPJS JHT Perusahaan */}
          <div className="flex justify-between items-center border-t border-slate-100/50 pt-3">
            <div className="space-y-0.5">
              <span className="text-slate-700 font-semibold flex items-center gap-1.5 text-sm">
                BPJS Ketenagakerjaan JHT Perusahaan
                <span className="text-[10px] bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded font-mono font-bold">3.7%</span>
              </span>
              <p className="text-[11px] text-slate-400">Iuran tabungan hari tua karyawan yang ditanggung perusahaan.</p>
            </div>
            <span className="text-slate-800 font-bold font-mono text-sm shrink-0">{formatRupiah(bpjsKetenagakerjaanJHTPerusahaan)}</span>
          </div>

          {/* BPJS JP Perusahaan */}
          {bpjsKetenagakerjaanJPPerusahaan > 0 && (
            <div className="flex justify-between items-center border-t border-slate-100/50 pt-3">
              <div className="space-y-0.5">
                <span className="text-slate-700 font-semibold flex items-center gap-1.5 text-sm">
                  BPJS Ketenagakerjaan JP Perusahaan
                  <span className="text-[10px] bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded font-mono font-bold">2%</span>
                </span>
                <p className="text-[11px] text-slate-400">Iuran jaminan pensiun (Batas maksimal upah: Rp 10.043.800).</p>
              </div>
              <span className="text-slate-800 font-bold font-mono text-sm shrink-0">{formatRupiah(bpjsKetenagakerjaanJPPerusahaan)}</span>
            </div>
          )}

          {/* PKWT Kompensasi Accrual */}
          {tipeKontrak === 'PKWT' && (
            <div className="flex justify-between items-center border-t border-slate-100/50 pt-3 bg-amber-50/40 p-3 rounded-lg border border-amber-100/50">
              <div className="space-y-0.5">
                <span className="text-amber-900 font-bold flex items-center gap-1.5 text-sm">
                  Cadangan Kompensasi PKWT (Hukum PP 35/2021)
                  <span className="text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded font-mono font-bold">8.33%</span>
                </span>
                <p className="text-[11px] text-slate-500">Akrual bulanan 1/12 gaji pokok untuk persiapan uang pisah kontrak.</p>
              </div>
              <span className="text-amber-700 font-bold font-mono text-sm shrink-0">+{formatRupiah(kompensasiPKWT)}</span>
            </div>
          )}

          {/* Subtotal Biaya Jaminan Perusahaan */}
          <div className="flex justify-between items-center border-t border-slate-200 pt-3 text-slate-800 font-extrabold font-display">
            <span>Total Benefit Ditanggung Perusahaan</span>
            <span className="text-indigo-600 font-mono text-lg">
              {formatRupiah(totalBPJSPerusahaan + (tipeKontrak === 'PKWT' ? kompensasiPKWT : 0))}
            </span>
          </div>
        </div>
      </div>

      {/* CARD 5: POTONGAN LAINNYA (SUKARELA) */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h2 className="font-semibold text-slate-800 flex items-center gap-2">
            <CreditCard className="h-4 w-4 text-amber-600" />
            Potongan Tidak Wajib (Sukarela)
          </h2>
          <span className="bg-amber-50 text-amber-700 text-[10px] font-bold px-2 rounded-full border border-amber-100/50 uppercase">
            Cicilan & Kasbon
          </span>
        </div>

        <div className="p-6 space-y-4">
          {potonganSukaRelaList.length > 0 ? (
            <div className="divide-y divide-slate-100">
              {potonganSukaRelaList.map((item) => (
                <div key={item.id} className="py-2.5 flex justify-between items-center text-sm">
                  <span className="text-slate-600 font-medium">{item.name}</span>
                  <span className="text-slate-800 font-bold font-mono">-{formatRupiah(item.amount)}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-4 bg-slate-50 rounded-xl border border-slate-100">
              <p className="text-xs text-slate-400 font-medium">Tidak ada potongan sukarela karyawan</p>
            </div>
          )}

          <div className="flex justify-between items-center border-t border-slate-100 pt-3 text-slate-800 font-extrabold font-display">
            <span>Total Potongan Sukarela</span>
            <span className="text-rose-500 font-mono text-lg">{formatRupiah(totalPotonganSukaRela)}</span>
          </div>
        </div>
      </div>

      {/* CARD 6: REAL COST TO COMPANY (TOTAL BIAYA RIIL PERUSAHAAN) */}
      <div className="bg-slate-50 rounded-xl border-2 border-indigo-600/30 p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-indigo-600 text-white rounded-lg shadow-xs shrink-0">
            <Building className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-sm leading-tight">Total Biaya Riil Perusahaan (Cost to Company)</h3>
            <p className="text-xs text-slate-400">Total anggaran kas yang dikeluarkan perusahaan untuk mempekerjakan karyawan ini.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-white p-4 rounded-xl border border-slate-200">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wide">Pendapatan Karyawan</span>
            <p className="text-sm font-bold text-slate-800 font-mono">{formatRupiah(penghasilanTunaiBruto)}</p>
          </div>
          <div className="space-y-1 border-t sm:border-t-0 sm:border-l border-slate-100 pt-3 sm:pt-0 sm:pl-4">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wide">Benefit & BPJS (Employer)</span>
            <p className="text-sm font-bold text-slate-800 font-mono">+{formatRupiah(totalBPJSPerusahaan)}</p>
          </div>
          <div className="space-y-1 border-t sm:border-t-0 sm:border-l border-slate-100 pt-3 sm:pt-0 sm:pl-4">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wide">Akrual Kompensasi / Pesangon</span>
            <p className="text-sm font-bold text-slate-800 font-mono">+{formatRupiah(tipeKontrak === 'PKWT' ? kompensasiPKWT : 0)}</p>
          </div>
        </div>

        <div className="flex justify-between items-center pt-2">
          <span className="text-sm font-bold text-slate-800 uppercase tracking-wide">Cost to Company (CTC) Bulanan:</span>
          <span className="text-xl font-black font-mono text-indigo-700">{formatRupiah(costToCompany)}</span>
        </div>
      </div>

      {/* INTERACTIVE PREVIEW & CONFIGURATION MODAL */}
      {isModalOpen && (
        <div 
          id="dialog-backdrop" 
          className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto no-print"
          role="dialog"
          aria-modal="true"
        >
          <div 
            id="dialog-panel" 
            className="bg-slate-50 rounded-2xl max-w-6xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200"
          >
            {/* Modal Header */}
            <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-indigo-50 text-indigo-700 rounded-lg">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-lg leading-tight">Ekspor & Pratinjau Slip Gaji</h3>
                  <p className="text-xs text-slate-400">Sesuaikan data karyawan dan simpan sebagai PDF berkualitas tinggi</p>
                </div>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 hover:bg-slate-100 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer transition-colors"
                title="Tutup"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto lg:overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              {/* Left Column: Form Configuration */}
              <div className="lg:col-span-5 p-6 border-b lg:border-b-0 lg:border-r border-slate-200 bg-white overflow-y-auto space-y-5">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 mb-2">
                  <Building className="h-3.5 w-3.5" /> Detail Administrasi Slip Gaji
                </h4>

                <div className="space-y-4">
                  {/* Nama Perusahaan */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-600 uppercase">Nama Perusahaan</label>
                    <input 
                      type="text" 
                      value={companyName} 
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 outline-hidden font-medium"
                    />
                  </div>

                  {/* Periode Gaji */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-600 uppercase">Periode Gaji</label>
                    <input 
                      type="text" 
                      value={period} 
                      onChange={(e) => setPeriod(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 outline-hidden font-medium"
                    />
                  </div>

                  {/* Tanggal Cetak */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-600 uppercase">Tanggal Penerbitan Slip</label>
                    <input 
                      type="text" 
                      value={printDate} 
                      onChange={(e) => setPrintDate(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 outline-hidden font-medium"
                    />
                  </div>
                </div>

                <div className="h-px bg-slate-100 my-4"></div>

                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 mb-2">
                  <User className="h-3.5 w-3.5" /> Identitas Karyawan
                </h4>

                <div className="space-y-4">
                  {/* Nama Karyawan */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-600 uppercase">Nama Karyawan</label>
                    <input 
                      type="text" 
                      value={employeeName} 
                      onChange={(e) => setEmployeeName(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 outline-hidden font-medium"
                    />
                  </div>

                  {/* No. Pegawai */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-600 uppercase">ID Karyawan</label>
                    <input 
                      type="text" 
                      value={employeeId} 
                      onChange={(e) => setEmployeeId(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 outline-hidden font-medium"
                    />
                  </div>

                  {/* Jabatan */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-600 uppercase">Jabatan / Posisi</label>
                    <input 
                      type="text" 
                      value={position} 
                      onChange={(e) => setPosition(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 outline-hidden font-medium"
                    />
                  </div>

                  {/* Departemen */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-600 uppercase">Divisi / Departemen</label>
                    <input 
                      type="text" 
                      value={department} 
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 outline-hidden font-medium"
                    />
                  </div>
                </div>
              </div>

              {/* Right Column: High Fidelity A4 Document Live Preview */}
              <div className="lg:col-span-7 p-6 overflow-y-auto bg-slate-200/70 flex justify-center items-start border-t lg:border-t-0 border-slate-200">
                <div 
                  className="w-[210mm] max-w-full bg-white shadow-xl border border-slate-300 rounded-sm p-8 text-slate-900 font-sans text-xs leading-relaxed"
                  style={{ minHeight: '270mm' }}
                >
                  {/* Slip Header */}
                  <div className="flex justify-between items-start border-b-2 border-slate-800 pb-4 mb-5">
                    <div>
                      <h5 className="font-extrabold text-base uppercase text-slate-950 tracking-tight">{companyName}</h5>
                      <p className="text-[10px] text-slate-500 font-medium">Sistem Penggajian Karyawan Mandiri • GajiKita PRO</p>
                    </div>
                    <div className="text-right">
                      <h4 className="font-black text-lg uppercase tracking-wider text-slate-900">SLIP GAJI KARYAWAN</h4>
                      <span className="text-[9px] bg-rose-100 text-rose-800 font-bold px-2 py-0.5 rounded uppercase border border-rose-200/50">CONFIDENTIAL / RAHASIA</span>
                    </div>
                  </div>

                  {/* Metadata Grid */}
                  <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-lg border border-slate-200 mb-6 font-mono text-[10px] text-slate-700">
                    <div className="space-y-1.5">
                      <div className="flex"><span className="w-24 shrink-0 font-semibold">Nama Karyawan</span><span>: {employeeName}</span></div>
                      <div className="flex"><span className="w-24 shrink-0 font-semibold">ID Karyawan</span><span>: {employeeId}</span></div>
                      <div className="flex"><span className="w-24 shrink-0 font-semibold">Jabatan</span><span>: {position}</span></div>
                      <div className="flex"><span className="w-24 shrink-0 font-semibold">Hubungan Kerja</span><span>: {tipeKontrak}</span></div>
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex"><span className="w-24 shrink-0 font-semibold">Divisi</span><span>: {department}</span></div>
                      <div className="flex"><span className="w-24 shrink-0 font-semibold">Periode Gaji</span><span>: {period}</span></div>
                      <div className="flex"><span className="w-24 shrink-0 font-semibold">Status PTKP</span><span>: {ptkpStatus}</span></div>
                      <div className="flex"><span className="w-24 shrink-0 font-semibold">Skema Pajak</span><span>: {taxMethod.toUpperCase()}</span></div>
                    </div>
                  </div>

                  {/* Financial Details Double Table Column Layout */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start border-b border-slate-200 pb-6 mb-5">
                    {/* A. PENERIMAAN (EARNINGS) */}
                    <div className="space-y-3">
                      <h6 className="font-black border-b border-slate-800 pb-1 text-slate-950 uppercase tracking-wider flex items-center justify-between text-[11px]">
                        <span>A. PENERIMAAN (PENDAPATAN)</span>
                        <span className="text-[9px] text-emerald-600 font-bold bg-emerald-50 px-1 rounded border border-emerald-200/50">Plus</span>
                      </h6>
                      <table className="w-full text-[10px]">
                        <tbody>
                          <tr className="border-b border-slate-100"><td className="py-1.5 text-slate-600">Gaji Pokok (Gross)</td><td className="text-right font-semibold font-mono py-1.5">{formatRupiah(gajiPokok)}</td></tr>
                          {tunjanganList.map((allowance) => (
                            <tr key={allowance.id} className="border-b border-slate-100">
                              <td className="py-1.5 text-slate-600">{allowance.name}</td>
                              <td className="text-right font-semibold font-mono text-emerald-600 py-1.5">+{formatRupiah(allowance.amount)}</td>
                            </tr>
                          ))}
                          {totalLembur > 0 && (
                            <tr className="border-b border-slate-100">
                              <td className="py-1.5 text-slate-600">Uang Lembur ({jamLembur} jam)</td>
                              <td className="text-right font-semibold font-mono text-emerald-600 py-1.5">+{formatRupiah(totalLembur)}</td>
                            </tr>
                          )}
                          {bonus > 0 && (
                            <tr className="border-b border-slate-100">
                              <td className="py-1.5 text-slate-600">Bonus & THR</td>
                              <td className="text-right font-semibold font-mono text-emerald-600 py-1.5">+{formatRupiah(bonus)}</td>
                            </tr>
                          )}
                          {taxMethod === 'gross_up' && pph21Amount > 0 && (
                            <tr className="border-b border-slate-100">
                              <td className="py-1.5 text-slate-600">Tunjangan Pajak (Gross Up)</td>
                              <td className="text-right font-semibold font-mono text-emerald-600 py-1.5">+{formatRupiah(pph21Tunjangan)}</td>
                            </tr>
                          )}
                          <tr className="font-bold text-slate-900 bg-slate-50 border-t border-slate-200">
                            <td className="py-2 px-1">Total Pendapatan Bruto</td>
                            <td className="text-right font-mono py-2 px-1">{formatRupiah(penghasilanBrutoPajak)}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    {/* B. POTONGAN (DEDUCTIONS) */}
                    <div className="space-y-3">
                      <h6 className="font-black border-b border-slate-800 pb-1 text-slate-950 uppercase tracking-wider flex items-center justify-between text-[11px]">
                        <span>B. POTONGAN WAJIB / LAINNYA</span>
                        <span className="text-[9px] text-rose-600 font-bold bg-rose-50 px-1 rounded border border-rose-200/50">Minus</span>
                      </h6>
                      <table className="w-full text-[10px]">
                        <tbody>
                          {/* BPJS Potongans */}
                          {bpjsKetenagakerjaanJHT > 0 && <tr className="border-b border-slate-100"><td className="py-1.5 text-slate-600">BPJS Ketenagakerjaan JHT (2%)</td><td className="text-right font-semibold font-mono py-1.5 text-rose-600">-{formatRupiah(bpjsKetenagakerjaanJHT)}</td></tr>}
                          {bpjsKetenagakerjaanJP > 0 && <tr className="border-b border-slate-100"><td className="py-1.5 text-slate-600">BPJS JP Jaminan Pensiun (1%)</td><td className="text-right font-semibold font-mono py-1.5 text-rose-600">-{formatRupiah(bpjsKetenagakerjaanJP)}</td></tr>}
                          {bpjsKesehatan > 0 && <tr className="border-b border-slate-100"><td className="py-1.5 text-slate-600">BPJS Kesehatan (1%)</td><td className="text-right font-semibold font-mono py-1.5 text-rose-600">-{formatRupiah(bpjsKesehatan)}</td></tr>}
                          {/* PPh 21 TER */}
                          {pph21Amount > 0 && <tr className="border-b border-slate-100"><td className="py-1.5 text-slate-600">Pajak PPh Pasal 21 (TER)</td><td className="text-right font-semibold font-mono py-1.5 text-rose-600">-{formatRupiah(pph21Amount)}</td></tr>}
                          {/* Voluntary Potongans */}
                          {potonganSukaRelaList.map((deduct) => (
                            <tr key={deduct.id} className="border-b border-slate-100">
                              <td className="py-1.5 text-slate-600">{deduct.name}</td>
                              <td className="text-right font-semibold font-mono text-rose-500 py-1.5">-{formatRupiah(deduct.amount)}</td>
                            </tr>
                          ))}
                          <tr className="font-bold text-slate-900 bg-slate-50 border-t border-slate-200">
                            <td className="py-2 px-1">Total Potongan</td>
                            <td className="text-right font-mono py-2 px-1 text-rose-600">{formatRupiah(totalPotongan)}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* C. BENEFIT DITANGGUNG PERUSAHAAN (NON-CASH) */}
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 mb-5 space-y-2">
                    <span className="text-[9px] uppercase text-slate-500 font-bold tracking-widest block">C. JAMINAN & BPJS DITANGGUNG PERUSAHAAN (NON-CASH)</span>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-1.5 gap-x-4 text-[9.5px] text-slate-600 font-mono">
                      <div>BPJS Kes (4%): <span className="font-bold text-slate-800">{formatRupiah(bpjsKesehatanPerusahaan)}</span></div>
                      <div>BPJS JHT (3.7%): <span className="font-bold text-slate-800">{formatRupiah(bpjsKetenagakerjaanJHTPerusahaan)}</span></div>
                      {bpjsKetenagakerjaanJPPerusahaan > 0 && <div>BPJS JP (2%): <span className="font-bold text-slate-800">{formatRupiah(bpjsKetenagakerjaanJPPerusahaan)}</span></div>}
                      <div>JKK ({(jkkRate*100).toFixed(2)}%): <span className="font-bold text-slate-800">{formatRupiah(jkkAmount)}</span></div>
                      <div>JKM (0.30%): <span className="font-bold text-slate-800">{formatRupiah(jkmAmount)}</span></div>
                      {tipeKontrak === 'PKWT' && <div>Akrual Kompensasi PKWT: <span className="font-bold text-amber-700">{formatRupiah(kompensasiPKWT)}</span></div>}
                    </div>
                    <div className="text-[8.5px] text-slate-400 italic pt-1 border-t border-slate-100">
                      Seluruh benefit di atas ditanggung oleh pemberi kerja dan tidak dipotong dari gaji pokok karyawan.
                    </div>
                  </div>

                  {/* Pay Summary Bar (THP) */}
                  <div className="bg-slate-900 text-white rounded-lg p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-2.5 mb-5 font-mono">
                    <div>
                      <span className="text-[10px] uppercase text-slate-400 font-bold tracking-widest">D. GAJI BERSIH (TAKE HOME PAY)</span>
                      <h4 className="text-xl font-bold font-display tracking-tight text-emerald-400 select-all leading-tight mt-0.5">
                        {formatRupiah(takeHomePay)}
                      </h4>
                    </div>
                    <div className="md:text-right border-t md:border-t-0 border-slate-800 pt-2 md:pt-0">
                      <p className="text-[9px] text-slate-400 font-bold uppercase">Terbilang / Say Words</p>
                      <p className="text-[11px] font-semibold text-white leading-tight mt-0.5 italic text-wrap">
                        "{terbilang(takeHomePay)} Rupiah"
                      </p>
                    </div>
                  </div>

                  {/* Signatures & Legal Disclaimer */}
                  <div className="grid grid-cols-2 gap-8 pt-6 font-mono text-[9px] text-slate-500 mt-8">
                    <div className="text-center flex flex-col justify-between h-24">
                      <span>Diterima Oleh Karyawan,</span>
                      <div className="flex flex-col items-center">
                        <span className="font-bold border-b border-slate-400 pb-1 text-slate-800 w-44">{employeeName}</span>
                        <span className="text-[8px] mt-0.5">Tanggal: ......................</span>
                      </div>
                    </div>
                    <div className="text-center flex flex-col justify-between h-24">
                      <span>Disetujui Oleh (HRD),</span>
                      <div className="flex flex-col items-center">
                        <span className="font-bold border-b border-slate-400 pb-1 text-slate-800 w-44">HR Department</span>
                        <span className="text-[8px] mt-0.5">{companyName}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-12 text-center text-[8px] text-slate-400 border-t border-dashed border-slate-200 pt-3">
                    Slip gaji ini diterbitkan secara sah dan komputasi otomatis sesuai aturan perpajakan Indonesia PMK No. 168/2023. Simpan slip ini sebagai berkas pajak SPT resmi.
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer Controls */}
            <div className="bg-white border-t border-slate-200 px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shrink-0">
              <div className="flex items-start gap-2 max-w-md">
                <Info className="h-4 w-4 text-indigo-500 mt-0.5 shrink-0" />
                <p className="text-[10px] text-slate-500 leading-normal">
                  <span className="font-bold text-slate-700">Petunjuk Export PDF:</span> Browser Anda akan membuka dialog Cetak. Pilih <span className="font-bold text-slate-800 bg-slate-100 px-1 rounded border border-slate-200">"Save as PDF"</span> atau <span className="font-bold text-slate-800 bg-slate-100 px-1 rounded border border-slate-200">"Simpan sebagai PDF"</span> sebagai tujuan cetak untuk mendapatkan berkas PDF berkualitas vektor yang tajam.
                </p>
              </div>

              <div className="flex items-center gap-3 self-end sm:self-auto">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-sm font-semibold text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl cursor-pointer transition-colors"
                >
                  Tutup
                </button>
                <button
                  type="button"
                  onClick={handleTriggerPrint}
                  className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl flex items-center gap-1.5 shadow-md shadow-indigo-600/10 cursor-pointer transition-all hover:scale-105 active:scale-95"
                >
                  <Printer className="h-4 w-4" />
                  Cetak / Simpan PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PRINT-ONLY SINGLE A4 COMPONENT (Rendered offscreen on desktop/mobile, ONLY visible to printer spooler) */}
      <div id="printable-slip" className="hidden">
        {/* Slip Header */}
        <div style={{ display: 'flex', justifyContent: 'between', alignItems: 'start', borderBottom: '2px solid black', paddingBottom: '10px', marginBottom: '20px' }}>
          <div>
            <h2 style={{ fontSize: '14pt', fontWeight: 'bold', textTransform: 'uppercase', margin: 0, color: 'black' }}>{companyName}</h2>
            <p style={{ fontSize: '9pt', margin: '2px 0 0 0', color: '#555555' }}>Sistem Penggajian Karyawan Mandiri • GajiKita PRO</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <h2 style={{ fontSize: '15pt', fontWeight: '900', textTransform: 'uppercase', margin: 0, letterSpacing: '1px', color: 'black' }}>SLIP GAJI KARYAWAN</h2>
            <p style={{ fontSize: '8pt', fontWeight: 'bold', textTransform: 'uppercase', margin: '4px 0 0 0', color: '#444444' }}>RAHASIA / CONFIDENTIAL</p>
          </div>
        </div>

        {/* Metadata Grid */}
        <table style={{ width: '100%', fontSize: '10pt', marginBottom: '20px', borderCollapse: 'collapse', backgroundColor: '#f9f9f9', border: '1px solid #dddddd' }}>
          <tbody>
            <tr>
              <td style={{ padding: '8px', width: '15%', fontWeight: 'bold' }}>Nama Karyawan</td>
              <td style={{ padding: '8px', width: '35%' }}>: {employeeName}</td>
              <td style={{ padding: '8px', width: '15%', fontWeight: 'bold' }}>Divisi / Dept</td>
              <td style={{ padding: '8px', width: '35%' }}>: {department}</td>
            </tr>
            <tr>
              <td style={{ padding: '8px', fontWeight: 'bold' }}>ID Karyawan</td>
              <td style={{ padding: '8px' }}>: {employeeId}</td>
              <td style={{ padding: '8px', fontWeight: 'bold' }}>Periode Gaji</td>
              <td style={{ padding: '8px' }}>: {period}</td>
            </tr>
            <tr>
              <td style={{ padding: '8px', fontWeight: 'bold' }}>Jabatan</td>
              <td style={{ padding: '8px' }}>: {position}</td>
              <td style={{ padding: '8px', fontWeight: 'bold' }}>Status PTKP</td>
              <td style={{ padding: '8px' }}>: {ptkpStatus}</td>
            </tr>
            <tr>
              <td style={{ padding: '8px', fontWeight: 'bold' }}>Hubungan Kerja</td>
              <td style={{ padding: '8px' }}>: {tipeKontrak}</td>
              <td style={{ padding: '8px', fontWeight: 'bold' }}>Skema Pajak</td>
              <td style={{ padding: '8px' }}>: {taxMethod.toUpperCase()}</td>
            </tr>
          </tbody>
        </table>

        {/* Columns: Earnings and Deductions */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginBottom: '25px' }}>
          {/* Earnings column */}
          <div>
            <h3 style={{ fontSize: '11pt', borderBottom: '1.5px solid black', paddingBottom: '4px', margin: '0 0 10px 0', fontWeight: 'bold' }}>
              <span>A. PENERIMAAN</span>
            </h3>
            <table style={{ width: '100%', fontSize: '9.5pt', borderCollapse: 'collapse' }}>
              <tbody>
                <tr style={{ borderBottom: '1px solid #eeeeee' }}>
                  <td style={{ padding: '6px 0' }}>Gaji Pokok (Gross)</td>
                  <td style={{ padding: '6px 0', textAlign: 'right', fontFamily: 'monospace', fontWeight: 'bold' }}>{formatRupiah(gajiPokok)}</td>
                </tr>
                {tunjanganList.map((allowance) => (
                  <tr key={allowance.id} style={{ borderBottom: '1px solid #eeeeee' }}>
                    <td style={{ padding: '6px 0' }}>{allowance.name}</td>
                    <td style={{ padding: '6px 0', textAlign: 'right', fontFamily: 'monospace', fontWeight: 'bold' }}>+{formatRupiah(allowance.amount)}</td>
                  </tr>
                ))}
                {totalLembur > 0 && (
                  <tr style={{ borderBottom: '1px solid #eeeeee' }}>
                    <td style={{ padding: '6px 0' }}>Uang Lembur ({jamLembur} jam)</td>
                    <td style={{ padding: '6px 0', textAlign: 'right', fontFamily: 'monospace', fontWeight: 'bold' }}>+{formatRupiah(totalLembur)}</td>
                  </tr>
                )}
                {bonus > 0 && (
                  <tr style={{ borderBottom: '1px solid #eeeeee' }}>
                    <td style={{ padding: '6px 0' }}>Bonus & THR</td>
                    <td style={{ padding: '6px 0', textAlign: 'right', fontFamily: 'monospace', fontWeight: 'bold' }}>+{formatRupiah(bonus)}</td>
                  </tr>
                )}
                {taxMethod === 'gross_up' && pph21Amount > 0 && (
                  <tr style={{ borderBottom: '1px solid #eeeeee' }}>
                    <td style={{ padding: '6px 0' }}>Tunjangan Pajak (Gross Up)</td>
                    <td style={{ padding: '6px 0', textAlign: 'right', fontFamily: 'monospace', fontWeight: 'bold' }}>+{formatRupiah(pph21Tunjangan)}</td>
                  </tr>
                )}
                <tr style={{ fontWeight: 'bold', borderTop: '1.5px solid black' }}>
                  <td style={{ padding: '8px 0' }}>Total Pendapatan Bruto</td>
                  <td style={{ padding: '8px 0', textAlign: 'right', fontFamily: 'monospace' }}>{formatRupiah(penghasilanBrutoPajak)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Deductions column */}
          <div>
            <h3 style={{ fontSize: '11pt', borderBottom: '1.5px solid black', paddingBottom: '4px', margin: '0 0 10px 0', fontWeight: 'bold' }}>
              <span>B. POTONGAN</span>
            </h3>
            <table style={{ width: '100%', fontSize: '9.5pt', borderCollapse: 'collapse' }}>
              <tbody>
                {bpjsKetenagakerjaanJHT > 0 && (
                  <tr style={{ borderBottom: '1px solid #eeeeee' }}>
                    <td style={{ padding: '6px 0' }}>BPJS Ketenagakerjaan JHT (2%)</td>
                    <td style={{ padding: '6px 0', textAlign: 'right', fontFamily: 'monospace', fontWeight: 'bold' }}>-{formatRupiah(bpjsKetenagakerjaanJHT)}</td>
                  </tr>
                )}
                {bpjsKetenagakerjaanJP > 0 && (
                  <tr style={{ borderBottom: '1px solid #eeeeee' }}>
                    <td style={{ padding: '6px 0' }}>BPJS JP Jaminan Pensiun (1%)</td>
                    <td style={{ padding: '6px 0', textAlign: 'right', fontFamily: 'monospace', fontWeight: 'bold' }}>-{formatRupiah(bpjsKetenagakerjaanJP)}</td>
                  </tr>
                )}
                {bpjsKesehatan > 0 && (
                  <tr style={{ borderBottom: '1px solid #eeeeee' }}>
                    <td style={{ padding: '6px 0' }}>BPJS Kesehatan (1%)</td>
                    <td style={{ padding: '6px 0', textAlign: 'right', fontFamily: 'monospace', fontWeight: 'bold' }}>-{formatRupiah(bpjsKesehatan)}</td>
                  </tr>
                )}
                {pph21Amount > 0 && (
                  <tr style={{ borderBottom: '1px solid #eeeeee' }}>
                    <td style={{ padding: '6px 0' }}>Pajak PPh Pasal 21 (TER)</td>
                    <td style={{ padding: '6px 0', textAlign: 'right', fontFamily: 'monospace', fontWeight: 'bold' }}>-{formatRupiah(pph21Amount)}</td>
                  </tr>
                )}
                {potonganSukaRelaList.map((deduct) => (
                  <tr key={deduct.id} style={{ borderBottom: '1px solid #eeeeee' }}>
                    <td style={{ padding: '6px 0' }}>{deduct.name}</td>
                    <td style={{ padding: '6px 0', textAlign: 'right', fontFamily: 'monospace', fontWeight: 'bold' }}>-{formatRupiah(deduct.amount)}</td>
                  </tr>
                ))}
                <tr style={{ fontWeight: 'bold', borderTop: '1.5px solid black' }}>
                  <td style={{ padding: '8px 0' }}>Total Potongan</td>
                  <td style={{ padding: '8px 0', textAlign: 'right', fontFamily: 'monospace' }}>{formatRupiah(totalPotongan)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Company Paid Benefits on Printable slip */}
        <div style={{ backgroundColor: '#f9f9f9', border: '1px solid #dddddd', borderRadius: '4px', padding: '12px', fontSize: '9pt', marginBottom: '20px' }}>
          <span style={{ fontWeight: 'bold', display: 'block', fontSize: '8.5pt', color: '#555555', borderBottom: '1px solid #dddddd', paddingBottom: '4px', marginBottom: '8px', letterSpacing: '0.5px' }}>
            C. BENEFIT & BPJS DITANGGUNG PERUSAHAAN (PEMBERI KERJA)
          </span>
          <table style={{ width: '100%', fontSize: '9pt' }}>
            <tbody>
              <tr>
                <td style={{ padding: '3px 0' }}>BPJS Kesehatan (4%)</td>
                <td style={{ padding: '3px 0', textAlign: 'right', fontFamily: 'monospace', fontWeight: 'bold' }}>{formatRupiah(bpjsKesehatanPerusahaan)}</td>
                <td style={{ padding: '3px 0', paddingLeft: '20px' }}>BPJS JHT Perusahaan (3.7%)</td>
                <td style={{ padding: '3px 0', textAlign: 'right', fontFamily: 'monospace', fontWeight: 'bold' }}>{formatRupiah(bpjsKetenagakerjaanJHTPerusahaan)}</td>
              </tr>
              <tr>
                <td style={{ padding: '3px 0' }}>BPJS Pensiun Perusahaan (2%)</td>
                <td style={{ padding: '3px 0', textAlign: 'right', fontFamily: 'monospace', fontWeight: 'bold' }}>{formatRupiah(bpjsKetenagakerjaanJPPerusahaan)}</td>
                <td style={{ padding: '3px 0', paddingLeft: '20px' }}>BPJS JKK ({(jkkRate*100).toFixed(2)}%)</td>
                <td style={{ padding: '3px 0', textAlign: 'right', fontFamily: 'monospace', fontWeight: 'bold' }}>{formatRupiah(jkkAmount)}</td>
              </tr>
              <tr>
                <td style={{ padding: '3px 0' }}>BPJS JKM (0.3%)</td>
                <td style={{ padding: '3px 0', textAlign: 'right', fontFamily: 'monospace', fontWeight: 'bold' }}>{formatRupiah(jkmAmount)}</td>
                {tipeKontrak === 'PKWT' ? (
                  <>
                    <td style={{ padding: '3px 0', paddingLeft: '20px', color: '#b45309' }}>Akrual Kompensasi PKWT</td>
                    <td style={{ padding: '3px 0', textAlign: 'right', fontFamily: 'monospace', fontWeight: 'bold', color: '#b45309' }}>{formatRupiah(kompensasiPKWT)}</td>
                  </>
                ) : (
                  <>
                    <td></td>
                    <td></td>
                  </>
                )}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Total Summary */}
        <div style={{ backgroundColor: '#111111', color: 'white', padding: '15px', borderRadius: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <div>
            <span style={{ fontSize: '8pt', fontWeight: 'bold', color: '#aaaaaa', letterSpacing: '1px' }}>D. GAJI BERSIH (TAKE HOME PAY)</span>
            <h3 style={{ fontSize: '18pt', fontWeight: 'bold', margin: '4px 0 0 0', color: '#4ade80' }}>{formatRupiah(takeHomePay)}</h3>
          </div>
          <div style={{ textAlign: 'right', borderLeft: '1px solid #333333', paddingLeft: '20px', maxWidth: '60%' }}>
            <span style={{ fontSize: '8pt', fontWeight: 'bold', color: '#aaaaaa' }}>TERBILANG / SAY WORDS</span>
            <p style={{ fontSize: '10pt', fontWeight: 'bold', margin: '4px 0 0 0', fontStyle: 'italic' }}>"{terbilang(takeHomePay)} Rupiah"</p>
          </div>
        </div>

        {/* Signatures */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '50px', marginTop: '40px', fontSize: '9pt' }}>
          <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'between', height: '100px' }}>
            <span>Diterima Oleh Karyawan,</span>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <span style={{ fontWeight: 'bold', borderBottom: '1px solid black', paddingBottom: '3px', width: '200px' }}>{employeeName}</span>
              <span style={{ fontSize: '8pt', marginTop: '4px' }}>Tanggal: ......................</span>
            </div>
          </div>
          <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'between', height: '100px' }}>
            <span>Disetujui Oleh (HRD),</span>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <span style={{ fontWeight: 'bold', borderBottom: '1px solid black', paddingBottom: '3px', width: '200px' }}>HR Department</span>
              <span style={{ fontSize: '8pt', marginTop: '4px' }}>{companyName}</span>
            </div>
          </div>
        </div>

        {/* Fineprint */}
        <div style={{ marginTop: '50px', textAlign: 'center', fontSize: '8pt', color: '#777777', borderTop: '1px dashed #cccccc', paddingTop: '10px' }}>
          Slip gaji ini diterbitkan secara sah dan komputasi otomatis sesuai aturan perpajakan Indonesia PMK No. 168/2023. Simpan slip ini sebagai berkas pajak SPT resmi.
        </div>
      </div>
    </div>
  );
}
