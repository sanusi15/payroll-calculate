/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Interface untuk mendefinisikan item dinamis (tunjangan / potongan)
 */
export interface PayrollItem {
  id: string;
  name: string;
  amount: number;
}

/**
 * Status PTKP (Penghasilan Tidak Kena Pajak) sesuai perpajakan Indonesia
 */
export type PTKPStatus =
  | 'TK/0' | 'TK/1' | 'TK/2' | 'TK/3'
  | 'K/0'  | 'K/1'  | 'K/2'  | 'K/3';

export type TipeKontrak = 'PKWT' | 'PKWTT';
export type TaxMethod = 'gross' | 'gross_up' | 'net';
export type JKKRiskLevel = 'sangat_rendah' | 'rendah' | 'sedang' | 'tinggi' | 'sangat_tinggi';

/**
 * Hasil perhitungan lengkap penggajian bulanan yang disempurnakan
 */
export interface PayrollResult {
  gajiPokok: number;
  totalTunjangan: number;
  
  // Lembur & Bonus
  jamLembur: number;
  tarifLemburSatuJam: number;
  totalLembur: number;
  bonus: number;
  
  // Tipe & BPJS JKK/JKM Perusahaan
  tipeKontrak: TipeKontrak;
  jkkRiskLevel: JKKRiskLevel;
  jkkRate: number;
  jkkAmount: number; // Dibayar perusahaan (Taxable)
  jkmRate: number;
  jkmAmount: number; // Dibayar perusahaan (Taxable)
  
  // BPJS Kesehatan Perusahaan
  bpjsKesehatanPerusahaan: number; // 4% dibayar perusahaan (Taxable)
  
  // BPJS Ketenagakerjaan Perusahaan (Non-taxable)
  bpjsKetenagakerjaanJHTPerusahaan: number; // 3.7%
  bpjsKetenagakerjaanJPPerusahaan: number;  // 2% (khusus PKWTT atau opsional)
  totalBPJSPerusahaan: number;
  
  // Total Pendapatan Tunai sebelum pajak (Gaji Pokok + Tunjangan + Lembur + Bonus)
  penghasilanTunaiBruto: number;
  
  // Bruto Pajak (Tunai + BPJS Pajak Terutang Perusahaan [JKK + JKM + BPJS Kes])
  penghasilanBrutoPajak: number;
  
  // Rincian BPJS Pekerja (potongan wajib)
  bpjsKetenagakerjaanJHT: number; // 2% dari upah
  bpjsKetenagakerjaanJP: number;  // 1% dari upah (maks batas upah)
  bpjsKesehatan: number;          // 1% dari upah (maks batas upah)
  totalBPJSPekerja: number;
  
  // Rincian PPh 21 TER
  ptkpStatus: PTKPStatus;
  terCategory: 'A' | 'B' | 'C';
  pph21Tarif: number; // Tarif TER desimal
  pph21Amount: number; // Jumlah pajak terutang
  pph21Tunjangan: number; // Tunjangan pajak untuk Gross Up
  taxMethod: TaxMethod;
  
  // Akrual & Kompensasi Hukum
  kompensasiPKWT: number; // 1/12 Gaji Pokok sebagai akrual hak karyawan
  
  totalPotonganWajib: number;
  totalPotonganSukaRela: number;
  totalPotongan: number;
  takeHomePay: number;
}

/**
 * Batas atas (cap) upah bulanan BPJS 2024
 */
export const LIMIT_UPAH_BPJS_KES = 12000000; // Rp 12.000.000
export const LIMIT_UPAH_BPJS_JP = 10043800;   // Rp 10.043.800 (update 2024)

/**
 * Tarif JKK berdasarkan tingkat risiko
 */
export const JKK_RATES: Record<JKKRiskLevel, number> = {
  sangat_rendah: 0.0024, // 0.24%
  rendah: 0.0054,        // 0.54%
  sedang: 0.0089,        // 0.89%
  tinggi: 0.0127,        // 1.27%
  sangat_tinggi: 0.0174, // 1.74%
};

/**
 * Memformat angka menjadi format Rupiah Indonesia yang rapi
 */
export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Mengubah nominal angka menjadi format kata terbilang Bahasa Indonesia
 */
