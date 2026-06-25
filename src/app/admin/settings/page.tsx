'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, AlertTriangle, Loader2, CheckCircle, Database, ShieldAlert, Download, FileSpreadsheet } from 'lucide-react';
import { APP_NAME } from '@/lib/constants';
import type { Order } from '@/lib/types';

export default function SettingsPage() {
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isErasing, setIsErasing] = useState(false);
  const [eraseResult, setEraseResult] = useState<'success' | 'error' | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [exportResult, setExportResult] = useState<'success' | 'error' | null>(null);

  const handleExportCSV = async () => {
    setIsExporting(true);
    setExportResult(null);
    try {
      const res = await fetch('/api/orders');
      if (!res.ok) throw new Error('Failed to fetch orders');
      const orders: Order[] = await res.json();

      if (orders.length === 0) {
        setExportResult('error');
        setIsExporting(false);
        return;
      }

      // CSV header
      const headers = [
        'Order ID',
        'Table',
        'Status',
        'Item Name',
        'Variant',
        'Addons',
        'Qty',
        'Item Price',
        'Order Total',
        'Order Notes',
        'Created At',
        'Updated At',
      ];

      // Flatten orders: one row per item
      const rows: string[][] = [];
      for (const order of orders) {
        if (order.items && order.items.length > 0) {
          for (const item of order.items) {
            rows.push([
              order.id,
              `Table ${order.table_id}`,
              order.status.charAt(0).toUpperCase() + order.status.slice(1),
              item.menu_item_name,
              item.variant_name || '-',
              item.addons?.join(', ') || '-',
              String(item.quantity),
              `${item.price}`,
              `${order.total}`,
              order.notes || '-',
              new Date(order.created_at).toLocaleString(),
              new Date(order.updated_at).toLocaleString(),
            ]);
          }
        } else {
          rows.push([
            order.id,
            `Table ${order.table_id}`,
            order.status.charAt(0).toUpperCase() + order.status.slice(1),
            '-',
            '-',
            '-',
            '-',
            '-',
            `${order.total}`,
            order.notes || '-',
            new Date(order.created_at).toLocaleString(),
            new Date(order.updated_at).toLocaleString(),
          ]);
        }
      }

      // Escape CSV fields
      const escape = (val: string) => {
        if (val.includes(',') || val.includes('"') || val.includes('\n')) {
          return `"${val.replace(/"/g, '""')}"`;
        }
        return val;
      };

      const csvContent =
        '\uFEFF' + // BOM for Excel UTF-8
        [headers.map(escape).join(','), ...rows.map((row) => row.map(escape).join(','))].join('\n');

      // Trigger download
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      const date = new Date().toISOString().slice(0, 10);
      link.href = url;
      link.download = `TOT_Cafe_Orders_Backup_${date}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setExportResult('success');
      setTimeout(() => setExportResult(null), 3000);
    } catch {
      setExportResult('error');
    } finally {
      setIsExporting(false);
    }
  };

  const handleEraseAll = async () => {
    setIsErasing(true);
    setEraseResult(null);
    try {
      const res = await fetch('/api/data', { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to erase data');
      setEraseResult('success');
      setTimeout(() => {
        setIsConfirmOpen(false);
        setEraseResult(null);
      }, 2000);
    } catch {
      setEraseResult('error');
    } finally {
      setIsErasing(false);
    }
  };

  return (
    <div className="space-y-8 lg:space-y-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-2xl lg:text-3xl font-bold text-white tracking-tight">Settings</h1>
        <p className="text-sm lg:text-base text-[#BDBDBD] mt-1">
          Manage your {APP_NAME} configuration
        </p>
      </motion.div>

      {/* Data Backup */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.05 }}
        className="rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden"
      >
        {/* Section Header */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-white/5">
          <FileSpreadsheet size={20} className="text-[#4CAF50]" />
          <h2 className="text-lg font-semibold text-white">Data Backup</h2>
        </div>

        {/* Export Card */}
        <div className="p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 p-5 lg:p-6 rounded-xl bg-white/[0.03] border border-white/5">
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#4CAF50]/10 shrink-0">
                <Download size={22} className="text-[#4CAF50]" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-white mb-1">Export Orders to Excel</h3>
                <p className="text-sm text-[#BDBDBD]/70 leading-relaxed">
                  Download all order data as a CSV file that opens in Microsoft Excel, Google Sheets, or any spreadsheet app.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              {exportResult === 'success' && (
                <span className="flex items-center gap-1.5 text-[#4CAF50] text-sm font-medium">
                  <CheckCircle size={16} />
                  Downloaded!
                </span>
              )}
              {exportResult === 'error' && (
                <span className="flex items-center gap-1.5 text-[#E63946] text-sm font-medium">
                  <AlertTriangle size={16} />
                  No data to export
                </span>
              )}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleExportCSV}
                disabled={isExporting}
                className="flex items-center gap-2.5 px-6 py-3 rounded-xl bg-[#4CAF50]/15 text-[#4CAF50] font-semibold text-sm hover:bg-[#4CAF50]/25 transition-colors whitespace-nowrap disabled:opacity-50"
              >
                {isExporting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Exporting...
                  </>
                ) : (
                  <>
                    <Download size={16} />
                    Download Backup
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Danger Zone */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="rounded-2xl border border-[#E63946]/20 bg-[#E63946]/5 overflow-hidden"
      >
        {/* Section Header */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-[#E63946]/10">
          <ShieldAlert size={20} className="text-[#E63946]" />
          <h2 className="text-lg font-semibold text-[#E63946]">Danger Zone</h2>
        </div>

        {/* Erase Data Card */}
        <div className="p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 p-5 lg:p-6 rounded-xl bg-white/[0.03] border border-white/5">
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#E63946]/10 shrink-0">
                <Database size={22} className="text-[#E63946]" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-white mb-1">Erase All Data</h3>
                <p className="text-sm text-[#BDBDBD]/70 leading-relaxed">
                  Permanently delete all stored orders and transaction data. This action cannot be undone.
                </p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setIsConfirmOpen(true)}
              className="flex items-center gap-2.5 px-6 py-3 rounded-xl bg-[#E63946]/15 text-[#E63946] font-semibold text-sm hover:bg-[#E63946]/25 transition-colors whitespace-nowrap shrink-0"
            >
              <Trash2 size={16} />
              Erase All Data
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {isConfirmOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => !isErasing && setIsConfirmOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', stiffness: 350, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border border-white/10 bg-[#1E1E1E] shadow-2xl overflow-hidden"
            >
              {/* Modal Header */}
              <div className="flex flex-col items-center pt-8 pb-4 px-6">
                <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-[#E63946]/15 mb-5">
                  <AlertTriangle size={32} className="text-[#E63946]" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Are you sure?</h3>
                <p className="text-sm text-[#BDBDBD]/80 text-center leading-relaxed">
                  This will permanently erase <strong className="text-white">all orders and transaction data</strong>. 
                  This action is irreversible.
                </p>
              </div>

              {/* Modal Actions */}
              <div className="flex flex-col gap-3 p-6 pt-4">
                {eraseResult === 'success' ? (
                  <div className="flex items-center justify-center gap-2 py-3 text-[#4CAF50] font-medium">
                    <CheckCircle size={20} />
                    <span>All data erased successfully!</span>
                  </div>
                ) : eraseResult === 'error' ? (
                  <div className="flex items-center justify-center gap-2 py-3 text-[#E63946] font-medium">
                    <AlertTriangle size={20} />
                    <span>Failed to erase data. Try again.</span>
                  </div>
                ) : (
                  <>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleEraseAll}
                      disabled={isErasing}
                      className="flex items-center justify-center gap-2.5 w-full py-3.5 rounded-xl bg-[#E63946] text-white font-semibold text-sm hover:bg-[#D32F2F] transition-colors disabled:opacity-50"
                    >
                      {isErasing ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          Erasing...
                        </>
                      ) : (
                        <>
                          <Trash2 size={16} />
                          Yes, Erase Everything
                        </>
                      )}
                    </motion.button>
                    <button
                      onClick={() => setIsConfirmOpen(false)}
                      disabled={isErasing}
                      className="w-full py-3 rounded-xl bg-white/5 text-[#BDBDBD] font-medium text-sm hover:bg-white/10 hover:text-white transition-colors disabled:opacity-50"
                    >
                      Cancel
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
