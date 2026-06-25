/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';
import { 
  PayrollItem, 
  PTKPStatus, 
  TipeKontrak,
  TaxMethod,
  JKKRiskLevel,
  PayrollResult, 
  calculatePayroll 
} from '../utils/payrollCalculator';

interface PayrollState {
  gajiPokok: number;
  tunjanganList: PayrollItem[];
  potonganSukaRelaList: PayrollItem[];
  statusPTKP: PTKPStatus;
  
  // New state fields
  jamLembur: number;
  tarifLemburSatuJam: number;
  bonus: number;
  tipeKontrak: TipeKontrak;
  jkkRiskLevel: JKKRiskLevel;
  taxMethod: TaxMethod;
  
  payrollResult: PayrollResult;

  // Actions
  setGajiPokok: (amount: number) => void;
  addTunjangan: (name: string, amount: number) => void;
  removeTunjangan: (id: string) => void;
  addPotonganSukaRela: (name: string, amount: number) => void;
  removePotonganSukaRela: (id: string) => void;
  setStatusPTKP: (status: PTKPStatus) => void;
  setJamLembur: (hours: number) => void;
  setTarifLemburSatuJam: (rate: number) => void;
  setBonus: (amount: number) => void;
  setTipeKontrak: (tipe: TipeKontrak) => void;
  setJkkRiskLevel: (level: JKKRiskLevel) => void;
  setTaxMethod: (method: TaxMethod) => void;
  resetAll: () => void;
}

const DEFAULT_GAJI_POKOK = 7500000; // Rp 7.500.000
const DEFAULT_PTKP: PTKPStatus = 'TK/0';

const initialTunjangan: PayrollItem[] = [
  { id: 't-1', name: 'Tunjangan Makan', amount: 500000 },
  { id: 't-2', name: 'Tunjangan Transportasi', amount: 300000 },
];

const initialPotongan: PayrollItem[] = [
  { id: 'p-1', name: 'Kasbon / Pinjaman Koperasi', amount: 200000 },
];

