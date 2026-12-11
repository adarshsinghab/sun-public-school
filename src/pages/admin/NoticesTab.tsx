import { useState } from 'react';
import {
  Bell,
  Plus,
  Trash2,
  Edit2,
  CheckCircle2,
  X,
  Sparkles,
  ExternalLink,
  Power
} from 'lucide-react';
import { useAdminStore } from '../../services/adminStore';
import { AnnouncementItem, CircularNoticeItem } from '../../services/defaultData';

export function NoticesTab() {
  const store = useAdminStore();
  const announcements = store.getAnnouncements();
  const notices = store.getCircularNotices();

  // Modal States
  const [isAddTickerOpen, setIsAddTickerOpen] = useState(false);
  const [editingTicker, setEditingTicker] = useState<AnnouncementItem | null>(null);
  const [tickerText, setTickerText] = useState('');

  const [isAddNoticeOpen, setIsAddNoticeOpen] = useState(false);
  const [editingNotice, setEditingNotice] = useState<CircularNoticeItem | null>(null);
  const [noticeDate, setNoticeDate] = useState('Session 2026–27');
  const [noticeTitle, setNoticeTitle] = useState('');
  const [noticeCategory, setNoticeCategory] = useState('Admissions');
  const [noticeDescription, setNoticeDescription] = useState('');
  const [noticeLink, setNoticeLink] = useState('/admissions');

  const openAddTicker = () => {
    setEditingTicker(null);
    setTickerText('');
    setIsAddTickerOpen(true);
  };

  const openEditTicker = (item: AnnouncementItem) => {
    setEditingTicker(item);
    setTickerText(item.text);
    setIsAddTickerOpen(true);
  };

  const handleSaveTicker = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tickerText.trim()) return;

    if (editingTicker) {
      store.updateAnnouncement(editingTicker.id, { text: tickerText.trim() });
    } else {
      store.addAnnouncement(tickerText.trim());
    }
    setIsAddTickerOpen(false);
  };

  const openAddNotice = () => {
    setEditingNotice(null);
    setNoticeDate('Session 2026–27');
    setNoticeTitle('');
    setNoticeCategory('Admissions');
    setNoticeDescription('');
    setNoticeLink('/admissions');
    setIsAddNoticeOpen(true);
  };

  const openEditNotice = (n: CircularNoticeItem) => {
    setEditingNotice(n);
    setNoticeDate(n.date);
    setNoticeTitle(n.title);
    setNoticeCategory(n.category);
    setNoticeDescription(n.description);
    setNoticeLink(n.linkUrl || '');
    setIsAddNoticeOpen(true);
  };

  const handleSaveNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noticeTitle.trim()) return;

    const badgeColorMap: Record<string, string> = {
      Admissions: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      Academics: 'bg-blue-50 text-blue-800 border-blue-200',
      Regulatory: 'bg-amber-50 text-amber-800 border-amber-200',
      Events: 'bg-purple-50 text-purple-800 border-purple-200'
    };

    if (editingNotice) {
      store.updateCircularNotice(editingNotice.id, {
        date: noticeDate.trim(),
        title: noticeTitle.trim(),
        category: noticeCategory.trim(),
        description: noticeDescription.trim(),
        badgeColor: badgeColorMap[noticeCategory] || 'bg-slate-50 text-slate-800 border-slate-200',
        linkUrl: noticeLink.trim()
      });
    } else {
      store.addCircularNotice({
        date: noticeDate.trim(),
        title: noticeTitle.trim(),
        category: noticeCategory.trim(),
        description: noticeDescription.trim(),
        badgeColor: badgeColorMap[noticeCategory] || 'bg-slate-50 text-slate-800 border-slate-200',
        active: true,
        linkUrl: noticeLink.trim()
      });
    }
    setIsAddNoticeOpen(false);
  };

  return (
    <div className="space-y-10">
      {/* SECTION 1: Top Running Ticker Announcements */}
      <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-900 text-xs font-bold uppercase tracking-wider mb-1.5 border border-amber-200">
              <Bell className="w-3.5 h-3.5 text-amber-700" />
              <span>Marquee Notice Strip</span>
            </div>
            <h3 className="font-display text-lg font-bold text-blue-950">
              Live Top Header Marquee Ticker
            </h3>
            <p className="text-xs text-slate-500">
              Running announcements visible at the very top of the public website
            </p>
          </div>

          <button
            onClick={openAddTicker}
            className="px-4 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-xs flex items-center gap-2 flex-shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Ticker Notice</span>
          </button>
        </div>

        {/* Ticker Items List */}
        <div className="space-y-3">
          {announcements.map((item, idx) => (
            <div
              key={item.id}
              className={`p-4 rounded-2xl border transition-colors flex items-center justify-between gap-4 ${
                item.active
                  ? 'bg-slate-50 border-slate-200'
                  : 'bg-slate-100/50 border-slate-200/50 opacity-60'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-xs font-bold text-slate-400">
                  #{idx + 1}
                </span>
                <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-snug">
                  {item.text}
                </p>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                {/* Active Toggle */}
                <button
                  onClick={() =>
                    store.updateAnnouncement(item.id, { active: !item.active })
                  }
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-colors border ${
                    item.active
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : 'bg-slate-200 text-slate-600 border-slate-300'
                  }`}
                  title={item.active ? 'Click to Deactivate' : 'Click to Activate'}
                >
                  {item.active ? 'Active' : 'Paused'}
                </button>

                <button
                  onClick={() => openEditTicker(item)}
                  className="p-1.5 rounded-lg bg-white hover:bg-blue-50 text-blue-900 border border-slate-200 transition-colors"
                  title="Edit Text"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => store.deleteAnnouncement(item.id)}
                  className="p-1.5 rounded-lg bg-white hover:bg-red-50 text-red-600 border border-slate-200 transition-colors"
                  title="Delete Notice"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2: Homepage Notice Board Circulars */}
      <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-900 text-xs font-bold uppercase tracking-wider mb-1.5 border border-sky-200">
              <Sparkles className="w-3.5 h-3.5 text-sky-700" />
              <span>Official Circulars</span>
            </div>
            <h3 className="font-display text-lg font-bold text-blue-950">
              Homepage Notice Board Cards
            </h3>
            <p className="text-xs text-slate-500">
              Prominent institutional updates displayed on the homepage Notice & Downloads board
            </p>
          </div>

          <button
            onClick={openAddNotice}
            className="px-4 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-xs flex items-center gap-2 flex-shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Board Notice</span>
          </button>
        </div>

        {/* Notices Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {notices.map((n) => (
            <div
              key={n.id}
              className={`p-5 rounded-2xl border transition-all flex flex-col justify-between ${
                n.active ? 'bg-slate-50 border-slate-200' : 'bg-slate-100/50 border-slate-200 opacity-60'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${n.badgeColor}`}>
                    {n.category}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500">{n.date}</span>
                </div>

                <h4 className="font-display font-bold text-sm text-blue-950 mb-1.5">
                  {n.title}
                </h4>

                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                  {n.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 font-mono">
                  Link: {n.linkUrl || 'None'}
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => store.updateCircularNotice(n.id, { active: !n.active })}
                    className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border ${
                      n.active ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {n.active ? 'Active' : 'Paused'}
                  </button>

                  <button
                    onClick={() => openEditNotice(n)}
                    className="p-1.5 rounded-lg bg-white hover:bg-blue-50 text-blue-900 border border-slate-200"
                    title="Edit"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => store.deleteCircularNotice(n.id)}
                    className="p-1.5 rounded-lg bg-white hover:bg-red-50 text-red-600 border border-slate-200"
                    title="Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Add / Edit Ticker Modal */}
      {isAddTickerOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setIsAddTickerOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full border border-slate-200 shadow-2xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
              <h3 className="font-display font-bold text-base text-blue-950">
                {editingTicker ? 'Edit Running Announcement' : 'Add Marquee Ticker Announcement'}
              </h3>
              <button onClick={() => setIsAddTickerOpen(false)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleSaveTicker} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Announcement Text (All Caps recommended) *
                </label>
                <textarea
                  value={tickerText}
                  onChange={(e) => setTickerText(e.target.value)}
                  required
                  rows={3}
                  placeholder="e.g. ADMISSIONS OPEN FOR SESSION 2026–27: NURSERY TO CLASS 12TH..."
                  className="w-full px-4 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-blue-900"
                />
              </div>

              <div className="pt-3 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddTickerOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold text-white bg-blue-900 hover:bg-blue-800 rounded-xl uppercase tracking-wider"
                >
                  Save Ticker Notice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add / Edit Notice Modal */}
      {isAddNoticeOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setIsAddNoticeOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-lg w-full border border-slate-200 shadow-2xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
              <h3 className="font-display font-bold text-base text-blue-950">
                {editingNotice ? 'Edit Board Notice Card' : 'Add Board Notice Card'}
              </h3>
              <button onClick={() => setIsAddNoticeOpen(false)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleSaveNotice} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Category *
                  </label>
                  <select
                    value={noticeCategory}
                    onChange={(e) => setNoticeCategory(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-blue-900"
                  >
                    <option value="Admissions">Admissions</option>
                    <option value="Academics">Academics</option>
                    <option value="Regulatory">Regulatory</option>
                    <option value="Events">Events</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Date Tag *
                  </label>
                  <input
                    type="text"
                    value={noticeDate}
                    onChange={(e) => setNoticeDate(e.target.value)}
                    required
                    placeholder="e.g. Session 2026–27"
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-blue-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Notice Title *
                </label>
                <input
                  type="text"
                  value={noticeTitle}
                  onChange={(e) => setNoticeTitle(e.target.value)}
                  required
                  placeholder="e.g. Class 10 & 12 Board Examination Schedule"
                  className="w-full px-4 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-blue-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Description *
                </label>
                <textarea
                  value={noticeDescription}
                  onChange={(e) => setNoticeDescription(e.target.value)}
                  required
                  rows={2}
                  placeholder="Summary of circular, instructions for scholars and parents..."
                  className="w-full px-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-blue-900"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Internal Page Link
                </label>
                <input
                  type="text"
                  value={noticeLink}
                  onChange={(e) => setNoticeLink(e.target.value)}
                  placeholder="/admissions, /disclosures, /academics..."
                  className="w-full px-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-blue-900"
                />
              </div>

              <div className="pt-3 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddNoticeOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold text-white bg-blue-900 hover:bg-blue-800 rounded-xl uppercase tracking-wider"
                >
                  Save Board Notice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

