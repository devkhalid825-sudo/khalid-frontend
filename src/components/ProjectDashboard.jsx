'use client';

import { MAIN_CATEGORIES, SUBCATEGORIES, EXTRA_CATEGORY, PILLARS, parseCategories, hasCategory, getPillars } from '../constants/projectCategories';
import { useState, useEffect, useCallback, useMemo } from 'react';
import { apiCall, API_BASE_URL, BACKEND_ORIGIN } from '../utils/api';
import { getAdminToken } from '../utils/auth';
import {
  isVideoFile,
  tagUploadedMediaUrl,
  createLocalPreviewUrl,
  stripVideoHash,
  getYoutubeEmbedUrl,
  getMediaKind,
  isYoutubeShort,
  splitMediaList,
  DashboardMediaThumb,
  MAX_VIDEO_BYTES,
} from '../utils/projectMedia';
import { FiPlus, FiEdit2, FiTrash2, FiX, FiSave, FiUpload, FiChevronUp, FiChevronDown, FiChevronLeft, FiChevronRight, FiMove, FiImage, FiEye, FiEyeOff } from '@/components/ui/Icons';
import HtmlEditor from './ui/HtmlEditor';
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

const categories = [...MAIN_CATEGORIES, EXTRA_CATEGORY];

const FILTER_TABS = [{ key: 'all', label: 'All' }, ...PILLARS, { key: EXTRA_CATEGORY, label: 'Extra' }];
const PILLAR_LABEL = Object.fromEntries(FILTER_TABS.map((t) => [t.key, t.label]));
const ALL_OFFICIAL_SUBS = [...new Set(Object.values(SUBCATEGORIES).flat())];
const UNTAGGED_SUB = '__untagged__';

export const defaultSectionOrder = ['storyBlocks', 'thumbnails', 'stills', 'clientReview', 'results', 'process', 'content'];

import { isProjectHidden } from '../utils/projectVisibility';
import { stripHtml } from '@/utils/formatTitle';
export { isProjectHidden };

export const normalizeSectionOrder = (order) => {
  if (!order || !Array.isArray(order) || order.length === 0) return [...defaultSectionOrder];
  const list = [];
  for (const item of order) {
    if (item === 'gallery') {
      if (!list.includes('thumbnails')) list.push('thumbnails');
      if (!list.includes('stills')) list.push('stills');
    } else {
      if (!list.includes(item)) list.push(item);
    }
  }
  if (!list.includes('thumbnails') && !list.includes('stills')) {
    list.splice(1, 0, 'thumbnails', 'stills');
  } else {
    if (!list.includes('thumbnails')) list.push('thumbnails');
    if (!list.includes('stills')) list.push('stills');
  }
  // Older projects were saved before the Client Review section existed: add it after stills.
  if (!list.includes('clientReview')) {
    const stillsIdx = list.indexOf('stills');
    list.splice(stillsIdx >= 0 ? stillsIdx + 1 : list.length, 0, 'clientReview');
  }
  return list;
};

export const resolvePreviewUrl = (src) => {
  if (!src || typeof src !== 'string') return '';
  const s = src.trim();
  if (s.startsWith('blob:') || s.startsWith('data:')) return s;
  if (s.includes('elipsestudio.com/photo-') || s.includes('elipsestudio.com/premium_photo-')) {
    return s.replace(/https?:\/\/elipsestudio\.com\//, 'https://images.unsplash.com/');
  }
  const uploadIdMatch = s.match(/(?:\/uploads\/media\/)(\d+)\.[a-zA-Z0-9]+$/);
  if (uploadIdMatch) {
    return `${BACKEND_ORIGIN}/media/${uploadIdMatch[1]}`;
  }
  if (s.includes('/media/')) {
    const match = s.match(/(\/media\/.*)$/);
    if (match) return `${BACKEND_ORIGIN}${match[1]}`;
  }
  if (s.includes('/uploads/')) {
    const match = s.match(/(\/uploads\/.*)$/);
    if (match) return `${BACKEND_ORIGIN}${match[1]}`;
  }
  if (s.startsWith('http://') || s.startsWith('https://')) {
    return s;
  }
  return s ? `${BACKEND_ORIGIN}/${s.replace(/^\//, '')}` : '';
};

const emptyForm = {
  title: '', subtitle: '', metaTitle: '', metaDescription: '', category: '',
  image: '', video: '', heroImage: '', heroVideo: '', heroType: 'image',
  heroAspectRatio: 'video', tickerWords: '',
  path: '', description: '',
  client: '', service: '', duration: '', deliverables: '',
  overviewHeading: '', overviewText: '', challengeHeading: '', challengeText: '',
  storyBlocks: [
    {
      tag: 'Overview',
      heading: '',
      text: '',
      image: '',
      position: 'left',
    },
    {
      tag: 'The challenge',
      heading: '',
      text: '',
      image: '',
      position: 'right',
    },
  ],
  galleryThumbnails: '',
  galleryStills: '',
  galleryCategories: [{ name: '', images: '' }],
  results: [],
  processSteps: [],
  sectionOrder: defaultSectionOrder,
  videoTabs: [],
  ctaUrl: '', ctaText: '',
  heroIntroText: '',
  heroStars: 5,
  heroReviewTitle: '',
  heroReviewSubtitle: '',
  heroQuoteText: '',
  heroQuoteAuthor: '',
  crHeading: '', crVideo: '', crName: '', crRole: '', crQuote: '', crLogo: '', crLogoWhite: false,
  thumbnailsHeading: '',
  thumbnailsEyebrow: '',
  stillsHeading: '',
  stillsEyebrow: '',
  resultsHeading: '',
  resultsEyebrow: '',
  processHeading: '',
  processEyebrow: '',
  creditsEyebrow: '',
  creditsHeading: '',
  creditsToolsLabel: '',
  creditsTools: '',
  creditsAgency: '',
  faqHeading: '',
  faqItems: [],
  calloutEyebrow: '',
  calloutHeadline: '',
  calloutBody: '',
  calloutButtonText: '',
  calloutButtonUrl: '',
  targetKeywords: '',
  customSchema: '',
  hidden: false,
};

const demoData = {
  title: 'Enterprise VR Training & Simulation',
  subtitle: 'High-fidelity 3D product visualization and CGI animation pipeline cutting campaign turnaround by 70%.',
  heroAspectRatio: 'video',
  tickerWords: '3D PRODUCT • CGI ANIMATION • UNREAL ENGINE 5 • PHOTOREALISM • VFX',
  category: 'VR, Animation',
  path: '/project/enterprise-vr-training',
  client: 'Enterprise VR Corp',
  service: 'VR Training & Simulation',
  duration: '6 weeks',
  deliverables: 'Interactive VR Environment, 3D Assets, Analytics',
  overviewHeading: 'Enterprise VR Training & Simulation',
  overviewText: 'The VR Training project revolutionizes workforce development through immersive simulation. Our objective was to create a safe, repeatable, and photorealistic virtual environment where professionals can practice complex procedures, from industrial safety protocols to high-stakes medical interventions, with zero real-world risk.',
  challengeHeading: 'Training Realism',
  challengeText: 'Balancing technical accuracy with a seamless user experience is critical for effective training. We had to ensure that every interactive element responded with realistic physics and that the feedback loop—whether success or failure—provided clear, actionable data for the trainee.',
  storyBlocks: [
    {
      tag: 'Overview',
      heading: 'Enterprise VR Training & Simulation',
      text: 'The VR Training project revolutionizes workforce development through immersive simulation. Our objective was to create a safe, repeatable, and photorealistic virtual environment where professionals can practice complex procedures, from industrial safety protocols to high-stakes medical interventions, with zero real-world risk.',
      image: 'https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?w=1200',
      position: 'left',
    },
    {
      tag: 'The challenge',
      heading: 'Training Realism',
      text: 'Balancing technical accuracy with a seamless user experience is critical for effective training. We had to ensure that every interactive element responded with realistic physics and that the feedback loop—whether success or failure—provided clear, actionable data for the trainee.',
      image: 'https://images.unsplash.com/photo-1622979135225-d2ba269bc1df?w=1200',
      position: 'right',
    },
  ],
  galleryThumbnails: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=1200, https://images.unsplash.com/photo-1576633587382-13ddf37b1fc1?w=1200, https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=1200',
  galleryStills: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200, https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200, https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200',
  galleryCategories: [],
  results: [
    { stat: '4k', label: 'Retention', desc: 'Safe simulation environment for high-stakes procedural training' },
    { stat: '4k', label: 'Retention', desc: 'Safe simulation environment for high-stakes procedural training' },
    { stat: '4k', label: 'Retention', desc: 'Safe simulation environment for high-stakes procedural training' },
  ],
  processSteps: [
    { step: '01', phase: 'Research', title: 'Research', desc: 'Training needs analysis and subject matter expert consultations for scenario accuracy' },
    { step: '02', phase: 'Research', title: 'Research', desc: 'Training needs analysis and subject matter expert consultations for scenario accuracy' },
    { step: '03', phase: 'Research', title: 'Research', desc: 'Training needs analysis and subject matter expert consultations for scenario accuracy' },
    { step: '04', phase: 'Research', title: 'Research', desc: 'Training needs analysis and subject matter expert consultations for scenario accuracy' },
  ],
  sectionOrder: defaultSectionOrder,
  description: '<h2>Project Background</h2><p>Enterprise VR Training represents a leap forward in high-stakes procedural learning. By replacing passive manuals with photorealistic, physics-driven simulations, learners gain real-time tactical muscle memory with zero real-world risk.</p>',
  ctaUrl: '/contact',
  ctaText: 'Start a project',
  videoTabs: [],
};

const iconBtn = 'h-9 w-9 inline-flex items-center justify-center rounded-lg transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#4169E1]';

const SortableProjectItem = ({ project, onEdit, onDelete, onMoveUp, onMoveDown, onToggleHide, isFirst, isLast, activeSubcategory, onSelectSubcategory }) => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: project.id });
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.4 : 1, zIndex: isDragging ? 10 : 1, position: 'relative' };
  const isHidden = isProjectHidden(project);
  const title = stripHtml(project.title);
  const pillars = getPillars(project.category);
  const details = parseCategories(project.category).filter((c) => !MAIN_CATEGORIES.includes(c) && c !== EXTRA_CATEGORY);

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`bg-white border rounded-xl px-3 py-3 md:px-4 transition-colors flex flex-wrap sm:flex-nowrap items-center gap-3 md:gap-4 ${isDragging ? 'border-[#4169E1]' : isHidden ? 'border-amber-500/40' : 'border-[#E5E7EB] hover:border-[#4169E1]/60'}`}
    >
      <div {...attributes} {...listeners} aria-label={`Drag to reorder ${title}`} className="cursor-grab active:cursor-grabbing p-1 text-[#4B5563] hover:text-[#111827] transition-colors shrink-0">
        <FiMove className="text-base" />
      </div>
      <div className="w-20 h-12 md:w-24 md:h-14 rounded-lg overflow-hidden bg-[#F3F4F6] shrink-0 relative">
        {project.image ? (
          <DashboardMediaThumb url={project.image} resolveUrl={resolvePreviewUrl} showBadge={false} />
        ) : project.video ? (
          <DashboardMediaThumb url={project.video} resolveUrl={resolvePreviewUrl} showBadge={false} />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#4B5563]"><FiImage size={18} /></div>
        )}
      </div>
      <div className="flex-1 min-w-0 basis-40">
        <h4 className={`text-sm md:text-[15px] font-semibold truncate ${isHidden ? 'text-[#4B5563]' : 'text-[#111827]'}`} title={title}>{title}</h4>
        <div className="flex flex-wrap items-center gap-1.5 mt-1.5 text-xs">
          {pillars.map((key) => (
            <span key={key} className={`px-2 py-0.5 rounded-md font-medium ${key === EXTRA_CATEGORY ? 'bg-[#F3F4F6] text-[#4B5563]' : 'bg-[#EEF2FF] text-[#2F4FC4]'}`}>{PILLAR_LABEL[key]}</span>
          ))}
          {details.map((d) => {
            const isActiveSub = activeSubcategory && activeSubcategory !== 'all' && activeSubcategory !== UNTAGGED_SUB && activeSubcategory.toLowerCase() === d.toLowerCase();
            return (
              <button
                key={d}
                type="button"
                onClick={() => onSelectSubcategory?.(isActiveSub ? 'all' : d)}
                title={isActiveSub ? `Clear ${d} filter` : `Filter by ${d}`}
                className={`px-2 py-0.5 rounded-md border transition-colors cursor-pointer ${isActiveSub ? 'border-[#4169E1] bg-[#EEF2FF] text-[#2F4FC4] font-medium' : 'border-[#D1D5DB] text-[#4B5563] hover:border-[#4169E1]/70 hover:text-[#111827]'}`}
              >
                {d}
              </button>
            );
          })}
          {isHidden && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-800 font-medium"><FiEyeOff size={11} /> Hidden</span>
          )}
          <span className="hidden md:inline min-w-0 truncate max-w-[320px] text-[#4B5563]" title={project.path}>{project.path}</span>
        </div>
      </div>
      <div className="flex items-center gap-1 shrink-0 ml-auto">
        <button type="button" onClick={() => onMoveUp(project.id)} disabled={isFirst} aria-label={`Move ${title} up`} title="Move up" className={`${iconBtn} text-[#4B5563] hover:text-[#111827] hover:bg-[#F3F4F6] disabled:opacity-25 disabled:cursor-not-allowed`}><FiChevronUp size={16} /></button>
        <button type="button" onClick={() => onMoveDown(project.id)} disabled={isLast} aria-label={`Move ${title} down`} title="Move down" className={`${iconBtn} text-[#4B5563] hover:text-[#111827] hover:bg-[#F3F4F6] disabled:opacity-25 disabled:cursor-not-allowed`}><FiChevronDown size={16} /></button>
        <button
          type="button"
          onClick={() => onToggleHide(project)}
          aria-label={isHidden ? `Show ${title} on website` : `Hide ${title} from website`}
          title={isHidden ? 'Hidden from website (click to show)' : 'Visible on website (click to hide)'}
          className={`${iconBtn} ${isHidden ? 'text-amber-800 bg-amber-500/15 hover:bg-amber-500/25' : 'text-[#4B5563] hover:text-[#111827] hover:bg-[#F3F4F6]'}`}
        >
          {isHidden ? <FiEyeOff size={16} /> : <FiEye size={16} />}
        </button>
        <button type="button" onClick={() => onEdit(project)} aria-label={`Edit ${title}`} title="Edit" className={`${iconBtn} text-[#4B5563] hover:text-[#111827] hover:bg-[#F3F4F6]`}><FiEdit2 size={16} /></button>
        <button type="button" onClick={() => onDelete(project.id)} aria-label={`Delete ${title}`} title="Delete" className={`${iconBtn} text-red-600 hover:text-red-700 hover:bg-red-500/15`}><FiTrash2 size={16} /></button>
      </div>
    </div>
  );
};

const SectionCard = ({ title, icon, children }) => (
  <div className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden">
    <div className="flex items-center gap-2 px-4 md:px-6 py-3 bg-[#F9FAFB] border-b border-[#E5E7EB]">
      {icon && <span className="text-[#3558D4] text-xs">{icon}</span>}
      <span className="text-[#111827] text-[11px] font-bold uppercase tracking-wider">{title}</span>
    </div>
    <div className="p-4 md:p-6 space-y-4">{children}</div>
  </div>
);