export function terbilang(angka: number): string {
  const bil = [
    "",
    "Satu",
    "Dua",
    "Tiga",
    "Empat",
    "Lima",
    "Enam",
    "Tujuh",
    "Delapan",
    "Sembilan",
    "Sepuluh",
    "Sebelas"
  ];
  
  const value = Math.floor(angka);
  if (value < 0) {
    return "Minus " + terbilang(Math.abs(value));
  }
  
  let temp = "";
  if (value < 12) {
    temp = " " + bil[value];
  } else if (value < 20) {
    temp = terbilang(value - 10) + " Belas";
  } else if (value < 100) {
    temp = terbilang(Math.floor(value / 10)) + " Puluh" + terbilang(value % 10);
  } else if (value < 200) {
    temp = " Seratus" + terbilang(value - 100);
  } else if (value < 1000) {
    temp = terbilang(Math.floor(value / 100)) + " Ratus" + terbilang(value % 100);
  } else if (value < 2000) {
    temp = " Seribu" + terbilang(value - 1000);
  } else if (value < 1000000) {
    temp = terbilang(Math.floor(value / 1000)) + " Ribu" + terbilang(value % 1000);
  } else if (value < 1000000000) {
    temp = terbilang(Math.floor(value / 1000000)) + " Juta" + terbilang(value % 1000000);
  } else if (value < 1000000000000) {
    temp = terbilang(Math.floor(value / 1000000000)) + " Miliar" + terbilang(value % 1000000000);
  }
  
  return temp.replace(/\s+/g, ' ').trim();
}

/**
 * Menentukan Kategori TER (Tarif Efektif Rata-rata) berdasarkan status PTKP
 * Berdasarkan PMK Nomor 168 Tahun 2023
 */
export function getTERCategory(status: PTKPStatus): 'A' | 'B' | 'C' {
  switch (status) {
    case 'TK/0':
    case 'TK/1':
    case 'K/0':
      return 'A';
    case 'TK/2':
    case 'TK/3':
    case 'K/1':
    case 'K/2':
      return 'B';
    case 'K/3':
      return 'C';
    default:
      return 'A';
  }
}

/**
 * Mendapatkan tarif PPh 21 TER bulanan berdasarkan Kategori TER dan Penghasilan Bruto Bulanan
 * Sesuai Peraturan Pemerintah (PP) Nomor 58 Tahun 2023
 */
