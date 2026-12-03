import React, { useState, useRef, useEffect } from 'react';
import type { CvData, CvSettings, LanguageCode } from '../types/cv';
import { translations } from '../data/translations';
import { useAuth } from '../context/AuthContext';
import {
  Download,
  Sparkles,
  BookOpen,
  Save,
  Moon,
  Sun,
  ChevronDown,
  Layers,
  GraduationCap,
  User,
  Crown,
  FolderOpen,
  LogIn,
  Mail,
  FileText,
  Smartphone,
  TrendingUp,
  LogOut,
  Eye,
} from 'lucide-react';

interface NavbarProps {
  data: CvData;
  settings: CvSettings;
  theme: 'light' | 'dark';
  activeDocType: 'cv' | 'cover-letter';
  onSelectDocType: (type: 'cv' | 'cover-letter') => void;
  onToggleTheme: () => void;
  onUpdateLanguage: (lang: LanguageCode) => void;
  onLoadSample: (sampleKey: string) => void;
  onOpenAiModal: () => void;
  onOpenTipsModal: () => void;
  onOpenSaveModal: () => void;
  onOpenAuthModal: () => void;
  onOpenAccountModal: () => void;
  onOpenResumesModal: () => void;
  onOpenUpgradeModal: () => void;
  onOpenPwaModal?: () => void;
  onOpenMonetizationGuide?: () => void;
  onOpenPreviewModal?: () => void;
  onDownloadPdf: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  settings,
  theme,
  activeDocType,
  onSelectDocType,
  onToggleTheme,
  onUpdateLanguage,
  onLoadSample,
  onOpenAiModal,
  onOpenTipsModal,
  onOpenSaveModal,
  onOpenAuthModal,
  onOpenAccountModal,
  onOpenResumesModal,
  onOpenUpgradeModal,
  onOpenPwaModal,
  onOpenMonetizationGuide,
  onOpenPreviewModal,
  onDownloadPdf,
}) => {
  const [sampleDropdownOpen, setSampleDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const { currentUser, savedResumes, logout } = useAuth();

  const t = translations[settings.language];
  const isKm = settings.language === 'km';
  const isPro = currentUser?.isPro || currentUser?.plan === 'pro_lifetime';

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setSampleDropdownOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header
      className="app-header no-print"
      style={{
        display: 'flex',
        flexDirection: 'column',
        padding: '12px 24px 12px 24px',
        backgroundColor: 'var(--bg-surface)',
        borderBottom: '1px solid var(--border-color)',
        boxShadow: 'var(--shadow-sm)',
        zIndex: 50,
        gap: '12px',
      }}
    >
      {/* Top Row: Brand & Tagline on Left + Language, Theme & Profile Icon on Right */}
      <div
        className="header-top-row"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '100%',
          gap: '12px',
        }}
      >
        {/* Brand & Tagline */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
          <div
            className="brand-logo"
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '11px',
              background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              boxShadow: '0 4px 10px rgba(37, 99, 235, 0.3)',
              flexShrink: 0,
            }}
          >
            <GraduationCap size={21} />
          </div>

          <div style={{ minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span
                className="brand-title"
                style={{
                  fontSize: '1.18rem',
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  color: 'var(--text-primary)',
                  lineHeight: 1.2,
                }}
              >
                RiebCV{' '}
                <span style={{ fontFamily: 'Kantumruy Pro, sans-serif', color: 'var(--primary)', fontWeight: 700 }}>
                  (រៀប CV)
                </span>
              </span>

              <span
                className="badge badge-bacii brand-badge-bacii"
                style={{ fontSize: '0.68rem', padding: '2px 8px', fontWeight: 700 }}
              >
                {t.badgeBacII}
              </span>

              {isPro && (
                <span
                  style={{
                    backgroundColor: '#f59e0b',
                    color: '#ffffff',
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    padding: '2px 7px',
                    borderRadius: '999px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '3px',
                    boxShadow: '0 2px 6px rgba(245, 158, 11, 0.3)',
                  }}
                >
                  <Crown size={11} /> PRO
                </span>
              )}
            </div>
            <div
              className="brand-tagline"
              style={{
                fontSize: '0.74rem',
                color: 'var(--text-muted)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {isKm
                ? 'រៀបចំ CV ស្អាតកម្រិតវិជ្ជាជីវៈ សម្រាប់សិស្សបាក់ឌុប & ការងារដំបូង'
                : 'Smart CV Builder for Cambodian BacII & Entry-Level Job Seekers'}
            </div>
          </div>
        </div>

        {/* Right Utility Controls: Language Switcher, Theme Toggle, Profile Icon */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
          {/* Language Switcher */}
          <div
            style={{
              display: 'flex',
              backgroundColor: 'var(--bg-app)',
              border: '1px solid var(--border-color)',
              borderRadius: '999px',
              padding: '3px',
              gap: '2px',
            }}
          >
            <button
              type="button"
              onClick={() => onUpdateLanguage('km')}
              className="lang-switcher-btn"
              style={{
                padding: '4px 10px',
                borderRadius: '999px',
                fontSize: '0.76rem',
                fontWeight: 700,
                fontFamily: 'Kantumruy Pro, sans-serif',
                border: 'none',
                cursor: 'pointer',
                background: settings.language === 'km' ? 'var(--primary)' : 'transparent',
                color: settings.language === 'km' ? '#ffffff' : 'var(--text-secondary)',
                transition: 'all 0.15s ease',
              }}
            >
              🇰🇭 ខ្មែរ
            </button>
            <button
              type="button"
              onClick={() => onUpdateLanguage('en')}
              className="lang-switcher-btn"
              style={{
                padding: '4px 10px',
                borderRadius: '999px',
                fontSize: '0.76rem',
                fontWeight: 700,
                border: 'none',
                cursor: 'pointer',
                background: settings.language === 'en' ? 'var(--primary)' : 'transparent',
                color: settings.language === 'en' ? '#ffffff' : 'var(--text-secondary)',
                transition: 'all 0.15s ease',
              }}
            >
              🇬🇧 EN
            </button>
          </div>

          {/* Dark/Light Mode Switcher */}
          <button
            type="button"
            onClick={onToggleTheme}
            className="btn btn-secondary btn-sm"
            style={{
              borderRadius: '999px',
              width: '34px',
              height: '34px',
              padding: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? <Sun size={15} color="#f59e0b" /> : <Moon size={15} color="#6366f1" />}
          </button>

          {/* Clean User Profile Icon & Dropdown Menu */}
          <div style={{ position: 'relative' }} ref={userMenuRef}>
            <button
              type="button"
              onClick={() => setUserDropdownOpen((prev) => !prev)}
              title={currentUser ? `${currentUser.name} (${currentUser.email})` : t.auth.signIn}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '999px',
                background: isPro
                  ? 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'
                  : 'linear-gradient(135deg, #38bdf8 0%, #2563eb 100%)',
                color: '#ffffff',
                border: '2px solid var(--bg-surface)',
                boxShadow: '0 2px 8px rgba(37, 99, 235, 0.28)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                transition: 'transform 0.15s ease, box-shadow 0.15s ease',
              }}
            >
              {isPro ? <Crown size={18} /> : <User size={18} />}
              {currentUser && (
                <span
                  style={{
                    position: 'absolute',
                    bottom: '-1px',
                    right: '-1px',
                    width: '10px',
                    height: '10px',
                    borderRadius: '999px',
                    backgroundColor: '#10b981',
                    border: '2px solid var(--bg-surface)',
                  }}
                />
              )}
            </button>

            {userDropdownOpen && (
              <div
                style={{
                  position: 'absolute',
                  top: '100%',
                  right: 0,
                  marginTop: '8px',
                  width: '245px',
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  boxShadow: 'var(--shadow-xl)',
                  padding: '8px',
                  zIndex: 120,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                }}
              >
                {currentUser ? (
                  <>
                    <div style={{ padding: '8px 10px', borderBottom: '1px solid var(--border-color)', marginBottom: '2px' }}>
                      <div style={{ fontSize: '0.86rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span>{currentUser.name}</span>
                        {isPro && (
                          <span style={{ fontSize: '0.65rem', backgroundColor: '#f59e0b', color: '#fff', padding: '1px 5px', borderRadius: '4px' }}>
                            PRO
                          </span>
                        )}
                      </div>
                      <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>{currentUser.email}</div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onOpenAccountModal();
                        setUserDropdownOpen(false);
                      }}
                      className="btn btn-secondary btn-sm"
                      style={{ justifyContent: 'flex-start', border: 'none', padding: '7px 10px' }}
                    >
                      <User size={14} color="var(--primary)" />
                      <span>{t.auth.myAccount}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        onOpenAuthModal();
                        setUserDropdownOpen(false);
                      }}
                      className="btn btn-secondary btn-sm"
                      style={{ justifyContent: 'flex-start', border: 'none', padding: '7px 10px' }}
                    >
                      <LogIn size={14} color="#6366f1" />
                      <span>{isKm ? 'ប្តូរគណនី / ចូលប្រើ' : 'Switch Account'}</span>
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      onOpenAuthModal();
                      setUserDropdownOpen(false);
                    }}
                    className="btn btn-primary btn-sm"
                    style={{ justifyContent: 'flex-start', padding: '8px 10px', marginBottom: '2px' }}
                  >
                    <LogIn size={14} />
                    <span>{t.auth.signIn}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    onOpenResumesModal();
                    setUserDropdownOpen(false);
                  }}
                  className="btn btn-secondary btn-sm"
                  style={{ justifyContent: 'flex-start', border: 'none', padding: '7px 10px' }}
                >
                  <FolderOpen size={14} color="var(--primary)" />
                  <span>{t.auth.myResumes} ({savedResumes.length})</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onOpenSaveModal();
                    setUserDropdownOpen(false);
                  }}
                  className="btn btn-secondary btn-sm"
                  style={{ justifyContent: 'flex-start', border: 'none', padding: '7px 10px' }}
                >
                  <Save size={14} />
                  <span>{t.saveData}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onDownloadPdf();
                    setUserDropdownOpen(false);
                  }}
                  className="btn btn-secondary btn-sm"
                  style={{ justifyContent: 'flex-start', border: 'none', padding: '7px 10px' }}
                >
                  <Download size={14} color="var(--primary)" />
                  <span>
                    {activeDocType === 'cover-letter'
                      ? isKm
                        ? 'ទាញយកលិខិតអម PDF'
                        : 'Download Letter PDF'
                      : t.exportPdf}
                  </span>
                </button>

                {onOpenPwaModal && (
                  <button
                    type="button"
                    onClick={() => {
                      onOpenPwaModal();
                      setUserDropdownOpen(false);
                    }}
                    className="btn btn-secondary btn-sm"
                    style={{ justifyContent: 'flex-start', border: 'none', padding: '7px 10px' }}
                  >
                    <Smartphone size={14} color="var(--primary)" />
                    <span>{isKm ? 'ដំឡើង App (PWA)' : 'Install App (PWA)'}</span>
                  </button>
                )}

                {onOpenMonetizationGuide && (
                  <button
                    type="button"
                    onClick={() => {
                      onOpenMonetizationGuide();
                      setUserDropdownOpen(false);
                    }}
                    className="btn btn-secondary btn-sm"
                    style={{ justifyContent: 'flex-start', border: 'none', padding: '7px 10px' }}
                  >
                    <TrendingUp size={14} color="#059669" />
                    <span>{isKm ? 'យុទ្ធសាស្ត្ររកចំណូល' : 'Monetization Guide'}</span>
                  </button>
                )}

                {!isPro && (
                  <button
                    type="button"
                    onClick={() => {
                      onOpenUpgradeModal();
                      setUserDropdownOpen(false);
                    }}
                    className="btn btn-sm"
                    style={{
                      justifyContent: 'flex-start',
                      background: 'linear-gradient(135deg, #f59e0b, #ea580c)',
                      color: '#ffffff',
                      fontWeight: 700,
                      padding: '7px 10px',
                      margin: '4px 0 2px 0',
                    }}
                  >
                    <Crown size={14} />
                    <span>PRO ($4.99)</span>
                  </button>
                )}

                {currentUser && (
                  <>
                    <div style={{ borderTop: '1px solid var(--border-color)', margin: '2px 0' }} />
                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        setUserDropdownOpen(false);
                      }}
                      className="btn btn-secondary btn-sm"
                      style={{ justifyContent: 'flex-start', border: 'none', color: '#ef4444', padding: '7px 10px' }}
                    >
                      <LogOut size={14} />
                      <span>{t.auth.signOut}</span>
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Second Row: Clean Balanced Action Bar */}
      <div
        className="header-action-row"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
          width: '100%',
          gap: '10px',
          flexWrap: 'wrap',
        }}
      >
        {/* 1. Mode Switcher: Resume vs Cover Letter */}
        <div
          className="header-mode-switcher"
          style={{
            display: 'flex',
            backgroundColor: 'var(--bg-app)',
            padding: '4px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-color)',
            gap: '4px',
          }}
        >
          <button
            type="button"
            onClick={() => onSelectDocType('cv')}
            style={{
              padding: '6px 14px',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.82rem',
              fontWeight: activeDocType === 'cv' ? 700 : 500,
              backgroundColor: activeDocType === 'cv' ? 'var(--primary)' : 'transparent',
              color: activeDocType === 'cv' ? '#ffffff' : 'var(--text-secondary)',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.15s ease',
            }}
          >
            <FileText size={14} />
            <span>{isKm ? 'ប្រវត្តិរូប (CV)' : 'Resume (CV)'}</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectDocType('cover-letter')}
            style={{
              padding: '6px 14px',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.82rem',
              fontWeight: activeDocType === 'cover-letter' ? 700 : 500,
              backgroundColor: activeDocType === 'cover-letter' ? 'var(--primary)' : 'transparent',
              color: activeDocType === 'cover-letter' ? '#ffffff' : 'var(--text-secondary)',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.15s ease',
            }}
          >
            <Mail size={14} />
            <span>{isKm ? 'លិខិតអម (Cover Letter)' : 'Cover Letter'}</span>
            <span
              style={{
                fontSize: '0.64rem',
                backgroundColor: activeDocType === 'cover-letter' ? 'rgba(255,255,255,0.25)' : 'var(--primary)',
                color: '#ffffff',
                padding: '1px 6px',
                borderRadius: '999px',
                fontWeight: 800,
              }}
            >
              AI ✨
            </span>
          </button>
        </div>

        {/* Subtle Separator */}
        <div
          className="header-divider"
          style={{
            width: '1px',
            height: '24px',
            backgroundColor: 'var(--border-color)',
            margin: '0 2px',
          }}
        />

        {/* 2. Student Tips */}
        <button
          type="button"
          onClick={onOpenTipsModal}
          className="btn btn-secondary btn-sm"
          style={{ padding: '7px 14px', fontSize: '0.82rem', fontWeight: 600 }}
        >
          <BookOpen size={15} color="#10b981" />
          <span>{isKm ? 'សៀវភៅណែនាំ' : 'Student Tips'}</span>
        </button>

        {/* 3. Load Sample CV Dropdown */}
        <div style={{ position: 'relative' }} ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setSampleDropdownOpen((prev) => !prev)}
            className="btn btn-secondary btn-sm"
            style={{ padding: '7px 14px', fontSize: '0.82rem', fontWeight: 600 }}
          >
            <Layers size={15} />
            <span>{t.loadSample}</span>
            <ChevronDown size={14} />
          </button>

          {sampleDropdownOpen && (
            <div
              style={{
                position: 'absolute',
                top: '100%',
                left: 0,
                marginTop: '6px',
                width: '300px',
                maxWidth: 'calc(100vw - 24px)',
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-xl)',
                padding: '6px',
                zIndex: 120,
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
              }}
            >
              <div
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: 'var(--text-muted)',
                  padding: '6px 10px',
                  textTransform: 'uppercase',
                }}
              >
                {t.sampleProfiles.title}
              </div>

              <button
                type="button"
                onClick={() => {
                  onLoadSample('profile1');
                  setSampleDropdownOpen(false);
                }}
                className="btn btn-secondary btn-sm"
                style={{ justifyContent: 'flex-start', textAlign: 'left', border: 'none', padding: '8px 10px' }}
              >
                {t.sampleProfiles.profile1}
              </button>

              <button
                type="button"
                onClick={() => {
                  onLoadSample('profile2');
                  setSampleDropdownOpen(false);
                }}
                className="btn btn-secondary btn-sm"
                style={{ justifyContent: 'flex-start', textAlign: 'left', border: 'none', padding: '8px 10px' }}
              >
                {t.sampleProfiles.profile2}
              </button>

              <button
                type="button"
                onClick={() => {
                  onLoadSample('profile3');
                  setSampleDropdownOpen(false);
                }}
                className="btn btn-secondary btn-sm"
                style={{ justifyContent: 'flex-start', textAlign: 'left', border: 'none', padding: '8px 10px' }}
              >
                {t.sampleProfiles.profile3}
              </button>
            </div>
          )}
        </div>

        {/* 4. AI Assistant Button */}
        <button
          type="button"
          onClick={onOpenAiModal}
          className="btn btn-accent btn-sm"
          style={{ padding: '7px 16px', fontSize: '0.82rem', fontWeight: 700 }}
        >
          <Sparkles size={15} />
          <span>{isKm ? 'ជំនួយការ AI' : 'AI Assistant'}</span>
        </button>

        {/* 5. My Resumes Drawer Button */}
        <button
          type="button"
          onClick={onOpenResumesModal}
          className="btn btn-secondary btn-sm"
          style={{ padding: '7px 14px', fontSize: '0.82rem', fontWeight: 600 }}
        >
          <FolderOpen size={15} color="var(--primary)" />
          <span>
            {t.auth.myResumes} ({savedResumes.length})
          </span>
        </button>

        {/* 6. Preview CV / Letter Button */}
        {onOpenPreviewModal && (
          <button
            type="button"
            onClick={onOpenPreviewModal}
            className="btn btn-secondary btn-sm"
            style={{
              padding: '7px 14px',
              fontSize: '0.82rem',
              fontWeight: 700,
              borderColor: 'rgba(37, 99, 235, 0.35)',
              backgroundColor: 'var(--primary-light)',
              color: 'var(--primary)',
            }}
          >
            <Eye size={15} />
            <span>
              {activeDocType === 'cover-letter'
                ? isKm
                  ? 'មើលលិខិតអម'
                  : 'Preview Letter'
                : isKm
                ? 'មើល CV ពេញ'
                : 'Preview CV'}
            </span>
          </button>
        )}
      </div>
    </header>
  );
};
