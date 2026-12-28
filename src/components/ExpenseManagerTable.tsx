import { useMemo } from 'react';
import { Binoculars, Plane, Plus, Sparkles, Trash2 } from 'lucide-react';
import type { ExpenseCategory, ExpenseRow } from '../types';
import { formatCurrency } from '../utils/routeOptimizer';

interface ExpenseManagerTableProps {
  expenses: ExpenseRow[];
  currency: string;
  onChangeCurrency: (curr: string) => void;
  onChangeExpenses: (rows: ExpenseRow[]) => void;
  onSaveTrip: () => void;
}

const CATEGORIES: ExpenseCategory[] = ['Travel', 'Stay', 'Tickets', 'Food', 'Shopping', 'Other'];
const CURRENCIES = ['USD', 'EUR', 'GBP', 'INR', 'JPY', 'AUD', 'CAD'];

const CAT_BADGE: Record<ExpenseCategory, string> = {
  Travel: 'bg-sky-100 text-sky-800 border-sky-200',
  Stay: 'bg-purple-100 text-purple-800 border-purple-200',
  Tickets: 'bg-rose-100 text-rose-800 border-rose-200',
  Food: 'bg-amber-100 text-amber-800 border-amber-200',
  Shopping: 'bg-pink-100 text-pink-800 border-pink-200',
  Other: 'bg-emerald-100 text-emerald-800 border-emerald-200',
};