export const usePayrollStore = create<PayrollState>((set, get) => ({
  gajiPokok: DEFAULT_GAJI_POKOK,
  tunjanganList: initialTunjangan,
  potonganSukaRelaList: initialPotongan,
  statusPTKP: DEFAULT_PTKP,
  jamLembur: 0,
  tarifLemburSatuJam: 0,
  bonus: 0,
  tipeKontrak: 'PKWTT',
  jkkRiskLevel: 'sangat_rendah',
  taxMethod: 'gross',
  payrollResult: calculatePayroll(
    DEFAULT_GAJI_POKOK,
    initialTunjangan,
    initialPotongan,
    DEFAULT_PTKP,
    0,
    0,
    0,
    'PKWTT',
    'sangat_rendah',
    'gross'
  ),

  setGajiPokok: (amount) => {
    set({ gajiPokok: amount });
    const { tunjanganList, potonganSukaRelaList, statusPTKP, jamLembur, tarifLemburSatuJam, bonus, tipeKontrak, jkkRiskLevel, taxMethod } = get();
    set({
      payrollResult: calculatePayroll(amount, tunjanganList, potonganSukaRelaList, statusPTKP, jamLembur, tarifLemburSatuJam, bonus, tipeKontrak, jkkRiskLevel, taxMethod)
    });
  },

  addTunjangan: (name, amount) => {
    const newItem: PayrollItem = {
      id: `tunjangan-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name: name.trim() || 'Tunjangan Tambahan',
      amount
    };
    set((state) => {
      const newList = [...state.tunjanganList, newItem];
      return {
        tunjanganList: newList,
        payrollResult: calculatePayroll(state.gajiPokok, newList, state.potonganSukaRelaList, state.statusPTKP, state.jamLembur, state.tarifLemburSatuJam, state.bonus, state.tipeKontrak, state.jkkRiskLevel, state.taxMethod)
      };
    });
  },

  removeTunjangan: (id) => {
    set((state) => {
      const newList = state.tunjanganList.filter((item) => item.id !== id);
      return {
        tunjanganList: newList,
        payrollResult: calculatePayroll(state.gajiPokok, newList, state.potonganSukaRelaList, state.statusPTKP, state.jamLembur, state.tarifLemburSatuJam, state.bonus, state.tipeKontrak, state.jkkRiskLevel, state.taxMethod)
      };
    });
  },

  addPotonganSukaRela: (name, amount) => {
    const newItem: PayrollItem = {
      id: `potongan-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name: name.trim() || 'Potongan Lainnya',
      amount
    };
    set((state) => {
      const newList = [...state.potonganSukaRelaList, newItem];
      return {
        potonganSukaRelaList: newList,
        payrollResult: calculatePayroll(state.gajiPokok, state.tunjanganList, newList, state.statusPTKP, state.jamLembur, state.tarifLemburSatuJam, state.bonus, state.tipeKontrak, state.jkkRiskLevel, state.taxMethod)
      };
    });
  },

  removePotonganSukaRela: (id) => {
    set((state) => {
      const newList = state.potonganSukaRelaList.filter((item) => item.id !== id);
      return {
        potonganSukaRelaList: newList,
        payrollResult: calculatePayroll(state.gajiPokok, state.tunjanganList, newList, state.statusPTKP, state.jamLembur, state.tarifLemburSatuJam, state.bonus, state.tipeKontrak, state.jkkRiskLevel, state.taxMethod)
      };
    });
  },

  setStatusPTKP: (status) => {
    set({ statusPTKP: status });
    const { gajiPokok, tunjanganList, potonganSukaRelaList, jamLembur, tarifLemburSatuJam, bonus, tipeKontrak, jkkRiskLevel, taxMethod } = get();
    set({
      payrollResult: calculatePayroll(gajiPokok, tunjanganList, potonganSukaRelaList, status, jamLembur, tarifLemburSatuJam, bonus, tipeKontrak, jkkRiskLevel, taxMethod)
    });
  },

  setJamLembur: (hours) => {
    set({ jamLembur: hours });
    const { gajiPokok, tunjanganList, potonganSukaRelaList, statusPTKP, tarifLemburSatuJam, bonus, tipeKontrak, jkkRiskLevel, taxMethod } = get();
    set({
      payrollResult: calculatePayroll(gajiPokok, tunjanganList, potonganSukaRelaList, statusPTKP, hours, tarifLemburSatuJam, bonus, tipeKontrak, jkkRiskLevel, taxMethod)
    });
  },

  setTarifLemburSatuJam: (rate) => {
    set({ tarifLemburSatuJam: rate });
    const { gajiPokok, tunjanganList, potonganSukaRelaList, statusPTKP, jamLembur, bonus, tipeKontrak, jkkRiskLevel, taxMethod } = get();
    set({
      payrollResult: calculatePayroll(gajiPokok, tunjanganList, potonganSukaRelaList, statusPTKP, jamLembur, rate, bonus, tipeKontrak, jkkRiskLevel, taxMethod)
    });
  },

  setBonus: (amount) => {
    set({ bonus: amount });
    const { gajiPokok, tunjanganList, potonganSukaRelaList, statusPTKP, jamLembur, tarifLemburSatuJam, tipeKontrak, jkkRiskLevel, taxMethod } = get();
    set({
      payrollResult: calculatePayroll(gajiPokok, tunjanganList, potonganSukaRelaList, statusPTKP, jamLembur, tarifLemburSatuJam, amount, tipeKontrak, jkkRiskLevel, taxMethod)
    });
  },

  setTipeKontrak: (tipe) => {
    set({ tipeKontrak: tipe });
    const { gajiPokok, tunjanganList, potonganSukaRelaList, statusPTKP, jamLembur, tarifLemburSatuJam, bonus, jkkRiskLevel, taxMethod } = get();
    set({
      payrollResult: calculatePayroll(gajiPokok, tunjanganList, potonganSukaRelaList, statusPTKP, jamLembur, tarifLemburSatuJam, bonus, tipe, jkkRiskLevel, taxMethod)
    });
  },

  setJkkRiskLevel: (level) => {
    set({ jkkRiskLevel: level });
    const { gajiPokok, tunjanganList, potonganSukaRelaList, statusPTKP, jamLembur, tarifLemburSatuJam, bonus, tipeKontrak, taxMethod } = get();
    set({
      payrollResult: calculatePayroll(gajiPokok, tunjanganList, potonganSukaRelaList, statusPTKP, jamLembur, tarifLemburSatuJam, bonus, tipeKontrak, level, taxMethod)
    });
  },

  setTaxMethod: (method) => {
    set({ taxMethod: method });
    const { gajiPokok, tunjanganList, potonganSukaRelaList, statusPTKP, jamLembur, tarifLemburSatuJam, bonus, tipeKontrak, jkkRiskLevel } = get();
    set({
      payrollResult: calculatePayroll(gajiPokok, tunjanganList, potonganSukaRelaList, statusPTKP, jamLembur, tarifLemburSatuJam, bonus, tipeKontrak, jkkRiskLevel, method)
    });
  },

  resetAll: () => {
    set({
      gajiPokok: DEFAULT_GAJI_POKOK,
      tunjanganList: [],
      potonganSukaRelaList: [],
      statusPTKP: DEFAULT_PTKP,
      jamLembur: 0,
      tarifLemburSatuJam: 0,
      bonus: 0,
      tipeKontrak: 'PKWTT',
      jkkRiskLevel: 'sangat_rendah',
      taxMethod: 'gross',
      payrollResult: calculatePayroll(DEFAULT_GAJI_POKOK, [], [], DEFAULT_PTKP, 0, 0, 0, 'PKWTT', 'sangat_rendah', 'gross')
    });
  }
}));