const ProjectDashboard = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ ...emptyForm });
  const [saving, setSaving] = useState(false);
  // null = auto-detect (custom if the saved path isn't a plain /project/slug); true/false = user toggled
  const [customPathOverride, setCustomPathOverride] = useState(null);
  const isCustomPath = customPathOverride ?? Boolean(form.path && !/^\/project\/[a-z0-9-]*$/.test(form.path));
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedVideoFile, setSelectedVideoFile] = useState(null);
  const [selectedHeroFile, setSelectedHeroFile] = useState(null);
  const [selectedHeroVideoFile, setSelectedHeroVideoFile] = useState(null);
  const [videoTabFiles, setVideoTabFiles] = useState({});
  const [storyBlockFiles, setStoryBlockFiles] = useState({});
  const [mediaBlobMap, setMediaBlobMap] = useState({});
  const [thumbUrlDraft, setThumbUrlDraft] = useState('');
  const [stillUrlDraft, setStillUrlDraft] = useState('');
  const [crVideoFile, setCrVideoFile] = useState(null);
  const [crLogoFile, setCrLogoFile] = useState(null);
  const [msg, setMsg] = useState('');
  const [categoryTab, setCategoryTab] = useState('all');
  const [subcategoryTab, setSubcategoryTab] = useState('all');
  const [search, setSearch] = useState('');
  const token = getAdminToken();

  const fetchProjects = async () => {
    setLoading(true);
    const { data, status } = await apiCall('/projects', 'GET');
    if (status === 200) setProjects(data);
    else setMsg('Failed to load projects');
    setLoading(false);
  };
  // Standard fetch-on-mount: fetchProjects's setState calls only run after
  // its awaited request settles, not synchronously within this effect.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { fetchProjects(); }, []);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }));

  const persistOrder = useCallback(async (ordered) => {
    const items = ordered.map((p, i) => ({ id: p.id, position: i }));
    const { status } = await apiCall('/projects/reorder', 'PUT', { items }, token);
    if (status !== 200) { setMsg('Failed to save order'); setTimeout(() => setMsg(''), 3000); }
  }, [token]);

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    setProjects((prev) => {
      const oldIndex = prev.findIndex((p) => p.id === active.id);
      const newIndex = prev.findIndex((p) => p.id === over.id);
      if (oldIndex === -1 || newIndex === -1) return prev;
      const updated = [...prev];
      const [moved] = updated.splice(oldIndex, 1);
      updated.splice(newIndex, 0, moved);
      persistOrder(updated);
      return updated;
    });
  };

  const tabCounts = useMemo(() => {
    const counts = { all: projects.length };
    projects.forEach((p) => getPillars(p.category).forEach((k) => { counts[k] = (counts[k] || 0) + 1; }));
    return counts;
  }, [projects]);

  const subcategoryTabs = useMemo(() => {
    const inPillar = categoryTab === 'all'
      ? projects
      : projects.filter((p) => getPillars(p.category).includes(categoryTab));

    const official = SUBCATEGORIES[categoryTab] || null;
    const extras = [];
    const seen = new Set((official || ALL_OFFICIAL_SUBS).map((s) => s.toLowerCase()));
    inPillar.forEach((p) => {
      parseCategories(p.category).forEach((c) => {
        if (MAIN_CATEGORIES.includes(c) || c === EXTRA_CATEGORY) return;
        const low = c.toLowerCase();
        if (!seen.has(low)) {
          seen.add(low);
          extras.push(c);
        }
      });
    });

    const candidateList = official
      ? [...official, ...extras]
      : categoryTab === 'all'
        ? [...ALL_OFFICIAL_SUBS, ...extras]
        : extras;

    const mapped = candidateList
      .map((label) => ({
        key: label,
        label,
        count: inPillar.filter((p) => hasCategory(p.category, label)).length,
      }))
      .filter((item) => official || item.count > 0);

    if (mapped.length === 0) return [];

    const untaggedCount = inPillar.filter((p) => !candidateList.some((s) => hasCategory(p.category, s))).length;

    return [
      { key: 'all', label: 'All', count: inPillar.length },
      ...mapped,
      ...(untaggedCount > 0 ? [{ key: UNTAGGED_SUB, label: 'No subcategory', count: untaggedCount }] : []),
    ];
  }, [projects, categoryTab]);

  const shownProjects = useMemo(() => {
    const q = search.trim().toLowerCase();
    const activeSubKeys = subcategoryTabs
      .filter((t) => t.key !== 'all' && t.key !== UNTAGGED_SUB)
      .map((t) => t.key);
    return projects.filter((p) => {
      if (categoryTab !== 'all' && !getPillars(p.category).includes(categoryTab)) return false;
      if (subcategoryTab === UNTAGGED_SUB) {
        if (activeSubKeys.some((s) => hasCategory(p.category, s))) return false;
      } else if (subcategoryTab !== 'all') {
        if (!hasCategory(p.category, subcategoryTab)) return false;
      }
      if (q && !`${stripHtml(p.title)} ${p.category || ''} ${p.path || ''}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [projects, categoryTab, subcategoryTab, subcategoryTabs, search]);

  // Moves past the neighbouring row on screen, so it also works inside a category tab.
  const moveProject = (id, direction) => {
    const at = shownProjects.findIndex((p) => p.id === id);
    const neighbour = shownProjects[at + direction];
    if (at === -1 || !neighbour) return;
    const updated = projects.filter((p) => p.id !== id);
    const target = updated.findIndex((p) => p.id === neighbour.id);
    updated.splice(direction > 0 ? target + 1 : target, 0, shownProjects[at]);
    setProjects(updated);
    persistOrder(updated);
  };

  const generatePath = (title) => '/project/' + title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  const handleTitleChange = (e) => {
    const title = e.target.value;
    setForm(f => ({ ...f, title, path: (editing || isCustomPath) ? f.path : generatePath(title) }));
  };

  const openNewForm = () => {
    setCustomPathOverride(null);
    setEditing(null);
    setForm({
      ...emptyForm,
      storyBlocks: emptyForm.storyBlocks.map(b => ({ ...b })),
      results: emptyForm.results.map(r => ({ ...r })),
      processSteps: emptyForm.processSteps.map(p => ({ ...p })),
      videoTabs: [],
      sectionOrder: [...defaultSectionOrder],
    });
    setStoryBlockFiles({});
    setSelectedFile(null);
    setSelectedVideoFile(null);
    setSelectedHeroFile(null);
    setSelectedHeroVideoFile(null);
    setVideoTabFiles({});
    setMediaBlobMap({});
    setThumbUrlDraft('');
    setStillUrlDraft('');
    setCrVideoFile(null);
    setCrLogoFile(null);
    setShowForm(true);
  };

  const parseJSON = (val, fallback) => { if (!val) return fallback; try { return typeof val === 'string' ? JSON.parse(val) : val; } catch { return fallback; } };

  const openEditForm = (project) => {
    setCustomPathOverride(null);
    setEditing(project);
    const parsedSections = parseJSON(project.sections, []);
    let storyBlocks = [];
    let sectionOrder = [...defaultSectionOrder];

    if (Array.isArray(parsedSections) && parsedSections.length > 0) {
      if (parsedSections[0]?.sectionOrder && Array.isArray(parsedSections[0].sectionOrder)) {
        sectionOrder = normalizeSectionOrder(parsedSections[0].sectionOrder);
      }
      const validStorySections = parsedSections.filter(s =>
        !s.isMetaOnly && (
          (s.heading && s.heading.trim().length > 0) ||
          (s.text && s.text.trim().length > 0) ||
          (s.content && s.content.trim().length > 0) ||
          (s.image && s.image.trim().length > 0)
        )
      );
      storyBlocks = validStorySections.map((s, idx) => ({
        tag: s.tag || (idx === 0 ? 'Overview' : (idx === 1 ? 'The challenge' : `Section ${idx + 1}`)),
        heading: s.heading !== undefined ? s.heading : '',
        text: s.text || s.content || '',
        image: s.image || '',
        mediaFormat: s.mediaFormat || '',
        position: s.position || (idx % 2 === 0 ? 'left' : 'right'),
      }));
    } else {
      const ovText = (project.overviewText || '').trim();
      const chText = (project.challengeText || '').trim();
      storyBlocks = [];
      if (ovText || (project.overviewHeading && project.overviewHeading.trim().length > 0)) {
        storyBlocks.push({
          tag: 'Overview',
          heading: project.overviewHeading || '',
          text: ovText,
          image: '',
          position: 'left',
        });
      }
      if (chText || (project.challengeHeading && project.challengeHeading.trim().length > 0)) {
        storyBlocks.push({
          tag: 'The challenge',
          heading: project.challengeHeading || '',
          text: chText,
          image: '',
          position: 'right',
        });
      }
    }

    const rawCats = parseJSON(project.galleryCategories, []);
    let galleryThumbnails = '';
    let galleryStills = '';
    const otherCats = [];

    if (Array.isArray(rawCats)) {
      rawCats.forEach(c => {
        const imgs = Array.isArray(c.images) ? c.images.join(', ') : (c.images || '');
        if (c.type === 'thumbnails' || c.name === 'Thumbnails') {
          galleryThumbnails = galleryThumbnails ? `${galleryThumbnails}, ${imgs}` : imgs;
        } else if (c.type === 'stills' || c.name === 'Still Images' || c.name === 'Still Renders') {
          galleryStills = galleryStills ? `${galleryStills}, ${imgs}` : imgs;
        } else if (c.name) {
          otherCats.push(c);
        }
      });
    }

    const firstSec = (Array.isArray(parsedSections) && parsedSections.length > 0) ? parsedSections[0] : (storyBlocks[0] || {});
    const subtitle = firstSec.subtitle !== undefined ? firstSec.subtitle : (project.subtitle || project.metaDescription || '');
    const heroAspectRatio = firstSec.heroAspectRatio !== undefined ? firstSec.heroAspectRatio : (project.heroAspectRatio || 'video');
    const tickerWords = firstSec.tickerWords !== undefined ? firstSec.tickerWords : (project.tickerWords || '');

    setForm({
      title: project.title || '',
      subtitle,
      metaTitle: project.metaTitle || '',
      metaDescription: project.metaDescription || '',
      category: project.category || 'Configurator',
      image: project.image || '',
      video: project.video || '',
      heroImage: project.heroImage || '',
      heroVideo: project.heroVideo || '',
      heroType: (project.heroVideo && !project.heroImage) ? 'video' : 'image',
      heroAspectRatio,
      tickerWords,
      path: project.path || '',
      description: project.description || '',
      client: project.client || '',
      service: project.service || '',
      duration: project.duration || '',
      deliverables: project.deliverables || '',
      overviewHeading: storyBlocks[0]?.heading || '',
      overviewText: storyBlocks[0]?.text || '',
      challengeHeading: storyBlocks[1]?.heading || '',
      challengeText: storyBlocks[1]?.text || '',
      storyBlocks,
      galleryThumbnails,
      galleryStills,
      galleryCategories: otherCats.length > 0 ? otherCats : [{ name: '', images: '' }],
      results: parseJSON(project.results, []),
      processSteps: parseJSON(project.processSteps, []),
      sectionOrder,
      videoTabs: (() => {
        const hasProjectVideoTabs = project.videoTabs !== undefined && project.videoTabs !== null;
        let vts = hasProjectVideoTabs ? parseJSON(project.videoTabs, []) : (firstSec.videoTabs || []);
        if (Array.isArray(vts)) {
          vts = vts.filter(t => t && t.url && typeof t.url === 'string' && t.url.trim().length > 0);
        }
        return Array.isArray(vts) ? vts : [];
      })(),
      ctaUrl: firstSec.ctaUrl !== undefined ? firstSec.ctaUrl : (project.ctaUrl || ''),
      ctaText: firstSec.ctaText !== undefined ? firstSec.ctaText : (project.ctaText || ''),
      heroIntroText: firstSec.heroIntroText !== undefined ? firstSec.heroIntroText : (project.heroIntroText || ''),
      heroStars: firstSec.heroStars !== undefined ? firstSec.heroStars : (project.heroStars || 5),
      heroReviewTitle: firstSec.heroReviewTitle !== undefined ? firstSec.heroReviewTitle : (project.heroReviewTitle || ''),
      heroReviewSubtitle: firstSec.heroReviewSubtitle !== undefined ? firstSec.heroReviewSubtitle : (project.heroReviewSubtitle || ''),
      heroQuoteText: firstSec.heroQuoteText !== undefined ? firstSec.heroQuoteText : (project.heroQuoteText || ''),
      heroQuoteAuthor: firstSec.heroQuoteAuthor !== undefined ? firstSec.heroQuoteAuthor : (project.heroQuoteAuthor || ''),
      crHeading: firstSec.clientReview?.heading || '',
      crVideo: firstSec.clientReview?.video || '',
      crName: firstSec.clientReview?.name || '',
      crRole: firstSec.clientReview?.role || '',
      crQuote: firstSec.clientReview?.quote || '',
      crLogo: firstSec.clientReview?.logo || '',
      crLogoWhite: Boolean(firstSec.clientReview?.logoWhite),
      thumbnailsHeading: firstSec.thumbnailsHeading !== undefined ? firstSec.thumbnailsHeading : (project.thumbnailsHeading || ''),
      thumbnailsEyebrow: firstSec.thumbnailsEyebrow !== undefined ? firstSec.thumbnailsEyebrow : (project.thumbnailsEyebrow || ''),
      stillsHeading: firstSec.stillsHeading !== undefined ? firstSec.stillsHeading : (project.stillsHeading || ''),
      stillsEyebrow: firstSec.stillsEyebrow !== undefined ? firstSec.stillsEyebrow : (project.stillsEyebrow || ''),
      resultsHeading: firstSec.resultsHeading !== undefined ? firstSec.resultsHeading : (project.resultsHeading || ''),
      resultsEyebrow: firstSec.resultsEyebrow !== undefined ? firstSec.resultsEyebrow : (project.resultsEyebrow || ''),
      processHeading: firstSec.processHeading !== undefined ? firstSec.processHeading : (project.processHeading || ''),
      processEyebrow: firstSec.processEyebrow !== undefined ? firstSec.processEyebrow : (project.processEyebrow || ''),
      creditsEyebrow: firstSec.creditsEyebrow !== undefined ? firstSec.creditsEyebrow : (project.creditsEyebrow || ''),
      creditsHeading: firstSec.creditsHeading !== undefined ? firstSec.creditsHeading : (project.creditsHeading || ''),
      creditsToolsLabel: firstSec.creditsToolsLabel !== undefined ? firstSec.creditsToolsLabel : (project.creditsToolsLabel || ''),
      creditsTools: firstSec.creditsTools !== undefined ? firstSec.creditsTools : (project.creditsTools || ''),
      creditsAgency: firstSec.creditsAgency !== undefined ? firstSec.creditsAgency : (project.creditsAgency || ''),
      faqHeading: firstSec.faqHeading !== undefined ? firstSec.faqHeading : (project.faqHeading || ''),
      faqItems: parseJSON(firstSec.faqItems || project.faqItems, []),
      calloutEyebrow: firstSec.calloutEyebrow !== undefined ? firstSec.calloutEyebrow : (project.calloutEyebrow || ''),
      calloutHeadline: firstSec.calloutHeadline !== undefined ? firstSec.calloutHeadline : (project.calloutHeadline || ''),
      calloutBody: firstSec.calloutBody !== undefined ? firstSec.calloutBody : (project.calloutBody || ''),
      calloutButtonText: firstSec.calloutButtonText !== undefined ? firstSec.calloutButtonText : (project.calloutButtonText || ''),
      calloutButtonUrl: firstSec.calloutButtonUrl !== undefined ? firstSec.calloutButtonUrl : (project.calloutButtonUrl || ''),
      targetKeywords: firstSec.targetKeywords !== undefined ? firstSec.targetKeywords : (project.targetKeywords || project.metaKeywords || ''),
      customSchema: firstSec.customSchema !== undefined ? firstSec.customSchema : (project.customSchema || ''),
      hidden: isProjectHidden(project),
    });
    setStoryBlockFiles({});
    setSelectedFile(null);
    setSelectedVideoFile(null);
    setSelectedHeroFile(null);
    setSelectedHeroVideoFile(null);
    setVideoTabFiles({});
    setMediaBlobMap({});
    setThumbUrlDraft('');
    setStillUrlDraft('');
    setCrVideoFile(null);
    setCrLogoFile(null);
    setShowForm(true);
  };

  const fillDemoData = () => {
    setForm({
      ...emptyForm,
      ...demoData,
      storyBlocks: demoData.storyBlocks.map(b => ({ ...b })),
      results: demoData.results.map(r => ({ ...r })),
      processSteps: demoData.processSteps.map(p => ({ ...p })),
      videoTabs: demoData.videoTabs.map(v => ({ ...v })),
      sectionOrder: [...demoData.sectionOrder],
    });
    setStoryBlockFiles({});
    setSelectedFile(null);
    setSelectedVideoFile(null);
    setSelectedHeroFile(null);
    setSelectedHeroVideoFile(null);
    setVideoTabFiles({});
    setMediaBlobMap({});
    setThumbUrlDraft('');
    setStillUrlDraft('');
    setMsg('Demo data loaded — Enterprise VR Training & Simulation');
    setTimeout(() => setMsg(''), 4000);
  };

  const updateArray = (key, index, field, value) => {
    setForm(f => {
      const arr = [...f[key]];
      if (!arr[index]) arr[index] = {};
      arr[index] = { ...arr[index], [field]: value };
      return { ...f, [key]: arr };
    });
  };

  const reindexFileMapOnRemove = (setter, removeIdx) => {
    setter(prev => {
      const next = {};
      Object.entries(prev).forEach(([k, v]) => {
        const n = Number(k);
        if (n < removeIdx) next[n] = v;
        else if (n > removeIdx) next[n - 1] = v;
      });
      return next;
    });
  };

  const reindexFileMapOnSwap = (setter, a, b) => {
    setter(prev => {
      const next = { ...prev };
      const va = prev[a];
      const vb = prev[b];
      if (vb !== undefined) next[a] = vb; else delete next[a];
      if (va !== undefined) next[b] = va; else delete next[b];
      return next;
    });
  };

  const addArrayItem = (key, template) => setForm(f => ({ ...f, [key]: [...f[key], { ...template }] }));
  const removeArrayItem = (key, index) => {
    if (key === 'storyBlocks') reindexFileMapOnRemove(setStoryBlockFiles, index);
    if (key === 'videoTabs') reindexFileMapOnRemove(setVideoTabFiles, index);
    setForm(f => ({ ...f, [key]: f[key].filter((_, i) => i !== index) }));
  };

  const moveArrayItem = (key, index, direction) => {
    const targetIndex = index + direction;
    if (targetIndex < 0) return;
    setForm(f => {
      const arr = [...f[key]];
      if (targetIndex >= arr.length) return f;
      if (key === 'storyBlocks') reindexFileMapOnSwap(setStoryBlockFiles, index, targetIndex);
      if (key === 'videoTabs') reindexFileMapOnSwap(setVideoTabFiles, index, targetIndex);
      const temp = arr[index];
      arr[index] = arr[targetIndex];
      arr[targetIndex] = temp;
      return { ...f, [key]: arr };
    });
  };

  const moveSectionOrder = (index, direction) => {
    setForm(f => {
      const currentOrder = f.sectionOrder || [...defaultSectionOrder];
      const targetIndex = index + direction;
      if (targetIndex < 0 || targetIndex >= currentOrder.length) return f;
      const newOrder = [...currentOrder];
      const temp = newOrder[index];
      newOrder[index] = newOrder[targetIndex];
      newOrder[targetIndex] = temp;
      return { ...f, sectionOrder: newOrder };
    });
  };

  const moveGalleryImage = (key, idx, direction) => {
    const urls = splitMediaList(form[key]);
    const targetIdx = idx + direction;
    if (targetIdx < 0 || targetIdx >= urls.length) return;
    const temp = urls[idx];
    urls[idx] = urls[targetIdx];
    urls[targetIdx] = temp;
    setForm(f => ({ ...f, [key]: urls.join(', ') }));
  };

  const appendGalleryFiles = (key, fileList) => {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    const valid = [];
    for (const file of files) {
      if (isVideoFile(file) && file.size > MAX_VIDEO_BYTES) {
        setMsg(`Video "${file.name}" is ${(file.size / 1024 / 1024).toFixed(1)}MB — max 50MB. Please compress it first.`);
        continue;
      }
      valid.push(file);
    }
    if (!valid.length) return;
    const addedMap = {};
    const addedUrls = valid.map((f) => {
      const u = createLocalPreviewUrl(f);
      addedMap[u] = f;
      return u;
    });
    setMediaBlobMap((prev) => ({ ...prev, ...addedMap }));
    setForm((f) => {
      const existing = splitMediaList(f[key]);
      return { ...f, [key]: [...existing, ...addedUrls].join(', ') };
    });
  };

  const appendGalleryUrlsFromDraft = (key, draftValue, clearDraft) => {
    const toAdd = splitMediaList(draftValue);
    if (!toAdd.length) return;
    setForm((f) => {
      const existing = splitMediaList(f[key]);
      return { ...f, [key]: [...existing, ...toAdd].join(', ') };
    });
    clearDraft('');
  };

  const uploadImage = async (file, type = 'projects') => {
    const currentToken = getAdminToken() || token;
    if (!currentToken) {
      throw new Error('Admin session expired. Please log in again.');
    }
    const fd = new FormData();
    fd.append('image', file);
    fd.append('type', type);

    const uploadRes = await fetch(`${API_BASE_URL}/upload?type=${type}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${currentToken}` },
      body: fd,
    });

    const ct = uploadRes.headers.get('content-type') || '';
    let uploadData = {};
    if (ct.includes('application/json')) {
      uploadData = await uploadRes.json();
    } else {
      const text = await uploadRes.text();
      try {
        uploadData = JSON.parse(text);
      } catch {
        if (uploadRes.status === 413) throw new Error('File size exceeds server limit.');
        if (uploadRes.status === 401) throw new Error('Admin session expired.');
        throw new Error(`Upload failed (${uploadRes.status})`);
      }
    }

    if (uploadRes.ok && uploadData.url) {
      return tagUploadedMediaUrl(uploadData.url, file);
    }
    throw new Error(uploadData.message || uploadData.error || `Upload failed (${uploadRes.status})`);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg('');

    let imageUrl = form.image;
    if (selectedFile) {
      setUploading(true);
      try {
        const url = await uploadImage(selectedFile, 'projects');
        if (url) imageUrl = url;
      } catch (err) {
        setMsg(`Image upload failed: ${err.message}`);
        setUploading(false);
        setSaving(false);
        return;
      }
      setUploading(false);
    }

    let videoUrl = form.video;
    if (selectedVideoFile) {
      setUploading(true);
      try {
        const url = await uploadImage(selectedVideoFile, 'projects');
        if (url) videoUrl = url;
      } catch (err) {
        setMsg(`Card video upload failed: ${err.message}`);
        setUploading(false);
        setSaving(false);
        return;
      }
      setUploading(false);
    }

    let heroImageUrl = form.heroImage;
    if (selectedHeroFile) {
      try {
        const url = await uploadImage(selectedHeroFile, 'projects');
        if (url) heroImageUrl = url;
      } catch (err) {
        setMsg(`Hero image upload failed: ${err.message}`);
        setSaving(false);
        return;
      }
    }

    let heroVideoUrl = form.heroVideo;
    if (selectedHeroVideoFile) {
      try {
        const url = await uploadImage(selectedHeroVideoFile, 'projects');
        if (url) heroVideoUrl = url;
      } catch (err) {
        setMsg(`Hero video upload failed: ${err.message}`);
        setSaving(false);
        return;
      }
    }

    // Upload Hero Video Tab files (if any tab picked a local video file)
    const updatedVideoTabs = [...(form.videoTabs || [])];
    for (let i = 0; i < updatedVideoTabs.length; i++) {
      const tabFile = videoTabFiles[i];
      if (tabFile) {
        try {
          const url = await uploadImage(tabFile, 'projects');
          if (url) updatedVideoTabs[i] = { ...updatedVideoTabs[i], url };
        } catch (err) {
          setMsg(`Video tab #${i + 1} upload failed: ${err.message}`);
          setSaving(false);
          return;
        }
      }
    }

    // Upload story block media (image or video)
    const updatedStoryBlocks = [...(form.storyBlocks || [])];
    for (let i = 0; i < updatedStoryBlocks.length; i++) {
      const file = storyBlockFiles[i];
      if (file) {
        try {
          const url = await uploadImage(file, 'projects');
          if (url) updatedStoryBlocks[i] = { ...updatedStoryBlocks[i], image: url };
        } catch (err) {
          setMsg(`Story block #${i + 1} media upload failed: ${err.message}`);
          setSaving(false);
          return;
        }
      }
    }

    // Upload thumbnail items (images, videos, YouTube URLs) in exact order
    const resolveGalleryList = async (csvString, draftString, label) => {
      const combined = [...splitMediaList(csvString), ...splitMediaList(draftString)];
      const resolved = [];
      for (const item of combined) {
        if (mediaBlobMap[item]) {
          const url = await uploadImage(mediaBlobMap[item], 'projects');
          if (url) resolved.push(url);
        } else if (!item.startsWith('blob:')) {
          resolved.push(item);
        } else {
          throw new Error(`A pending ${label} file lost its reference — please re-select it.`);
        }
      }
      return resolved;
    };

    let newThumbnailUrls = [];
    try {
      newThumbnailUrls = await resolveGalleryList(form.galleryThumbnails, thumbUrlDraft, 'thumbnail');
    } catch (err) {
      setMsg(`Thumbnail upload failed: ${err.message}`);
      setSaving(false);
      return;
    }

    let newStillUrls = [];
    try {
      newStillUrls = await resolveGalleryList(form.galleryStills, stillUrlDraft, 'still');
    } catch (err) {
      setMsg(`Still media upload failed: ${err.message}`);
      setSaving(false);
      return;
    }

    // Upload client review video / logo (only if a new file was picked; otherwise keep existing URL)
    let crVideoUrl = form.crVideo || '';
    if (crVideoFile) {
      try {
        const url = await uploadImage(crVideoFile, 'projects');
        if (url) crVideoUrl = url;
      } catch (err) {
        setMsg(`Client review video upload failed: ${err.message}`);
        setSaving(false);
        return;
      }
    }
    let crLogoUrl = form.crLogo || '';
    if (crLogoFile) {
      try {
        const url = await uploadImage(crLogoFile, 'projects');
        if (url) crLogoUrl = url;
      } catch (err) {
        setMsg(`Client review logo upload failed: ${err.message}`);
        setSaving(false);
        return;
      }
    }
    const clientReviewPayload = {
      heading: (form.crHeading || '').trim(),
      video: crVideoUrl.trim(),
      name: (form.crName || '').trim(),
      role: (form.crRole || '').trim(),
      quote: (form.crQuote || '').trim(),
      logo: crLogoUrl.trim(),
      logoWhite: Boolean(form.crLogoWhite),
    };

    // Build galleryCategories array
    const galleryCategoriesPayload = [];
    if (newThumbnailUrls.length > 0) {
      galleryCategoriesPayload.push({ name: 'Thumbnails', type: 'thumbnails', images: newThumbnailUrls.join(', ') });
    }
    if (newStillUrls.length > 0) {
      galleryCategoriesPayload.push({ name: 'Still Images', type: 'stills', images: newStillUrls.join(', ') });
    }
    (form.galleryCategories || []).forEach(cat => {
      if (cat.name && cat.name !== 'Thumbnails' && cat.name !== 'Still Images' && cat.type !== 'thumbnails' && cat.type !== 'stills') {
        galleryCategoriesPayload.push(cat);
      }
    });

    // Build sections with sectionOrder, heroAspectRatio, tickerWords, subtitle stored in first element
    const metadataPayload = {
      sectionOrder: form.sectionOrder || defaultSectionOrder,
      heroAspectRatio: form.heroAspectRatio || 'video',
      tickerWords: form.tickerWords || '',
      subtitle: form.subtitle || '',
      videoTabs: updatedVideoTabs.filter(v => v && v.url && typeof v.url === 'string' && v.url.trim().length > 0 && !v.url.startsWith('blob:')),
      heroIntroText: form.heroIntroText || '',
      heroStars: form.heroStars || 5,
      heroReviewTitle: form.heroReviewTitle || '',
      heroReviewSubtitle: form.heroReviewSubtitle || '',
      heroQuoteText: form.heroQuoteText || '',
      heroQuoteAuthor: form.heroQuoteAuthor || '',
      clientReview: clientReviewPayload,
      ctaUrl: form.ctaUrl || '',
      ctaText: form.ctaText || '',
      thumbnailsHeading: form.thumbnailsHeading || '',
      thumbnailsEyebrow: form.thumbnailsEyebrow || '',
      stillsHeading: form.stillsHeading || '',
      stillsEyebrow: form.stillsEyebrow || '',
      resultsHeading: form.resultsHeading || '',
      resultsEyebrow: form.resultsEyebrow || '',
      processHeading: form.processHeading || '',
      processEyebrow: form.processEyebrow || '',
      creditsEyebrow: form.creditsEyebrow || '',
      creditsHeading: form.creditsHeading || '',
      creditsToolsLabel: form.creditsToolsLabel || '',
      creditsTools: form.creditsTools || '',
      creditsAgency: form.creditsAgency || '',
      faqHeading: form.faqHeading || '',
      faqItems: (form.faqItems || []).filter(item => item && (item.q || item.a)),
      calloutEyebrow: form.calloutEyebrow || '',
      calloutHeadline: form.calloutHeadline || '',
      calloutBody: form.calloutBody || '',
      calloutButtonText: form.calloutButtonText || '',
      calloutButtonUrl: form.calloutButtonUrl || '',
      targetKeywords: form.targetKeywords || '',
      customSchema: form.customSchema || '',
      hidden: Boolean(form.hidden),
    };

    let finalSections = [];
    if (updatedStoryBlocks.length > 0) {
      finalSections = updatedStoryBlocks.map((b, idx) => ({
        tag: b.tag || (idx === 0 ? 'Overview' : (idx === 1 ? 'The challenge' : `Section ${idx + 1}`)),
        heading: b.heading || '',
        text: b.text || '',
        image: b.image || '',
        mediaFormat: b.mediaFormat || '',
        position: b.position || (idx % 2 === 0 ? 'left' : 'right'),
        ...(idx === 0 ? metadataPayload : {}),
      }));
    } else {
      finalSections = [{
        isMetaOnly: true,
        tag: '',
        heading: '',
        text: '',
        image: '',
        position: 'left',
        ...metadataPayload,
      }];
    }

    const {
      heroType, heroAspectRatio, tickerWords, subtitle, storyBlocks,
      galleryThumbnails, galleryStills, sectionOrder,
      heroIntroText, heroStars, heroReviewTitle, heroReviewSubtitle,
      heroQuoteText, heroQuoteAuthor,
      crHeading, crVideo, crName, crRole, crQuote, crLogo, crLogoWhite,
      thumbnailsHeading, thumbnailsEyebrow, stillsHeading, stillsEyebrow,
      resultsHeading, resultsEyebrow, processHeading, processEyebrow,
      ...formWithoutToggle
    } = form;
    const payload = {
      ...formWithoutToggle,
      image: imageUrl,
      video: videoUrl || '',
      heroImage: heroType === 'image' ? heroImageUrl : '',
      heroVideo: heroType === 'video' ? heroVideoUrl : '',
      metaDescription: form.subtitle || form.metaDescription || '',
      overviewHeading: updatedStoryBlocks[0]?.heading || '',
      overviewText: updatedStoryBlocks[0]?.text || '',
      challengeHeading: updatedStoryBlocks[1]?.heading || '',
      challengeText: updatedStoryBlocks[1]?.text || '',
      sections: JSON.stringify(finalSections),
      galleryCategories: JSON.stringify(galleryCategoriesPayload),
      results: JSON.stringify(form.results.filter(r => r.stat || r.label)),
      processSteps: JSON.stringify(form.processSteps.filter(p => p.phase || p.title)),
      videoTabs: JSON.stringify(updatedVideoTabs.filter(v => v && v.url && typeof v.url === 'string' && v.url.trim().length > 0 && !v.url.startsWith('blob:'))),
      ctaUrl: form.ctaUrl || '',
      ctaText: form.ctaText || '',
      targetKeywords: form.targetKeywords || '',
      metaKeywords: form.targetKeywords || '',
      customSchema: form.customSchema || '',
      hidden: Boolean(form.hidden),
      isHidden: Boolean(form.hidden),
    };

    let res;
    if (editing) res = await apiCall(`/projects/${editing.id}`, 'PUT', payload, token);
    else res = await apiCall('/projects', 'POST', payload, token);

    if (res.status === 200 || res.status === 201) {
      setMsg(editing ? 'Project updated!' : 'Project created!');
      setShowForm(false);
      setEditing(null);
      setSelectedFile(null);
      setSelectedVideoFile(null);
      setSelectedHeroFile(null);
      setSelectedHeroVideoFile(null);
      setVideoTabFiles({});
      setStoryBlockFiles({});
      setMediaBlobMap({});
      setThumbUrlDraft('');
      setStillUrlDraft('');
      setCrVideoFile(null);
      setCrLogoFile(null);
      fetchProjects();
    } else {
      setMsg(res.data?.message || 'Failed to save');
    }
    setSaving(false);
    setTimeout(() => setMsg(''), 3000);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    const { status } = await apiCall(`/projects/${id}`, 'DELETE', null, token);
    if (status === 200) { setMsg('Project deleted'); fetchProjects(); }
    else setMsg('Delete failed');
    setTimeout(() => setMsg(''), 3000);
  };

  const handleToggleHide = async (project) => {
    const currentlyHidden = isProjectHidden(project);
    const newHiddenState = !currentlyHidden;

    let updatedSections = [];
    try {
      updatedSections = typeof project.sections === 'string' ? JSON.parse(project.sections) : (project.sections || []);
    } catch {
      updatedSections = [];
    }
    if (Array.isArray(updatedSections) && updatedSections.length > 0) {
      updatedSections[0] = { ...updatedSections[0], hidden: newHiddenState };
    } else {
      updatedSections = [{ isMetaOnly: true, hidden: newHiddenState }];
    }

    setProjects(prev =>
      prev.map(p =>
        p.id === project.id
          ? { ...p, hidden: newHiddenState, isHidden: newHiddenState, sections: JSON.stringify(updatedSections) }
          : p
      )
    );

    const payload = {
      ...project,
      hidden: newHiddenState,
      isHidden: newHiddenState,
      sections: JSON.stringify(updatedSections),
    };

    const { status } = await apiCall(`/projects/${project.id}`, 'PUT', payload, token);
    if (status === 200 || status === 201) {
      setMsg(newHiddenState ? 'Project hidden from website' : 'Project is now visible on website');
    } else {
      fetchProjects();
    }
    setTimeout(() => setMsg(''), 3000);
  };

  if (loading) return <div className="flex items-center justify-center py-20"><div className="w-10 h-10 border-t-2 border-[#4169E1] border-solid rounded-full animate-spin"></div></div>;

  return (
    <div className="[color-scheme:light]">
      {msg && <div className="fixed top-8 right-8 z-[60] bg-[#3558D4] text-white px-6 py-4 rounded-2xl shadow-lg font-bold flex items-center gap-3 animate-in fade-in text-xs uppercase tracking-wide"><FiSave size={18} /> {msg}</div>}

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-4">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search projects"
          aria-label="Search projects"
          className="w-full sm:max-w-sm bg-[#F9FAFB] border border-[#D1D5DB] rounded-lg px-4 py-2.5 text-sm text-[#111827] placeholder:text-[#4B5563] focus:border-[#4169E1] outline-none transition-colors"
        />
        <button type="button" onClick={openNewForm} className="inline-flex items-center justify-center gap-2 bg-[#3558D4] text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-[#2A48B8] transition-colors shrink-0"><FiPlus size={16} /> New project</button>
      </div>

      <div className={`flex gap-2 overflow-x-auto pb-1 ${subcategoryTabs.length > 0 ? 'mb-2.5' : 'mb-4'}`} role="group" aria-label="Filter projects by category">
        {FILTER_TABS.map((t) => {
          const active = categoryTab === t.key;
          return (
            <button
              key={t.key}
              type="button"
              aria-pressed={active}
              onClick={() => { setCategoryTab(t.key); setSubcategoryTab('all'); }}
              className={`shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${active ? 'bg-[#3558D4] border-[#3558D4] text-white' : 'bg-[#F9FAFB] border-[#D1D5DB] text-[#4B5563] hover:text-[#111827] hover:border-[#4169E1]'}`}
            >
              {t.label}
              <span className={`text-xs tabular-nums ${active ? 'text-white' : 'text-[#4B5563]'}`}>{tabCounts[t.key] || 0}</span>
            </button>
          );
        })}
      </div>

      {subcategoryTabs.length > 0 && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 mb-4" role="group" aria-label="Filter projects by subcategory">
          <span className="shrink-0 text-xs font-medium text-[#4B5563] mr-1">Subcategory:</span>
          {subcategoryTabs.map((sub) => {
            const active = subcategoryTab === sub.key;
            const isEmpty = sub.count === 0 && !active;
            return (
              <button
                key={sub.key}
                type="button"
                aria-pressed={active}
                onClick={() => setSubcategoryTab(sub.key)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#EEF2FF] border-[#3558D4] text-[#2F4FC4]'
                    : isEmpty
                      ? 'bg-[#F9FAFB] border-[#E5E7EB] text-[#4B5563] hover:text-[#4B5563] hover:border-[#D1D5DB]'
                      : 'bg-white border-[#D1D5DB] text-[#4B5563] hover:text-[#111827] hover:border-[#4169E1]/70'
                }`}
              >
                {sub.label}
                <span className={`text-[11px] tabular-nums ${active ? 'text-[#2F4FC4]' : isEmpty ? 'text-[#4B5563]' : 'text-[#4B5563]'}`}>{sub.count}</span>
              </button>
            );
          })}
        </div>
      )}

      {categoryTab === EXTRA_CATEGORY && shownProjects.length > 0 && (
        <p className="text-sm text-[#4B5563] mb-4">These projects are in none of the three pillars, so they do not appear on a service page. Edit one and pick a category to move it.</p>
      )}

      {shownProjects.length === 0 ? (
        <div className="bg-[#F9FAFB] border border-[#D1D5DB] border-dashed rounded-xl px-6 py-16 text-center">
          <p className="text-sm text-[#4B5563]">{projects.length === 0 ? 'No projects yet.' : 'No projects match this category, subcategory, and search.'}</p>
          {projects.length === 0 ? (
            <button type="button" onClick={openNewForm} className="mt-3 text-sm text-[#2F4FC4] underline underline-offset-4">Add your first project</button>
          ) : (
            <button type="button" onClick={() => { setCategoryTab('all'); setSubcategoryTab('all'); setSearch(''); }} className="mt-3 text-sm text-[#2F4FC4] underline underline-offset-4">Show all projects</button>
          )}
        </div>
      ) : (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={shownProjects.map(p => p.id)} strategy={verticalListSortingStrategy}>
            <div className="space-y-2">
              {shownProjects.map((project, index) => (
                <SortableProjectItem
                  key={project.id}
                  project={project}
                  onEdit={openEditForm}
                  onDelete={handleDelete}
                  onToggleHide={handleToggleHide}
                  onMoveUp={(id) => moveProject(id, -1)}
                  onMoveDown={(id) => moveProject(id, 1)}
                  isFirst={index === 0}
                  isLast={index === shownProjects.length - 1}
                  activeSubcategory={subcategoryTab}
                  onSelectSubcategory={setSubcategoryTab}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}

      {showForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-2 md:p-4" onClick={() => setShowForm(false)}>
          <div className="bg-white border border-[#E5E7EB] rounded-xl md:rounded-[2rem] w-full max-w-4xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-4 md:p-6 border-b border-[#E5E7EB] sticky top-0 bg-white z-10">
              <div className="flex items-center gap-3">
                <h3 className="text-sm md:text-lg font-bold uppercase tracking-tight text-[#111827]">{editing ? 'Edit Project' : 'New Project'}</h3>
                {!editing && (
                  <button type="button" onClick={fillDemoData} className="text-[11px] md:text-[11px] font-bold uppercase tracking-[0.15em] px-3 py-1.5 rounded-full border border-dashed border-[#9CA3AF] text-[#4B5563] hover:text-[#3558D4] hover:border-[#4169E1] transition-all">
                    Load Demo Data
                  </button>
                )}
              </div>
              <button onClick={() => setShowForm(false)} aria-label="Close" className="p-1.5 md:p-2 bg-[#F9FAFB] text-[#4B5563] hover:text-[#111827] rounded-xl transition-all"><FiX size={16} /></button>
            </div>
            <form onSubmit={handleSave} className="p-4 md:p-6 space-y-5">

              {/* Project Visibility Switch */}
              <div className="flex items-center justify-between p-3.5 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB]">
                <div>
                  <span className="text-xs font-bold text-[#111827] flex items-center gap-2">
                    Project Visibility
                    {form.hidden ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-amber-500/20 text-amber-800 border border-amber-500/30 text-[11px] font-bold uppercase tracking-wider rounded">
                        <FiEyeOff size={10} /> Hidden from Website
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-500/20 text-emerald-800 border border-emerald-500/30 text-[11px] font-bold uppercase tracking-wider rounded">
                        <FiEye size={10} /> Visible on Website
                      </span>
                    )}
                  </span>
                  <span className="text-[11px] text-[#4B5563] mt-0.5 block">
                    When hidden, this project will not appear in the homepage grid, latest work, or category filters.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setForm(f => ({ ...f, hidden: !f.hidden }))}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border ${form.hidden
                    ? 'bg-amber-500/20 border-amber-500/40 text-amber-800 hover:bg-amber-500/30'
                    : 'bg-emerald-500/20 border-emerald-500/40 text-emerald-800 hover:bg-emerald-500/30'
                    }`}
                >
                  {form.hidden ? <FiEyeOff size={12} /> : <FiEye size={12} />}
                  <span>{form.hidden ? 'Hidden' : 'Visible'}</span>
                </button>
              </div>

              {/* ===== SECTION: BASIC INFO ===== */}
              <SectionCard title="1. Basic Information" icon={<FiImage size={12} />}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#4B5563] text-[11px] uppercase tracking-wide mb-2">Project Title <span className="text-red-600">*</span></label>
                    <input type="text" required value={form.title} onChange={handleTitleChange} className="w-full bg-[#F9FAFB] border border-[#D1D5DB] rounded-xl px-4 py-3 text-[#111827] focus:border-[#4169E1] outline-none transition-all text-xs placeholder:text-[#6B7280]" placeholder="e.g. Malka Food — Dynamic Product Commercial" />
                  </div>
                  <div>
                    <label className="block text-[#4B5563] text-[11px] uppercase tracking-wide mb-2">Categories <span className="text-red-600">*</span> <span className="text-[#4B5563]">(select one or more)</span></label>
                    <div className="flex flex-wrap gap-2">
                      {[...categories, ...parseCategories(form.category).filter(x => !categories.includes(x) && !Object.values(SUBCATEGORIES).flat().includes(x))].map(c => {
                        const selected = form.category.split(',').map(s => s.trim()).includes(c);
                        return (
                          <button key={c} type="button" onClick={() => {
                            const current = form.category ? form.category.split(',').map(s => s.trim()).filter(Boolean) : [];
                            let next = selected ? current.filter(x => x !== c) : [...current, c];
                            // Deselecting a main category also drops its sub-categories.
                            if (selected) next = next.filter(x => !(SUBCATEGORIES[c] || []).includes(x) || Object.entries(SUBCATEGORIES).some(([m, subs]) => m !== c && next.includes(m) && subs.includes(x)));
                            setForm(f => ({ ...f, category: next.join(', ') }));
                          }} className={`text-xs font-bold uppercase tracking-[0.12em] px-3.5 py-2 rounded-xl border transition-all ${selected ? 'bg-[#3558D4] text-white border-[#4169E1]' : 'bg-[#F9FAFB] text-[#4B5563] border-[#D1D5DB] hover:border-[#4169E1]/50'
                            }`}>{c}</button>
                        );
                      })}
                    </div>
                    {categories.filter(c => form.category.split(',').map(s => s.trim()).includes(c) && SUBCATEGORIES[c]).map(c => (
                      <div key={`sub-${c}`} className="mt-3">
                        <div className="text-[#4B5563] text-[11px] uppercase tracking-wide mb-2">{c} sub-categories <span className="text-[#6B7280]">(shows on the {c} service page filter)</span></div>
                        <div className="flex flex-wrap gap-2">
                          {SUBCATEGORIES[c].map(sc => {
                            const current = form.category ? form.category.split(',').map(s => s.trim()).filter(Boolean) : [];
                            const on = current.includes(sc);
                            return (
                              <button key={sc} type="button" onClick={() => {
                                const next = on ? current.filter(x => x !== sc) : [...current, sc];
                                setForm(f => ({ ...f, category: next.join(', ') }));
                              }} className={`text-[11px] font-bold uppercase tracking-[0.1em] px-3 py-1.5 rounded-lg border transition-all ${on ? 'bg-[#EEF2FF] text-[#2F4FC4] border-[#4169E1]' : 'bg-white text-[#4B5563] border-[#D1D5DB] hover:border-[#4169E1]/50'}`}>{sc}</button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-[#4B5563] text-[11px] uppercase tracking-wide mb-2">Subtitle / Subheading <span className="text-[#4B5563]">(appears directly below project heading in hero)</span></label>
                    <input type="text" value={form.subtitle || ''} onChange={(e) => setForm(f => ({ ...f, subtitle: e.target.value }))} className="w-full bg-[#F9FAFB] border border-[#D1D5DB] rounded-xl px-4 py-3 text-[#111827] focus:border-[#4169E1] outline-none transition-all text-xs placeholder:text-[#6B7280]" placeholder="e.g. High-fidelity 3D product visualization and CGI animation pipeline cutting turnaround by 70%." />
                  </div>
                  <div className="md:col-span-2">
                    <div className="flex items-center justify-between mb-2">
                      <label className="block text-[#4B5563] text-[11px] uppercase tracking-wide">URL Path <span className="text-red-600">*</span></label>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={isCustomPath}
                        onClick={() => {
                          const next = !isCustomPath;
                          setCustomPathOverride(next);
                          // Switching back to auto: rebuild a clean /project/ slug.
                          if (!next) setForm(f => ({ ...f, path: generatePath(/^https?:/i.test(f.path || '') ? f.title : (f.path || f.title || '').replace(/^\/+/, '').replace(/^project\//i, '')) }));
                        }}
                        className="flex items-center gap-2 text-[11px] uppercase tracking-wide text-[#4B5563] hover:text-[#111827] transition-all"
                      >
                        <span>Custom path</span>
                        <span className={`relative inline-block w-8 h-4 rounded-full transition-all ${isCustomPath ? 'bg-[#3558D4]' : 'bg-[#9CA3AF]'}`}>
                          <span className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-all ${isCustomPath ? 'left-[18px]' : 'left-0.5'}`} />
                        </span>
                      </button>
                    </div>
                    {isCustomPath ? (
                      <>
                        <input type="text" required value={form.path}
                          onChange={(e) => setForm(f => ({ ...f, path: e.target.value.replace(/\s+/g, '') }))}
                          onBlur={() => setForm(f => {
                            const v = (f.path || '').trim();
                            return v && !/^https?:\/\//i.test(v) && !v.startsWith('/') ? { ...f, path: '/' + v } : f;
                          })}
                          className="w-full bg-[#F9FAFB] border border-[#D1D5DB] rounded-xl px-4 py-3 text-[#111827] focus:border-[#4169E1] outline-none transition-all text-xs font-mono placeholder:text-[#6B7280]"
                          placeholder="/any/custom-path  or  https://external-link.com" />
                        <p className="text-[#4B5563] text-[11px] mt-1.5">Saved exactly as typed. Only /project/... pages are built by the site; use a full https:// link for external pages.</p>
                      </>
                    ) : (
                      <input type="text" required value={form.path} onChange={(e) => {
                        const typed = e.target.value.trim().replace(/^\/?(project\/)?/i, '');
                        setForm(f => ({ ...f, path: '/project/' + typed.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') }));
                      }} className="w-full bg-[#F9FAFB] border border-[#D1D5DB] rounded-xl px-4 py-3 text-[#111827] focus:border-[#4169E1] outline-none transition-all text-xs font-mono placeholder:text-[#6B7280]" placeholder="/project/your-project-slug" />
                    )}
                  </div>
                </div>
              </SectionCard>

              {/* ===== SECTION: MEDIA ===== */}
              <SectionCard title="2. Media (Card Image + Hero Section)" icon="🖼">
                <div>
                  <label className="block text-[#4B5563] text-[11px] uppercase tracking-wide mb-2">Card Image <span className="text-[#4B5563]">(thumbnail in dashboard & latest work grid)</span></label>
                  <div className="flex items-center gap-3">
                    {form.image && (
                      <div className="relative w-14 h-14 rounded-xl overflow-hidden border border-[#D1D5DB] shrink-0 group">
                        <img src={resolvePreviewUrl(form.image)} alt="" className="w-full h-full object-cover" />
                        <button type="button" onClick={() => { setForm(f => ({ ...f, image: '' })); setSelectedFile(null); }} className="absolute inset-0 bg-[#0D0D0D]/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all"><FiX className="text-white text-xs" /></button>
                      </div>
                    )}
                    <input
                      type="text"
                      value={form.image || ''}
                      onChange={(e) => {
                        setForm(f => ({ ...f, image: e.target.value }));
                        setSelectedFile(null);
                      }}
                      placeholder="Paste https://api.elipsestudio.com/media/... or choose image"
                      className="flex-1 bg-[#F9FAFB] border border-[#D1D5DB] rounded-xl px-4 py-3 text-[#111827] focus:border-[#4169E1] outline-none transition-all text-xs placeholder:text-[#6B7280]"
                    />
                    <label className={`flex items-center justify-center gap-2 border border-dashed border-[#D1D5DB] rounded-xl px-4 py-3 cursor-pointer hover:border-[#4169E1]/50 transition-all shrink-0 ${uploading ? 'opacity-50 pointer-events-none' : ''}`}>
                      <FiUpload className={`${uploading ? 'animate-bounce text-[#3558D4]' : 'text-[#4B5563]'}`} />
                      <span className="text-[#4B5563] text-[11px] font-bold uppercase tracking-wide">{uploading ? 'Uploading...' : 'Choose File'}</span>
                      <input type="file" accept="image/*" onChange={(e) => { const file = e.target.files[0]; if (!file) return; setForm(f => ({ ...f, image: URL.createObjectURL(file) })); setSelectedFile(file); }} className="hidden" disabled={uploading} />
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-[#4B5563] text-[11px] uppercase tracking-wide mb-2">Card Video or YouTube URL <span className="text-[#4B5563]">(optional MP4/WebM/MOV max 50MB, or YouTube / Shorts URL — plays in the latest work grid)</span></label>
                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
                    {form.video && (
                      <div className="relative w-14 h-14 rounded-xl overflow-hidden border border-[#D1D5DB] shrink-0 group">
                        <DashboardMediaThumb url={form.video} resolveUrl={resolvePreviewUrl} showBadge={false} />
                        <button type="button" onClick={() => { setForm(f => ({ ...f, video: '' })); setSelectedVideoFile(null); }} className="absolute inset-0 bg-[#0D0D0D]/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all z-20"><FiX className="text-white text-xs" /></button>
                      </div>
                    )}
                    <input
                      type="text"
                      value={form.video || ''}
                      onChange={(e) => {
                        setForm(f => ({ ...f, video: e.target.value }));
                        setSelectedVideoFile(null);
                      }}
                      placeholder="Paste YouTube / Shorts link or video URL, or upload from computer"
                      className="flex-1 min-w-[200px] bg-[#F9FAFB] border border-[#D1D5DB] rounded-xl px-4 py-3 text-[#111827] focus:border-[#4169E1] outline-none transition-all text-xs placeholder:text-[#6B7280]"
                    />
                    <label className={`flex items-center justify-center gap-2 border border-dashed border-[#D1D5DB] rounded-xl px-4 py-3 cursor-pointer hover:border-[#4169E1]/50 transition-all shrink-0 ${uploading ? 'opacity-50 pointer-events-none' : ''}`}>
                      <FiUpload className={`${uploading ? 'animate-bounce text-[#3558D4]' : 'text-[#3558D4]'}`} />
                      <span className="text-[#111827] text-[11px] font-bold uppercase tracking-wide">{uploading ? 'Uploading...' : 'Upload Video'}</span>
                      <input
                        type="file"
                        accept="video/*"
                        onChange={(e) => {
                          const file = e.target.files[0];
                          e.target.value = '';
                          if (!file) return;
                          if (file.size > MAX_VIDEO_BYTES) {
                            setMsg(`Card video is ${(file.size / 1024 / 1024).toFixed(1)}MB — max 50MB. Please compress it first.`);
                            return;
                          }
                          setForm(f => ({ ...f, video: createLocalPreviewUrl(file) }));
                          setSelectedVideoFile(file);
                        }}
                        className="hidden"
                        disabled={uploading}
                      />
                    </label>
                  </div>
                </div>

                {/* Hero Media Format Selector: Wide 16:9, Vertical Reel 9:16, Square 1:1, Fit Video Size */}
                <div className="pt-2">
                  <label className="block text-[#4B5563] text-[11px] uppercase tracking-wide mb-2">Hero Video / Media Format</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
                    {[
                      { id: 'video', label: '🎬 Wide Video (16:9)', desc: 'Standard widescreen' },
                      { id: 'reel', label: '📱 Vertical Reel (9:16)', desc: 'Reel / Shorts card' },
                      { id: 'square', label: '⏹ Square Div (1:1)', desc: 'Square video frame' },
                      { id: 'auto', label: '📐 Fit Video Size', desc: 'Auto-fit exact video ratio' },
                    ].map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setForm(f => ({ ...f, heroAspectRatio: r.id }))}
                        className={`text-left p-3 rounded-xl border transition-all ${(form.heroAspectRatio || 'video') === r.id
                          ? 'bg-[#EEF2FF] border-[#3558D4] text-[#2F4FC4]'
                          : 'bg-[#F9FAFB] border-[#D1D5DB] text-[#4B5563] hover:border-[#6B7280] hover:text-[#374151]'
                          }`}
                      >
                        <div className="text-[11px] font-bold">{r.label}</div>
                        <div className="text-[11px] text-[#4B5563] mt-0.5">{r.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <label className="block text-[#4B5563] text-[11px] uppercase tracking-wide mb-2">Hero Section Type</label>
                  <div className="flex gap-2 mb-3">
                    {['image', 'video'].map((t) => (
                      <button key={t} type="button" onClick={() => setForm(f => ({ ...f, heroType: t, heroImage: t === 'video' ? '' : f.heroImage, heroVideo: t === 'image' ? '' : f.heroVideo }))}
                        className={`flex-1 text-[11px] font-bold uppercase tracking-wide px-4 py-3 rounded-xl border transition-all ${form.heroType === t ? 'bg-[#3558D4] text-white border-[#4169E1]' : 'bg-[#F9FAFB] text-[#4B5563] border-[#D1D5DB] hover:border-[#4169E1]/50'}`}>
                        {t === 'image' ? '🖼 Hero Image' : '🎬 Hero Video / Reel'}
                      </button>
                    ))}
                  </div>
                  {form.heroType === 'image' ? (
                    <div className="flex items-center gap-3">
                      {form.heroImage && (
                        <div className="relative w-14 h-14 rounded-xl overflow-hidden border border-[#D1D5DB] shrink-0 group">
                          <img src={resolvePreviewUrl(form.heroImage)} alt="" className="w-full h-full object-cover" />
                          <button type="button" onClick={() => { setForm(f => ({ ...f, heroImage: '' })); setSelectedHeroFile(null); }} className="absolute inset-0 bg-[#0D0D0D]/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all"><FiX className="text-white text-xs" /></button>
                        </div>
                      )}
                      <input
                        type="text"
                        value={form.heroImage || ''}
                        onChange={(e) => {
                          setForm(f => ({ ...f, heroImage: e.target.value }));
                          setSelectedHeroFile(null);
                        }}
                        placeholder="Paste https://api.elipsestudio.com/media/... or choose image"
                        className="flex-1 bg-[#F9FAFB] border border-[#D1D5DB] rounded-xl px-4 py-3 text-[#111827] focus:border-[#4169E1] outline-none transition-all text-xs placeholder:text-[#6B7280]"
                      />
                      <label className="flex items-center justify-center gap-2 border border-dashed border-[#D1D5DB] rounded-xl px-4 py-3 cursor-pointer hover:border-[#4169E1]/50 transition-all shrink-0">
                        <FiUpload className="text-[#4B5563]" /><span className="text-[#4B5563] text-[11px] font-bold uppercase tracking-wide">Choose File</span>
                        <input type="file" accept="image/*" onChange={(e) => { const file = e.target.files[0]; if (!file) return; setForm(f => ({ ...f, heroImage: URL.createObjectURL(file) })); setSelectedHeroFile(file); }} className="hidden" />
                      </label>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
                        <input
                          type="text"
                          value={form.heroVideo || ''}
                          onChange={(e) => {
                            setSelectedHeroVideoFile(null);
                            setForm(f => ({ ...f, heroVideo: e.target.value }));
                          }}
                          className="flex-1 min-w-[200px] bg-[#F9FAFB] border border-[#D1D5DB] rounded-xl px-4 py-3 text-[#111827] focus:border-[#4169E1] outline-none transition-all text-xs placeholder:text-[#6B7280]"
                          placeholder="Paste YouTube / Shorts / MP4 link, or upload video from computer"
                        />
                        <label className="flex items-center justify-center gap-2 border border-dashed border-[#D1D5DB] rounded-xl px-4 py-3 cursor-pointer hover:border-[#4169E1]/50 transition-all shrink-0">
                          <FiUpload className="text-[#3558D4]" />
                          <span className="text-[#111827] text-[11px] font-bold uppercase tracking-wide">
                            {selectedHeroVideoFile ? 'Change Video' : 'Upload Video'}
                          </span>
                          <input
                            type="file"
                            accept="video/*"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              e.target.value = '';
                              if (!file) return;
                              if (file.size > MAX_VIDEO_BYTES) {
                                setMsg(`Hero video is ${(file.size / 1024 / 1024).toFixed(1)}MB — max 50MB. Please compress it first.`);
                                return;
                              }
                              setSelectedHeroVideoFile(file);
                              setForm(f => ({ ...f, heroVideo: createLocalPreviewUrl(file) }));
                            }}
                            className="hidden"
                          />
                        </label>
                        {form.heroVideo && (
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedHeroVideoFile(null);
                              setForm(f => ({ ...f, heroVideo: '' }));
                            }}
                            className="p-3 bg-red-500/10 text-red-600 hover:bg-red-500/20 rounded-xl transition-all shrink-0"
                            title="Remove hero video"
                          >
                            <FiX size={14} />
                          </button>
                        )}
                      </div>
                      {selectedHeroVideoFile && (
                        <p className="text-xs text-[#3558D4]">Selected file: {selectedHeroVideoFile.name}</p>
                      )}
                      {form.heroVideo && (
                        <div className={`mx-auto rounded-xl overflow-hidden border border-[#D1D5DB] bg-white ${form.heroAspectRatio === 'auto' && getMediaKind(form.heroVideo) !== 'youtube'
                          ? 'w-fit max-w-full'
                          : form.heroAspectRatio === 'reel'
                            ? 'max-w-[260px] aspect-[9/16]'
                            : form.heroAspectRatio === 'square'
                              ? 'max-w-[340px] aspect-square'
                              : 'w-full aspect-video'
                          }`}>
                          {getMediaKind(form.heroVideo) === 'youtube' ? (
                            <iframe src={getYoutubeEmbedUrl(form.heroVideo)} title="Hero video preview" className="w-full h-full" allowFullScreen />
                          ) : (
                            <video
                              src={stripVideoHash(resolvePreviewUrl(form.heroVideo))}
                              controls
                              playsInline
                              preload="metadata"
                              className={form.heroAspectRatio === 'auto' ? 'block max-w-full max-h-[340px] w-auto h-auto object-contain' : 'w-full h-full object-contain bg-black'}
                            />
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Hero Video Tabs Switcher like AhmedFood.jsx */}
                <div className="pt-3 border-t border-[#E5E7EB]">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <label className="block text-[#4B5563] text-[11px] uppercase tracking-wide">Hero Video Tabs (Clickable Tabs to Switch Video / Reels)</label>
                      <p className="text-[#4B5563] text-[11px] mt-0.5">The main video above loads first by default. Adding tabs below allows visitors to click and switch between YouTube links, Shorts, or uploaded videos!</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {form.videoTabs.map((tab, i) => (
                      <div key={i} className="p-3 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[#3558D4] uppercase tracking-wider">
                            Tab #{i + 1} {videoTabFiles[i] ? `· ${videoTabFiles[i].name}` : ''}
                          </span>
                          <button type="button" onClick={() => removeArrayItem('videoTabs', i)} className="text-red-600 hover:text-red-700 text-xs inline-flex items-center gap-1">
                            <FiX size={12} /> Remove Tab
                          </button>
                        </div>
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-2">
                          <div className="sm:w-1/4">
                            <label className="block text-[#4B5563] text-[11px] uppercase tracking-wider mb-1">1. Tab Name / Button Title</label>
                            <input
                              type="text"
                              value={tab.label}
                              onChange={(e) => updateArray('videoTabs', i, 'label', e.target.value)}
                              placeholder="e.g. Virtual Tour, Reel 1"
                              className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs"
                            />
                          </div>
                          <div className="flex-1">
                            <label className="block text-[#4B5563] text-[11px] uppercase tracking-wider mb-1">2. YouTube / Shorts / Video Link or Upload</label>
                            <div className="flex items-center gap-2">
                              <input
                                type="text"
                                value={tab.url}
                                onChange={(e) => {
                                  setVideoTabFiles(prev => ({ ...prev, [i]: null }));
                                  updateArray('videoTabs', i, 'url', e.target.value);
                                }}
                                placeholder="Paste YouTube / Shorts / MP4 link..."
                                className="flex-1 bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs"
                              />
                              <label className="flex items-center gap-1.5 px-3 py-2 bg-white border border-dashed border-[#D1D5DB] hover:border-[#4169E1] rounded-lg cursor-pointer transition-all shrink-0">
                                <FiUpload className="text-[#3558D4] text-xs" />
                                <span className="text-[11px] font-bold uppercase tracking-wider text-[#111827]">Upload Video</span>
                                <input
                                  type="file"
                                  accept="video/*"
                                  onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    e.target.value = '';
                                    if (!file) return;
                                    if (file.size > MAX_VIDEO_BYTES) {
                                      setMsg(`Tab video is ${(file.size / 1024 / 1024).toFixed(1)}MB — max 50MB. Please compress it first.`);
                                      return;
                                    }
                                    setVideoTabFiles(prev => ({ ...prev, [i]: file }));
                                    updateArray('videoTabs', i, 'url', createLocalPreviewUrl(file));
                                  }}
                                  className="hidden"
                                />
                              </label>
                            </div>
                          </div>
                          <div className="sm:w-32">
                            <label className="block text-[#4B5563] text-[11px] uppercase tracking-wider mb-1">Format</label>
                            <select
                              value={tab.aspectRatio || form.heroAspectRatio || 'video'}
                              onChange={(e) => updateArray('videoTabs', i, 'aspectRatio', e.target.value)}
                              className="w-full bg-white border border-[#D1D5DB] rounded-lg px-2.5 py-2 text-[#4B5563] text-xs outline-none"
                            >
                              <option value="video">Wide (16:9)</option>
                              <option value="reel">Reel (9:16)</option>
                              <option value="square">Square (1:1)</option>
                              <option value="auto">Fit Video Size</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => addArrayItem('videoTabs', { label: `Video ${form.videoTabs.length + 1}`, url: '', aspectRatio: form.heroAspectRatio || 'video' })}
                    className="text-[#3558D4] text-[11px] uppercase tracking-wide font-bold hover:underline inline-flex items-center gap-1.5 mt-2"
                  >
                    <FiPlus size={12} /> Add Video Tab
                  </button>
                </div>

                {/* Hero Side Cards (Left Info Card & Right Review Card) */}
                <div className="pt-3 border-t border-[#E5E7EB] space-y-4">
                  <div>
                    <label className="block text-[#4B5563] text-[11px] uppercase tracking-wide font-bold">
                      Hero Side Cards (Left Info Card & Right Review Card)
                    </label>
                    <p className="text-[#4B5563] text-[11px] mt-0.5">
                      Customize the text, button, stars rating, and quote box displayed on either side of the hero video.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Left Card: 💡 Icon + Intro + CTA Button */}
                    <div className="p-3.5 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-3">
                      <div className="flex items-center gap-2">
                        <span className="text-sm">💡</span>
                        <span className="text-xs font-bold text-[#3558D4] uppercase tracking-wider">
                          Left Card: Intro & CTA Button
                        </span>
                      </div>
                      <div>
                        <label className="block text-[#4B5563] text-[11px] uppercase tracking-wider mb-1">Intro Description Text</label>
                        <textarea
                          rows={3}
                          value={form.heroIntroText || ''}
                          onChange={(e) => setForm(f => ({ ...f, heroIntroText: e.target.value }))}
                          placeholder="e.g. The VR Training project revolutionizes workforce development... (Leave empty to use Overview text)"
                          className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs resize-none"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[#4B5563] text-[11px] uppercase tracking-wider mb-1">Button Text</label>
                          <input
                            type="text"
                            value={form.ctaText || ''}
                            onChange={(e) => setForm(f => ({ ...f, ctaText: e.target.value }))}
                            placeholder="e.g. Explore Insights"
                            className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-[#4B5563] text-[11px] uppercase tracking-wider mb-1">Button Link URL</label>
                          <input
                            type="text"
                            value={form.ctaUrl || ''}
                            onChange={(e) => setForm(f => ({ ...f, ctaUrl: e.target.value }))}
                            placeholder="e.g. /contact or URL"
                            className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Right Card: ★★★★★ + Category/Title + Quote Box */}
                    <div className="p-3.5 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[#3558D4] text-xs">★★★★★</span>
                          <span className="text-xs font-bold text-[#3558D4] uppercase tracking-wider">
                            Right Card: Review & Quote
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <label className="text-[#4B5563] text-[11px] uppercase">Stars:</label>
                          <select
                            value={form.heroStars || 5}
                            onChange={(e) => setForm(f => ({ ...f, heroStars: Number(e.target.value) }))}
                            className="bg-white border border-[#D1D5DB] rounded px-2 py-0.5 text-xs text-[#111827] outline-none"
                          >
                            {[5, 4, 3, 2, 1].map(n => (
                              <option key={n} value={n}>{n} Stars</option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[#4B5563] text-[11px] uppercase tracking-wider mb-1">Title / Category</label>
                          <input
                            type="text"
                            value={form.heroReviewTitle || ''}
                            onChange={(e) => setForm(f => ({ ...f, heroReviewTitle: e.target.value }))}
                            placeholder="e.g. Architecture, VR"
                            className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-[#4B5563] text-[11px] uppercase tracking-wider mb-1">Subtitle / Client</label>
                          <input
                            type="text"
                            value={form.heroReviewSubtitle || ''}
                            onChange={(e) => setForm(f => ({ ...f, heroReviewSubtitle: e.target.value }))}
                            placeholder="e.g. ELIPSE PRODUCTION"
                            className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[#4B5563] text-[11px] uppercase tracking-wider mb-1">Quote Box Text</label>
                        <input
                          type="text"
                          value={form.heroQuoteText || ''}
                          onChange={(e) => setForm(f => ({ ...f, heroQuoteText: e.target.value }))}
                          placeholder='e.g. "Safe simulation environment for high-stakes procedural training"'
                          className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[#4B5563] text-[11px] uppercase tracking-wider mb-1">Quote Author</label>
                        <input
                          type="text"
                          value={form.heroQuoteAuthor || ''}
                          onChange={(e) => setForm(f => ({ ...f, heroQuoteAuthor: e.target.value }))}
                          placeholder="e.g. Elipse Studio"
                          className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hero Marquee Ticker Slider Words */}
                <div className="pt-3 border-t border-[#E5E7EB]">
                  <label className="block text-[#4B5563] text-[11px] uppercase tracking-wide mb-1">
                    Hero Marquee Ticker Words <span className="text-[#4B5563]">(infinite animated slider directly below hero)</span>
                  </label>
                  <p className="text-[#4B5563] text-[11px] mb-2">
                    Enter words or tags separated by commas or bullets (e.g. <span className="text-zinc-400">3D PRODUCT • CGI ANIMATION • UNREAL ENGINE 5 • PHOTOREALISM • VFX</span>).
                  </p>
                  <input
                    type="text"
                    value={form.tickerWords || ''}
                    onChange={(e) => setForm(f => ({ ...f, tickerWords: e.target.value }))}
                    className="w-full bg-[#F9FAFB] border border-[#D1D5DB] rounded-xl px-4 py-3 text-[#111827] focus:border-[#4169E1] outline-none transition-all text-xs placeholder:text-[#6B7280]"
                    placeholder="e.g. 3D PRODUCT • CGI ANIMATION • UNREAL ENGINE 5 • PHOTOREALISM • VFX"
                  />
                </div>
              </SectionCard>

              {/* ===== CLIENT REVIEW (video + quote + logo) ===== */}
              <SectionCard title="Client Review (Video, Quote & Logo)" icon={<FiImage size={12} />}>
                <p className="text-[#4B5563] text-[11px] uppercase tracking-wide -mt-2">
                  Optional. Leave everything empty and this section will not appear on the public page (no blank space).
                </p>
                <div>
                  <label className="block text-[#4B5563] text-[11px] uppercase tracking-wide mb-1">Section Heading (default: Client Review)</label>
                  <input
                    type="text"
                    value={form.crHeading || ''}
                    onChange={(e) => setForm(f => ({ ...f, crHeading: e.target.value }))}
                    placeholder="e.g. Client Review, Behind the Scenes, Making Of"
                    className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs"
                  />
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <label className="block text-[#4B5563] text-[11px] uppercase tracking-wide">Review Video (one video)</label>
                    <input
                      type="text"
                      value={form.crVideo || ''}
                      onChange={(e) => { setCrVideoFile(null); setForm(f => ({ ...f, crVideo: e.target.value })); }}
                      className="w-full bg-[#F9FAFB] border border-[#D1D5DB] rounded-xl px-4 py-3 text-[#111827] focus:border-[#4169E1] outline-none text-xs placeholder:text-[#6B7280]"
                      placeholder="YouTube / Shorts link or uploaded video URL"
                    />
                    <label className="flex items-center justify-center gap-2 border border-dashed border-[#D1D5DB] hover:border-[#4169E1] rounded-xl py-3 text-[#4B5563] text-xs cursor-pointer transition-all">
                      <FiUpload size={12} /> {crVideoFile ? crVideoFile.name : 'Or upload video from computer'}
                      <input type="file" accept="video/*" className="hidden" onChange={(e) => { const file = e.target.files?.[0]; if (file) setCrVideoFile(file); e.target.value = ''; }} />
                    </label>
                    {(crVideoFile || form.crVideo) && (
                      <div className="flex items-center justify-between text-xs text-[#4B5563]">
                        <span className="truncate">{crVideoFile ? `New file: ${crVideoFile.name}` : form.crVideo}</span>
                        <button type="button" onClick={() => { setCrVideoFile(null); setForm(f => ({ ...f, crVideo: '' })); }} className="text-red-600 hover:text-red-700 ml-3 shrink-0">Remove</button>
                      </div>
                    )}
                  </div>
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[#4B5563] text-[11px] uppercase tracking-wider mb-1">Client Name</label>
                        <input type="text" value={form.crName || ''} onChange={(e) => setForm(f => ({ ...f, crName: e.target.value }))} placeholder="e.g. Ahmed Al-Rashid" className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs" />
                      </div>
                      <div>
                        <label className="block text-[#4B5563] text-[11px] uppercase tracking-wider mb-1">Designation / Company</label>
                        <input type="text" value={form.crRole || ''} onChange={(e) => setForm(f => ({ ...f, crRole: e.target.value }))} placeholder="e.g. Marketing Director, Kia" className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[#4B5563] text-[11px] uppercase tracking-wider mb-1">Quote</label>
                      <textarea rows={4} value={form.crQuote || ''} onChange={(e) => setForm(f => ({ ...f, crQuote: e.target.value }))} placeholder="What the client says about the project" className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs resize-y" />
                    </div>
                    <div className="flex items-center gap-3">
                      <div className={`w-20 h-10 rounded-lg border border-[#D1D5DB] flex items-center justify-center overflow-hidden ${form.crLogoWhite ? 'bg-[#333]' : 'bg-white'}`}>
                        {(crLogoFile || form.crLogo) ? (
                          <img src={crLogoFile ? URL.createObjectURL(crLogoFile) : resolvePreviewUrl(form.crLogo)} alt="" className="max-w-full max-h-full object-contain" />
                        ) : <span className="text-[#6B7280] text-[11px]">Logo</span>}
                      </div>
                      <label className="px-3 py-2 border border-[#D1D5DB] hover:border-[#4169E1] rounded-lg text-[#4B5563] text-xs cursor-pointer transition-all">
                        {(crLogoFile || form.crLogo) ? 'Change logo' : 'Upload logo'}
                        <input type="file" accept="image/*" className="hidden" onChange={(e) => { const file = e.target.files?.[0]; if (file) setCrLogoFile(file); e.target.value = ''; }} />
                      </label>
                      {(crLogoFile || form.crLogo) && (
                        <button type="button" onClick={() => { setCrLogoFile(null); setForm(f => ({ ...f, crLogo: '' })); }} className="text-red-600 hover:text-red-700 text-xs">Remove</button>
                      )}
                      <label className="flex items-center gap-1.5 text-[#4B5563] text-xs ml-auto cursor-pointer">
                        <input type="checkbox" checked={Boolean(form.crLogoWhite)} onChange={(e) => setForm(f => ({ ...f, crLogoWhite: e.target.checked }))} />
                        White logo
                      </label>
                    </div>
                  </div>
                </div>
              </SectionCard>

              {/* ===== SECTION ORDER CONTROLLER ===== */}
              <SectionCard title="Page Section Order & Positioning" icon={<FiMove size={12} />}>
                <p className="text-[#4B5563] text-[11px] uppercase tracking-wide -mt-2">
                  Arrange the display order of sections on your public project page:
                </p>
                <div className="space-y-2">
                  {(form.sectionOrder || defaultSectionOrder).map((secKey, idx) => {
                    const secLabels = {
                      storyBlocks: '1. Overview & Challenge (Alternating Story Blocks)',
                      thumbnails: form.thumbnailsHeading ? `2. ${form.thumbnailsHeading}` : '2. Visual Output: Thumbnails (16:9 Aspect Ratio - 3 per row)',
                      stills: form.stillsHeading ? `3. ${form.stillsHeading}` : '3. Visual Output: Still Images (4 per row)',
                      clientReview: 'Client Review (Video + Quote + Logo)',
                      gallery: 'Visual Output (Combined Thumbnails & Stills)',
                      results: form.resultsHeading ? `4. ${form.resultsHeading}` : '4. Measurable Impact (Results Cards)',
                      process: form.processHeading ? `5. ${form.processHeading}` : '5. How We Did It (Process Steps)',
                      content: '6. Description (HTML Editor Content)',
                    };
                    return (
                      <div key={secKey} className="flex items-center justify-between p-2.5 bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl">
                        <span className="text-xs font-semibold text-[#111827]">
                          {secLabels[secKey] || secKey}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => moveSectionOrder(idx, -1)}
                            className="p-1.5 bg-white text-[#4B5563] hover:text-[#3558D4] rounded-lg disabled:opacity-20 transition-all"
                            title="Move section up"
                          >
                            <FiChevronUp size={14} />
                          </button>
                          <button
                            type="button"
                            disabled={idx === (form.sectionOrder || defaultSectionOrder).length - 1}
                            onClick={() => moveSectionOrder(idx, 1)}
                            className="p-1.5 bg-white text-[#4B5563] hover:text-[#3558D4] rounded-lg disabled:opacity-20 transition-all"
                            title="Move section down"
                          >
                            <FiChevronDown size={14} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </SectionCard>

              {/* ===== SECTION 3: OVERVIEW & CHALLENGE (STORY BLOCKS) ===== */}
              <SectionCard title="3. Overview & Challenge (Story Blocks)" icon="💡">
                <p className="text-[#4B5563] text-[11px] uppercase tracking-wide -mt-2">
                  Alternating image & content blocks. Set image to Left or Right for each block, and click Add Block to add more.
                </p>
                <div className="space-y-4">
                  {(form.storyBlocks || []).map((block, i) => {
                    const isLeft = (block.position || (i % 2 === 0 ? 'left' : 'right')) === 'left';
                    return (
                      <div key={i} className="p-4 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-3">
                        <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-2">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-[#3558D4]">#{i + 1}</span>
                            <span className="text-xs font-bold uppercase tracking-wide text-[#111827]">
                              {block.tag || (i === 0 ? 'Overview' : (i === 1 ? 'The challenge' : `Block ${i + 1}`))}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                const newPos = isLeft ? 'right' : 'left';
                                updateArray('storyBlocks', i, 'position', newPos);
                              }}
                              className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg border border-[#D1D5DB] text-[#374151] hover:border-[#4169E1] hover:text-[#3558D4] transition-all"
                              title="Toggle Image Left or Right"
                            >
                              Image: <span className="text-[#3558D4]">{isLeft ? 'LEFT ◀' : 'RIGHT ▶'}</span>
                            </button>
                            <button
                              type="button"
                              disabled={i === 0}
                              onClick={() => moveArrayItem('storyBlocks', i, -1)}
                              className="p-1 text-[#4B5563] hover:text-[#3558D4] disabled:opacity-20"
                            >
                              <FiChevronUp size={14} />
                            </button>
                            <button
                              type="button"
                              disabled={i === (form.storyBlocks || []).length - 1}
                              onClick={() => moveArrayItem('storyBlocks', i, 1)}
                              className="p-1 text-[#4B5563] hover:text-[#3558D4] disabled:opacity-20"
                            >
                              <FiChevronDown size={14} />
                            </button>
                            <button
                              type="button"
                              onClick={() => removeArrayItem('storyBlocks', i)}
                              className="p-1 text-red-600 hover:text-red-700"
                              title="Remove block"
                            >
                              <FiX size={14} />
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[#4B5563] text-[11px] uppercase tracking-wide mb-1">Tag / Label</label>
                            <input
                              type="text"
                              value={block.tag || ''}
                              onChange={(e) => updateArray('storyBlocks', i, 'tag', e.target.value)}
                              placeholder="e.g. Overview or The challenge"
                              className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs"
                            />
                          </div>
                          <div>
                            <label className="block text-[#4B5563] text-[11px] uppercase tracking-wide mb-1">Heading</label>
                            <input
                              type="text"
                              value={block.heading || ''}
                              onChange={(e) => updateArray('storyBlocks', i, 'heading', e.target.value)}
                              placeholder="e.g. Enterprise VR Training & Simulation"
                              className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[#4B5563] text-[11px] uppercase tracking-wide mb-1">Content / Description</label>
                          <textarea
                            value={block.text || ''}
                            onChange={(e) => updateArray('storyBlocks', i, 'text', e.target.value)}
                            rows={3}
                            placeholder="Write or paste the description..."
                            className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs resize-none"
                          />
                        </div>

                        <div>
                          <label className="block text-[#4B5563] text-[11px] uppercase tracking-wide mb-1">
                            Block Media (Image, System Video Upload, or YouTube URL)
                          </label>
                          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5">
                            {block.image && (
                              <div className="relative w-20 h-12 rounded-lg overflow-hidden border border-[#D1D5DB] shrink-0 group bg-black">
                                <DashboardMediaThumb url={block.image} resolveUrl={resolvePreviewUrl} showBadge={true} />
                                <button
                                  type="button"
                                  onClick={() => {
                                    updateArray('storyBlocks', i, 'image', '');
                                    setStoryBlockFiles(prev => ({ ...prev, [i]: null }));
                                  }}
                                  className="absolute inset-0 bg-[#0D0D0D]/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all z-20"
                                >
                                  <FiX className="text-white text-xs" />
                                </button>
                              </div>
                            )}
                            <input
                              type="text"
                              value={block.image || ''}
                              onChange={(e) => {
                                setStoryBlockFiles(prev => ({ ...prev, [i]: null }));
                                updateArray('storyBlocks', i, 'image', e.target.value);
                              }}
                              placeholder="Paste Image URL, Video URL, or YouTube / Shorts link..."
                              className="flex-1 min-w-[180px] bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs"
                            />
                            <label className="flex items-center gap-1.5 px-3 py-2 bg-white border border-dashed border-[#D1D5DB] rounded-lg cursor-pointer hover:border-[#4169E1] transition-all shrink-0">
                              <FiUpload className="text-[#3558D4] text-xs" />
                              <span className="text-[11px] font-bold uppercase tracking-wide text-[#111827]">Upload Image</span>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  e.target.value = '';
                                  if (!file) return;
                                  setStoryBlockFiles(prev => ({ ...prev, [i]: file }));
                                  updateArray('storyBlocks', i, 'image', createLocalPreviewUrl(file));
                                }}
                                className="hidden"
                              />
                            </label>
                            <label className="flex items-center gap-1.5 px-3 py-2 bg-white border border-dashed border-[#D1D5DB] rounded-lg cursor-pointer hover:border-[#4169E1] transition-all shrink-0">
                              <FiUpload className="text-[#3558D4] text-xs" />
                              <span className="text-[11px] font-bold uppercase tracking-wide text-[#111827]">Upload Video</span>
                              <input
                                type="file"
                                accept="video/*"
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  e.target.value = '';
                                  if (!file) return;
                                  if (file.size > MAX_VIDEO_BYTES) {
                                    setMsg(`Block video is ${(file.size / 1024 / 1024).toFixed(1)}MB — max 50MB. Please compress it first.`);
                                    return;
                                  }
                                  setStoryBlockFiles(prev => ({ ...prev, [i]: file }));
                                  updateArray('storyBlocks', i, 'image', createLocalPreviewUrl(file));
                                }}
                                className="hidden"
                              />
                            </label>
                          </div>
                          {block.image && getMediaKind(block.image) !== 'image' && (
                            <label className="mt-2 inline-flex items-center gap-2 cursor-pointer select-none">
                              <input
                                type="checkbox"
                                checked={block.mediaFormat === 'reel' || (!block.mediaFormat && isYoutubeShort(block.image))}
                                onChange={(e) => updateArray('storyBlocks', i, 'mediaFormat', e.target.checked ? 'reel' : 'landscape')}
                                className="accent-[#4169E1]"
                              />
                              <span className="text-[11px] font-bold uppercase tracking-wide text-[#111827]">
                                Reel video (9:16) — centered vertical reel beside content
                              </span>
                            </label>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={() => addArrayItem('storyBlocks', {
                    tag: 'Feature',
                    heading: '',
                    text: '',
                    image: '',
                    position: (form.storyBlocks || []).length % 2 === 0 ? 'left' : 'right',
                  })}
                  className="mt-2 text-[#3558D4] text-[11px] uppercase tracking-wide font-bold hover:underline inline-flex items-center gap-1"
                >
                  <FiPlus size={12} /> Add More Block
                </button>
              </SectionCard>

              {/* ===== SECTION 4: GALLERY (THUMBNAILS & STILLS) ===== */}
              <SectionCard title="4. Gallery (16:9 Thumbnails & Still Images / Videos / YouTube)" icon="🖼">
                <p className="text-[#4B5563] text-[11px] uppercase tracking-wide -mt-2">
                  Upload images or videos from your computer, or add YouTube / Shorts / media URLs. Thumbnails display 3 per row (16:9); Stills display 4 per row.
                </p>

                {/* Sub-section: 16:9 Thumbnails */}
                <div className="p-4 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E7EB] pb-2">
                    <span className="text-xs font-bold text-[#111827]">Thumbnails (16:9 Aspect Ratio - 3 per row)</span>
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-dashed border-[#D1D5DB] rounded-lg cursor-pointer hover:border-[#4169E1] transition-all">
                        <FiUpload className="text-[#3558D4] text-xs" />
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#111827]">Upload Images</span>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={(e) => {
                            appendGalleryFiles('galleryThumbnails', e.target.files);
                            e.target.value = '';
                          }}
                          className="hidden"
                        />
                      </label>
                      <label className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-dashed border-[#D1D5DB] rounded-lg cursor-pointer hover:border-[#4169E1] transition-all">
                        <FiUpload className="text-[#3558D4] text-xs" />
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#111827]">Upload Videos</span>
                        <input
                          type="file"
                          accept="video/*"
                          multiple
                          onChange={(e) => {
                            appendGalleryFiles('galleryThumbnails', e.target.files);
                            e.target.value = '';
                          }}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[#4B5563] text-[11px] uppercase tracking-wider mb-1">Section Heading Title</label>
                      <input
                        type="text"
                        value={form.thumbnailsHeading || ''}
                        onChange={(e) => setForm(f => ({ ...f, thumbnailsHeading: e.target.value }))}
                        placeholder="Default: Thumbnails (16:9)"
                        className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[#4B5563] text-[11px] uppercase tracking-wider mb-1">Eyebrow Tag</label>
                      <input
                        type="text"
                        value={form.thumbnailsEyebrow || ''}
                        onChange={(e) => setForm(f => ({ ...f, thumbnailsEyebrow: e.target.value }))}
                        placeholder="Default: Visual output"
                        className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs"
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={thumbUrlDraft}
                      onChange={(e) => setThumbUrlDraft(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          appendGalleryUrlsFromDraft('galleryThumbnails', thumbUrlDraft, setThumbUrlDraft);
                        }
                      }}
                      placeholder="Paste YouTube / Shorts URL, Video URL, or Image URL and click Add..."
                      className="flex-1 bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => appendGalleryUrlsFromDraft('galleryThumbnails', thumbUrlDraft, setThumbUrlDraft)}
                      className="px-3.5 py-2 bg-[#3558D4] hover:bg-[#2A48B8] text-white rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all shrink-0 inline-flex items-center gap-1"
                    >
                      <FiPlus size={12} /> Add URL
                    </button>
                  </div>
                  <input
                    type="text"
                    value={form.galleryThumbnails || ''}
                    onChange={(e) => setForm(f => ({ ...f, galleryThumbnails: e.target.value }))}
                    placeholder="All thumbnail URLs (comma-separated — images, uploaded videos, or YouTube links)..."
                    className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#4B5563] focus:text-[#111827] focus:border-[#4169E1] outline-none text-[11px]"
                  />
                  {splitMediaList(form.galleryThumbnails).length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 pt-1">
                      {splitMediaList(form.galleryThumbnails).map((url, idx, allUrls) => (
                        <div key={`${idx}-${url}`} className="relative aspect-[16/9] rounded-lg overflow-hidden border border-[#D1D5DB] group bg-white">
                          <DashboardMediaThumb url={url} resolveUrl={resolvePreviewUrl} />
                          <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 bg-black/70 backdrop-blur-sm rounded text-[9px] font-bold text-white/90 z-10">
                            #{idx + 1}
                          </span>
                          <div className="absolute inset-0 bg-[#0D0D0D]/80 flex items-center justify-center gap-1.5 opacity-0 group-hover:opacity-100 transition-all z-20">
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => moveGalleryImage('galleryThumbnails', idx, -1)}
                              className="p-1.5 bg-[#1A1A1A] hover:bg-[#3558D4] text-white rounded disabled:opacity-20 transition-colors"
                              title="Move left"
                            >
                              <FiChevronLeft size={13} />
                            </button>
                            <button
                              type="button"
                              disabled={idx === allUrls.length - 1}
                              onClick={() => moveGalleryImage('galleryThumbnails', idx, 1)}
                              className="p-1.5 bg-[#1A1A1A] hover:bg-[#3558D4] text-white rounded disabled:opacity-20 transition-colors"
                              title="Move right"
                            >
                              <FiChevronRight size={13} />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                const urls = splitMediaList(form.galleryThumbnails);
                                urls.splice(idx, 1);
                                setForm(f => ({ ...f, galleryThumbnails: urls.join(', ') }));
                              }}
                              className="p-1.5 bg-[#1A1A1A] hover:bg-red-500 text-white rounded transition-colors"
                              title="Remove"
                            >
                              <FiX size={13} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Sub-section: Still Images & Videos */}
                <div className="p-4 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E7EB] pb-2">
                    <span className="text-xs font-bold text-[#111827]">Still Images / Gallery Media (4 per row)</span>
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-dashed border-[#D1D5DB] rounded-lg cursor-pointer hover:border-[#4169E1] transition-all">
                        <FiUpload className="text-[#3558D4] text-xs" />
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#111827]">Upload Images</span>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={(e) => {
                            appendGalleryFiles('galleryStills', e.target.files);
                            e.target.value = '';
                          }}
                          className="hidden"
                        />
                      </label>
                      <label className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-dashed border-[#D1D5DB] rounded-lg cursor-pointer hover:border-[#4169E1] transition-all">
                        <FiUpload className="text-[#3558D4] text-xs" />
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#111827]">Upload Videos</span>
                        <input
                          type="file"
                          accept="video/*"
                          multiple
                          onChange={(e) => {
                            appendGalleryFiles('galleryStills', e.target.files);
                            e.target.value = '';
                          }}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[#4B5563] text-[11px] uppercase tracking-wider mb-1">Section Heading Title</label>
                      <input
                        type="text"
                        value={form.stillsHeading || ''}
                        onChange={(e) => setForm(f => ({ ...f, stillsHeading: e.target.value }))}
                        placeholder="Default: Still Images"
                        className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[#4B5563] text-[11px] uppercase tracking-wider mb-1">Eyebrow Tag</label>
                      <input
                        type="text"
                        value={form.stillsEyebrow || ''}
                        onChange={(e) => setForm(f => ({ ...f, stillsEyebrow: e.target.value }))}
                        placeholder="Default: Visual output"
                        className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs"
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={stillUrlDraft}
                      onChange={(e) => setStillUrlDraft(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          appendGalleryUrlsFromDraft('galleryStills', stillUrlDraft, setStillUrlDraft);
                        }
                      }}
                      placeholder="Paste YouTube / Shorts URL, Video URL, or Image URL and click Add..."
                      className="flex-1 bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => appendGalleryUrlsFromDraft('galleryStills', stillUrlDraft, setStillUrlDraft)}
                      className="px-3.5 py-2 bg-[#3558D4] hover:bg-[#2A48B8] text-white rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all shrink-0 inline-flex items-center gap-1"
                    >
                      <FiPlus size={12} /> Add URL
                    </button>
                  </div>
                  <input
                    type="text"
                    value={form.galleryStills || ''}
                    onChange={(e) => setForm(f => ({ ...f, galleryStills: e.target.value }))}
                    placeholder="All gallery media URLs (comma-separated — images, uploaded videos, or YouTube links)..."
                    className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#4B5563] focus:text-[#111827] focus:border-[#4169E1] outline-none text-[11px]"
                  />
                  {splitMediaList(form.galleryStills).length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 pt-1">
                      {splitMediaList(form.galleryStills).map((url, idx, allUrls) => (
                        <div key={`${idx}-${url}`} className="relative aspect-[4/5] rounded-lg overflow-hidden border border-[#D1D5DB] group bg-white flex items-center justify-center">
                          <DashboardMediaThumb url={url} resolveUrl={resolvePreviewUrl} className="w-full h-full object-cover object-center" />
                          <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 bg-black/70 backdrop-blur-sm rounded text-[9px] font-bold text-white/90 z-10">
                            #{idx + 1}
                          </span>
                          <div className="absolute inset-0 bg-[#0D0D0D]/80 flex items-center justify-center gap-1.5 opacity-0 group-hover:opacity-100 transition-all z-20">
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => moveGalleryImage('galleryStills', idx, -1)}
                              className="p-1.5 bg-[#1A1A1A] hover:bg-[#3558D4] text-white rounded disabled:opacity-20 transition-colors"
                              title="Move left"
                            >
                              <FiChevronLeft size={13} />
                            </button>
                            <button
                              type="button"
                              disabled={idx === allUrls.length - 1}
                              onClick={() => moveGalleryImage('galleryStills', idx, 1)}
                              className="p-1.5 bg-[#1A1A1A] hover:bg-[#3558D4] text-white rounded disabled:opacity-20 transition-colors"
                              title="Move right"
                            >
                              <FiChevronRight size={13} />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                const urls = splitMediaList(form.galleryStills);
                                urls.splice(idx, 1);
                                setForm(f => ({ ...f, galleryStills: urls.join(', ') }));
                              }}
                              className="p-1.5 bg-[#1A1A1A] hover:bg-red-500 text-white rounded transition-colors"
                              title="Remove"
                            >
                              <FiX size={13} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </SectionCard>

              {/* ===== SECTION 5: RESULTS ===== */}
              <SectionCard title="5. Measurable Impact (Results)" icon="📈">
                <p className="text-[#4B5563] text-[11px] uppercase tracking-wide -mt-2">
                  Highlight project results — each with Stat, Label, and Description. Use arrows to change item position.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pb-2 border-b border-[#E5E7EB]">
                  <div>
                    <label className="block text-[#4B5563] text-[11px] uppercase tracking-wider mb-1">Section Heading Title</label>
                    <input
                      type="text"
                      value={form.resultsHeading || ''}
                      onChange={(e) => setForm(f => ({ ...f, resultsHeading: e.target.value }))}
                      placeholder="Default: Results that moved the business"
                      className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[#4B5563] text-[11px] uppercase tracking-wider mb-1">Eyebrow Tag</label>
                    <input
                      type="text"
                      value={form.resultsEyebrow || ''}
                      onChange={(e) => setForm(f => ({ ...f, resultsEyebrow: e.target.value }))}
                      placeholder="Default: Measurable impact"
                      className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs"
                    />
                  </div>
                </div>
                {form.results.map((r, i) => (
                  <div key={i} className="flex items-start gap-2 p-3 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB]">
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-2">
                      <input type="text" value={r.stat} onChange={(e) => updateArray('results', i, 'stat', e.target.value)} placeholder="Stat (e.g. 4k)" className="bg-white border border-[#D1D5DB] rounded-lg px-3 py-2.5 text-[#111827] focus:border-[#4169E1] outline-none transition-all text-xs placeholder:text-[#6B7280]" />
                      <input type="text" value={r.label} onChange={(e) => updateArray('results', i, 'label', e.target.value)} placeholder="Label (e.g. Retention)" className="bg-white border border-[#D1D5DB] rounded-lg px-3 py-2.5 text-[#111827] focus:border-[#4169E1] outline-none transition-all text-xs placeholder:text-[#6B7280]" />
                      <input type="text" value={r.desc} onChange={(e) => updateArray('results', i, 'desc', e.target.value)} placeholder="Description (e.g. Safe simulation environment...)" className="bg-white border border-[#D1D5DB] rounded-lg px-3 py-2.5 text-[#111827] focus:border-[#4169E1] outline-none transition-all text-xs placeholder:text-[#6B7280]" />
                    </div>
                    <div className="flex items-center gap-1 mt-1">
                      <button type="button" disabled={i === 0} onClick={() => moveArrayItem('results', i, -1)} className="p-1 text-[#4B5563] hover:text-[#3558D4] disabled:opacity-20"><FiChevronUp size={14} /></button>
                      <button type="button" disabled={i === form.results.length - 1} onClick={() => moveArrayItem('results', i, 1)} className="p-1 text-[#4B5563] hover:text-[#3558D4] disabled:opacity-20"><FiChevronDown size={14} /></button>
                      <button type="button" onClick={() => removeArrayItem('results', i)} className="p-1 text-red-600 hover:text-red-700" title="Remove result"><FiX size={14} /></button>
                    </div>
                  </div>
                ))}
                <button type="button" onClick={() => addArrayItem('results', { stat: '', label: '', desc: '' })} className="text-[#3558D4] text-[11px] uppercase tracking-wide font-bold hover:underline"><FiPlus className="inline mr-1" />Add Result</button>
              </SectionCard>

              {/* ===== SECTION 6: PROCESS ===== */}
              <SectionCard title="6. How We Did It (Process Steps)" icon="⚙">
                <p className="text-[#4B5563] text-[11px] uppercase tracking-wide -mt-2">
                  Process steps with Step Number, Phase, Title, and Description. Use arrows to position each step.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pb-2 border-b border-[#E5E7EB]">
                  <div>
                    <label className="block text-[#4B5563] text-[11px] uppercase tracking-wider mb-1">Section Heading Title</label>
                    <input
                      type="text"
                      value={form.processHeading || ''}
                      onChange={(e) => setForm(f => ({ ...f, processHeading: e.target.value }))}
                      placeholder="Default: Our process"
                      className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[#4B5563] text-[11px] uppercase tracking-wider mb-1">Eyebrow Tag</label>
                    <input
                      type="text"
                      value={form.processEyebrow || ''}
                      onChange={(e) => setForm(f => ({ ...f, processEyebrow: e.target.value }))}
                      placeholder="Default: How we did it"
                      className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs"
                    />
                  </div>
                </div>
                {form.processSteps.map((p, i) => (
                  <div key={i} className="flex items-start gap-2 p-3 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB]">
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-2">
                      <input type="text" value={p.step} onChange={(e) => updateArray('processSteps', i, 'step', e.target.value)} placeholder="Step (e.g. 01)" className="bg-white border border-[#D1D5DB] rounded-lg px-3 py-2.5 text-[#111827] focus:border-[#4169E1] outline-none transition-all text-xs placeholder:text-[#6B7280] w-16" />
                      <input type="text" value={p.phase} onChange={(e) => updateArray('processSteps', i, 'phase', e.target.value)} placeholder="Phase (e.g. Research)" className="bg-white border border-[#D1D5DB] rounded-lg px-3 py-2.5 text-[#111827] focus:border-[#4169E1] outline-none transition-all text-xs placeholder:text-[#6B7280]" />
                      <input type="text" value={p.title} onChange={(e) => updateArray('processSteps', i, 'title', e.target.value)} placeholder="Title (e.g. Research)" className="bg-white border border-[#D1D5DB] rounded-lg px-3 py-2.5 text-[#111827] focus:border-[#4169E1] outline-none transition-all text-xs placeholder:text-[#6B7280]" />
                      <input type="text" value={p.desc} onChange={(e) => updateArray('processSteps', i, 'desc', e.target.value)} placeholder="Description" className="bg-white border border-[#D1D5DB] rounded-lg px-3 py-2.5 text-[#111827] focus:border-[#4169E1] outline-none transition-all text-xs placeholder:text-[#6B7280]" />
                    </div>
                    <div className="flex items-center gap-1 mt-1">
                      <button type="button" disabled={i === 0} onClick={() => moveArrayItem('processSteps', i, -1)} className="p-1 text-[#4B5563] hover:text-[#3558D4] disabled:opacity-20"><FiChevronUp size={14} /></button>
                      <button type="button" disabled={i === form.processSteps.length - 1} onClick={() => moveArrayItem('processSteps', i, 1)} className="p-1 text-[#4B5563] hover:text-[#3558D4] disabled:opacity-20"><FiChevronDown size={14} /></button>
                      <button type="button" onClick={() => removeArrayItem('processSteps', i)} className="p-1 text-red-600 hover:text-red-700" title="Remove step"><FiX size={14} /></button>
                    </div>
                  </div>
                ))}
                <button type="button" onClick={() => addArrayItem('processSteps', { step: String(form.processSteps.length + 1).padStart(2, '0'), phase: '', title: '', desc: '' })} className="text-[#3558D4] text-[11px] uppercase tracking-wide font-bold hover:underline"><FiPlus className="inline mr-1" />Add Step</button>
              </SectionCard>

              {/* ===== SECTION 7: FORMAL PROJECT CREDITS ===== */}
              <SectionCard title="7. Formal Project Credits & Pipeline" icon="🎬">
                <p className="text-[#4B5563] text-[11px] uppercase tracking-wide -mt-2">
                  Display a sleek centered card with production eyebrow, title, and tool pill badges on your project page.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[#4B5563] text-[11px] uppercase tracking-wider mb-1">Card Eyebrow Tag</label>
                    <input
                      type="text"
                      value={form.creditsEyebrow || ''}
                      onChange={(e) => setForm(f => ({ ...f, creditsEyebrow: e.target.value }))}
                      placeholder="Default: PRODUCTION PIPELINE"
                      className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[#4B5563] text-[11px] uppercase tracking-wider mb-1">Section Title</label>
                    <input
                      type="text"
                      value={form.creditsHeading || ''}
                      onChange={(e) => setForm(f => ({ ...f, creditsHeading: e.target.value }))}
                      placeholder="Default: Formal Project Credits"
                      className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[#4B5563] text-[11px] uppercase tracking-wider mb-1">Tools Sub-Heading Label</label>
                    <input
                      type="text"
                      value={form.creditsToolsLabel || ''}
                      onChange={(e) => setForm(f => ({ ...f, creditsToolsLabel: e.target.value }))}
                      placeholder="Default: CORE TOOLS & PIPELINE:"
                      className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[#4B5563] text-[11px] uppercase tracking-wider mb-1">Lead Creative Agency (optional)</label>
                    <input
                      type="text"
                      value={form.creditsAgency || ''}
                      onChange={(e) => setForm(f => ({ ...f, creditsAgency: e.target.value }))}
                      placeholder="e.g. Digitz"
                      className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[#4B5563] text-[11px] uppercase tracking-wider mb-1">Core Tools (comma-separated)</label>
                  <input
                    type="text"
                    value={form.creditsTools || ''}
                    onChange={(e) => setForm(f => ({ ...f, creditsTools: e.target.value }))}
                    placeholder="e.g. Autodesk Maya, Redshift, Foundry Nuke, SpeedTree, Blender, Adobe After Effects, AI 8K Upscaling"
                    className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs"
                  />
                  {form.creditsTools && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5 p-2.5 bg-white rounded-lg border border-[#E5E7EB]">
                      <span className="text-[11px] text-[#4B5563] uppercase tracking-wider mr-1 self-center">Live Badges Preview:</span>
                      {form.creditsTools.split(',').map((t, idx) => {
                        const trimmed = t.trim();
                        if (!trimmed) return null;
                        return (
                          <span key={idx} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#EEF2FF] text-[#2F4FC4] border border-[#4169E1]/30">
                            {trimmed}
                          </span>
                        );
                      })}
                    </div>
                  )}
                </div>
              </SectionCard>

              {/* ===== SECTION 8: FAQ ===== */}
              <SectionCard title="8. Frequently Asked Questions (FAQ)" icon="❓">
                <p className="text-[#4B5563] text-[11px] uppercase tracking-wide -mt-2">
                  Add project FAQs with question and answer inputs. Renders centered and matching the site layout.
                </p>
                <div>
                  <label className="block text-[#4B5563] text-[11px] uppercase tracking-wider mb-1">FAQ Section Heading</label>
                  <input
                    type="text"
                    value={form.faqHeading || ''}
                    onChange={(e) => setForm(f => ({ ...f, faqHeading: e.target.value }))}
                    placeholder="Default: FAQ"
                    className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs"
                  />
                </div>

                <div className="space-y-3">
                  {(form.faqItems || []).map((faq, i) => (
                    <div key={i} className="p-3 bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] space-y-2">
                      <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-1.5">
                        <span className="text-xs font-bold text-[#3558D4]">Question #{i + 1}</span>
                        <div className="flex items-center gap-1">
                          <button type="button" disabled={i === 0} onClick={() => moveArrayItem('faqItems', i, -1)} className="p-1 text-[#4B5563] hover:text-[#3558D4] disabled:opacity-20"><FiChevronUp size={14} /></button>
                          <button type="button" disabled={i === (form.faqItems || []).length - 1} onClick={() => moveArrayItem('faqItems', i, 1)} className="p-1 text-[#4B5563] hover:text-[#3558D4] disabled:opacity-20"><FiChevronDown size={14} /></button>
                          <button type="button" onClick={() => removeArrayItem('faqItems', i)} className="p-1 text-red-600 hover:text-red-700" title="Remove question"><FiX size={14} /></button>
                        </div>
                      </div>
                      <div>
                        <input
                          type="text"
                          value={faq.q || ''}
                          onChange={(e) => updateArray('faqItems', i, 'q', e.target.value)}
                          placeholder="Question: e.g. What software and techniques were used to create the Lahore Zoo 3D billboard?"
                          className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs font-semibold"
                        />
                      </div>
                      <div>
                        <textarea
                          value={faq.a || ''}
                          onChange={(e) => updateArray('faqItems', i, 'a', e.target.value)}
                          rows={3}
                          placeholder="Answer: e.g. The production pipeline utilized Autodesk Maya and Redshift for 3D animation..."
                          className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs resize-none font-light leading-relaxed"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => addArrayItem('faqItems', { q: '', a: '' })}
                  className="text-[#3558D4] text-[11px] uppercase tracking-wide font-bold hover:underline"
                >
                  <FiPlus className="inline mr-1" />Add FAQ Question
                </button>
              </SectionCard>

              {/* ===== SECTION: COMMERCIAL CALLOUT BANNER ===== */}
              <SectionCard title="10. Commercial Callout Banner (Above Related Work)" icon="📢">
                <p className="text-[#4B5563] text-[11px] uppercase tracking-wide -mt-2">
                  Display a sleek cinema-caliber conversion banner directly above the &ldquo;Related Work&rdquo; section.
                </p>
                <div className="space-y-3">
                  <div>
                    <label className="block text-[#4B5563] text-[11px] uppercase tracking-wider mb-1">Eyebrow Pill Tag</label>
                    <input
                      type="text"
                      value={form.calloutEyebrow || ''}
                      onChange={(e) => setForm(f => ({ ...f, calloutEyebrow: e.target.value }))}
                      placeholder="e.g. READY TO ELEVATE YOUR COMMERCIAL CAMPAIGNS?"
                      className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[#4B5563] text-[11px] uppercase tracking-wider mb-1">Headline</label>
                    <input
                      type="text"
                      value={form.calloutHeadline || ''}
                      onChange={(e) => setForm(f => ({ ...f, calloutHeadline: e.target.value }))}
                      placeholder="e.g. Replace Costly Film Sets with Cinema-Caliber 3D CGI"
                      className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-[#4B5563] text-[11px] uppercase tracking-wider mb-1">Body / Subtext</label>
                    <textarea
                      value={form.calloutBody || ''}
                      onChange={(e) => setForm(f => ({ ...f, calloutBody: e.target.value }))}
                      rows={3}
                      placeholder="e.g. Eliminate unpredictable live-action food shoots. Send us your campaign brief or product CAD files, and our lead animation director will provide a 3D commercial feasibility breakdown within 24 hours."
                      className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs resize-none font-light leading-relaxed"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[#4B5563] text-[11px] uppercase tracking-wider mb-1">Button Text</label>
                      <input
                        type="text"
                        value={form.calloutButtonText || ''}
                        onChange={(e) => setForm(f => ({ ...f, calloutButtonText: e.target.value }))}
                        placeholder="Default: Schedule a 15-Minute Scoping Call"
                        className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[#4B5563] text-[11px] uppercase tracking-wider mb-1">Button Link / Calendly URL</label>
                      <input
                        type="text"
                        value={form.calloutButtonUrl || ''}
                        onChange={(e) => setForm(f => ({ ...f, calloutButtonUrl: e.target.value }))}
                        placeholder="Default: https://calendly.com/bilal-lania-elipsestudio/15-mins-meeting"
                        className="w-full bg-white border border-[#D1D5DB] rounded-lg px-3 py-2 text-[#111827] focus:border-[#4169E1] outline-none text-xs"
                      />
                    </div>
                  </div>
                </div>
              </SectionCard>

              {/* ===== SECTION: DESCRIPTION ===== */}
              <SectionCard title="11. Description (HTML)" icon="📝">
                <p className="text-[#4B5563] text-[11px] uppercase tracking-wide -mt-2">Full HTML description — used for overview text (HTML tags stripped)</p>
                <HtmlEditor value={form.description} onChange={(val) => setForm(f => ({ ...f, description: val }))} minHeight={200} />
              </SectionCard>

              {/* ===== SECTION: SEO ===== */}
              <SectionCard title="8. SEO Settings" icon="🔍">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#4B5563] text-[11px] uppercase tracking-wide mb-2">Meta Title <span className="text-[#4B5563]">(optional)</span></label>
                    <input type="text" value={form.metaTitle} onChange={(e) => setForm(f => ({ ...f, metaTitle: e.target.value }))} className="w-full bg-[#F9FAFB] border border-[#D1D5DB] rounded-xl px-4 py-3 text-[#111827] focus:border-[#4169E1] outline-none transition-all text-xs placeholder:text-[#6B7280]" placeholder="Leave blank to use project title" />
                  </div>
                  <div>
                    <label className="block text-[#4B5563] text-[11px] uppercase tracking-wide mb-2">Meta Description <span className="text-[#4B5563]">(optional)</span></label>
                    <input type="text" value={form.metaDescription} onChange={(e) => setForm(f => ({ ...f, metaDescription: e.target.value }))} className="w-full bg-[#F9FAFB] border border-[#D1D5DB] rounded-xl px-4 py-3 text-[#111827] focus:border-[#4169E1] outline-none transition-all text-xs placeholder:text-[#6B7280]" placeholder="Leave blank to use description" />
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-[#E5E7EB]">
                  <label className="block text-[#4B5563] text-[11px] uppercase tracking-wide mb-1">
                    Target Keywords (SEO / AEO) <span className="text-[#4B5563]">(comma-separated)</span>
                  </label>
                  <p className="text-[#4B5563] text-[11px] mb-2">Used for meta keyword tags, Schema.org CreativeWork, and AI discovery.</p>
                  <input
                    type="text"
                    value={form.targetKeywords || ''}
                    onChange={(e) => setForm(f => ({ ...f, targetKeywords: e.target.value }))}
                    className="w-full bg-[#F9FAFB] border border-[#D1D5DB] rounded-xl px-4 py-3 text-[#111827] focus:border-[#4169E1] outline-none transition-all text-xs placeholder:text-[#6B7280]"
                    placeholder="e.g. Lahore Zoo 3D billboard, anamorphic wildlife animation, naked-eye 3D creature CGI, SpeedTree 3D forest environment, corner LED screen animation, Elipse Studio"
                  />
                  {form.targetKeywords && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5 p-2.5 bg-white rounded-lg border border-[#E5E7EB]">
                      <span className="text-[11px] text-[#4B5563] uppercase tracking-wider mr-1 self-center">Keywords Preview:</span>
                      {form.targetKeywords.split(',').map((k, idx) => {
                        const trimmed = k.trim();
                        if (!trimmed) return null;
                        return (
                          <span key={idx} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#EEF2FF] text-[#2F4FC4] border border-[#4169E1]/30">
                            #{trimmed}
                          </span>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-4 border-t border-[#E5E7EB]">
                  <label className="block text-[#4B5563] text-[11px] uppercase tracking-wide mb-1">
                    Custom JSON-LD Schema <span className="text-[#4B5563]">(Optional — paste &lt;script&gt; or {`{}`} JSON)</span>
                  </label>
                  <p className="text-[#4B5563] text-[11px] mb-2">
                    Paste custom schema (e.g. CreativeWork with contributors, customer, genre). If left blank, the website automatically generates standard CreativeWork + Breadcrumb + FAQ schema.
                  </p>
                  <textarea
                    value={form.customSchema || ''}
                    onChange={(e) => setForm(f => ({ ...f, customSchema: e.target.value }))}
                    rows={4}
                    placeholder='{ "@context": "https://schema.org", "@type": "CreativeWork", "name": "...", "creator": { ... }, "contributor": [ ... ] }'
                    className="w-full bg-[#F9FAFB] border border-[#D1D5DB] rounded-xl px-4 py-3 text-[#111827] focus:border-[#4169E1] outline-none transition-all text-xs font-mono placeholder:text-[#6B7280] resize-y"
                  />
                </div>
              </SectionCard>

              {/* ===== SECTION: CTA LINK ===== */}
              <SectionCard title="9. CTA Button" icon="🔗">
                <p className="text-[#4B5563] text-[11px] uppercase tracking-wide -mt-2">Add a call-to-action button on this project page</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[#4B5563] text-[11px] uppercase tracking-wide mb-2">Button Text</label>
                    <input type="text" value={form.ctaText} onChange={(e) => setForm(f => ({ ...f, ctaText: e.target.value }))} className="w-full bg-[#F9FAFB] border border-[#D1D5DB] rounded-xl px-4 py-3 text-[#111827] focus:border-[#4169E1] outline-none transition-all text-xs placeholder:text-[#6B7280]" placeholder="e.g. View Live Project" />
                  </div>
                  <div>
                    <label className="block text-[#4B5563] text-[11px] uppercase tracking-wide mb-2">URL <span className="text-[#4B5563]">(full URL or /path)</span></label>
                    <input type="text" value={form.ctaUrl} onChange={(e) => setForm(f => ({ ...f, ctaUrl: e.target.value }))} className="w-full bg-[#F9FAFB] border border-[#D1D5DB] rounded-xl px-4 py-3 text-[#111827] focus:border-[#4169E1] outline-none transition-all text-xs font-mono placeholder:text-[#6B7280]" placeholder="https://example.com or /contact" />
                  </div>
                </div>
              </SectionCard>

              {/* ===== ACTION BUTTONS ===== */}
              <div className="flex gap-3 pt-4 sticky bottom-0 bg-white pb-2">
                <button type="button" onClick={() => setShowForm(false)} className="flex-1 border border-[#D1D5DB] text-[#4B5563] font-bold py-3.5 rounded-xl hover:bg-[#F3F4F6] transition-all text-[11px] uppercase tracking-wider">Cancel</button>
                <button type="submit" disabled={saving} className="flex-1 bg-[#3558D4] text-white font-bold py-3.5 rounded-xl hover:bg-[#2A48B8] transition-all disabled:opacity-50 text-[11px] uppercase tracking-wider">
                  {saving ? 'Saving...' : editing ? 'Update Project' : 'Create Project'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectDashboard;
