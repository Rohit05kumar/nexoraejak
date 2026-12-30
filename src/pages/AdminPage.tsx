import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderKanban,
  LayoutTemplate,
  Inbox,
  Users,
  Settings,
  ShieldCheck,
  Plus,
  Pencil,
  Trash2,
  LogOut,
  AlertCircle,
  ExternalLink,
  X,
  Upload,
  Check,
  Database,
} from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { useStore } from '../context/StoreContext';
import { FIREBASE_META } from '../lib/firebase';
import { isValidSafeUrl } from '../lib/config';
import {
  Project,
  ProjectCategory,
  WebsiteTemplate,
  TemplateCategoryGroup,
  EnquiryStatus,
} from '../types';

type AdminTab =
  | 'dashboard'
  | 'projects'
  | 'templates'
  | 'enquiries'
  | 'admins'
  | 'settings'
  | 'firebase';

const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Restaurants',
  'Business',
  'E-commerce',
  'Portfolio',
  'Creative',
  'Landing Pages',
];

const TEMPLATE_GROUPS: TemplateCategoryGroup[] = [
  'Restaurant',
  'Business',
  'E-commerce',
  'Personal',
  'Other',
];

const ENQUIRY_STATUSES: EnquiryStatus[] = ['New', 'Contacted', 'Proposal Sent', 'Closed'];

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

const STORAGE_RULES_SNIPPET = `rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{folder}/{fileName} {
      allow read: if folder in ['projects', 'templates'];
      allow write: if folder in ['projects', 'templates']
        && request.auth != null
        && request.auth.token.email_verified == true
        && (
          request.auth.token.email == '${FIREBASE_META.bootstrappedOwnerEmail}'
          || firestore.exists(/databases/${FIREBASE_META.databaseId}/documents/adminUsers/$(request.auth.uid))
        )
        && request.resource.size < 5 * 1024 * 1024
        && request.resource.contentType.matches('image/(jpeg|png|webp|avif)');
    }
  }
}`;