export function ExpenseManagerTable({
  expenses,
  currency,
  onChangeCurrency,
  onChangeExpenses,
  onSaveTrip,
}: ExpenseManagerTableProps) {
  const totalBudget = useMemo(
    () => expenses.reduce((sum, r) => sum + (Number(r.quantity) || 0) * (Number(r.unitCost) || 0), 0),
    [expenses]
  );

  const byCategory = useMemo(() => {
    const map: Partial<Record<ExpenseCategory, number>> = {};
    for (const r of expenses) {
      map[r.category] = (map[r.category] || 0) + (Number(r.quantity) || 0) * (Number(r.unitCost) || 0);
    }
    return map;
  }, [expenses]);

  const updateRow = (id: string, patch: Partial<ExpenseRow>) => {
    onChangeExpenses(expenses.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  const removeRow = (id: string) => {
    onChangeExpenses(expenses.filter((r) => r.id !== id));
  };

  const addCustomRow = () => {
    onChangeExpenses([
      ...expenses,
      {
        id: `exp-custom-${Date.now()}`,
        category: 'Other',
        item: 'New Expense',
        detail: 'Custom item',
        quantity: 1,
        unitCost: 25,
      },
    ]);
  };

  return (
    <div className="w-full max-w-5xl mx-auto pb-12 relative">
      {/* Themed decorative bubbles, sparkles, planes & binoculars frame */}
      <div className="relative rounded-[2.5rem] bg-gradient-to-br from-white/92 via-sky-50/92 to-fuchsia-50/90 backdrop-blur-xl border-2 border-white shadow-2xl p-5 sm:p-8 overflow-hidden">
        {/* Decorative floating bubbles */}
        <div className="absolute -top-8 left-10 w-24 h-24 rounded-full bg-cyan-200/45 blur-[1px] pointer-events-none anim-bubble" aria-hidden="true" />
        <div className="absolute top-12 right-10 w-16 h-16 rounded-full bg-pink-200/50 pointer-events-none anim-bubble" style={{ animationDelay: '-3s' }} aria-hidden="true" />
        <div className="absolute bottom-20 left-4 w-20 h-20 rounded-full bg-violet-200/40 pointer-events-none anim-bubble" style={{ animationDelay: '-5s' }} aria-hidden="true" />
        {/* Floating travel motifs */}
        <Plane className="absolute top-5 right-24 w-7 h-7 text-sky-400/55 -rotate-12 pointer-events-none anim-float" aria-hidden="true" />
        <Binoculars className="absolute bottom-6 right-8 w-8 h-8 text-indigo-400/50 rotate-12 pointer-events-none anim-float-side" aria-hidden="true" />
        <Sparkles className="absolute top-8 left-1/3 w-6 h-6 text-amber-400/75 pointer-events-none anim-sparkle" aria-hidden="true" />
        <Sparkles className="absolute bottom-14 left-1/4 w-5 h-5 text-pink-400/70 pointer-events-none anim-sparkle" style={{ animationDelay: '-1.5s' }} aria-hidden="true" />

        {/* Header */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-sky-100 to-pink-100 text-sky-900 text-xs font-extrabold uppercase tracking-wider border border-white">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              Expense Manager
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-sky-950 mt-2">
              Estimated Trip Budget Table
            </h2>
            <p className="text-sm text-slate-600">
              All travel legs, stays, and monument tickets are listed below — edit any cell directly!
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <label htmlFor="currency-select" className="text-xs font-extrabold text-slate-600">
              Currency
            </label>
            <select
              id="currency-select"
              value={currency}
              onChange={(e) => onChangeCurrency(e.target.value)}
              className="px-3 py-2 rounded-xl bg-white border border-sky-200 font-bold text-sm text-sky-950 shadow-sm"
            >
              {CURRENCIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Responsive Semantic Table */}
        <div
          tabIndex={0}
          role="region"
          aria-labelledby="expense-caption"
          className="expense-table-wrapper relative z-10 rounded-3xl bg-white/80 border border-sky-100 shadow-inner p-2 sm:p-3"
        >
          <table className="expense-table w-full text-left border-separate border-spacing-y-1.5">
            <caption id="expense-caption" className="visually-hidden">
              Editable trip budget and expense breakdown
            </caption>
            <thead>
              <tr className="text-[11px] font-extrabold uppercase tracking-wider text-sky-800 bg-sky-50/90">
                <th scope="col" className="px-3 py-2.5 rounded-l-xl">Category</th>
                <th scope="col" className="px-3 py-2.5">Expense Item</th>
                <th scope="col" className="px-3 py-2.5">Details</th>
                <th scope="col" className="px-3 py-2.5 w-20 text-center">Qty</th>
                <th scope="col" className="px-3 py-2.5 w-28 text-right">Unit Price</th>
                <th scope="col" className="px-3 py-2.5 w-28 text-right">Subtotal</th>
                <th scope="col" className="px-2 py-2.5 rounded-r-xl w-12 text-center">
                  <span className="visually-hidden">Remove</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((row) => {
                const sub = (Number(row.quantity) || 0) * (Number(row.unitCost) || 0);
                return (
                  <tr
                    key={row.id}
                    className="bg-white/95 hover:bg-sky-50/50 transition shadow-xs rounded-xl"
                  >
                    <td data-label="Category" className="px-2.5 py-2 rounded-l-xl">
                      <select
                        aria-label="Expense category"
                        value={row.category}
                        onChange={(e) => updateRow(row.id, { category: e.target.value as ExpenseCategory })}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-extrabold border ${CAT_BADGE[row.category]}`}
                      >
                        {CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td data-label="Item" className="px-2.5 py-2">
                      <input
                        type="text"
                        aria-label="Expense item name"
                        value={row.item}
                        onChange={(e) => updateRow(row.id, { item: e.target.value })}
                        className="w-full min-w-[140px] px-2.5 py-1.5 rounded-lg bg-slate-50/80 focus:bg-white border border-slate-200 text-xs sm:text-sm font-bold text-slate-900"
                      />
                    </td>
                    <td data-label="Details" className="px-2.5 py-2">
                      <input
                        type="text"
                        aria-label="Expense details"
                        value={row.detail}
                        onChange={(e) => updateRow(row.id, { detail: e.target.value })}
                        className="w-full min-w-[120px] px-2.5 py-1.5 rounded-lg bg-slate-50/80 focus:bg-white border border-slate-200 text-xs text-slate-600"
                      />
                    </td>
                    <td data-label="Qty" className="px-2.5 py-2 text-center">
                      <input
                        type="number"
                        min={0}
                        aria-label="Quantity"
                        value={row.quantity}
                        onChange={(e) => updateRow(row.id, { quantity: Math.max(0, Number(e.target.value)) })}
                        className="w-16 text-center px-2 py-1.5 rounded-lg bg-slate-50 focus:bg-white border border-slate-200 text-xs font-bold"
                      />
                    </td>
                    <td data-label="Unit Price" className="px-2.5 py-2 text-right">
                      <input
                        type="number"
                        min={0}
                        step="any"
                        aria-label="Unit price"
                        value={row.unitCost}
                        onChange={(e) => updateRow(row.id, { unitCost: Math.max(0, Number(e.target.value)) })}
                        className="w-24 text-right px-2 py-1.5 rounded-lg bg-slate-50 focus:bg-white border border-slate-200 text-xs font-bold tabular-nums"
                      />
                    </td>
                    <td data-label="Subtotal" className="px-3 py-2 text-right font-extrabold text-sm text-sky-900 tabular-nums whitespace-nowrap">
                      {formatCurrency(sub, currency)}
                    </td>
                    <td data-label="Action" className="px-2 py-2 rounded-r-xl text-center">
                      <button
                        type="button"
                        onClick={() => removeRow(row.id)}
                        aria-label={`Delete ${row.item}`}
                        className="w-8 h-8 rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600 inline-flex items-center justify-center cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="relative z-10 mt-4 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={addCustomRow}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-sky-50 text-sky-800 border border-sky-200 font-extrabold text-xs shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add Expense Row
          </button>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.filter((c) => (byCategory[c] || 0) > 0).map((c) => (
              <span
                key={c}
                className={`px-3 py-1 rounded-full text-[11px] font-bold border ${CAT_BADGE[c]}`}
              >
                {c}: {formatCurrency(byCategory[c] || 0, currency)}
              </span>
            ))}
          </div>
        </div>

        {/* Auto-calculated Total Budget Banner */}
        <div className="relative z-10 mt-6 rounded-3xl bg-gradient-to-r from-sky-600 via-teal-500 to-indigo-600 text-white p-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <div className="text-xs font-extrabold uppercase tracking-wider text-sky-100 flex items-center justify-center sm:justify-start gap-1.5">
              <Sparkles className="w-4 h-4 text-yellow-300" />
              Automatically Calculated Total Budget
            </div>
            <div className="text-4xl sm:text-5xl font-extrabold tabular-nums mt-1">
              {formatCurrency(totalBudget, currency)}
            </div>
          </div>

          <button
            type="button"
            onClick={onSaveTrip}
            className="px-8 py-4 rounded-2xl bg-white hover:bg-yellow-50 text-sky-900 font-extrabold text-base shadow-lg transition hover:scale-105 cursor-pointer"
          >
            Save Changes & Finish Trip ✨
          </button>
        </div>
      </div>
    </div>
  );
}