export function getTERTarif(category: 'A' | 'B' | 'C', bruto: number): number {
  if (category === 'A') {
    if (bruto <= 5400000) return 0;
    if (bruto <= 5650000) return 0.0025;
    if (bruto <= 5950000) return 0.005;
    if (bruto <= 6300000) return 0.0075;
    if (bruto <= 6750000) return 0.01;
    if (bruto <= 7500000) return 0.0125;
    if (bruto <= 8550000) return 0.015;
    if (bruto <= 9650000) return 0.0175;
    if (bruto <= 10050000) return 0.02;
    if (bruto <= 10350000) return 0.0225;
    if (bruto <= 10700000) return 0.025;
    if (bruto <= 11050000) return 0.03;
    if (bruto <= 11600000) return 0.035;
    if (bruto <= 12500000) return 0.04;
    if (bruto <= 13750000) return 0.05;
    if (bruto <= 15100000) return 0.06;
    if (bruto <= 16950000) return 0.07;
    if (bruto <= 19750000) return 0.08;
    if (bruto <= 24150000) return 0.09;
    if (bruto <= 26450000) return 0.10;
    if (bruto <= 28000000) return 0.11;
    if (bruto <= 30050000) return 0.12;
    if (bruto <= 32400000) return 0.13;
    if (bruto <= 35400000) return 0.14;
    if (bruto <= 39100000) return 0.15;
    if (bruto <= 43850000) return 0.16;
    if (bruto <= 47800000) return 0.17;
    if (bruto <= 51400000) return 0.18;
    if (bruto <= 56300000) return 0.19;
    if (bruto <= 62200000) return 0.20;
    if (bruto <= 68600000) return 0.21;
    if (bruto <= 77500000) return 0.22;
    if (bruto <= 89000000) return 0.23;
    if (bruto <= 103000000) return 0.24;
    if (bruto <= 125000000) return 0.25;
    if (bruto <= 157000000) return 0.26;
    if (bruto <= 206000000) return 0.27;
    if (bruto <= 337000000) return 0.28;
    if (bruto <= 454000000) return 0.29;
    if (bruto <= 550000000) return 0.30;
    if (bruto <= 695000000) return 0.31;
    if (bruto <= 910000000) return 0.32;
    if (bruto <= 1400000000) return 0.33;
    return 0.34; // 34%
  } else if (category === 'B') {
    if (bruto <= 6200000) return 0;
    if (bruto <= 6500000) return 0.0025;
    if (bruto <= 6850000) return 0.005;
    if (bruto <= 7300000) return 0.0075;
    if (bruto <= 9200000) return 0.01;
    if (bruto <= 10750000) return 0.015;
    if (bruto <= 11250000) return 0.02;
    if (bruto <= 11600000) return 0.025;
    if (bruto <= 12600000) return 0.03;
    if (bruto <= 13600000) return 0.04;
    if (bruto <= 14950000) return 0.05;
    if (bruto <= 16400000) return 0.06;
    if (bruto <= 18450000) return 0.07;
    if (bruto <= 21850000) return 0.08;
    if (bruto <= 26000000) return 0.09;
    if (bruto <= 27700000) return 0.10;
    if (bruto <= 29350000) return 0.11;
    if (bruto <= 31450000) return 0.12;
    if (bruto <= 33950000) return 0.13;
    if (bruto <= 37100000) return 0.14;
    if (bruto <= 41100000) return 0.15;
    if (bruto <= 45800000) return 0.16;
    if (bruto <= 49500000) return 0.17;
    if (bruto <= 53800000) return 0.18;
    if (bruto <= 58500000) return 0.19;
    if (bruto <= 64000000) return 0.20;
    if (bruto <= 71000000) return 0.21;
    if (bruto <= 80000000) return 0.22;
    if (bruto <= 93000000) return 0.23;
    if (bruto <= 109000000) return 0.24;
    if (bruto <= 129000000) return 0.25;
    if (bruto <= 163000000) return 0.26;
    if (bruto <= 211000000) return 0.27;
    if (bruto <= 374000000) return 0.28;
    if (bruto <= 459000000) return 0.29;
    if (bruto <= 555000000) return 0.30;
    if (bruto <= 704000000) return 0.31;
    if (bruto <= 957000000) return 0.32;
    if (bruto <= 1405000000) return 0.33;
    return 0.34;
  } else { // Kategori C
    if (bruto <= 6600000) return 0;
    if (bruto <= 6950000) return 0.0025;
    if (bruto <= 7350000) return 0.005;
    if (bruto <= 7800000) return 0.0075;
    if (bruto <= 8850000) return 0.01;
    if (bruto <= 9800000) return 0.0125;
    if (bruto <= 10950000) return 0.015;
    if (bruto <= 11200000) return 0.0175;
    if (bruto <= 12050000) return 0.02;
    if (bruto <= 12950000) return 0.03;
    if (bruto <= 14150000) return 0.04;
    if (bruto <= 15550000) return 0.05;
    if (bruto <= 17050000) return 0.06;
    if (bruto <= 19500000) return 0.07;
    if (bruto <= 22700000) return 0.08;
    if (bruto <= 26600000) return 0.09;
    if (bruto <= 28100000) return 0.10;
    if (bruto <= 30100000) return 0.11;
    if (bruto <= 32600000) return 0.12;
    if (bruto <= 35400000) return 0.13;
    if (bruto <= 38900000) return 0.14;
    if (bruto <= 43000000) return 0.15;
    if (bruto <= 47400000) return 0.16;
    if (bruto <= 51200000) return 0.17;
    if (bruto <= 55800000) return 0.18;
    if (bruto <= 60400000) return 0.19;
    if (bruto <= 66700000) return 0.20;
    if (bruto <= 74500000) return 0.21;
    if (bruto <= 83200000) return 0.22;
    if (bruto <= 95600000) return 0.23;
    if (bruto <= 110000000) return 0.24;
    if (bruto <= 134000000) return 0.25;
    if (bruto <= 169000000) return 0.26;
    if (bruto <= 221000000) return 0.27;
    if (bruto <= 390000000) return 0.28;
    if (bruto <= 463000000) return 0.29;
    if (bruto <= 561000000) return 0.30;
    if (bruto <= 709000000) return 0.31;
    if (bruto <= 965000000) return 0.32;
    if (bruto <= 1419000000) return 0.33;
    return 0.34;
  }
}