export const AdminPage: React.FC = () => {
  const {
    user,
    isAdmin,
    authLoading,
    hasFirestoreProjects,
    hasFirestoreTemplates,
    signInAdminWithGoogle,
    signOutAdmin,
    projects,
    templates,
    enquiries,
    adminUsers,
    siteSettings,
    addProject,
    updateProject,
    deleteProject,
    addTemplate,
    updateTemplate,
    deleteTemplate,
    updateEnquiryStatus,
    deleteEnquiry,
    addAdminUser,
    deleteAdminUser,
    saveSiteSettings,
    seedInitialContent,
    uploadMediaFile,
  } = useStore();

  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  // Project editor state
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [projectFormOpen, setProjectFormOpen] = useState(false);
  const [pTitle, setPTitle] = useState('');
  const [pCategory, setPCategory] = useState<ProjectCategory>('Business');
  const [pSummary, setPSummary] = useState('');
  const [pDescription, setPDescription] = useState('');
  const [pThumb, setPThumb] = useState('');
  const [pDemoUrl, setPDemoUrl] = useState('');
  const [pFeatured, setPFeatured] = useState(false);
  const [pIsDemo, setPIsDemo] = useState(true);
  const [pPublished, setPPublished] = useState(true);
  const [pBusy, setPBusy] = useState(false);
  const [pMsg, setPMsg] = useState<string | null>(null);
  const [pTableError, setPTableError] = useState<string | null>(null);

  // Template editor state
  const [editingTemplate, setEditingTemplate] = useState<WebsiteTemplate | null>(null);
  const [templateFormOpen, setTemplateFormOpen] = useState(false);
  const [tName, setTName] = useState('');
  const [tGroup, setTGroup] = useState<TemplateCategoryGroup>('Business');
  const [tSub, setTSub] = useState('');
  const [tDesc, setTDesc] = useState('');
  const [tImage, setTImage] = useState('');
  const [tPreviewUrl, setTPreviewUrl] = useState('');
  const [tActive, setTActive] = useState(true);
  const [tBusy, setTBusy] = useState(false);
  const [tMsg, setTMsg] = useState<string | null>(null);
  const [tTableError, setTTableError] = useState<string | null>(null);

  // Admin Users form state
  const [aUid, setAUid] = useState('');
  const [aEmail, setAEmail] = useState('');
  const [aDisplayName, setADisplayName] = useState('');
  const [aRole, setARole] = useState<'admin' | 'owner'>('admin');
  const [aBusy, setABusy] = useState(false);
  const [aMsg, setAMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Site Settings form state
  const [sBrand, setSBrand] = useState(siteSettings.brandName);
  const [sTagline, setSTagline] = useState(siteSettings.tagline);
  const [sEmail, setSEmail] = useState(siteSettings.contactEmail);
  const [sWhatsapp, setSWhatsapp] = useState(siteSettings.whatsappNumber);
  const [sLocation, setSLocation] = useState(siteSettings.location);
  const [sUrl, setSUrl] = useState(siteSettings.siteUrl);
  const [sBusy, setSBusy] = useState(false);
  const [sMsg, setSMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Seed action state
  const [seedBusy, setSeedBusy] = useState(false);
  const [seedMsg, setSeedMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    setSBrand(siteSettings.brandName);
    setSTagline(siteSettings.tagline);
    setSEmail(siteSettings.contactEmail);
    setSWhatsapp(siteSettings.whatsappNumber);
    setSLocation(siteSettings.location);
    setSUrl(siteSettings.siteUrl);
  }, [siteSettings]);

  const canAccessPanel = Boolean(user && isAdmin);

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    setAuthBusy(true);
    const res = await signInAdminWithGoogle();
    setAuthBusy(false);
    if (res.error) setAuthError(res.error);
  };

  const handleSeed = async () => {
    setSeedBusy(true);
    setSeedMsg(null);
    const res = await seedInitialContent();
    setSeedBusy(false);
    if (res.error) setSeedMsg({ type: 'err', text: res.error });
    else setSeedMsg({ type: 'ok', text: res.summary || 'Starter content synced to Firestore.' });
  };

  const openNewProject = () => {
    setEditingProject(null);
    setPTitle('');
    setPCategory('Business');
    setPSummary('');
    setPDescription('');
    setPThumb('');
    setPDemoUrl('');
    setPFeatured(false);
    setPIsDemo(true);
    setPPublished(true);
    setPMsg(null);
    setProjectFormOpen(true);
  };

  const openEditProject = (proj: Project) => {
    setEditingProject(proj);
    setPTitle(proj.title);
    setPCategory(proj.category);
    setPSummary(proj.summary);
    setPDescription(proj.description);
    setPThumb(proj.thumbnailUrl);
    setPDemoUrl(proj.liveDemoUrl);
    setPFeatured(proj.isFeatured);
    setPIsDemo(proj.isDemoConcept);
    setPPublished(proj.isPublished !== false);
    setPMsg(null);
    setProjectFormOpen(true);
  };

  const handleProjectUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPMsg(null);
    setPBusy(true);
    const res = await uploadMediaFile(file, 'projects');
    setPBusy(false);
    if (res.error) setPMsg(`Upload failed: ${res.error}`);
    else if (res.url) setPThumb(res.url);
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pTitle.trim() || !pSummary.trim()) {
      setPMsg('Title and summary are required.');
      return;
    }
    if (pThumb.trim() && !isValidSafeUrl(pThumb.trim())) {
      setPMsg('Thumbnail URL must start with https:// or a local /path.');
      return;
    }
    if (pDemoUrl.trim() && !isValidSafeUrl(pDemoUrl.trim())) {
      setPMsg('Live Demo URL must start with https:// or a local /path.');
      return;
    }
    setPBusy(true);
    setPMsg(null);
    const slug = editingProject?.slug || `${toSlug(pTitle)}-${Date.now().toString().slice(-4)}`;
    const res = editingProject
      ? await updateProject(editingProject.id, {
          title: pTitle.trim(),
          category: pCategory,
          summary: pSummary.trim(),
          description: pDescription.trim() || pSummary.trim(),
          thumbnailUrl: pThumb.trim(),
          liveDemoUrl: pDemoUrl.trim(),
          isFeatured: pFeatured,
          isDemoConcept: pIsDemo,
          isPublished: pPublished,
        })
      : await addProject({
          slug,
          title: pTitle.trim(),
          category: pCategory,
          summary: pSummary.trim(),
          description: pDescription.trim() || pSummary.trim(),
          thumbnailUrl: pThumb.trim(),
          liveDemoUrl: pDemoUrl.trim(),
          features: ['Responsive layout', 'Tailored typography', 'Direct enquiry CTA'],
          isFeatured: pFeatured,
          isDemoConcept: pIsDemo,
          isPublished: pPublished,
        });
    setPBusy(false);
    if (res.error) {
      setPMsg(res.error);
      return;
    }
    setProjectFormOpen(false);
  };

  const handleTogglePublish = async (proj: Project) => {
    setPTableError(null);
    const res = await updateProject(proj.id, { isPublished: !proj.isPublished });
    if (res.error) setPTableError(res.error);
  };

  const handleDeleteProject = async (id: string) => {
    setPTableError(null);
    const res = await deleteProject(id);
    if (res.error) setPTableError(res.error);
  };

  const openNewTemplate = () => {
    setEditingTemplate(null);
    setTName('');
    setTGroup('Business');
    setTSub('');
    setTDesc('');
    setTImage('');
    setTPreviewUrl('');
    setTActive(true);
    setTMsg(null);
    setTemplateFormOpen(true);
  };

  const openEditTemplate = (tpl: WebsiteTemplate) => {
    setEditingTemplate(tpl);
    setTName(tpl.name);
    setTGroup(tpl.categoryGroup);
    setTSub(tpl.subCategory);
    setTDesc(tpl.shortDescription);
    setTImage(tpl.previewImageUrl);
    setTPreviewUrl(tpl.previewUrl);
    setTActive(tpl.isActive);
    setTMsg(null);
    setTemplateFormOpen(true);
  };

  const handleTemplateUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setTMsg(null);
    setTBusy(true);
    const res = await uploadMediaFile(file, 'templates');
    setTBusy(false);
    if (res.error) setTMsg(`Upload failed: ${res.error}`);
    else if (res.url) setTImage(res.url);
  };

  const handleSaveTemplate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tName.trim() || !tSub.trim() || !tDesc.trim()) {
      setTMsg('Name, subcategory, and description are required.');
      return;
    }
    if (tImage.trim() && !isValidSafeUrl(tImage.trim())) {
      setTMsg('Image URL must start with https:// or a local /path.');
      return;
    }
    if (tPreviewUrl.trim() && !isValidSafeUrl(tPreviewUrl.trim())) {
      setTMsg('Preview URL must start with https:// or a local /path.');
      return;
    }
    setTBusy(true);
    setTMsg(null);
    const slug = editingTemplate?.slug || toSlug(tName);
    const res = editingTemplate
      ? await updateTemplate(editingTemplate.id, {
          name: tName.trim(),
          categoryGroup: tGroup,
          subCategory: tSub.trim(),
          shortDescription: tDesc.trim(),
          previewImageUrl: tImage.trim(),
          previewUrl: tPreviewUrl.trim() || `/templates/${slug}/preview`,
          isActive: tActive,
        })
      : await addTemplate({
          slug,
          name: tName.trim(),
          categoryGroup: tGroup,
          subCategory: tSub.trim(),
          shortDescription: tDesc.trim(),
          previewImageUrl: tImage.trim(),
          previewUrl: tPreviewUrl.trim() || `/templates/${slug}/preview`,
          themePalette: { bg: '#111114', surface: '#1A1A1E', accent: '#C8A97E', ink: '#F5F0E8' },
          isActive: tActive,
          features: ['Responsive layout', 'Tailored visual system', 'Enquiry integration'],
          layoutStyle: 'corporate',
        });
    setTBusy(false);
    if (res.error) {
      setTMsg(res.error);
      return;
    }
    setTemplateFormOpen(false);
  };

  const handleToggleTemplateActive = async (tpl: WebsiteTemplate) => {
    setTTableError(null);
    const res = await updateTemplate(tpl.id, { isActive: !tpl.isActive });
    if (res.error) setTTableError(res.error);
  };

  const handleDeleteTemplate = async (id: string) => {
    setTTableError(null);
    const res = await deleteTemplate(id);
    if (res.error) setTTableError(res.error);
  };

  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAMsg(null);
    setABusy(true);
    const res = await addAdminUser({
      uid: aUid,
      email: aEmail,
      displayName: aDisplayName,
      role: aRole,
    });
    setABusy(false);
    if (res.error) {
      setAMsg({ type: 'err', text: res.error });
      return;
    }
    setAUid('');
    setAEmail('');
    setADisplayName('');
    setARole('admin');
    setAMsg({ type: 'ok', text: 'Authorized administrator added to Firestore.' });
  };

  const handleDeleteAdmin = async (uid: string) => {
    setAMsg(null);
    const res = await deleteAdminUser(uid);
    if (res.error) setAMsg({ type: 'err', text: res.error });
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSMsg(null);
    setSBusy(true);
    const res = await saveSiteSettings({
      brandName: sBrand,
      tagline: sTagline,
      contactEmail: sEmail,
      whatsappNumber: sWhatsapp,
      location: sLocation,
      siteUrl: sUrl,
    });
    setSBusy(false);
    if (res.error) {
      setSMsg({ type: 'err', text: res.error });
      return;
    }
    setSMsg({ type: 'ok', text: 'Studio settings saved to Firestore.' });
  };

  if (authLoading) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-[#0B0B0D] px-5 text-sm text-[#B8B1A6]">
        Verifying Firebase session...
      </section>
    );
  }

  /* -------------------------------------------------------------
     GATE VIEW: Firebase Google Sign-In
  ------------------------------------------------------------- */
  if (!canAccessPanel) {
    return (
      <>
        <PageSEO
          title="Studio Admin — Sign In"
          description="Private NEXORA administration portal protected by Firebase Authentication."
        />
        <section className="min-h-screen flex items-center justify-center bg-[#0B0B0D] px-5 py-16">
          <div className="w-full max-w-[500px]">
            <div className="rounded-xl border border-[#26262B] bg-[#111114] p-7 sm:p-10 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C8A97E]">
                  Private Workspace
                </p>
                <h1 className="font-editorial text-4xl font-medium text-[#F5F0E8]">
                  NEXORA Admin
                </h1>
              </div>

              <p className="text-sm leading-relaxed text-[#B8B1A6]">
                Sign in with an authorized Google account verified in{' '}
                <code className="font-mono text-xs text-[#C8A97E]">adminUsers</code> to manage
                projects, templates, studio settings, and private client enquiries.
              </p>

              {authError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-lg border border-red-500/40 bg-red-950/30 p-3.5 text-xs text-red-200"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={authBusy}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-3 rounded-md bg-[#C8A97E] px-6 text-sm font-medium text-[#0B0B0D] hover:bg-[#D9BE97] disabled:opacity-60 transition-colors cursor-pointer"
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>{authBusy ? 'Signing In...' : 'Continue with Google'}</span>
              </button>

              <div className="border-t border-[#26262B] pt-4 text-center">
                <Link to="/" className="text-xs text-[#8A8378] hover:text-[#F5F0E8] transition-colors">
                  ← Return to public site
                </Link>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  /* -------------------------------------------------------------
     AUTHENTICATED ADMIN WORKSPACE
  ------------------------------------------------------------- */
  const navItems: Array<{
    id: AdminTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'projects', label: 'Projects', icon: FolderKanban },
    { id: 'templates', label: 'Templates', icon: LayoutTemplate },
    { id: 'enquiries', label: 'Enquiries', icon: Inbox },
    { id: 'admins', label: 'Admin Users', icon: Users },
    { id: 'settings', label: 'Site Settings', icon: Settings },
    { id: 'firebase', label: 'Firebase', icon: ShieldCheck },
  ];

  const inputClass =
    'min-h-[42px] w-full rounded-md border border-[#26262B] bg-[#0B0B0D] px-3.5 text-sm text-[#F5F0E8] placeholder:text-[#6E685F] focus:border-[#C8A97E] focus:outline-none';

  const needsSeed = !hasFirestoreProjects || !hasFirestoreTemplates;

  return (
    <>
      <PageSEO
        title="Admin Dashboard — NEXORA"
        description="Manage NEXORA portfolio projects, website templates, studio settings, and incoming client enquiries."
      />

      <div className="min-h-screen bg-[#0B0B0D]">
        {/* Standalone Portal Top Bar */}
        <header className="border-b border-[#26262B] bg-[#111114]">
          <div className="mx-auto flex h-[64px] max-w-[1380px] items-center justify-between gap-4 px-5 sm:px-8">
            <div className="flex items-center gap-3 min-w-0">
              <span className="font-editorial text-xl font-semibold tracking-[0.2em] text-[#F5F0E8] whitespace-nowrap">
                {siteSettings.brandName}
              </span>
              <span aria-hidden="true" className="text-[#3A3A42]">|</span>
              <span className="text-xs text-[#C8A97E] truncate">Private Admin</span>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <Link
                to="/"
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[#26262B] px-3 text-xs text-[#B8B1A6] hover:text-[#F5F0E8] hover:border-[#3A3A42] transition-colors whitespace-nowrap"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">View Public Site</span>
              </Link>
              <button
                type="button"
                onClick={() => signOutAdmin()}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[#32323A] px-3 text-xs text-[#B8B1A6] hover:text-[#F5F0E8] hover:border-[#C8A97E] transition-colors cursor-pointer whitespace-nowrap"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 py-8 lg:py-10">
          {/* Header Row */}
          <div className="border-b border-[#26262B] pb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#C8A97E]">
                {user?.email}
              </p>
              <h1 className="mt-1 font-editorial text-3xl sm:text-4xl font-medium text-[#F5F0E8]">
                Studio Administration
              </h1>
            </div>

            {needsSeed && (
              <button
                type="button"
                onClick={handleSeed}
                disabled={seedBusy}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[#C8A97E]/50 bg-[#1A1814] px-4 text-xs font-medium text-[#C8A97E] hover:bg-[#C8A97E] hover:text-[#0B0B0D] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Database className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{seedBusy ? 'Syncing...' : 'Seed Starter Data to Firestore'}</span>
              </button>
            )}
          </div>

          {seedMsg && (
            <div
              className={`mt-5 flex items-center gap-2.5 rounded-lg border px-4 py-3 text-xs ${
                seedMsg.type === 'ok'
                  ? 'border-[#C8A97E]/40 bg-[#1A1814] text-[#D9C7AB]'
                  : 'border-red-500/40 bg-red-950/30 text-red-200'
              }`}
            >
              {seedMsg.type === 'ok' ? (
                <Check className="h-4 w-4 text-[#C8A97E] shrink-0" />
              ) : (
                <AlertCircle className="h-4 w-4 text-red-400 shrink-0" />
              )}
              <span>{seedMsg.text}</span>
            </div>
          )}

          {/* Horizontal Tab Nav */}
          <div
            role="tablist"
            aria-label="Admin sections"
            className="mt-6 flex flex-wrap items-center gap-2 border-b border-[#26262B] pb-5"
          >
            {navItems.map(({ id, label, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveTab(id)}
                  className={`inline-flex min-h-[40px] items-center gap-2 rounded-md px-4 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#C8A97E] text-[#0B0B0D]'
                      : 'border border-[#26262B] bg-[#151518] text-[#B8B1A6] hover:text-[#F5F0E8]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          {/* TAB 1: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="mt-8 space-y-10">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                {[
                  {
                    label: 'Portfolio Projects',
                    value: projects.length,
                    sub: `${projects.filter((p) => p.isPublished !== false).length} published`,
                  },
                  {
                    label: 'Website Templates',
                    value: templates.length,
                    sub: `${templates.filter((t) => t.isActive).length} active`,
                  },
                  {
                    label: 'Client Enquiries',
                    value: enquiries.length,
                    sub: `${enquiries.filter((e) => e.status === 'New').length} new`,
                  },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-xl border border-[#26262B] bg-[#111114] p-6">
                    <p className="text-xs uppercase tracking-[0.14em] text-[#8A8378]">{stat.label}</p>
                    <p className="mt-2 font-mono text-4xl font-medium tabular-nums text-[#F5F0E8]">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs text-[#C8A97E]">{stat.sub}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-[#26262B] bg-[#111114] overflow-hidden">
                <div className="flex items-center justify-between border-b border-[#26262B] px-6 py-4">
                  <h2 className="font-editorial text-2xl font-medium text-[#F5F0E8]">
                    Recent Enquiries
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('enquiries')}
                    className="text-xs text-[#C8A97E] hover:text-[#D9BE97] cursor-pointer"
                  >
                    View All →
                  </button>
                </div>
                {enquiries.length === 0 ? (
                  <p className="p-8 text-sm text-[#8A8378]">No enquiries received yet.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="border-b border-[#26262B] text-xs uppercase tracking-[0.12em] text-[#8A8378]">
                        <tr>
                          <th className="px-6 py-3 font-medium">Name</th>
                          <th className="px-6 py-3 font-medium">Service</th>
                          <th className="px-6 py-3 font-medium">Budget</th>
                          <th className="px-6 py-3 font-medium">Status</th>
                          <th className="px-6 py-3 font-medium text-right">Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#26262B]">
                        {enquiries.slice(0, 5).map((enq) => (
                          <tr key={enq.id} className="hover:bg-[#151518]">
                            <td className="px-6 py-3.5 text-[#F5F0E8]">{enq.fullName}</td>
                            <td className="px-6 py-3.5 text-[#B8B1A6]">{enq.websiteType}</td>
                            <td className="px-6 py-3.5 font-mono text-xs tabular-nums text-[#D6CFC5]">
                              {enq.budget}
                            </td>
                            <td className="px-6 py-3.5 text-xs text-[#C8A97E]">{enq.status}</td>
                            <td className="px-6 py-3.5 text-right font-mono text-xs tabular-nums text-[#8A8378]">
                              {new Date(enq.createdAt).toLocaleDateString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: PROJECTS */}
          {activeTab === 'projects' && (
            <div className="mt-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="font-editorial text-3xl font-medium text-[#F5F0E8]">
                  Portfolio Projects
                </h2>
                <button
                  type="button"
                  onClick={openNewProject}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#C8A97E] px-4 text-xs font-medium text-[#0B0B0D] hover:bg-[#D9BE97] cursor-pointer"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Add Project</span>
                </button>
              </div>

              {pTableError && (
                <div className="flex items-start gap-2 rounded-lg border border-red-500/40 bg-red-950/30 p-3.5 text-xs text-red-200">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{pTableError}</span>
                </div>
              )}

              {projectFormOpen && (
                <form
                  onSubmit={handleSaveProject}
                  className="rounded-xl border border-[#C8A97E]/40 bg-[#111114] p-6 space-y-5"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-editorial text-2xl text-[#F5F0E8]">
                      {editingProject ? 'Edit Project' : 'New Portfolio Project'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setProjectFormOpen(false)}
                      aria-label="Close form"
                      className="text-[#8A8378] hover:text-[#F5F0E8] cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  {pMsg && <p className="text-xs text-red-400">{pMsg}</p>}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      placeholder="Project title *"
                      value={pTitle}
                      onChange={(e) => setPTitle(e.target.value)}
                      className={inputClass}
                      required
                    />
                    <select
                      value={pCategory}
                      onChange={(e) => setPCategory(e.target.value as ProjectCategory)}
                      className={inputClass}
                    >
                      {PROJECT_CATEGORIES.map((c) => (
                        <option key={c} value={c} className="bg-[#151518]">{c}</option>
                      ))}
                    </select>
                  </div>
                  <input
                    type="text"
                    placeholder="Short summary *"
                    value={pSummary}
                    onChange={(e) => setPSummary(e.target.value)}
                    className={inputClass}
                    required
                  />
                  <textarea
                    rows={3}
                    placeholder="Full project description"
                    value={pDescription}
                    onChange={(e) => setPDescription(e.target.value)}
                    className="w-full rounded-md border border-[#26262B] bg-[#0B0B0D] px-3.5 py-2.5 text-sm text-[#F5F0E8] focus:border-[#C8A97E] focus:outline-none"
                  />
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Thumbnail URL or upload image"
                        value={pThumb}
                        onChange={(e) => setPThumb(e.target.value)}
                        className={inputClass}
                      />
                      <label className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-[#32323A] px-3 text-xs text-[#F5F0E8] hover:border-[#C8A97E]">
                        <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Upload</span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp,image/avif"
                          onChange={handleProjectUpload}
                          className="sr-only"
                        />
                      </label>
                    </div>
                    <input
                      type="text"
                      placeholder="Live Demo URL (e.g. /templates/.../preview or https://...)"
                      value={pDemoUrl}
                      onChange={(e) => setPDemoUrl(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-6 text-xs text-[#D6CFC5]">
                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={pPublished}
                        onChange={(e) => setPPublished(e.target.checked)}
                      />
                      <span>Published (visible publicly)</span>
                    </label>
                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={pFeatured}
                        onChange={(e) => setPFeatured(e.target.checked)}
                      />
                      <span>Featured on Home Page</span>
                    </label>
                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={pIsDemo}
                        onChange={(e) => setPIsDemo(e.target.checked)}
                      />
                      <span>Label as Demo / Concept Project</span>
                    </label>
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={pBusy}
                      className="rounded-md bg-[#C8A97E] px-5 py-2.5 text-xs font-medium text-[#0B0B0D] hover:bg-[#D9BE97] disabled:opacity-60 cursor-pointer"
                    >
                      {pBusy ? 'Saving...' : editingProject ? 'Save Changes' : 'Create Project'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setProjectFormOpen(false)}
                      className="rounded-md border border-[#32323A] px-5 py-2.5 text-xs text-[#B8B1A6] hover:text-[#F5F0E8] cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="rounded-xl border border-[#26262B] bg-[#111114] overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-[#26262B] text-xs uppercase tracking-[0.12em] text-[#8A8378]">
                    <tr>
                      <th className="px-6 py-3 font-medium">Title</th>
                      <th className="px-6 py-3 font-medium">Category</th>
                      <th className="px-6 py-3 font-medium">Status</th>
                      <th className="px-6 py-3 font-medium">Featured</th>
                      <th className="px-6 py-3 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#26262B]">
                    {projects.map((p) => (
                      <tr key={p.id} className="hover:bg-[#151518]">
                        <td className="px-6 py-3.5 text-[#F5F0E8] font-medium">{p.title}</td>
                        <td className="px-6 py-3.5 text-[#B8B1A6]">{p.category}</td>
                        <td className="px-6 py-3.5">
                          <button
                            type="button"
                            onClick={() => handleTogglePublish(p)}
                            className={`text-xs underline underline-offset-4 cursor-pointer ${
                              p.isPublished !== false ? 'text-[#C8A97E]' : 'text-[#8A8378]'
                            }`}
                          >
                            {p.isPublished !== false ? 'Published' : 'Draft'}
                          </button>
                        </td>
                        <td className="px-6 py-3.5 text-xs text-[#C8A97E]">
                          {p.isFeatured ? 'Yes' : 'No'}
                        </td>
                        <td className="px-6 py-3.5 text-right whitespace-nowrap space-x-2">
                          <button
                            type="button"
                            onClick={() => openEditProject(p)}
                            aria-label={`Edit ${p.title}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#26262B] text-[#B8B1A6] hover:text-[#F5F0E8] cursor-pointer"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteProject(p.id)}
                            aria-label={`Delete ${p.title}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#26262B] text-[#B8B1A6] hover:text-red-400 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: TEMPLATES */}
          {activeTab === 'templates' && (
            <div className="mt-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="font-editorial text-3xl font-medium text-[#F5F0E8]">
                  Website Templates
                </h2>
                <button
                  type="button"
                  onClick={openNewTemplate}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#C8A97E] px-4 text-xs font-medium text-[#0B0B0D] hover:bg-[#D9BE97] cursor-pointer"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Add Template</span>
                </button>
              </div>

              {tTableError && (
                <div className="flex items-start gap-2 rounded-lg border border-red-500/40 bg-red-950/30 p-3.5 text-xs text-red-200">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{tTableError}</span>
                </div>
              )}

              {templateFormOpen && (
                <form
                  onSubmit={handleSaveTemplate}
                  className="rounded-xl border border-[#C8A97E]/40 bg-[#111114] p-6 space-y-5"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-editorial text-2xl text-[#F5F0E8]">
                      {editingTemplate ? 'Edit Template' : 'New Template'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setTemplateFormOpen(false)}
                      aria-label="Close form"
                      className="text-[#8A8378] hover:text-[#F5F0E8] cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  {tMsg && <p className="text-xs text-red-400">{tMsg}</p>}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <input
                      type="text"
                      placeholder="Template name *"
                      value={tName}
                      onChange={(e) => setTName(e.target.value)}
                      className={inputClass}
                      required
                    />
                    <select
                      value={tGroup}
                      onChange={(e) => setTGroup(e.target.value as TemplateCategoryGroup)}
                      className={inputClass}
                    >
                      {TEMPLATE_GROUPS.map((g) => (
                        <option key={g} value={g} className="bg-[#151518]">{g}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      placeholder="Subcategory (e.g. Bakery) *"
                      value={tSub}
                      onChange={(e) => setTSub(e.target.value)}
                      className={inputClass}
                      required
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Short description *"
                    value={tDesc}
                    onChange={(e) => setTDesc(e.target.value)}
                    className={inputClass}
                    required
                  />
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Image URL or upload"
                        value={tImage}
                        onChange={(e) => setTImage(e.target.value)}
                        className={inputClass}
                      />
                      <label className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-[#32323A] px-3 text-xs text-[#F5F0E8] hover:border-[#C8A97E]">
                        <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Upload</span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp,image/avif"
                          onChange={handleTemplateUpload}
                          className="sr-only"
                        />
                      </label>
                    </div>
                    <input
                      type="text"
                      placeholder="Preview URL"
                      value={tPreviewUrl}
                      onChange={(e) => setTPreviewUrl(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <label className="inline-flex items-center gap-2 text-xs text-[#D6CFC5] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={tActive}
                      onChange={(e) => setTActive(e.target.checked)}
                    />
                    <span>Active (visible on public Templates page)</span>
                  </label>
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      disabled={tBusy}
                      className="rounded-md bg-[#C8A97E] px-5 py-2.5 text-xs font-medium text-[#0B0B0D] hover:bg-[#D9BE97] disabled:opacity-60 cursor-pointer"
                    >
                      {tBusy ? 'Saving...' : editingTemplate ? 'Save Changes' : 'Create Template'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setTemplateFormOpen(false)}
                      className="rounded-md border border-[#32323A] px-5 py-2.5 text-xs text-[#B8B1A6] hover:text-[#F5F0E8] cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="rounded-xl border border-[#26262B] bg-[#111114] overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-[#26262B] text-xs uppercase tracking-[0.12em] text-[#8A8378]">
                    <tr>
                      <th className="px-6 py-3 font-medium">Name</th>
                      <th className="px-6 py-3 font-medium">Group</th>
                      <th className="px-6 py-3 font-medium">Subcategory</th>
                      <th className="px-6 py-3 font-medium">Status</th>
                      <th className="px-6 py-3 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#26262B]">
                    {templates.map((t) => (
                      <tr key={t.id} className="hover:bg-[#151518]">
                        <td className="px-6 py-3.5 text-[#F5F0E8] font-medium">{t.name}</td>
                        <td className="px-6 py-3.5 text-[#B8B1A6]">{t.categoryGroup}</td>
                        <td className="px-6 py-3.5 text-[#B8B1A6]">{t.subCategory}</td>
                        <td className="px-6 py-3.5">
                          <button
                            type="button"
                            onClick={() => handleToggleTemplateActive(t)}
                            className={`text-xs underline underline-offset-4 cursor-pointer ${
                              t.isActive ? 'text-[#C8A97E]' : 'text-[#8A8378]'
                            }`}
                          >
                            {t.isActive ? 'Active' : 'Inactive'}
                          </button>
                        </td>
                        <td className="px-6 py-3.5 text-right whitespace-nowrap space-x-2">
                          <Link
                            to={t.previewUrl}
                            aria-label={`Preview ${t.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#26262B] text-[#B8B1A6] hover:text-[#F5F0E8]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => openEditTemplate(t)}
                            aria-label={`Edit ${t.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#26262B] text-[#B8B1A6] hover:text-[#F5F0E8] cursor-pointer"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteTemplate(t.id)}
                            aria-label={`Delete ${t.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#26262B] text-[#B8B1A6] hover:text-red-400 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: ENQUIRIES */}
          {activeTab === 'enquiries' && (
            <div className="mt-8 space-y-6">
              <h2 className="font-editorial text-3xl font-medium text-[#F5F0E8]">
                Client Enquiries ({enquiries.length})
              </h2>
              {enquiries.length === 0 ? (
                <div className="rounded-xl border border-[#26262B] bg-[#111114] p-12 text-center text-sm text-[#8A8378]">
                  No enquiries submitted yet. Submissions from /contact and /request-quote appear here securely.
                </div>
              ) : (
                <div className="space-y-4">
                  {enquiries.map((enq) => (
                    <article
                      key={enq.id}
                      className="rounded-xl border border-[#26262B] bg-[#111114] p-6 space-y-4"
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <h3 className="font-editorial text-2xl font-medium text-[#F5F0E8]">
                            {enq.fullName}
                            {enq.businessName && (
                              <span className="ml-2 font-sans text-sm font-normal text-[#8A8378]">
                                — {enq.businessName}
                              </span>
                            )}
                          </h3>
                          <p className="mt-1 text-xs text-[#B8B1A6]">
                            {enq.email}
                            {enq.whatsappNumber ? ` · ${enq.whatsappNumber}` : ''}
                            {' · '}
                            <span className="font-mono tabular-nums">
                              {new Date(enq.createdAt).toLocaleString()}
                            </span>
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <select
                            aria-label={`Status for ${enq.fullName}`}
                            value={enq.status}
                            onChange={(e) =>
                              updateEnquiryStatus(enq.id, e.target.value as EnquiryStatus)
                            }
                            className="min-h-[36px] rounded border border-[#32323A] bg-[#0B0B0D] px-3 text-xs text-[#C8A97E] focus:border-[#C8A97E] focus:outline-none"
                          >
                            {ENQUIRY_STATUSES.map((s) => (
                              <option key={s} value={s} className="bg-[#151518] text-[#F5F0E8]">
                                {s}
                              </option>
                            ))}
                          </select>
                          <button
                            type="button"
                            onClick={() => deleteEnquiry(enq.id)}
                            aria-label={`Delete enquiry from ${enq.fullName}`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded border border-[#26262B] text-[#8A8378] hover:text-red-400 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-[#8A8378] border-t border-[#26262B] pt-3">
                        <span>
                          Service:{' '}
                          <strong className="text-[#F5F0E8] font-medium">{enq.websiteType}</strong>
                        </span>
                        {enq.selectedTemplate && (
                          <span>
                            Template:{' '}
                            <strong className="text-[#F5F0E8] font-medium">
                              {enq.selectedTemplate}
                            </strong>
                          </span>
                        )}
                        <span>
                          Budget:{' '}
                          <strong className="font-mono tabular-nums text-[#C8A97E] font-medium">
                            {enq.budget}
                          </strong>
                        </span>
                      </div>

                      <p className="text-sm leading-relaxed text-[#D6CFC5]">
                        {enq.projectDescription}
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 5: ADMIN USERS */}
          {activeTab === 'admins' && (
            <div className="mt-8 space-y-6">
              <div className="space-y-1">
                <h2 className="font-editorial text-3xl font-medium text-[#F5F0E8]">
                  Authorized Administrators
                </h2>
                <p className="text-xs text-[#8A8378]">
                  Bootstrapped owner account:{' '}
                  <code className="font-mono text-[#C8A97E]">
                    {FIREBASE_META.bootstrappedOwnerEmail}
                  </code>
                  . Additional verified Google accounts added below gain admin access via{' '}
                  <code className="font-mono">adminUsers</code>.
                </p>
              </div>

              <form
                onSubmit={handleAddAdmin}
                className="rounded-xl border border-[#26262B] bg-[#111114] p-6 space-y-4"
              >
                <h3 className="font-editorial text-xl text-[#F5F0E8]">Add Administrator</h3>
                {aMsg && (
                  <p
                    className={`text-xs ${
                      aMsg.type === 'ok' ? 'text-[#C8A97E]' : 'text-red-400'
                    }`}
                  >
                    {aMsg.text}
                  </p>
                )}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <input
                    type="text"
                    placeholder="Firebase Auth UID *"
                    value={aUid}
                    onChange={(e) => setAUid(e.target.value)}
                    className={inputClass}
                    required
                  />
                  <input
                    type="email"
                    placeholder="Google Email *"
                    value={aEmail}
                    onChange={(e) => setAEmail(e.target.value)}
                    className={inputClass}
                    required
                  />
                  <input
                    type="text"
                    placeholder="Display Name"
                    value={aDisplayName}
                    onChange={(e) => setADisplayName(e.target.value)}
                    className={inputClass}
                  />
                  <select
                    value={aRole}
                    onChange={(e) => setARole(e.target.value as 'admin' | 'owner')}
                    className={inputClass}
                  >
                    <option value="admin" className="bg-[#151518]">Admin</option>
                    <option value="owner" className="bg-[#151518]">Owner</option>
                  </select>
                </div>
                <button
                  type="submit"
                  disabled={aBusy}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#C8A97E] px-5 text-xs font-medium text-[#0B0B0D] hover:bg-[#D9BE97] disabled:opacity-60 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{aBusy ? 'Adding...' : 'Authorize Admin'}</span>
                </button>
              </form>

              <div className="rounded-xl border border-[#26262B] bg-[#111114] overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-[#26262B] text-xs uppercase tracking-[0.12em] text-[#8A8378]">
                    <tr>
                      <th className="px-6 py-3 font-medium">Email</th>
                      <th className="px-6 py-3 font-medium">Name</th>
                      <th className="px-6 py-3 font-medium">UID</th>
                      <th className="px-6 py-3 font-medium">Role</th>
                      <th className="px-6 py-3 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#26262B]">
                    {adminUsers.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-6 py-6 text-xs text-[#8A8378]">
                          No additional admin entries added yet. Only the bootstrapped owner account currently has access.
                        </td>
                      </tr>
                    ) : (
                      adminUsers.map((adm) => (
                        <tr key={adm.uid} className="hover:bg-[#151518]">
                          <td className="px-6 py-3.5 text-[#F5F0E8]">{adm.email}</td>
                          <td className="px-6 py-3.5 text-[#B8B1A6]">{adm.displayName || '—'}</td>
                          <td className="px-6 py-3.5 font-mono text-xs text-[#8A8378]">{adm.uid}</td>
                          <td className="px-6 py-3.5 text-xs uppercase text-[#C8A97E]">{adm.role}</td>
                          <td className="px-6 py-3.5 text-right">
                            <button
                              type="button"
                              onClick={() => handleDeleteAdmin(adm.uid)}
                              disabled={user?.uid === adm.uid}
                              aria-label={`Remove admin ${adm.email}`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#26262B] text-[#B8B1A6] hover:text-red-400 disabled:opacity-40 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 6: SITE SETTINGS */}
          {activeTab === 'settings' && (
            <div className="mt-8 max-w-[780px] space-y-6">
              <div className="space-y-1">
                <h2 className="font-editorial text-3xl font-medium text-[#F5F0E8]">
                  Site Settings
                </h2>
                <p className="text-xs text-[#8A8378]">
                  Stored at <code className="font-mono text-[#C8A97E]">siteSettings/global</code>.
                  Changes reflect immediately across the header, footer, contact page, and WhatsApp links.
                </p>
              </div>

              <form
                onSubmit={handleSaveSettings}
                className="rounded-xl border border-[#26262B] bg-[#111114] p-6 sm:p-8 space-y-5"
              >
                {sMsg && (
                  <p
                    className={`text-xs ${
                      sMsg.type === 'ok' ? 'text-[#C8A97E]' : 'text-red-400'
                    }`}
                  >
                    {sMsg.text}
                  </p>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="set-brand" className="block text-xs text-[#D6CFC5]">
                      Brand Name
                    </label>
                    <input
                      id="set-brand"
                      type="text"
                      value={sBrand}
                      onChange={(e) => setSBrand(e.target.value)}
                      className={inputClass}
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="set-tagline" className="block text-xs text-[#D6CFC5]">
                      Tagline
                    </label>
                    <input
                      id="set-tagline"
                      type="text"
                      value={sTagline}
                      onChange={(e) => setSTagline(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="set-email" className="block text-xs text-[#D6CFC5]">
                      Public Contact Email
                    </label>
                    <input
                      id="set-email"
                      type="email"
                      value={sEmail}
                      onChange={(e) => setSEmail(e.target.value)}
                      className={inputClass}
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="set-wa" className="block text-xs text-[#D6CFC5]">
                      WhatsApp Number (digits only)
                    </label>
                    <input
                      id="set-wa"
                      type="tel"
                      placeholder="9198XXXXXXXX"
                      value={sWhatsapp}
                      onChange={(e) => setSWhatsapp(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="set-location" className="block text-xs text-[#D6CFC5]">
                      Studio Location
                    </label>
                    <input
                      id="set-location"
                      type="text"
                      value={sLocation}
                      onChange={(e) => setSLocation(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="set-url" className="block text-xs text-[#D6CFC5]">
                      Canonical Site URL
                    </label>
                    <input
                      id="set-url"
                      type="url"
                      placeholder="https://nexora.pages.dev"
                      value={sUrl}
                      onChange={(e) => setSUrl(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={sBusy}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#C8A97E] px-6 text-xs font-medium text-[#0B0B0D] hover:bg-[#D9BE97] disabled:opacity-60 cursor-pointer"
                >
                  {sBusy ? 'Saving...' : 'Save Site Settings'}
                </button>
              </form>
            </div>
          )}

          {/* TAB 7: FIREBASE INFO & STORAGE RULES */}
          {activeTab === 'firebase' && (
            <div className="mt-8 rounded-xl border border-[#26262B] bg-[#111114] p-6 sm:p-8 space-y-6">
              <div className="space-y-1">
                <h2 className="font-editorial text-3xl font-medium text-[#F5F0E8]">
                  Firebase Configuration & Storage Rules
                </h2>
                <p className="text-sm text-[#B8B1A6]">
                  Connected to Google AI Studio&apos;s native Firebase Firestore and Authentication.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-xs">
                <div className="rounded-lg border border-[#26262B] bg-[#0B0B0D] p-4 space-y-1">
                  <p className="uppercase tracking-[0.12em] text-[#8A8378]">Project ID</p>
                  <p className="font-mono text-[#F5F0E8] break-all">{FIREBASE_META.projectId}</p>
                </div>
                <div className="rounded-lg border border-[#26262B] bg-[#0B0B0D] p-4 space-y-1">
                  <p className="uppercase tracking-[0.12em] text-[#8A8378]">Firestore Database ID</p>
                  <p className="font-mono text-[#F5F0E8] break-all">{FIREBASE_META.databaseId}</p>
                </div>
                <div className="rounded-lg border border-[#26262B] bg-[#0B0B0D] p-4 space-y-1">
                  <p className="uppercase tracking-[0.12em] text-[#8A8378]">Storage Bucket</p>
                  <p className="font-mono text-[#F5F0E8] break-all">{FIREBASE_META.storageBucket}</p>
                </div>
                <div className="rounded-lg border border-[#26262B] bg-[#0B0B0D] p-4 space-y-1">
                  <p className="uppercase tracking-[0.12em] text-[#8A8378]">Auth Domain</p>
                  <p className="font-mono text-[#F5F0E8] break-all">{FIREBASE_META.authDomain}</p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium text-[#F5F0E8]">
                  Firebase Storage Rules (for Admin Image Uploads)
                </p>
                <p className="text-xs leading-relaxed text-[#B8B1A6]">
                  Apply these rules in Firebase Console → Storage → Rules so only verified NEXORA
                  administrators can upload images to <code className="font-mono">projects/</code>{' '}
                  and <code className="font-mono">templates/</code>.
                </p>
                <pre className="overflow-x-auto rounded-lg border border-[#26262B] bg-[#0B0B0D] p-4 font-mono text-[11px] leading-relaxed text-[#D6CFC5]">
                  {STORAGE_RULES_SNIPPET}
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
