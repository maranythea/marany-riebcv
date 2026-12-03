import React, { useState, useEffect, useRef } from 'react';
import type { CvData, CvSettings, TemplateId } from '../../types/cv';
import type { CoverLetterData, CoverLetterSettings, CoverLetterTemplateId } from '../../types/coverLetter';
import { TEMPLATES_CONFIG } from '../../types/auth';
import { COVER_LETTER_TEMPLATES_CONFIG } from '../../types/coverLetter';
import { useAuth } from '../../context/AuthContext';
import { PhnomPenhModernTemplate } from '../Preview/templates/PhnomPenhModernTemplate';
import { AngkorClassicTemplate } from '../Preview/templates/AngkorClassicTemplate';
import { EmeraldMinimalTemplate } from '../Preview/templates/EmeraldMinimalTemplate';
import { CreativeGradientTemplate } from '../Preview/templates/CreativeGradientTemplate';
import { TechCompactTemplate } from '../Preview/templates/TechCompactTemplate';
import { PhnomPenhCleanCoverLetter } from '../CoverLetter/templates/PhnomPenhCleanCoverLetter';
import { EmeraldMinimalCoverLetter } from '../CoverLetter/templates/EmeraldMinimalCoverLetter';
import { AngkorGoldCoverLetter } from '../CoverLetter/templates/AngkorGoldCoverLetter';
import { CreativeGradientCoverLetter } from '../CoverLetter/templates/CreativeGradientCoverLetter';
import { ExecutiveNavyCoverLetter } from '../CoverLetter/templates/ExecutiveNavyCoverLetter';
import { StudentClassicCoverLetter } from '../CoverLetter/templates/StudentClassicCoverLetter';
import { FramedInternshipCoverLetter } from '../CoverLetter/templates/FramedInternshipCoverLetter';
import { exportCvToPdf, printCv } from '../../utils/pdfExport';
import { translations } from '../../data/translations';
import { X, ZoomIn, ZoomOut, Printer, Download, Lock, Eye, Crown } from 'lucide-react';

interface FullPreviewModalProps {
  isOpen: boolean;
  activeDocType: 'cv' | 'cover-letter';
  cvData: CvData;
  cvSettings: CvSettings;
  coverLetterData: CoverLetterData;
  coverLetterSettings: CoverLetterSettings;
  onClose: () => void;
  onOpenUpgradeForTemplate: (templateId?: TemplateId) => void;
  onOpenUpgradeForCoverLetterTemplate: (templateId?: CoverLetterTemplateId) => void;
}