/**
 * Melakukan kalkulasi payroll secara keseluruhan (Versi Profesional dengan JKK, JKM, Lembur, Bonus, Kontrak, dan Gross/Gross Up/Net)
 */
export function calculatePayroll(
  gajiPokok: number,
  tunjanganList: PayrollItem[],
  potonganSukaRelaList: PayrollItem[],
  statusPTKP: PTKPStatus,
  jamLembur: number = 0,
  tarifLemburSatuJam: number = 0, // 0 = Auto-calculate (Gaji Pokok / 173)
  bonus: number = 0,
  tipeKontrak: TipeKontrak = 'PKWTT',
  jkkRiskLevel: JKKRiskLevel = 'sangat_rendah',
  taxMethod: TaxMethod = 'gross'
): PayrollResult {
  // 1. Hitung total tunjangan dinamis
  const totalTunjangan = tunjanganList.reduce((sum, item) => sum + item.amount, 0);

  // 2. Hitung Lembur
  const effectiveTarifLembur = tarifLemburSatuJam > 0 ? tarifLemburSatuJam : Math.round(gajiPokok / 173);
  const totalLembur = Math.round(jamLembur * effectiveTarifLembur);

  // 3. Penghasilan Tunai Bruto (Apa yang benar-benar diterima tunai sebelum potongan)
  const penghasilanTunaiBruto = gajiPokok + totalTunjangan + totalLembur + bonus;

  // 4. Hitung JKK & JKM Perusahaan (Ditanggung Perusahaan)
  const jkkRate = JKK_RATES[jkkRiskLevel];
  const jkkAmount = Math.round(gajiPokok * jkkRate);
  const jkmRate = 0.0030; // Tetap 0.3%
  const jkmAmount = Math.round(gajiPokok * jkmRate);

  // 5. BPJS Kesehatan Perusahaan (4% ditanggung perusahaan, maks dari limit)
  const kesBasePerusahaan = Math.min(gajiPokok + totalTunjangan, LIMIT_UPAH_BPJS_KES);
  const bpjsKesehatanPerusahaan = Math.round(kesBasePerusahaan * 0.04);

  // 6. BPJS Ketenagakerjaan Perusahaan (Non-taxable)
  const bpjsKetenagakerjaanJHTPerusahaan = Math.round((gajiPokok + totalTunjangan) * 0.037); // 3.7% JHT
  
  // JP Perusahaan: 2% (Khusus PKWTT, untuk PKWT biasanya diabaikan atau disesuaikan)
  const jpBasePerusahaan = tipeKontrak === 'PKWTT' ? Math.min(gajiPokok + totalTunjangan, LIMIT_UPAH_BPJS_JP) : 0;
  const bpjsKetenagakerjaanJPPerusahaan = Math.round(jpBasePerusahaan * 0.02);

  const totalBPJSPerusahaan = jkkAmount + jkmAmount + bpjsKesehatanPerusahaan + bpjsKetenagakerjaanJHTPerusahaan + bpjsKetenagakerjaanJPPerusahaan;

  // 7. Akrual Hukum Kompensasi PKWT (Legally mandatory under PP 35/2021)
  // Diakumulasikan 1/12 dari gaji pokok per bulan kerja
  const kompensasiPKWT = tipeKontrak === 'PKWT' ? Math.round(gajiPokok / 12) : 0;

  // 8. Hitung BPJS Ditanggung Pekerja (Potongan)
  // JHT: Pekerja 2% dari upah
  const bpjsKetenagakerjaanJHT = Math.round((gajiPokok + totalTunjangan) * 0.02);
  
  // JP: Pekerja 1% dari upah (Khusus PKWTT atau jika diaktifkan)
  const jpBasePekerja = tipeKontrak === 'PKWTT' ? Math.min(gajiPokok + totalTunjangan, LIMIT_UPAH_BPJS_JP) : 0;
  const bpjsKetenagakerjaanJP = Math.round(jpBasePekerja * 0.01);

  // Kesehatan: Pekerja 1%
  const kesBasePekerja = Math.min(gajiPokok + totalTunjangan, LIMIT_UPAH_BPJS_KES);
  const bpjsKesehatan = Math.round(kesBasePekerja * 0.01);

  const totalBPJSPekerja = bpjsKetenagakerjaanJHT + bpjsKetenagakerjaanJP + bpjsKesehatan;

  // 9. Perhitungan PPh 21 TER (PMK 168/2023)
  // Bruto Pajak dasar = Pendapatan Tunai + BPJS Pajak Terutang Perusahaan (JKK, JKM, BPJS Kesehatan)
  const baseBrutoPajak = penghasilanTunaiBruto + jkkAmount + jkmAmount + bpjsKesehatanPerusahaan;

  let pph21Amount = 0;
  let pph21Tunjangan = 0;
  const terCategory = getTERCategory(statusPTKP);

  if (taxMethod === 'gross_up') {
    // Iterative calculation to find stable PPh 21 and the corresponding tax allowance (Tunjangan PPh 21)
    let tempTunjangan = 0;
    let previousTunjangan = -1;
    let iterations = 0;

    while (Math.abs(tempTunjangan - previousTunjangan) > 1 && iterations < 15) {
      previousTunjangan = tempTunjangan;
      const currentTaxableBruto = baseBrutoPajak + tempTunjangan;
      const currentTarif = getTERTarif(terCategory, currentTaxableBruto);
      tempTunjangan = Math.round(currentTaxableBruto * currentTarif);
      iterations++;
    }
    pph21Amount = tempTunjangan;
    pph21Tunjangan = tempTunjangan;
  } else {
    // Gross atau Net: Pajak langsung dihitung dari base bruto pajak
    const pph21Tarif = getTERTarif(terCategory, baseBrutoPajak);
    pph21Amount = Math.round(baseBrutoPajak * pph21Tarif);
    pph21Tunjangan = 0;
  }

  const pph21Tarif = getTERTarif(terCategory, baseBrutoPajak + pph21Tunjangan);

  // 10. Total Potongan Wajib bagi Karyawan
  // Jika tipe NET: PPh 21 ditanggung perusahaan, jadi TIDAK mengurangi take home pay karyawan
  // Jika tipe GROSS UP: PPh 21 dikurangi dari gaji bruto, tapi ada Tunjangan PPh 21 sehingga saling meniadakan
  // Jika tipe GROSS: PPh 21 dikurangi langsung dari gaji karyawan
  let karyawanPPhDeduction = 0;
  if (taxMethod === 'gross') {
    karyawanPPhDeduction = pph21Amount;
  } else if (taxMethod === 'gross_up') {
    karyawanPPhDeduction = pph21Amount; // dikurangi, tapi nanti ditambah di bruto
  } else if (taxMethod === 'net') {
    karyawanPPhDeduction = 0; // tidak dikurangi dari kantong karyawan
  }

  const totalPotonganWajib = totalBPJSPekerja + karyawanPPhDeduction;

  // 11. Potongan Sukarela
  const totalPotonganSukaRela = potonganSukaRelaList.reduce((sum, item) => sum + item.amount, 0);
  const totalPotongan = totalPotonganWajib + totalPotonganSukaRela;

  // 12. Final Take Home Pay (Gaji Bersih Diterima)
  // Untuk Gross Up, tunjangan PPh 21 ditambahkan ke penerimaan tunai karyawan, lalu dipotong pph21Amount
  const totalPenerimaanKas = penghasilanTunaiBruto + pph21Tunjangan;
  const takeHomePay = Math.max(0, totalPenerimaanKas - totalPotongan);

  return {
    gajiPokok,
    totalTunjangan,
    jamLembur,
    tarifLemburSatuJam: effectiveTarifLembur,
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
    penghasilanBrutoPajak: baseBrutoPajak + pph21Tunjangan,
    bpjsKetenagakerjaanJHT,
    bpjsKetenagakerjaanJP,
    bpjsKesehatan,
    totalBPJSPekerja,
    ptkpStatus: statusPTKP,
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
  };
}
