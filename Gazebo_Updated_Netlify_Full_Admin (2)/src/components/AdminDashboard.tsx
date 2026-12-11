import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Edit3,
  Eye,
  EyeOff,
  FolderOpen,
  Globe,
  Image as ImageIcon,
  KeyRound,
  Link2,
  Lock,
  LogOut,
  Plus,
  Search,
  Trash2,
  Upload,
  UtensilsCrossed,
  X
} from 'lucide-react';
import { Language, MenuData, MenuItem } from '../types';
import { fileToUploadBase64, getSafeMediaUrl } from '../utils/media';

interface AdminDashboardProps {
  lang: Language;
  menuData: MenuData | null;
  token: string | null;
  onTokenChange: (token: string | null) => void;
  onMenuUpdated: (menu: MenuData) => void;
  onClose: () => void;
  onToggleLang: () => void;
}

interface MediaLibraryEntry {
  url: string;
  label: string;
  group: 'menu' | 'lounge' | 'uploads';
}

interface ItemDraft {
  id?: string;
  categoryId: string;
  nameAr: string;
  nameEn: string;
  price: string;
  descriptionAr: string;
  descriptionEn: string;
  image: string;
  isTobacco: boolean;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  lang,
  menuData,
  token,
  onTokenChange,
  onMenuUpdated,
  onClose,
  onToggleLang
}) => {
  const isAr = lang === 'ar';

  // Auth / Setup state
  const [statusLoading, setStatusLoading] = useState(true);
  const [needsSetup, setNeedsSetup] = useState(false);
  const [envManaged, setEnvManaged] = useState(false);

  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [authError, setAuthError] = useState('');

  // Dashboard state
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [inlinePrices, setInlinePrices] = useState<Record<string, string>>({});
  const [savingPriceId, setSavingPriceId] = useState<string | null>(null);
  const [savedToast, setSavedToast] = useState('');
  const [actionError, setActionError] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Item Modal state
  const [editorOpen, setEditorOpen] = useState(false);
  const [draft, setDraft] = useState<ItemDraft | null>(null);
  const [imageTab, setImageTab] = useState<'upload' | 'library' | 'url'>('upload');
  const [uploadingImage, setUploadingImage] = useState(false);
  const [savingItem, setSavingItem] = useState(false);
  const [editorError, setEditorError] = useState('');
  const [mediaLibrary, setMediaLibrary] = useState<MediaLibraryEntry[]>([]);
  const [libraryLoading, setLibraryLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Change Password Modal state
  const [pwModalOpen, setPwModalOpen] = useState(false);
  const [currentPw, setCurrentPw] = useState('');
  const [nextPw, setNextPw] = useState('');
  const [nextPwConfirm, setNextPwConfirm] = useState('');
  const [pwError, setPwError] = useState('');
  const [pwSaving, setPwSaving] = useState(false);

  const showToastMessage = (msg: string) => {
    setSavedToast(msg);
    window.setTimeout(() => {
      setSavedToast((prev) => (prev === msg ? '' : prev));
    }, 3000);
  };

  // Check server auth status + verify active token if present
  useEffect(() => {
    let active = true;
    async function checkAuthStatus() {
      try {
        const res = await fetch('/api/admin/status');
        if (res.ok && active) {
          const data = (await res.json()) as { needsSetup: boolean; envManaged: boolean };
          setNeedsSetup(Boolean(data.needsSetup));
          setEnvManaged(Boolean(data.envManaged));
        }

        if (token && active) {
          const sessionRes = await fetch('/api/admin/session', {
            headers: { Authorization: `Bearer ${token}` }
          });
          if (!sessionRes.ok && active) {
            onTokenChange(null);
          }
        }
      } catch {
        // Keep current status cleanly
      } finally {
        if (active) setStatusLoading(false);
      }
    }
    checkAuthStatus();
    return () => {
      active = false;
    };
  }, [token, onTokenChange]);

  // Sync inline price map when menuData updates
  useEffect(() => {
    if (!menuData) return;
    const map: Record<string, string> = {};
    for (const item of menuData.items) {
      map[item.id] = String(item.price);
    }
    setInlinePrices(map);
  }, [menuData]);

  // Load curated image library once authenticated
  const loadMediaLibrary = async (authToken: string) => {
    setLibraryLoading(true);
    try {
      const res = await fetch('/api/admin/media-library', {
        headers: { Authorization: `Bearer ${authToken}` }
      });
      if (res.ok) {
        const data = (await res.json()) as { images: MediaLibraryEntry[] };
        setMediaLibrary(data.images || []);
      }
    } catch {
      // Optional library list
    } finally {
      setLibraryLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      loadMediaLibrary(token);
    }
  }, [token]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');

    if (needsSetup) {
      if (passwordInput.length < 6) {
        setAuthError(
          isAr
            ? 'كلمة السر يجب أن لا تقل عن 6 أحرف أو أرقام.'
            : 'Password must be at least 6 characters.'
        );
        return;
      }
      if (passwordInput !== confirmPasswordInput) {
        setAuthError(
          isAr ? 'كلمتا السر غير متطابقتين.' : 'Passwords do not match.'
        );
        return;
      }
    } else if (!passwordInput) {
      setAuthError(isAr ? 'يرجى إدخال كلمة السر.' : 'Please enter the admin password.');
      return;
    }

    setAuthSubmitting(true);
    try {
      const endpoint = needsSetup ? '/api/admin/setup' : '/api/admin/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput })
      });
      const data = (await res.json()) as {
        token?: string;
        error?: string;
        envManaged?: boolean;
        needsSetup?: boolean;
      };

      if (!res.ok || !data.token) {
        if (data.needsSetup) setNeedsSetup(true);
        setAuthError(
          data.error ||
            (isAr ? 'تعذر تسجيل الدخول. يرجى التحقق من كلمة السر.' : 'Login failed.')
        );
        return;
      }

      setNeedsSetup(false);
      setEnvManaged(Boolean(data.envManaged));
      setPasswordInput('');
      setConfirmPasswordInput('');
      onTokenChange(data.token);
    } catch {
      setAuthError(isAr ? 'تعذر الاتصال بالخادم.' : 'Unable to reach server.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const filteredItems = useMemo(() => {
    if (!menuData) return [];
    const q = searchQuery.trim().toLowerCase();
    return menuData.items.filter((item) => {
      if (categoryFilter !== 'all' && item.categoryId !== categoryFilter) return false;
      if (!q) return true;
      return (
        item.nameAr.toLowerCase().includes(q) ||
        item.nameEn.toLowerCase().includes(q) ||
        (item.descriptionAr || '').toLowerCase().includes(q)
      );
    });
  }, [menuData, categoryFilter, searchQuery]);

  const priceBounds = useMemo(() => {
    if (!menuData || menuData.items.length === 0) return { min: 0, max: 0 };
    const prices = menuData.items.map((i) => i.price);
    return { min: Math.min(...prices), max: Math.max(...prices) };
  }, [menuData]);

  const handleQuickSavePrice = async (item: MenuItem) => {
    if (!token) return;
    setActionError('');
    const rawVal = inlinePrices[item.id] ?? String(item.price);
    const parsedPrice = Number(rawVal);

    if (!Number.isFinite(parsedPrice) || parsedPrice < 0 || parsedPrice > 50000) {
      setActionError(
        isAr ? 'يرجى إدخال سعر صحيح.' : 'Please enter a valid non-negative price.'
      );
      return;
    }

    setSavingPriceId(item.id);
    try {
      const res = await fetch(`/api/admin/menu/items/${encodeURIComponent(item.id)}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ price: parsedPrice })
      });

      const data = (await res.json()) as { menu?: MenuData; error?: string };
      if (res.status === 401) {
        onTokenChange(null);
        return;
      }
      if (!res.ok || !data.menu) {
        setActionError(data.error || (isAr ? 'تعذر حفظ السعر.' : 'Failed to update price.'));
        return;
      }
      onMenuUpdated(data.menu);
      showToastMessage(
        isAr
          ? `تم تحديث سعر «${item.nameAr}» إلى ${parsedPrice} ر.س`
          : `Updated "${item.nameEn}" price to ${parsedPrice} SAR`
      );
    } catch {
      setActionError(isAr ? 'تعذر الاتصال بالخادم.' : 'Network error.');
    } finally {
      setSavingPriceId(null);
    }
  };

  const openAddItemModal = () => {
    const defaultCategory =
      categoryFilter !== 'all'
        ? categoryFilter
        : menuData?.categories[0]?.id || 'hot-drinks';
    setDraft({
      categoryId: defaultCategory,
      nameAr: '',
      nameEn: '',
      price: '25',
      descriptionAr: '',
      descriptionEn: '',
      image: '',
      isTobacco: defaultCategory === 'services'
    });
    setImageTab('upload');
    setEditorError('');
    setEditorOpen(true);
  };

  const openEditItemModal = (item: MenuItem) => {
    setDraft({
      id: item.id,
      categoryId: item.categoryId,
      nameAr: item.nameAr,
      nameEn: item.nameEn,
      price: String(item.price),
      descriptionAr: item.descriptionAr || '',
      descriptionEn: item.descriptionEn || '',
      image: item.image || '',
      isTobacco: Boolean(item.isTobacco)
    });
    setImageTab('upload');
    setEditorError('');
    setEditorOpen(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !token || !draft) return;
    setEditorError('');
    setUploadingImage(true);

    try {
      const dataBase64 = await fileToUploadBase64(file);
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ dataBase64 })
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (res.status === 401) {
        onTokenChange(null);
        return;
      }
      if (!res.ok || !data.url) {
        setEditorError(data.error || (isAr ? 'تعذر رفع الصورة.' : 'Image upload failed.'));
        return;
      }
      setDraft((prev) => (prev ? { ...prev, image: data.url! } : prev));
      loadMediaLibrary(token);
    } catch (err) {
      setEditorError(
        err instanceof Error ? err.message : isAr ? 'تعذر رفع الصورة.' : 'Image upload failed.'
      );
    } finally {
      setUploadingImage(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSaveItemDraft = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft || !token) return;
    setEditorError('');

    const nameAr = draft.nameAr.trim();
    const priceNum = Number(draft.price);

    if (!nameAr) {
      setEditorError(isAr ? 'يرجى إدخال اسم الصنف بالعربية.' : 'Arabic name is required.');
      return;
    }
    if (!Number.isFinite(priceNum) || priceNum < 0 || priceNum > 50000) {
      setEditorError(isAr ? 'يرجى إدخال سعر صحيح.' : 'Please enter a valid price.');
      return;
    }

    setSavingItem(true);
    try {
      const isEditing = Boolean(draft.id);
      const endpoint = isEditing
        ? `/api/admin/menu/items/${encodeURIComponent(draft.id!)}`
        : '/api/admin/menu/items';

      const res = await fetch(endpoint, {
        method: isEditing ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          categoryId: draft.categoryId,
          nameAr,
          nameEn: draft.nameEn.trim() || nameAr,
          price: priceNum,
          descriptionAr: draft.descriptionAr.trim(),
          descriptionEn: draft.descriptionEn.trim(),
          image: draft.image.trim(),
          isTobacco: draft.isTobacco
        })
      });

      const data = (await res.json()) as { menu?: MenuData; error?: string };
      if (res.status === 401) {
        onTokenChange(null);
        return;
      }
      if (!res.ok || !data.menu) {
        setEditorError(data.error || (isAr ? 'تعذر حفظ الصنف.' : 'Unable to save item.'));
        return;
      }

      onMenuUpdated(data.menu);
      setEditorOpen(false);
      setDraft(null);
      showToastMessage(
        isEditing
          ? isAr
            ? `تم تحديث الصنف «${nameAr}»`
            : `Updated "${draft.nameEn.trim() || nameAr}"`
          : isAr
            ? `تمت إضافة «${nameAr}» إلى القائمة`
            : `Added "${draft.nameEn.trim() || nameAr}" to menu`
      );
    } catch {
      setEditorError(isAr ? 'تعذر الاتصال بالخادم.' : 'Network error.');
    } finally {
      setSavingItem(false);
    }
  };

  const handleDeleteItem = async (item: MenuItem) => {
    if (!token) return;
    setActionError('');
    setDeletingId(item.id);
    try {
      const res = await fetch(`/api/admin/menu/items/${encodeURIComponent(item.id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = (await res.json()) as { menu?: MenuData; error?: string };
      if (res.status === 401) {
        onTokenChange(null);
        return;
      }
      if (!res.ok || !data.menu) {
        setActionError(data.error || (isAr ? 'تعذر حذف الصنف.' : 'Delete failed.'));
        return;
      }
      onMenuUpdated(data.menu);
      setConfirmDeleteId(null);
      showToastMessage(
        isAr ? `تم حذف «${item.nameAr}»` : `Removed "${item.nameEn}"`
      );
    } catch {
      setActionError(isAr ? 'تعذر الاتصال بالخادم.' : 'Network error.');
    } finally {
      setDeletingId(null);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setPwError('');

    if (nextPw.length < 6) {
      setPwError(
        isAr ? 'كلمة السر الجديدة يجب أن لا تقل عن 6 أحرف.' : 'Minimum 6 characters required.'
      );
      return;
    }
    if (nextPw !== nextPwConfirm) {
      setPwError(isAr ? 'كلمتا السر الجديدتان غير متطابقتين.' : 'New passwords do not match.');
      return;
    }

    setPwSaving(true);
    try {
      const res = await fetch('/api/admin/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          currentPassword: currentPw,
          newPassword: nextPw
        })
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setPwError(data.error || (isAr ? 'تعذر تغيير كلمة السر.' : 'Unable to update password.'));
        return;
      }
      onTokenChange(data.token);
      setPwModalOpen(false);
      setCurrentPw('');
      setNextPw('');
      setNextPwConfirm('');
      showToastMessage(isAr ? 'تم تحديث كلمة سر المدير بنجاح.' : 'Admin password updated.');
    } catch {
      setPwError(isAr ? 'تعذر الاتصال بالخادم.' : 'Network error.');
    } finally {
      setPwSaving(false);
    }
  };

  const BackIcon = isAr ? ArrowRight : ArrowLeft;

  // Unauthenticated View (Login or First-Run Setup)
  if (!token) {
    return (
      <div className="min-h-screen bg-[#111714] text-[#F8F5EE] flex flex-col">
        {/* Clean Top Bar */}
        <header className="border-b border-[#C9A66B]/20 bg-[#102C25]/70">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
            <span className="font-editorial-en text-xl font-semibold tracking-[0.14em] text-[#C9A66B] whitespace-nowrap shrink-0">
              GAZEBO
            </span>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onToggleLang}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg border border-[#C9A66B]/35 text-xs font-medium text-[#F8F5EE] hover:border-[#C9A66B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isAr ? 'EN' : 'عربي'}</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-[#F8F5EE] text-[#102C25] text-xs sm:text-sm font-medium hover:bg-[#E8DFD0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BackIcon className="w-4 h-4" aria-hidden="true" />
                <span>{isAr ? 'العودة للموقع' : 'Back to Site'}</span>
              </button>
            </div>
          </div>
        </header>

        {/* Centered Login / First-Run Claim Card */}
        <main className="flex-1 flex items-center justify-center p-4 sm:p-6">
          <div className="w-full max-w-md rounded-2xl bg-[#102C25]/55 border border-[#C9A66B]/25 p-6 sm:p-8 space-y-6">
            <div className="space-y-2 text-center">
              <div className="w-12 h-12 rounded-xl bg-[#C9A66B]/15 border border-[#C9A66B]/40 text-[#C9A66B] flex items-center justify-center mx-auto">
                <Lock className="w-5 h-5" aria-hidden="true" />
              </div>
              <h1 className="text-xl sm:text-2xl font-semibold text-[#F8F5EE]">
                {statusLoading
                  ? isAr
                    ? 'جاري التحقق...'
                    : 'Checking Access...'
                  : needsSetup
                    ? isAr
                      ? 'إعداد كلمة سر المدير'
                      : 'Set Manager Password'
                    : isAr
                      ? 'لوحة تحكم المدير'
                      : 'Manager Dashboard'}
              </h1>
              <p className="text-xs sm:text-sm text-[#E8DFD0]/75 leading-relaxed">
                {needsSetup
                  ? isAr
                    ? 'لإدارة الأسعار والأصناف والصور، أنشئ كلمة سر خاصة بالمدير للاستخدام في المرات القادمة.'
                    : 'Create your manager password to secure menu edits, prices, and photography.'
                  : isAr
                    ? 'أدخل كلمة سر المدير للتحكم في أسعار المنيو وإضافة الأصناف وتغيير الصور.'
                    : 'Enter the manager password to update SAR prices, add dishes, and manage photos.'}
              </p>
            </div>

            {!statusLoading && (
              <form onSubmit={handleAuthSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="admin-password"
                    className="block text-xs font-medium text-[#E8DFD0]"
                  >
                    {needsSetup
                      ? isAr
                        ? 'كلمة السر الجديدة (6 أحرف على الأقل)'
                        : 'New Password (min 6 characters)'
                      : isAr
                        ? 'كلمة السر'
                        : 'Password'}
                  </label>
                  <div className="relative">
                    <input
                      id="admin-password"
                      type={showPassword ? 'text' : 'password'}
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      autoComplete={needsSetup ? 'new-password' : 'current-password'}
                      placeholder="••••••••"
                      className="w-full min-h-[46px] rounded-lg bg-[#111714] border border-[#C9A66B]/35 px-3.5 pe-11 text-sm text-[#F8F5EE] placeholder:text-[#E8DFD0]/35 focus:outline-none focus:border-[#C9A66B]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute inset-y-0 end-0 px-3 text-[#E8DFD0]/65 hover:text-[#C9A66B] cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {needsSetup && (
                  <div className="space-y-1.5">
                    <label
                      htmlFor="admin-password-confirm"
                      className="block text-xs font-medium text-[#E8DFD0]"
                    >
                      {isAr ? 'تأكيد كلمة السر' : 'Confirm Password'}
                    </label>
                    <input
                      id="admin-password-confirm"
                      type={showPassword ? 'text' : 'password'}
                      value={confirmPasswordInput}
                      onChange={(e) => setConfirmPasswordInput(e.target.value)}
                      autoComplete="new-password"
                      placeholder="••••••••"
                      className="w-full min-h-[46px] rounded-lg bg-[#111714] border border-[#C9A66B]/35 px-3.5 text-sm text-[#F8F5EE] placeholder:text-[#E8DFD0]/35 focus:outline-none focus:border-[#C9A66B]"
                    />
                  </div>
                )}

                {authError && (
                  <div
                    role="alert"
                    className="rounded-lg bg-red-950/70 border border-red-400/40 px-3.5 py-2.5 text-xs text-red-100"
                  >
                    {authError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={authSubmitting}
                  className="w-full min-h-[46px] rounded-lg bg-[#C9A66B] text-[#111714] font-semibold text-sm hover:bg-[#d6b67d] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {authSubmitting
                    ? isAr
                      ? 'جاري المتابعة...'
                      : 'Signing in...'
                    : needsSetup
                      ? isAr
                        ? 'حفظ كلمة السر والدخول'
                        : 'Save Password & Continue'
                      : isAr
                        ? 'دخول لوحة التحكم'
                        : 'Sign In to Dashboard'}
                </button>
              </form>
            )}
          </div>
        </main>
      </div>
    );
  }

  // Authenticated Dashboard Workspace
  return (
    <div className="min-h-screen bg-[#F8F5EE] text-[#111714] flex flex-col">
      {/* Top Workspace Header (3-zone layout) */}
      <header className="sticky top-0 z-40 bg-[#102C25] text-[#F8F5EE] border-b border-[#C9A66B]/30">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-editorial-en text-xl font-semibold tracking-[0.14em] text-[#C9A66B] whitespace-nowrap shrink-0">
              GAZEBO
            </span>
            <span className="text-[#C9A66B]/50 hidden sm:inline" aria-hidden="true">
              /
            </span>
            <span className="text-xs sm:text-sm font-medium text-[#F8F5EE]/90 truncate hidden sm:inline">
              {isAr ? 'لوحة تحكم إدارة المنيو' : 'Menu Admin Dashboard'}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {!envManaged && (
              <button
                type="button"
                onClick={() => {
                  setPwError('');
                  setCurrentPw('');
                  setNextPw('');
                  setNextPwConfirm('');
                  setPwModalOpen(true);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg border border-[#C9A66B]/35 text-xs font-medium text-[#E8DFD0] hover:border-[#C9A66B] hover:text-[#F8F5EE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <KeyRound className="w-3.5 h-3.5 text-[#C9A66B]" aria-hidden="true" />
                <span className="hidden md:inline">
                  {isAr ? 'كلمة السر' : 'Password'}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg border border-[#C9A66B]/35 text-xs font-medium text-[#F8F5EE] hover:border-[#C9A66B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isAr ? 'EN' : 'عربي'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg bg-[#F8F5EE] text-[#102C25] text-xs font-semibold hover:bg-[#E8DFD0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BackIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isAr ? 'عرض الموقع' : 'View Site'}</span>
            </button>

            <button
              type="button"
              onClick={() => onTokenChange(null)}
              aria-label={isAr ? 'تسجيل الخروج' : 'Sign Out'}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg border border-red-400/40 text-xs font-medium text-red-200 hover:bg-red-950/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{isAr ? 'خروج' : 'Logout'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Page Heading + Add CTA */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-semibold text-[#102C25]">
              {isAr ? 'إدارة الأصناف والأسعار والصور' : 'Menu Items, Prices & Photos'}
            </h1>
            <p className="text-xs sm:text-sm text-[#111714]/70">
              {isAr
                ? 'عدّل الأسعار مباشرة أو أضف أصنافاً جديدة وحدّث صورها لتظهر فوراً لضيوف المقهى.'
                : 'Edit SAR prices inline, add new items, and upload or switch photography live.'}
            </p>
          </div>

          <button
            type="button"
            onClick={openAddItemModal}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#102C25] text-[#F8F5EE] text-sm font-semibold border border-[#C9A66B]/40 hover:bg-[#102C25]/90 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
          >
            <Plus className="w-4 h-4 text-[#C9A66B]" aria-hidden="true" />
            <span>{isAr ? 'إضافة صنف جديد' : 'Add New Item'}</span>
          </button>
        </div>

        {/* Summary Metrics Row (Clean Tabular Numerals, Single Elevation) */}
        {menuData && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl bg-white border border-[#102C25]/12 px-5 py-4 flex items-center justify-between">
              <span className="text-xs font-medium text-[#111714]/70">
                {isAr ? 'إجمالي الأصناف' : 'Total Menu Items'}
              </span>
              <span className="text-2xl font-semibold text-[#102C25] tabular-nums">
                {menuData.items.length}
              </span>
            </div>
            <div className="rounded-xl bg-white border border-[#102C25]/12 px-5 py-4 flex items-center justify-between">
              <span className="text-xs font-medium text-[#111714]/70">
                {isAr ? 'الأقسام المتاحة' : 'Categories'}
              </span>
              <span className="text-2xl font-semibold text-[#102C25] tabular-nums">
                {menuData.categories.length}
              </span>
            </div>
            <div className="rounded-xl bg-white border border-[#102C25]/12 px-5 py-4 flex items-center justify-between">
              <span className="text-xs font-medium text-[#111714]/70">
                {isAr ? 'نطاق الأسعار' : 'Price Range'}
              </span>
              <span className="text-lg font-semibold text-[#102C25] tabular-nums">
                {priceBounds.min} – {priceBounds.max}{' '}
                <span className="text-xs font-medium text-[#C9A66B]">
                  {isAr ? 'ر.س' : 'SAR'}
                </span>
              </span>
            </div>
          </div>
        )}

        {/* Toast & Error Alerts */}
        {savedToast && (
          <div
            role="status"
            className="rounded-xl bg-[#102C25] text-[#F8F5EE] border border-[#C9A66B] px-4 py-3 text-xs sm:text-sm flex items-center justify-between gap-3"
          >
            <span className="flex items-center gap-2">
              <Check className="w-4 h-4 text-[#C9A66B] shrink-0" aria-hidden="true" />
              <span>{savedToast}</span>
            </span>
            <button
              type="button"
              onClick={() => setSavedToast('')}
              className="text-[#E8DFD0]/70 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {actionError && (
          <div
            role="alert"
            className="rounded-xl bg-red-50 text-red-900 border border-red-200 px-4 py-3 text-xs sm:text-sm flex items-center justify-between gap-3"
          >
            <span>{actionError}</span>
            <button
              type="button"
              onClick={() => setActionError('')}
              className="text-red-700 hover:text-red-950 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Filter & Search Toolbar */}
        <div className="rounded-xl bg-white border border-[#102C25]/12 p-4 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search
                className={`w-4 h-4 text-[#102C25]/45 absolute top-1/2 -translate-y-1/2 ${
                  isAr ? 'right-3.5' : 'left-3.5'
                }`}
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isAr ? 'ابحث باسم الصنف أو الوصف...' : 'Search dishes or drinks...'
                }
                className={`w-full min-h-[42px] rounded-lg border border-[#102C25]/20 bg-[#F8F5EE]/50 text-sm focus:outline-none focus:border-[#102C25] ${
                  isAr ? 'pr-10 pl-8' : 'pl-10 pr-8'
                }`}
              />
            </div>

            <div className="text-xs font-medium text-[#102C25]/70 tabular-nums">
              {filteredItems.length} {isAr ? 'صنف معروض' : 'items shown'}
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setCategoryFilter('all')}
              className={`px-3.5 py-2 min-h-[38px] rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                categoryFilter === 'all'
                  ? 'bg-[#102C25] text-[#F8F5EE]'
                  : 'bg-[#E8DFD0]/55 text-[#111714] hover:bg-[#E8DFD0]'
              }`}
            >
              {isAr ? 'جميع التصنيفات' : 'All Categories'}
            </button>

            {menuData?.categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoryFilter(cat.id)}
                className={`px-3.5 py-2 min-h-[38px] rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  categoryFilter === cat.id
                    ? 'bg-[#102C25] text-[#F8F5EE]'
                    : 'bg-[#E8DFD0]/55 text-[#111714] hover:bg-[#E8DFD0]'
                }`}
              >
                {isAr ? cat.nameAr : cat.nameEn}
              </button>
            ))}
          </div>
        </div>

        {/* Items Management Table / List */}
        {!menuData ? (
          <div className="rounded-xl bg-white border border-[#102C25]/12 p-12 text-center text-sm text-[#102C25]/70">
            {isAr ? 'جاري تحميل قائمة الأصناف...' : 'Loading menu items...'}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="rounded-xl bg-white border border-[#102C25]/12 p-12 text-center space-y-3">
            <p className="text-sm text-[#111714]/70">
              {isAr ? 'لا توجد أصناف مطابقة للبحث الحالي.' : 'No items match your filter.'}
            </p>
            <button
              type="button"
              onClick={openAddItemModal}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#102C25] text-[#F8F5EE] text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-[#C9A66B]" />
              <span>{isAr ? 'إضافة صنف جديد' : 'Add New Item'}</span>
            </button>
          </div>
        ) : (
          <div className="rounded-xl bg-white border border-[#102C25]/12 divide-y divide-[#102C25]/10 overflow-hidden">
            {filteredItems.map((item) => {
              const cat = menuData.categories.find((c) => c.id === item.categoryId);
              const catLabel = cat ? (isAr ? cat.nameAr : cat.nameEn) : item.categoryId;
              const currentPriceInput = inlinePrices[item.id] ?? String(item.price);
              const priceChanged = currentPriceInput.trim() !== String(item.price);
              const safeSrc = getSafeMediaUrl(item.image);

              return (
                <div
                  key={item.id}
                  className="p-4 sm:px-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-[#F8F5EE]/50 transition-colors"
                >
                  {/* Thumbnail + Names + Category */}
                  <div className="flex items-center gap-4 min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => openEditItemModal(item)}
                      title={isAr ? 'تغيير الصورة وتعديل الصنف' : 'Edit item & photo'}
                      className="relative w-20 h-16 rounded-lg overflow-hidden bg-[#E8DFD0] border border-[#102C25]/12 shrink-0 group cursor-pointer"
                    >
                      {safeSrc ? (
                        <img
                          src={safeSrc}
                          alt={item.nameAr}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[#102C25]/45">
                          <UtensilsCrossed className="w-5 h-5" aria-hidden="true" />
                        </div>
                      )}
                      <span className="absolute inset-0 bg-black/45 text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <ImageIcon className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </button>

                    <div className="min-w-0 space-y-0.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#102C25]/65">
                        <span>{catLabel}</span>
                        {item.isTobacco && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{isAr ? 'تتوفر كل النكهات (+18)' : 'All flavors (18+)'}</span>
                          </>
                        )}
                      </div>
                      <h2 className="text-sm sm:text-base font-semibold text-[#102C25] truncate">
                        {item.nameAr}
                      </h2>
                      <p className="text-xs text-[#111714]/60 font-editorial-en truncate">
                        {item.nameEn}
                      </p>
                    </div>
                  </div>

                  {/* Quick Price Edit + Item Actions */}
                  <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
                    <div className="flex items-center gap-1.5">
                      <label htmlFor={`price-${item.id}`} className="sr-only">
                        {isAr ? `سعر ${item.nameAr}` : `${item.nameEn} price`}
                      </label>
                      <div className="relative flex items-center">
                        <input
                          id={`price-${item.id}`}
                          type="number"
                          min="0"
                          max="50000"
                          step="0.5"
                          value={currentPriceInput}
                          onChange={(e) =>
                            setInlinePrices((prev) => ({
                              ...prev,
                              [item.id]: e.target.value
                            }))
                          }
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && priceChanged) {
                              e.preventDefault();
                              handleQuickSavePrice(item);
                            }
                          }}
                          className="w-24 min-h-[40px] rounded-lg border border-[#102C25]/25 bg-white px-2.5 text-sm font-semibold text-[#102C25] tabular-nums focus:outline-none focus:border-[#102C25]"
                        />
                        <span className="text-xs text-[#102C25]/65 ms-1.5 whitespace-nowrap">
                          {isAr ? 'ر.س' : 'SAR'}
                        </span>
                      </div>

                      <button
                        type="button"
                        disabled={!priceChanged || savingPriceId === item.id}
                        onClick={() => handleQuickSavePrice(item)}
                        className={`px-3 py-2 min-h-[40px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          priceChanged
                            ? 'bg-[#C9A66B] text-[#111714] hover:bg-[#d6b67d]'
                            : 'bg-[#E8DFD0]/45 text-[#111714]/40 cursor-default'
                        }`}
                      >
                        {savingPriceId === item.id
                          ? '...'
                          : isAr
                            ? 'حفظ السعر'
                            : 'Save'}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => openEditItemModal(item)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg border border-[#102C25]/20 bg-white text-xs font-medium text-[#102C25] hover:border-[#102C25] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isAr ? 'تعديل / صورة' : 'Edit / Photo'}</span>
                    </button>

                    {confirmDeleteId === item.id ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={deletingId === item.id}
                          onClick={() => handleDeleteItem(item)}
                          className="px-3 py-2 min-h-[40px] rounded-lg bg-red-600 text-white text-xs font-semibold hover:bg-red-700 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {deletingId === item.id
                            ? '...'
                            : isAr
                              ? 'تأكيد الحذف'
                              : 'Confirm'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2.5 py-2 min-h-[40px] rounded-lg border border-[#102C25]/20 text-xs text-[#111714]/75 hover:text-[#102C25] cursor-pointer"
                        >
                          {isAr ? 'إلغاء' : 'Cancel'}
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(item.id)}
                        aria-label={isAr ? `حذف ${item.nameAr}` : `Delete ${item.nameEn}`}
                        className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 transition-colors shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Add / Edit Item & Photo Modal */}
      {editorOpen && draft && menuData && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={draft.id ? (isAr ? 'تعديل الصنف' : 'Edit Item') : (isAr ? 'إضافة صنف جديد' : 'Add New Item')}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        >
          <div className="w-full max-w-2xl rounded-2xl bg-[#F8F5EE] text-[#111714] border border-[#C9A66B]/40 overflow-hidden my-auto max-h-[92vh] flex flex-col">
            <div className="px-6 py-4 bg-[#102C25] text-[#F8F5EE] flex items-center justify-between gap-4 shrink-0">
              <h2 className="text-base sm:text-lg font-semibold">
                {draft.id
                  ? isAr
                    ? `تعديل الصنف: ${draft.nameAr}`
                    : `Edit Item: ${draft.nameEn}`
                  : isAr
                    ? 'إضافة صنف جديد إلى القائمة'
                    : 'Add New Menu Item'}
              </h2>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                aria-label={isAr ? 'إغلاق' : 'Close'}
                className="w-9 h-9 rounded-lg text-[#E8DFD0] hover:bg-white/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={handleSaveItemDraft}
              className="p-6 space-y-5 overflow-y-auto flex-1"
            >
              {/* Core Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-[#102C25]">
                    {isAr ? 'القسم / التصنيف' : 'Category'}
                  </label>
                  <select
                    value={draft.categoryId}
                    onChange={(e) =>
                      setDraft((prev) =>
                        prev ? { ...prev, categoryId: e.target.value } : prev
                      )
                    }
                    className="w-full min-h-[44px] rounded-lg border border-[#102C25]/25 bg-white px-3 text-sm text-[#111714] focus:outline-none focus:border-[#102C25]"
                  >
                    {menuData.categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {isAr ? `${cat.nameAr} (${cat.nameEn})` : `${cat.nameEn} (${cat.nameAr})`}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-[#102C25]">
                    {isAr ? 'السعر (ر.س)' : 'Price (SAR)'}
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="50000"
                    step="0.5"
                    required
                    value={draft.price}
                    onChange={(e) =>
                      setDraft((prev) => (prev ? { ...prev, price: e.target.value } : prev))
                    }
                    className="w-full min-h-[44px] rounded-lg border border-[#102C25]/25 bg-white px-3.5 text-sm font-semibold tabular-nums focus:outline-none focus:border-[#102C25]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-[#102C25]">
                    {isAr ? 'الاسم بالعربية *' : 'Arabic Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={120}
                    value={draft.nameAr}
                    onChange={(e) =>
                      setDraft((prev) => (prev ? { ...prev, nameAr: e.target.value } : prev))
                    }
                    placeholder={isAr ? 'مثال: سبانش لاتيه' : 'e.g. سبانش لاتيه'}
                    className="w-full min-h-[44px] rounded-lg border border-[#102C25]/25 bg-white px-3.5 text-sm focus:outline-none focus:border-[#102C25]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-[#102C25]">
                    {isAr ? 'الاسم بالإنجليزية (اختياري)' : 'English Name'}
                  </label>
                  <input
                    type="text"
                    maxLength={120}
                    value={draft.nameEn}
                    onChange={(e) =>
                      setDraft((prev) => (prev ? { ...prev, nameEn: e.target.value } : prev))
                    }
                    placeholder="Spanish Latte"
                    className="w-full min-h-[44px] rounded-lg border border-[#102C25]/25 bg-white px-3.5 text-sm focus:outline-none focus:border-[#102C25]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-[#102C25]">
                    {isAr ? 'الوصف بالعربية (اختياري)' : 'Arabic Description'}
                  </label>
                  <textarea
                    rows={2}
                    maxLength={300}
                    value={draft.descriptionAr}
                    onChange={(e) =>
                      setDraft((prev) =>
                        prev ? { ...prev, descriptionAr: e.target.value } : prev
                      )
                    }
                    className="w-full rounded-lg border border-[#102C25]/25 bg-white p-3 text-xs sm:text-sm focus:outline-none focus:border-[#102C25]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-[#102C25]">
                    {isAr ? 'الوصف بالإنجليزية (اختياري)' : 'English Description'}
                  </label>
                  <textarea
                    rows={2}
                    maxLength={300}
                    value={draft.descriptionEn}
                    onChange={(e) =>
                      setDraft((prev) =>
                        prev ? { ...prev, descriptionEn: e.target.value } : prev
                      )
                    }
                    className="w-full rounded-lg border border-[#102C25]/25 bg-white p-3 text-xs sm:text-sm focus:outline-none focus:border-[#102C25]"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2.5 text-xs sm:text-sm text-[#102C25] cursor-pointer">
                <input
                  type="checkbox"
                  checked={draft.isTobacco}
                  onChange={(e) =>
                    setDraft((prev) =>
                      prev ? { ...prev, isTobacco: e.target.checked } : prev
                    )
                  }
                  className="w-4 h-4 accent-[#102C25]"
                />
                <span>
                  {isAr
                    ? 'إظهار تنبيه الأرجيلة («تتوفر كل النكهات · +18»)'
                    : 'Show Shisha notice ("All flavors available · 18+")'}
                </span>
              </label>

              {/* Image Management Section */}
              <div className="pt-4 border-t border-[#102C25]/12 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#102C25]">
                    {isAr ? 'صورة الصنف' : 'Item Photo'}
                  </span>
                  {draft.image && (
                    <button
                      type="button"
                      onClick={() =>
                        setDraft((prev) => (prev ? { ...prev, image: '' } : prev))
                      }
                      className="text-xs text-red-700 hover:underline cursor-pointer"
                    >
                      {isAr ? 'إزالة الصورة الحالية' : 'Clear current photo'}
                    </button>
                  )}
                </div>

                {/* Preview + Tab Selector */}
                <div className="flex flex-col sm:flex-row gap-4 items-start">
                  <div className="w-full sm:w-40 h-28 rounded-xl overflow-hidden bg-[#E8DFD0] border border-[#102C25]/15 shrink-0 flex items-center justify-center">
                    {getSafeMediaUrl(draft.image) ? (
                      <img
                        src={getSafeMediaUrl(draft.image)}
                        alt={draft.nameAr || 'Preview'}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="text-center text-xs text-[#102C25]/55 px-2">
                        <ImageIcon className="w-5 h-5 mx-auto mb-1" />
                        <span>{isAr ? 'لا توجد صورة' : 'No photo'}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex-1 w-full space-y-3">
                    <div className="flex items-center gap-1.5 p-1 rounded-lg bg-[#E8DFD0]/65">
                      <button
                        type="button"
                        onClick={() => setImageTab('upload')}
                        className={`flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                          imageTab === 'upload'
                            ? 'bg-white text-[#102C25]'
                            : 'text-[#111714]/70 hover:text-[#102C25]'
                        }`}
                      >
                        <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{isAr ? 'رفع صورة' : 'Upload'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setImageTab('library')}
                        className={`flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                          imageTab === 'library'
                            ? 'bg-white text-[#102C25]'
                            : 'text-[#111714]/70 hover:text-[#102C25]'
                        }`}
                      >
                        <FolderOpen className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{isAr ? 'مكتبة الصور' : 'Gallery'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setImageTab('url')}
                        className={`flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                          imageTab === 'url'
                            ? 'bg-white text-[#102C25]'
                            : 'text-[#111714]/70 hover:text-[#102C25]'
                        }`}
                      >
                        <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{isAr ? 'رابط مباشر' : 'Image URL'}</span>
                      </button>
                    </div>

                    {imageTab === 'upload' && (
                      <div className="space-y-2">
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          onChange={handleImageUpload}
                          className="hidden"
                          id="admin-image-upload"
                        />
                        <label
                          htmlFor="admin-image-upload"
                          className="flex items-center justify-center gap-2 min-h-[44px] w-full rounded-lg border border-dashed border-[#102C25]/35 bg-white px-4 py-2.5 text-xs sm:text-sm font-medium text-[#102C25] hover:border-[#C9A66B] transition-colors cursor-pointer"
                        >
                          <Upload className="w-4 h-4 text-[#C9A66B]" aria-hidden="true" />
                          <span>
                            {uploadingImage
                              ? isAr
                                ? 'جاري رفع الصورة...'
                                : 'Uploading photo...'
                              : isAr
                                ? 'اختر صورة حقيقية من جهازك (JPG / PNG / WebP)'
                                : 'Choose photo from device (JPG / PNG / WebP)'}
                          </span>
                        </label>
                      </div>
                    )}

                    {imageTab === 'url' && (
                      <input
                        type="text"
                        value={draft.image}
                        onChange={(e) =>
                          setDraft((prev) =>
                            prev ? { ...prev, image: e.target.value } : prev
                          )
                        }
                        placeholder="https://... or /media/..."
                        dir="ltr"
                        className="w-full min-h-[42px] rounded-lg border border-[#102C25]/25 bg-white px-3 text-xs sm:text-sm focus:outline-none focus:border-[#102C25]"
                      />
                    )}

                    {imageTab === 'library' && (
                      <div className="max-h-44 overflow-y-auto rounded-lg border border-[#102C25]/15 bg-white p-2">
                        {libraryLoading ? (
                          <p className="text-xs text-center py-6 text-[#102C25]/60">
                            {isAr ? 'جاري تحميل الصور...' : 'Loading photos...'}
                          </p>
                        ) : (
                          <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                            {mediaLibrary.map((entry) => {
                              const selected = draft.image === entry.url;
                              return (
                                <button
                                  key={entry.url}
                                  type="button"
                                  onClick={() =>
                                    setDraft((prev) =>
                                      prev ? { ...prev, image: entry.url } : prev
                                    )
                                  }
                                  title={entry.label}
                                  className={`relative aspect-square rounded-md overflow-hidden border-2 transition-all cursor-pointer ${
                                    selected
                                      ? 'border-[#C9A66B]'
                                      : 'border-transparent hover:border-[#102C25]/40'
                                  }`}
                                >
                                  <img
                                    src={entry.url}
                                    alt={entry.label}
                                    loading="lazy"
                                    className="w-full h-full object-cover"
                                  />
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {editorError && (
                <div
                  role="alert"
                  className="rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-900"
                >
                  {editorError}
                </div>
              )}

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditorOpen(false)}
                  className="px-4 py-2.5 min-h-[44px] rounded-lg border border-[#102C25]/20 text-xs sm:text-sm font-medium text-[#111714] hover:bg-[#E8DFD0]/50 cursor-pointer"
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  disabled={savingItem || uploadingImage}
                  className="px-6 py-2.5 min-h-[44px] rounded-lg bg-[#102C25] text-[#F8F5EE] text-xs sm:text-sm font-semibold hover:bg-[#102C25]/90 disabled:opacity-60 cursor-pointer"
                >
                  {savingItem
                    ? isAr
                      ? 'جاري الحفظ...'
                      : 'Saving...'
                    : draft.id
                      ? isAr
                        ? 'حفظ التعديلات'
                        : 'Save Changes'
                      : isAr
                        ? 'إضافة الصنف'
                        : 'Add Item'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      {pwModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? 'تغيير كلمة سر المدير' : 'Change Manager Password'}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md rounded-2xl bg-[#F8F5EE] text-[#111714] border border-[#C9A66B]/40 overflow-hidden">
            <div className="px-6 py-4 bg-[#102C25] text-[#F8F5EE] flex items-center justify-between">
              <h2 className="text-base font-semibold">
                {isAr ? 'تغيير كلمة سر المدير' : 'Change Manager Password'}
              </h2>
              <button
                type="button"
                onClick={() => setPwModalOpen(false)}
                className="w-8 h-8 rounded-lg text-[#E8DFD0] hover:bg-white/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleChangePassword} className="p-6 space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-[#102C25]">
                  {isAr ? 'كلمة السر الحالية' : 'Current Password'}
                </label>
                <input
                  type="password"
                  required
                  value={currentPw}
                  onChange={(e) => setCurrentPw(e.target.value)}
                  className="w-full min-h-[42px] rounded-lg border border-[#102C25]/25 bg-white px-3 text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-[#102C25]">
                  {isAr ? 'كلمة السر الجديدة (6 أحرف فأكثر)' : 'New Password (min 6 chars)'}
                </label>
                <input
                  type="password"
                  required
                  value={nextPw}
                  onChange={(e) => setNextPw(e.target.value)}
                  className="w-full min-h-[42px] rounded-lg border border-[#102C25]/25 bg-white px-3 text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-[#102C25]">
                  {isAr ? 'تأكيد كلمة السر الجديدة' : 'Confirm New Password'}
                </label>
                <input
                  type="password"
                  required
                  value={nextPwConfirm}
                  onChange={(e) => setNextPwConfirm(e.target.value)}
                  className="w-full min-h-[42px] rounded-lg border border-[#102C25]/25 bg-white px-3 text-sm"
                />
              </div>

              {pwError && (
                <div className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-900">
                  {pwError}
                </div>
              )}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setPwModalOpen(false)}
                  className="px-4 py-2 min-h-[40px] rounded-lg border border-[#102C25]/20 text-xs font-medium cursor-pointer"
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  disabled={pwSaving}
                  className="px-5 py-2 min-h-[40px] rounded-lg bg-[#102C25] text-[#F8F5EE] text-xs font-semibold cursor-pointer"
                >
                  {pwSaving ? '...' : isAr ? 'تحديث كلمة السر' : 'Update Password'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
