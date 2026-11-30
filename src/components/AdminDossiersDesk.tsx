import React, { useState } from 'react';
import {
  TrendingUp,
  Plus,
  Trash2,
  Edit,
  ExternalLink,
  Sparkles,
  FileText,
  Search,
  Filter,
  X
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { EquityDossier, NgxSector, ConvictionRating } from '../types';

const SECTORS: NgxSector[] = [
  'Banking',
  'Oil & Gas',
  'Consumer Goods',
  'Industrial Goods',
  'Telecoms',
  'Agriculture'
];

const RATINGS: ConvictionRating[] = [
  'BUY',
  'ACCUMULATE',
  'HOLD',
  'WATCHLIST'
];

export const AdminDossiersDesk: React.FC = () => {
  const { equityDossiers, saveEquityDossier, deleteEquityDossier, refreshData } = useData();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSector, setSelectedSector] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDossier, setEditingDossier] = useState<Partial<EquityDossier> | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const filteredDossiers = equityDossiers.filter(d => {
    const matchesSector = selectedSector === 'all' || d.sector === selectedSector;
    const matchesSearch =
      d.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.ticker.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSector && matchesSearch;
  });

  const handleOpenCreate = () => {
    setEditingDossier({
      title: '',
      slug: '',
      companyName: '',
      ticker: '',
      sector: 'Banking',
      convictionRating: 'BUY',
      currentPrice: '₦0.00',
      targetPrice: '₦0.00',
      upsidePercent: '+0.0%',
      multiples: {
        pe: '4.5x',
        pb: '0.8x',
        dividendYield: '8.5%',
        roe: '22.0%',
        marketCap: '₦1.2T'
      },
      valuationTable: [],
      executiveSummary: '',
      investmentThesis: '',
      businessOverview: '',
      financialDiagnostics: '',
      catalystsAndRisks: '',
      valuationAndPriceTarget: '',
      author: 'Salami Abdullahi A.',
      publishedAt: new Date().toISOString()
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (dossier: EquityDossier) => {
    setEditingDossier({ ...dossier });
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDossier || !editingDossier.companyName || !editingDossier.ticker) return;

    try {
      const title = editingDossier.title || `${editingDossier.companyName} (${editingDossier.ticker}) Valuation Dossier`;
      const slug = editingDossier.slug || `${editingDossier.ticker.toLowerCase()}-valuation-dossier`;

      await saveEquityDossier({
        ...editingDossier,
        title,
        slug
      });

      setIsModalOpen(false);
      setEditingDossier(null);
      showToast('Equity valuation dossier saved to cloud database.');
      refreshData();
    } catch {
      showToast('Error saving equity dossier.');
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete equity dossier for "${name}"?`)) {
      try {
        await deleteEquityDossier(id);
        showToast('Equity dossier deleted.');
        refreshData();
      } catch {
        showToast('Failed to delete equity dossier.');
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Toast Feedback */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0A1F44] text-[#C9A84C] px-5 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center gap-2 border border-[#C9A84C]/30 animate-in fade-in slide-in-from-bottom-4 duration-200">
          <Sparkles className="w-4 h-4 text-[#C9A84C]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* HEADER BAR */}
      <div className="bg-gradient-to-r from-[#0A1F44] via-[#13306B] to-[#0A1F44] rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 border border-[#C9A84C]/30">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-mono uppercase tracking-wider bg-[#C9A84C]/20 text-[#C9A84C] px-2.5 py-0.5 rounded-full font-bold">
              Super Admin Operations Desk
            </span>
            <span className="text-xs text-slate-300">Institutional Equity Research</span>
          </div>
          <h2 className="font-serif font-black text-2xl sm:text-3xl text-white">
            Equity Research Dossiers Desk
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mt-1 leading-relaxed">
            Manage comprehensive institutional valuation models, price targets, DCF theses, and tear sheets published on /research.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleOpenCreate}
            className="px-5 py-2.5 bg-[#C9A84C] hover:bg-[#d6b456] text-[#0A1F44] font-black text-xs rounded-xl shadow cursor-pointer transition-all hover:scale-102 flex items-center gap-2 shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Publish New Equity Dossier</span>
          </button>
        </div>
      </div>

      {/* FILTERS & SEARCH */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by company, ticker, or title..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-[#C9A84C] focus:bg-white"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          <select
            value={selectedSector}
            onChange={e => setSelectedSector(e.target.value)}
            className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-[#C9A84C] cursor-pointer"
          >
            <option value="all">All NGX Sectors</option>
            {SECTORS.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      {/* DOSSIERS TABLE */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-serif font-bold text-lg text-[#0A1F44]">
            Published Valuation Dossiers ({filteredDossiers.length})
          </h3>
          <span className="text-xs text-slate-400">Total in Database: {equityDossiers.length}</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-sans text-xs">
            <thead className="bg-[#0A1F44] text-[#C9A84C] uppercase text-[10px] tracking-wider font-bold">
              <tr>
                <th className="py-3 px-4">Company & Ticker</th>
                <th className="py-3 px-4">Sector</th>
                <th className="py-3 px-4">Rating</th>
                <th className="py-3 px-4">Current Price</th>
                <th className="py-3 px-4">Target Price</th>
                <th className="py-3 px-4">Upside Potential</th>
                <th className="py-3 px-4">Author</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredDossiers.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-400 text-xs">
                    No equity valuation dossiers found matching your criteria.
                  </td>
                </tr>
              ) : (
                filteredDossiers.map(dossier => (
                  <tr key={dossier.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-bold text-[#0A1F44] text-xs">
                        {dossier.companyName}
                      </div>
                      <div className="font-mono text-[10px] text-amber-800 font-bold">
                        {dossier.ticker}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700">
                        {dossier.sector}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                          dossier.convictionRating === 'BUY'
                            ? 'bg-emerald-100 text-emerald-800'
                            : dossier.convictionRating === 'ACCUMULATE'
                            ? 'bg-blue-100 text-blue-800'
                            : dossier.convictionRating === 'HOLD'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {dossier.convictionRating}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-700 font-semibold">
                      {dossier.currentPrice}
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-[#0A1F44]">
                      {dossier.targetPrice}
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-emerald-700">
                      {dossier.upsidePercent}
                    </td>
                    <td className="py-3 px-4 text-slate-600 text-[11px]">
                      {dossier.author || 'Salami Abdullahi'}
                    </td>
                    <td className="py-3 px-4 text-right space-x-1.5">
                      <button
                        onClick={() => handleOpenEdit(dossier)}
                        className="p-1.5 text-slate-500 hover:text-[#0A1F44] rounded hover:bg-slate-100 cursor-pointer"
                        title="Edit Dossier"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(dossier.id, dossier.companyName)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 rounded hover:bg-rose-50 cursor-pointer"
                        title="Delete Dossier"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* CREATE / EDIT MODAL */}
      {isModalOpen && editingDossier && (
        <div
          onClick={e => {
            if (e.target === e.currentTarget) setIsModalOpen(false);
          }}
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
        >
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full border border-slate-200 overflow-hidden relative max-h-[92vh] flex flex-col">
            <div className="bg-[#0A1F44] p-5 text-white flex items-center justify-between shrink-0">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#C9A84C]">
                  Institutional Valuation Architect
                </span>
                <h3 className="font-serif font-black text-xl text-white mt-0.5">
                  {editingDossier.id ? `Edit ${editingDossier.companyName} Dossier` : 'Publish New Equity Valuation Dossier'}
                </h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 overflow-y-auto space-y-4 flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Zenith Bank Plc"
                    value={editingDossier.companyName || ''}
                    onChange={e => setEditingDossier({ ...editingDossier, companyName: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-none focus:border-[#C9A84C] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    NGX Ticker Symbol *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. ZENITHBANK"
                    value={editingDossier.ticker || ''}
                    onChange={e => setEditingDossier({ ...editingDossier, ticker: e.target.value.toUpperCase() })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold text-slate-800 outline-none focus:border-[#C9A84C] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Sector *
                  </label>
                  <select
                    value={editingDossier.sector || 'Banking'}
                    onChange={e => setEditingDossier({ ...editingDossier, sector: e.target.value as NgxSector })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-[#C9A84C] focus:bg-white cursor-pointer"
                  >
                    {SECTORS.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Conviction Rating *
                  </label>
                  <select
                    value={editingDossier.convictionRating || 'BUY'}
                    onChange={e => setEditingDossier({ ...editingDossier, convictionRating: e.target.value as ConvictionRating })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-[#C9A84C] focus:bg-white cursor-pointer"
                  >
                    {RATINGS.map(r => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Current Price (e.g. ₦44.50)
                  </label>
                  <input
                    type="text"
                    placeholder="₦44.50"
                    value={editingDossier.currentPrice || ''}
                    onChange={e => setEditingDossier({ ...editingDossier, currentPrice: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-[#C9A84C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Target Price (e.g. ₦62.00)
                  </label>
                  <input
                    type="text"
                    placeholder="₦62.00"
                    value={editingDossier.targetPrice || ''}
                    onChange={e => setEditingDossier({ ...editingDossier, targetPrice: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-[#C9A84C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Upside Potential (e.g. +39.3%)
                  </label>
                  <input
                    type="text"
                    placeholder="+39.3%"
                    value={editingDossier.upsidePercent || ''}
                    onChange={e => setEditingDossier({ ...editingDossier, upsidePercent: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-[#C9A84C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Lead Author
                  </label>
                  <input
                    type="text"
                    value={editingDossier.author || 'Salami Abdullahi A.'}
                    onChange={e => setEditingDossier({ ...editingDossier, author: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-[#C9A84C]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Executive Valuation Summary *
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Summary of thesis, ROE resilience, FX gains, and recapitalization outlook..."
                  value={editingDossier.executiveSummary || ''}
                  onChange={e => setEditingDossier({ ...editingDossier, executiveSummary: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-[#C9A84C] resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Core Investment Thesis & Catalysts *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Detailed DCF thesis, cost of equity assumptions, sensitivity analysis..."
                  value={editingDossier.investmentThesis || ''}
                  onChange={e => setEditingDossier({ ...editingDossier, investmentThesis: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-[#C9A84C] resize-none"
                />
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0A1F44] hover:bg-[#13306B] text-[#C9A84C] font-bold text-xs rounded-xl shadow cursor-pointer transition-all"
                >
                  Save Valuation Dossier
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};