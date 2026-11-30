import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  Plus,
  Trash2,
  Edit,
  ExternalLink,
  Sparkles,
  FileText,
  Search,
  Video,
  X
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { MarketBriefing } from '../types';

export const AdminBriefingsDesk: React.FC = () => {
  const { marketBriefings, saveMarketBriefing, deleteMarketBriefing, refreshData } = useData();

  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBriefing, setEditingBriefing] = useState<Partial<MarketBriefing> | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [newPlaybookItem, setNewPlaybookItem] = useState('');

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const filteredBriefings = marketBriefings.filter(b => {
    return (
      b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.date.includes(searchQuery) ||
      b.volume.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const handleOpenCreate = () => {
    setEditingBriefing({
      title: 'NGX Pre-Market Intelligence Briefing',
      slug: `ngx-pre-market-briefing-${new Date().toISOString().split('T')[0]}`,
      date: new Date().toISOString().split('T')[0],
      volume: `VOL. ${marketBriefings.length + 50}`,
      asiSnapshot: {
        asi: '104,250.00',
        dayChange: '+0.45%',
        marketCap: '₦58.9T',
        volume: '420.5M shares',
        value: '₦8.2B',
        deals: '8,450',
        breadth: 'Positive (1.4x)'
      },
      topGainers: [],
      topLosers: [],
      corporateDisclosures: [],
      macroDrivers: [],
      tacticalPlaybook: [
        'Accumulate Tier-1 banking bellwethers on intraday dips',
        'Monitor crude oil benchmark corridor adjustments',
        'Maintain defensive allocations across high-yield sovereign notes'
      ],
      leadArticle: '',
      whatsappTeaser: '',
      publishedAt: new Date().toISOString()
    });
    setNewPlaybookItem('');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (briefing: MarketBriefing) => {
    setEditingBriefing({
      ...briefing,
      tacticalPlaybook: [...(briefing.tacticalPlaybook || [])]
    });
    setNewPlaybookItem('');
    setIsModalOpen(true);
  };

  const handleAddPlaybookItem = () => {
    if (!newPlaybookItem.trim() || !editingBriefing) return;
    const current = editingBriefing.tacticalPlaybook || [];
    setEditingBriefing({
      ...editingBriefing,
      tacticalPlaybook: [...current, newPlaybookItem.trim()]
    });
    setNewPlaybookItem('');
  };

  const handleRemovePlaybookItem = (idx: number) => {
    if (!editingBriefing) return;
    const current = editingBriefing.tacticalPlaybook || [];
    setEditingBriefing({
      ...editingBriefing,
      tacticalPlaybook: current.filter((_, i) => i !== idx)
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBriefing || !editingBriefing.title || !editingBriefing.date) return;

    try {
      await saveMarketBriefing(editingBriefing);
      setIsModalOpen(false);
      setEditingBriefing(null);
      showToast('Daily market briefing saved to cloud database.');
      refreshData();
    } catch {
      showToast('Error saving market briefing.');
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (confirm(`Are you sure you want to delete briefing "${title}"?`)) {
      try {
        await deleteMarketBriefing(id);
        showToast('Market briefing deleted.');
        refreshData();
      } catch {
        showToast('Failed to delete market briefing.');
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
            <span className="text-xs text-slate-300">Daily Market Intelligence</span>
          </div>
          <h2 className="font-serif font-black text-2xl sm:text-3xl text-white">
            Daily Market Briefings Desk
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mt-1 leading-relaxed">
            Create, view, update, and manage morning pre-market intelligence reports, ASI snapshots, and daily playbooks published on /briefings.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleOpenCreate}
            className="px-5 py-2.5 bg-[#C9A84C] hover:bg-[#d6b456] text-[#0A1F44] font-black text-xs rounded-xl shadow cursor-pointer transition-all hover:scale-102 flex items-center gap-2 shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Publish New Morning Briefing</span>
          </button>
        </div>
      </div>

      {/* SEARCH BAR */}
      <div className="flex items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by title, date, or volume..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-[#C9A84C] focus:bg-white"
          />
        </div>
        <span className="text-xs text-slate-400">Total in Database: {marketBriefings.length}</span>
      </div>

      {/* BRIEFINGS TABLE */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-serif font-bold text-lg text-[#0A1F44]">
            Published Morning Briefings ({filteredBriefings.length})
          </h3>
          <span className="text-xs text-slate-400">Public visibility active at /briefings</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-sans text-xs">
            <thead className="bg-[#0A1F44] text-[#C9A84C] uppercase text-[10px] tracking-wider font-bold">
              <tr>
                <th className="py-3 px-4">Volume</th>
                <th className="py-3 px-4">Trading Date</th>
                <th className="py-3 px-4">Briefing Title</th>
                <th className="py-3 px-4">ASI Close</th>
                <th className="py-3 px-4">Day Change</th>
                <th className="py-3 px-4">Market Cap</th>
                <th className="py-3 px-4">Video Link</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredBriefings.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-400 text-xs">
                    No morning briefings found matching your search.
                  </td>
                </tr>
              ) : (
                filteredBriefings.map(briefing => (
                  <tr key={briefing.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-[#0A1F44]">
                      {briefing.volume}
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-700">
                      {briefing.date}
                    </td>
                    <td className="py-3 px-4 font-bold text-[#0A1F44] max-w-xs truncate">
                      {briefing.title}
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-700">
                      {briefing.asiSnapshot?.asi || '104,250.00'}
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-emerald-700">
                      {briefing.asiSnapshot?.dayChange || '+0.00%'}
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-600">
                      {briefing.asiSnapshot?.marketCap || '₦58.9T'}
                    </td>
                    <td className="py-3 px-4">
                      {briefing.youtubeUrl ? (
                        <span className="text-emerald-700 font-bold flex items-center gap-1">
                          <Video className="w-3.5 h-3.5" />
                          <span>Linked</span>
                        </span>
                      ) : (
                        <span className="text-slate-400">None</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right space-x-1.5">
                      <button
                        onClick={() => handleOpenEdit(briefing)}
                        className="p-1.5 text-slate-500 hover:text-[#0A1F44] rounded hover:bg-slate-100 cursor-pointer"
                        title="Edit Briefing"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(briefing.id, briefing.title)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 rounded hover:bg-rose-50 cursor-pointer"
                        title="Delete Briefing"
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
      {isModalOpen && editingBriefing && (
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
                  Market Intelligence Desk
                </span>
                <h3 className="font-serif font-black text-xl text-white mt-0.5">
                  {editingBriefing.id ? `Edit Briefing (${editingBriefing.date})` : 'Publish New Morning Market Briefing'}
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
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Trading Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={editingBriefing.date || ''}
                    onChange={e => setEditingBriefing({ ...editingBriefing, date: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-none focus:border-[#C9A84C] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Volume Label *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. VOL. LVIII"
                    value={editingBriefing.volume || ''}
                    onChange={e => setEditingBriefing({ ...editingBriefing, volume: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold text-slate-800 outline-none focus:border-[#C9A84C] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    YouTube URL (Optional)
                  </label>
                  <input
                    type="url"
                    placeholder="https://youtube.com/watch?v=..."
                    value={editingBriefing.youtubeUrl || ''}
                    onChange={e => setEditingBriefing({ ...editingBriefing, youtubeUrl: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-[#C9A84C] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Briefing Headline Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. NGX Pre-Market Intelligence: Banking Recapitalization Spurs Institutional Inflows"
                  value={editingBriefing.title || ''}
                  onChange={e => setEditingBriefing({ ...editingBriefing, title: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-none focus:border-[#C9A84C] focus:bg-white"
                />
              </div>

              {/* ASI SNAPSHOT METRICS */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                <h4 className="text-xs font-bold text-[#0A1F44] uppercase tracking-wider">
                  NGX Trading Breadth & Market Barometers
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">ASI Index</label>
                    <input
                      type="text"
                      placeholder="104,250.00"
                      value={editingBriefing.asiSnapshot?.asi || ''}
                      onChange={e => setEditingBriefing({
                        ...editingBriefing,
                        asiSnapshot: { ...(editingBriefing.asiSnapshot || {} as any), asi: e.target.value }
                      })}
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">Day Change</label>
                    <input
                      type="text"
                      placeholder="+0.45%"
                      value={editingBriefing.asiSnapshot?.dayChange || ''}
                      onChange={e => setEditingBriefing({
                        ...editingBriefing,
                        asiSnapshot: { ...(editingBriefing.asiSnapshot || {} as any), dayChange: e.target.value }
                      })}
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">Market Cap</label>
                    <input
                      type="text"
                      placeholder="₦58.9T"
                      value={editingBriefing.asiSnapshot?.marketCap || ''}
                      onChange={e => setEditingBriefing({
                        ...editingBriefing,
                        asiSnapshot: { ...(editingBriefing.asiSnapshot || {} as any), marketCap: e.target.value }
                      })}
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">Market Breadth</label>
                    <input
                      type="text"
                      placeholder="Positive (1.4x)"
                      value={editingBriefing.asiSnapshot?.breadth || ''}
                      onChange={e => setEditingBriefing({
                        ...editingBriefing,
                        asiSnapshot: { ...(editingBriefing.asiSnapshot || {} as any), breadth: e.target.value }
                      })}
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-mono"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Lead Market Intelligence Article *
                </label>
                <textarea
                  required
                  rows={5}
                  placeholder="In-depth market narrative covering trading volume, macroeconomic catalysts, CBN MPR corridor effects, and sector rotation..."
                  value={editingBriefing.leadArticle || ''}
                  onChange={e => setEditingBriefing({ ...editingBriefing, leadArticle: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-[#C9A84C] resize-none"
                />
              </div>

              {/* Tactical Playbook */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <label className="block text-xs font-semibold text-slate-700">
                  Tactical Playbook & Actionable Trade Strategy
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="e.g. Accumulate Tier-1 banking bellwethers on intraday weakness"
                    value={newPlaybookItem}
                    onChange={e => setNewPlaybookItem(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddPlaybookItem();
                      }
                    }}
                    className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-[#C9A84C]"
                  />
                  <button
                    type="button"
                    onClick={handleAddPlaybookItem}
                    className="px-3 py-2 bg-[#0A1F44] text-[#C9A84C] font-bold text-xs rounded-xl cursor-pointer"
                  >
                    Add
                  </button>
                </div>

                <div className="space-y-1.5 mt-2">
                  {(editingBriefing.tacticalPlaybook || []).map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800"
                    >
                      <span>• {item}</span>
                      <button
                        type="button"
                        onClick={() => handleRemovePlaybookItem(i)}
                        className="text-rose-500 hover:text-rose-700 p-1 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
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
                  Save Market Briefing
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};