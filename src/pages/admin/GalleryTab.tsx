import { useState, useMemo } from 'react';
import {
  Image as ImageIcon,
  Plus,
  Trash2,
  Edit2,
  ArrowUp,
  ArrowDown,
  Search,
  Filter,
  X,
  Upload,
  CheckCircle2,
  Eye,
  Sparkles
} from 'lucide-react';
import { useAdminStore } from '../../services/adminStore';
import { GalleryImageItem } from '../../services/defaultData';

export function GalleryTab() {
  const store = useAdminStore();
  const images = store.getGalleryImages();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  // Modal States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingImage, setEditingImage] = useState<GalleryImageItem | null>(null);
  const [deletingImage, setDeletingImage] = useState<GalleryImageItem | null>(null);

  // Form State for Add / Edit
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState<GalleryImageItem['category']>('campus');
  const [formImageUrl, setFormImageUrl] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formAspect, setFormAspect] = useState<GalleryImageItem['aspect']>('standard');
  const [previewFileUrl, setPreviewFileUrl] = useState<string>('');

  const categories = [
    { id: 'all', label: `All (${images.length})` },
    { id: 'campus', label: 'Campus & Infrastructure' },
    { id: 'labs', label: 'Laboratories & STEM' },
    { id: 'cultural', label: 'Cultural & Events' },
    { id: 'sports', label: 'Sports & Wellness' },
    { id: 'foundational', label: 'Foundational Years' },
    { id: 'leadership', label: 'Leadership & Houses' }
  ];

  const categoryLabels: Record<GalleryImageItem['category'], string> = {
    campus: 'Campus & Infrastructure',
    labs: 'Laboratories & STEM',
    cultural: 'Cultural & Annual Events',
    sports: 'Sports, Yoga & Wellness',
    foundational: 'Foundational & Early Years',
    leadership: 'Student Leadership & Houses'
  };

  const filteredImages = useMemo(() => {
    return images.filter((img) => {
      const matchCat = filterCategory === 'all' || img.category === filterCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchSearch =
        !q ||
        img.title.toLowerCase().includes(q) ||
        img.description.toLowerCase().includes(q) ||
        img.categoryLabel.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [images, filterCategory, searchQuery]);

  const openAddModal = () => {
    setFormTitle('');
    setFormCategory('campus');
    setFormImageUrl('');
    setFormDescription('');
    setFormAspect('standard');
    setPreviewFileUrl('');
    setEditingImage(null);
    setIsAddModalOpen(true);
  };

  const openEditModal = (img: GalleryImageItem) => {
    setEditingImage(img);
    setFormTitle(img.title);
    setFormCategory(img.category);
    setFormImageUrl(img.imageUrl);
    setFormDescription(img.description);
    setFormAspect(img.aspect);
    setPreviewFileUrl(img.imageUrl);
    setIsAddModalOpen(true);
  };

  // Handle local file upload with base64 data URL
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image file (JPG, PNG, WebP).');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setFormImageUrl(reader.result);
        setPreviewFileUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formImageUrl.trim()) {
      alert('Please upload an image file or provide an image URL.');
      return;
    }

    if (editingImage) {
      store.updateGalleryImage(editingImage.id, {
        title: formTitle.trim(),
        category: formCategory,
        categoryLabel: categoryLabels[formCategory],
        imageUrl: formImageUrl.trim(),
        description: formDescription.trim(),
        aspect: formAspect
      });
    } else {
      store.addGalleryImage({
        title: formTitle.trim(),
        category: formCategory,
        categoryLabel: categoryLabels[formCategory],
        imageUrl: formImageUrl.trim(),
        description: formDescription.trim(),
        aspect: formAspect,
        date: new Date().getFullYear().toString(),
        featured: true
      });
    }

    setIsAddModalOpen(false);
  };

  const handleDelete = () => {
    if (!deletingImage) return;
    store.deleteGalleryImage(deletingImage.id);
    setDeletingImage(null);
  };

  return (
    <div className="space-y-6">
      {/* Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search gallery photos by title or keyword..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:bg-white focus:outline-none focus:border-blue-900 transition-colors"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        </div>

        {/* Upload Button */}
        <button
          onClick={openAddModal}
          className="px-5 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-xs flex items-center gap-2 justify-center"
        >
          <Plus className="w-4 h-4" />
          <span>Upload / Add New Photo</span>
        </button>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setFilterCategory(cat.id)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
              filterCategory === cat.id
                ? 'bg-blue-900 text-white border-blue-900 shadow-xs'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Help Banner on Placement Pattern */}
      <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200/80 text-xs text-blue-950 flex items-start gap-3">
        <Sparkles className="w-4 h-4 text-blue-700 flex-shrink-0 mt-0.5" />
        <div>
          <span className="font-bold">Ordering & Display Pattern:</span> Use the <span className="font-semibold text-blue-900">Move Up (↑) / Down (↓)</span> buttons to position photos. Change the <span className="font-semibold text-blue-900">Placement Pattern</span> (Standard, Wide 2-Span, Tall 2-Span) to create a visually striking editorial gallery on the public website.
        </div>
      </div>

      {/* Images List Table / Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredImages.map((img, index) => (
          <div
            key={img.id}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
          >
            <div>
              {/* Image Preview Stage */}
              <div className="relative h-48 bg-slate-900 overflow-hidden">
                <img
                  src={img.imageUrl}
                  alt={img.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/assets/images/smart-classroom.jpg';
                  }}
                />

                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-blue-950/80 text-white text-[10px] font-bold uppercase tracking-wider backdrop-blur-xs">
                    {img.categoryLabel}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-amber-500 text-blue-950 text-[10px] font-bold uppercase tracking-wider">
                    {img.aspect}
                  </span>
                </div>

                <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/60 text-white text-[10px] font-mono">
                  #{index + 1}
                </div>
              </div>

              {/* Info Body */}
              <div className="p-4">
                <h4 className="font-display font-bold text-sm text-blue-950 line-clamp-1 mb-1">
                  {img.title}
                </h4>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                  {img.description}
                </p>
              </div>
            </div>

            {/* Bottom Actions Bar */}
            <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
              {/* Move Order */}
              <div className="flex items-center gap-1">
                <button
                  onClick={() => store.moveGalleryImage(index, 'up')}
                  disabled={index === 0}
                  className="p-1.5 rounded-lg bg-white hover:bg-slate-200 text-slate-700 disabled:opacity-30 border border-slate-200 transition-colors"
                  title="Move Photo Earlier in Public Gallery"
                  aria-label="Move Up"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => store.moveGalleryImage(index, 'down')}
                  disabled={index === images.length - 1}
                  className="p-1.5 rounded-lg bg-white hover:bg-slate-200 text-slate-700 disabled:opacity-30 border border-slate-200 transition-colors"
                  title="Move Photo Later in Public Gallery"
                  aria-label="Move Down"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <span className="text-[11px] text-slate-400 font-mono pl-1">Seq {index + 1}</span>
              </div>

              {/* Edit & Delete */}
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => openEditModal(img)}
                  className="p-1.5 rounded-lg bg-white hover:bg-blue-50 text-blue-900 border border-slate-200 transition-colors"
                  title="Edit Photo Details"
                  aria-label="Edit Photo"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setDeletingImage(img)}
                  className="p-1.5 rounded-lg bg-white hover:bg-red-50 text-red-600 border border-slate-200 transition-colors"
                  title="Delete Photo"
                  aria-label="Delete Photo"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Image Modal */}
      {isAddModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setIsAddModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-xl w-full border border-slate-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h3 className="font-display font-bold text-lg text-blue-950">
                  {editingImage ? 'Edit Gallery Photo' : 'Upload / Add Photo to Gallery'}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Configure photo presentation for the public website
                </p>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4 overflow-y-auto flex-1">
              {/* File Upload or URL */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Photo Source (Upload from Computer or URL) *
                </label>
                <div className="space-y-2">
                  <label className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-slate-300 hover:border-blue-700 rounded-2xl cursor-pointer bg-slate-50 hover:bg-blue-50/50 transition-colors">
                    <Upload className="w-6 h-6 text-slate-400 mb-1" />
                    <span className="text-xs font-bold text-blue-950">
                      Click to choose image file
                    </span>
                    <span className="text-[10px] text-slate-500 mt-0.5">
                      Supports JPG, PNG, WebP (Instant browser preview)
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>

                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">Or Image URL:</span>
                    <input
                      type="text"
                      value={formImageUrl.startsWith('data:') ? '' : formImageUrl}
                      onChange={(e) => {
                        setFormImageUrl(e.target.value);
                        setPreviewFileUrl(e.target.value);
                      }}
                      placeholder="/assets/images/... or https://..."
                      className="flex-1 px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-blue-900"
                    />
                  </div>
                </div>

                {/* Preview Box */}
                {previewFileUrl && (
                  <div className="mt-3 relative h-36 rounded-xl overflow-hidden bg-slate-900 border border-slate-200">
                    <img
                      src={previewFileUrl}
                      alt="Preview"
                      className="w-full h-full object-contain"
                    />
                    <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/60 text-white text-[10px]">
                      Selected Image Preview
                    </span>
                  </div>
                )}
              </div>

              {/* Title */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Photo Title / Headline *
                </label>
                <input
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  required
                  placeholder="e.g. Senior Secondary Chemistry Practicals"
                  className="w-full px-4 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-blue-900"
                />
              </div>

              {/* Category & Placement Pattern */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Category Wing *
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as GalleryImageItem['category'])}
                    className="w-full px-3 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-blue-900"
                  >
                    <option value="campus">Campus & Infrastructure</option>
                    <option value="labs">Laboratories & STEM</option>
                    <option value="cultural">Cultural & Annual Events</option>
                    <option value="sports">Sports, Yoga & Wellness</option>
                    <option value="foundational">Foundational & Early Years</option>
                    <option value="leadership">Student Leadership & Houses</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Placement Pattern *
                  </label>
                  <select
                    value={formAspect}
                    onChange={(e) => setFormAspect(e.target.value as GalleryImageItem['aspect'])}
                    className="w-full px-3 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-blue-900"
                  >
                    <option value="standard">Standard Card (1 Col)</option>
                    <option value="wide">Wide Featured (2 Col Span)</option>
                    <option value="tall">Tall Portrait (2 Row Span)</option>
                  </select>
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Detailed Description / Caption *
                </label>
                <textarea
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  required
                  rows={3}
                  placeholder="Describe the activity, learning objective, or students in this photo..."
                  className="w-full px-4 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-blue-900"
                />
              </div>

              {/* Actions */}
              <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 text-xs font-bold text-white bg-blue-900 hover:bg-blue-800 rounded-xl uppercase tracking-wider shadow-xs transition-colors"
                >
                  {editingImage ? 'Save Changes' : 'Add to Public Gallery'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingImage && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setDeletingImage(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full border border-slate-200 p-6 shadow-2xl text-center space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>

            <div>
              <h3 className="font-display font-bold text-lg text-slate-900">
                Remove Gallery Photo?
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Are you sure you want to remove <strong>"{deletingImage.title}"</strong> from the public school gallery?
              </p>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => setDeletingImage(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-5 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors uppercase tracking-wider"
              >
                Confirm Removal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