export const FullPreviewModal: React.FC<FullPreviewModalProps> = ({
  isOpen,
  activeDocType,
  cvData,
  cvSettings,
  coverLetterData,
  coverLetterSettings,
  onClose,
  onOpenUpgradeForTemplate,
  onOpenUpgradeForCoverLetterTemplate,
}) => {
  const [zoom, setZoom] = useState<number>(1);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { isTemplateUnlocked, isCoverLetterTemplateUnlocked } = useAuth();

  const isKm = cvSettings.language === 'km';
  const t = translations[cvSettings.language];

  const isCoverLetter = activeDocType === 'cover-letter';
  const cvTplConfig = TEMPLATES_CONFIG.find((tpl) => tpl.id === cvSettings.templateId) || TEMPLATES_CONFIG[0];
  const clTplConfig =
    COVER_LETTER_TEMPLATES_CONFIG.find((tpl) => tpl.id === coverLetterSettings.templateId) ||
    COVER_LETTER_TEMPLATES_CONFIG[0];

  const isUnlocked = isCoverLetter
    ? isCoverLetterTemplateUnlocked(coverLetterSettings.templateId)
    : isTemplateUnlocked(cvSettings.templateId);
  const isLockedPro = (isCoverLetter ? clTplConfig.isPro : cvTplConfig.isPro) && !isUnlocked;

  useEffect(() => {
    if (!isOpen) return;

    const updateZoom = () => {
      const padding = window.innerWidth <= 640 ? 24 : 64;
      const availableWidth = window.innerWidth - padding;
      const a4WidthPx = 794;
      if (availableWidth < a4WidthPx) {
        setZoom(Number(Math.max(0.36, availableWidth / a4WidthPx).toFixed(2)));
      } else {
        setZoom(1);
      }
    };

    updateZoom();
    window.addEventListener('resize', updateZoom);

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);

    return () => {
      window.removeEventListener('resize', updateZoom);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownload = async () => {
    if (isLockedPro) {
      onClose();
      if (isCoverLetter) {
        onOpenUpgradeForCoverLetterTemplate(coverLetterSettings.templateId);
      } else {
        onOpenUpgradeForTemplate(cvSettings.templateId);
      }
      return;
    }

    setIsExporting(true);
    if (isCoverLetter) {
      const safeName = coverLetterData.sender.fullName.trim().replace(/\s+/g, '_') || 'My_Cover_Letter';
      await exportCvToPdf('cover-letter-a4-document', `${safeName}_Cover_Letter.pdf`);
    } else {
      const safeName = cvData.personalInfo.fullName.trim().replace(/\s+/g, '_') || 'My_BacII_CV';
      await exportCvToPdf('cv-a4-document', `${safeName}_CV.pdf`);
    }
    setIsExporting(false);
  };

  const renderDocument = () => {
    if (isCoverLetter) {
      switch (coverLetterSettings.templateId) {
        case 'cl-student-classic':
          return <StudentClassicCoverLetter data={coverLetterData} settings={coverLetterSettings} />;
        case 'cl-framed-internship':
          return <FramedInternshipCoverLetter data={coverLetterData} settings={coverLetterSettings} />;
        case 'cl-emerald-minimal':
          return <EmeraldMinimalCoverLetter data={coverLetterData} settings={coverLetterSettings} />;
        case 'cl-angkor-gold':
          return <AngkorGoldCoverLetter data={coverLetterData} settings={coverLetterSettings} />;
        case 'cl-creative-gradient':
          return <CreativeGradientCoverLetter data={coverLetterData} settings={coverLetterSettings} />;
        case 'cl-executive-navy':
          return <ExecutiveNavyCoverLetter data={coverLetterData} settings={coverLetterSettings} />;
        case 'cl-phnom-penh-clean':
        default:
          return <PhnomPenhCleanCoverLetter data={coverLetterData} settings={coverLetterSettings} />;
      }
    }

    switch (cvSettings.templateId) {
      case 'angkor-classic':
        return <AngkorClassicTemplate data={cvData} settings={cvSettings} />;
      case 'emerald-minimal':
        return <EmeraldMinimalTemplate data={cvData} settings={cvSettings} />;
      case 'creative-gradient':
        return <CreativeGradientTemplate data={cvData} settings={cvSettings} />;
      case 'tech-compact':
        return <TechCompactTemplate data={cvData} settings={cvSettings} />;
      case 'phnom-penh-modern':
      default:
        return <PhnomPenhModernTemplate data={cvData} settings={cvSettings} />;
    }
  };

  return (
    <div
      className="modal-backdrop no-print"
      onClick={onClose}
      style={{
        padding: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.85)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch',
        justifyContent: 'flex-start',
      }}
    >
      {/* Top Preview Toolbar */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 24px',
          backgroundColor: 'var(--bg-surface)',
          borderBottom: '1px solid var(--border-color)',
          boxShadow: 'var(--shadow-md)',
          gap: '12px',
          flexWrap: 'wrap',
          zIndex: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '34px',
              height: '34px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Eye size={18} />
          </div>
          <div>
            <div style={{ fontSize: '0.98rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              {isCoverLetter
                ? isKm
                  ? 'មើលលិខិតអមពេញទំហំ (A4)'
                  : 'Full A4 Cover Letter Preview'
                : isKm
                ? 'មើលប្រវត្តិរូបពេញទំហំ (A4)'
                : 'Full A4 CV Preview'}
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>
                {isCoverLetter
                  ? isKm
                    ? clTplConfig.nameKm
                    : clTplConfig.nameEn
                  : isKm
                  ? cvTplConfig.nameKm
                  : cvTplConfig.nameEn}
              </span>
              {isLockedPro && (
                <span style={{ color: '#d97706', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                  • <Crown size={11} /> PRO
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Center Zoom Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <button
            type="button"
            onClick={() => setZoom((prev) => Math.max(0.4, Number((prev - 0.1).toFixed(2))))}
            className="btn btn-secondary btn-sm"
            style={{ padding: '6px 8px' }}
            title="Zoom Out"
          >
            <ZoomOut size={15} />
          </button>
          <span
            style={{
              fontSize: '0.82rem',
              fontWeight: 700,
              minWidth: '48px',
              textAlign: 'center',
              color: 'var(--text-primary)',
            }}
          >
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((prev) => Math.min(1.4, Number((prev + 0.1).toFixed(2))))}
            className="btn btn-secondary btn-sm"
            style={{ padding: '6px 8px' }}
            title="Zoom In"
          >
            <ZoomIn size={15} />
          </button>
          <button
            type="button"
            onClick={() => setZoom(1)}
            className="btn btn-secondary btn-sm"
            style={{ fontSize: '0.76rem', padding: '6px 10px' }}
          >
            100%
          </button>
        </div>

        {/* Right Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button type="button" onClick={printCv} className="btn btn-secondary btn-sm">
            <Printer size={15} />
            <span>{t.printCv}</span>
          </button>

          <button
            type="button"
            onClick={handleDownload}
            disabled={isExporting}
            className="btn btn-primary btn-sm"
            style={{
              background: isLockedPro
                ? 'linear-gradient(135deg, #f59e0b 0%, #ea580c 100%)'
                : 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
              border: 'none',
            }}
          >
            {isExporting ? (
              <span>{isKm ? 'កំពុងទាញយក...' : 'Rendering PDF...'}</span>
            ) : isLockedPro ? (
              <>
                <Lock size={14} />
                <span>{isKm ? 'ដោះសោ & ទាញយក' : 'Unlock & Export'}</span>
              </>
            ) : (
              <>
                <Download size={15} />
                <span>{t.exportPdf}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="btn btn-secondary btn-sm"
            style={{ borderRadius: '999px', padding: '6px 10px' }}
            title={isKm ? 'បិទ' : 'Close Preview'}
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Scrollable A4 Sheet Canvas */}
      <div
        ref={scrollContainerRef}
        onClick={onClose}
        style={{
          flex: 1,
          overflowY: 'auto',
          overflowX: 'hidden',
          padding: window.innerWidth <= 640 ? '16px 8px' : '28px 16px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start',
        }}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="a4-zoom-outer"
          style={{
            width: `${Math.round(794 * zoom)}px`,
            minHeight: `${Math.round(1123 * zoom)}px`,
          }}
        >
          <div
            className="a4-zoom-container"
            style={{
              transform: `scale(${zoom})`,
            }}
          >
            <div className="a4-page-wrapper">{renderDocument()}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
