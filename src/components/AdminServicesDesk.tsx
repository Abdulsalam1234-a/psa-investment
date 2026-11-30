import React, { useState } from 'react';
import {
  Briefcase,
  Plus,
  Trash2,
  Edit,
  ExternalLink,
  Sparkles,
  Check,
  X,
  ListPlus
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { ServiceItem } from '../types';

export const AdminServicesDesk: React.FC = () => {
  const { services, saveService, deleteService, refreshData } = useData();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<Partial<ServiceItem> | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [newHighlight, setNewHighlight] = useState('');

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleOpenCreate = () => {
    setEditingService({
      title: '',
      slug: '',
      shortDescription: '',
      fullDescription: '',
      icon: 'Briefcase',
      order: services.length + 1,
      highlights: []
    });
    setNewHighlight('');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (svc: ServiceItem) => {
    setEditingService({
      ...svc,
      highlights: [...(svc.highlights || [])]
    });
    setNewHighlight('');
    setIsModalOpen(true);
  };

  const handleAddHighlight = () => {
    if (!newHighlight.trim() || !editingService) return;
    const current = editingService.highlights || [];
    setEditingService({
      ...editingService,
      highlights: [...current, newHighlight.trim()]
    });
    setNewHighlight('');
  };

  const handleRemoveHighlight = (idx: number) => {
    if (!editingService) return;
    const current = editingService.highlights || [];
    setEditingService({
      ...editingService,
      highlights: current.filter((_, i) => i !== idx)
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService || !editingService.title) return;

    try {
      await saveService(editingService);
      setIsModalOpen(false);
      setEditingService(null);
      showToast('Advisory service updated and synchronized.');
      refreshData();
    } catch {
      showToast('Error saving advisory service.');
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (confirm(`Are you sure you want to delete advisory service "${title}"?`)) {
      try {
        await deleteService(id);
        showToast('Service deleted from database.');
        refreshData();
      } catch {
        showToast('Failed to delete service.');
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
            <span className="text-xs text-slate-300">Live Dynamic Offerings</span>
          </div>
          <h2 className="font-serif font-black text-2xl sm:text-3xl text-white">
            Advisory Services We Render
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mt-1 leading-relaxed">
            Perform full CRUD operations on all client-facing advisory and institutional research services displayed on the public /services portal.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleOpenCreate}
            className="px-5 py-2.5 bg-[#C9A84C] hover:bg-[#d6b456] text-[#0A1F44] font-black text-xs rounded-xl shadow cursor-pointer transition-all hover:scale-102 flex items-center gap-2 shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Advisory Service</span>
          </button>
        </div>
      </div>

      {/* SERVICES TABLE */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-serif font-bold text-lg text-[#0A1F44]">
            Active Services Catalog ({services.length})
          </h3>
          <span className="text-xs text-slate-400">Public visibility active at /services</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-sans text-xs">
            <thead className="bg-[#0A1F44] text-[#C9A84C] uppercase text-[10px] tracking-wider font-bold">
              <tr>
                <th className="py-3 px-4">Order</th>
                <th className="py-3 px-4">Service Title</th>
                <th className="py-3 px-4">Slug</th>
                <th className="py-3 px-4">Short Description</th>
                <th className="py-3 px-4">Key Deliverables</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {services.map((svc, idx) => (
                <tr key={svc.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-slate-500">
                    #{svc.order || idx + 1}
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-bold text-[#0A1F44] text-xs flex items-center gap-2">
                      <Briefcase className="w-3.5 h-3.5 text-[#C9A84C]" />
                      <span>{svc.title}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-mono text-[11px] text-slate-500">
                    {svc.slug}
                  </td>
                  <td className="py-3 px-4 text-slate-600 max-w-sm truncate">
                    {svc.shortDescription}
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-mono font-bold text-[#0A1F44] bg-slate-100 px-2 py-0.5 rounded">
                      {svc.highlights?.length || 0} highlights
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right space-x-1.5">
                    <button
                      onClick={() => handleOpenEdit(svc)}
                      className="p-1.5 text-slate-500 hover:text-[#0A1F44] rounded hover:bg-slate-100 cursor-pointer"
                      title="Edit Service Details"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    {services.length > 1 && (
                      <button
                        onClick={() => handleDelete(svc.id, svc.title)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 rounded hover:bg-rose-50 cursor-pointer"
                        title="Delete Service"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* CREATE / EDIT MODAL */}
      {isModalOpen && editingService && (
        <div
          onClick={e => {
            if (e.target === e.currentTarget) setIsModalOpen(false);
          }}
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
        >
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full border border-slate-200 overflow-hidden relative max-h-[90vh] flex flex-col">
            <div className="bg-[#0A1F44] p-5 text-white flex items-center justify-between shrink-0">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#C9A84C]">
                  Service Architect Desk
                </span>
                <h3 className="font-serif font-black text-xl text-white mt-0.5">
                  {editingService.id ? 'Edit Advisory Service' : 'Add New Advisory Service'}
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
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Service Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Bespoke Institutional Equity Research"
                  value={editingService.title || ''}
                  onChange={e => setEditingService({ ...editingService, title: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 outline-none focus:border-[#C9A84C] focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    URL Slug
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. bespoke-institutional-equity-research"
                    value={editingService.slug || ''}
                    onChange={e => setEditingService({ ...editingService, slug: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-[#C9A84C] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={editingService.order || 1}
                    onChange={e => setEditingService({ ...editingService, order: parseInt(e.target.value, 10) || 1 })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-[#C9A84C] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Short Description (Portal Card Preview) *
                </label>
                <textarea
                  required
                  rows={2}
                  value={editingService.shortDescription || ''}
                  onChange={e => setEditingService({ ...editingService, shortDescription: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-[#C9A84C] focus:bg-white resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Description & Scope *
                </label>
                <textarea
                  required
                  rows={4}
                  value={editingService.fullDescription || ''}
                  onChange={e => setEditingService({ ...editingService, fullDescription: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-[#C9A84C] focus:bg-white resize-none"
                />
              </div>

              {/* Highlights & Deliverables */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <label className="block text-xs font-semibold text-slate-700">
                  Key Deliverables / Scope Highlights
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="e.g. 3-Statement Integrated Financial Model with DCF"
                    value={newHighlight}
                    onChange={e => setNewHighlight(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddHighlight();
                      }
                    }}
                    className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-[#C9A84C]"
                  />
                  <button
                    type="button"
                    onClick={handleAddHighlight}
                    className="px-3 py-2 bg-[#0A1F44] text-[#C9A84C] font-bold text-xs rounded-xl cursor-pointer"
                  >
                    Add
                  </button>
                </div>

                <div className="space-y-1.5 mt-2">
                  {(editingService.highlights || []).map((h, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800"
                    >
                      <span>• {h}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveHighlight(i)}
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
                  Save Advisory Service
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};