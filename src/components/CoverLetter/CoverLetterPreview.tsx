import React, { useState, useRef, useEffect } from 'react';
import type { CoverLetterData, CoverLetterSettings, CoverLetterTemplateId } from '../../types/coverLetter';
import { COVER_LETTER_TEMPLATES_CONFIG } from '../../types/coverLetter';
import { useAuth } from '../../context/AuthContext';
import { PhnomPenhCleanCoverLetter } from './templates/PhnomPenhCleanCoverLetter';
import { EmeraldMinimalCoverLetter } from './templates/EmeraldMinimalCoverLetter';
import { AngkorGoldCoverLetter } from './templates/AngkorGoldCoverLetter';
import { CreativeGradientCoverLetter } from './templates/CreativeGradientCoverLetter';
import { ExecutiveNavyCoverLetter } from './templates/ExecutiveNavyCoverLetter';
import { StudentClassicCoverLetter } from './templates/StudentClassicCoverLetter';
import { FramedInternshipCoverLetter } from './templates/FramedInternshipCoverLetter';
import { ZoomIn, ZoomOut, Download, Printer, Lock, Crown, CheckCircle } from 'lucide-react';
import { exportCvToPdf, printCv } from '../../utils/pdfExport';

interface CoverLetterPreviewProps {
  data: CoverLetterData;
  settings: CoverLetterSettings;
  onOpenUpgradeModal: (templateId?: CoverLetterTemplateId) => void;
}

export const CoverLetterPreview: React.FC<CoverLetterPreviewProps> = ({
  data,
  settings,
  onOpenUpgradeModal,
}) => {
  const [zoom, setZoom] = useState<number>(0.85);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { isCoverLetterTemplateUnlocked } = useAuth();

  const isKm = settings.language === 'km';
  const currentConfig = COVER_LETTER_TEMPLATES_CONFIG.find((t) => t.id === settings.templateId) || COVER_LETTER_TEMPLATES_CONFIG[0];
  const isUnlocked = isCoverLetterTemplateUnlocked(settings.templateId);

  // Auto fit zoom cleanly on desktop, laptop, tablet, and mobile (including tab switches)
  const computeFitZoom = () => {
    const el = containerRef.current;
    if (!el || el.clientWidth <= 0) return null;
    const padding = window.innerWidth <= 640 ? 16 : 36;
    const containerWidth = el.clientWidth - padding;
    const a4WidthPx = 794;
    if (containerWidth < a4WidthPx) {
      return Number(Math.max(0.32, Math.min(1, containerWidth / a4WidthPx)).toFixed(2));
    }
    return 0.85;
  };

  useEffect(() => {
    const updateZoom = () => {
      const next = computeFitZoom();
      if (next !== null) setZoom(next);
    };

    updateZoom();
    const el = containerRef.current;
    let observer: ResizeObserver | null = null;
    if (el && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(updateZoom);
      observer.observe(el);
    }
    window.addEventListener('resize', updateZoom);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', updateZoom);
    };
  }, []);

  const handleZoomIn = () => setZoom((prev) => Math.min(1.4, Number((prev + 0.1).toFixed(2))));
  const handleZoomOut = () => setZoom((prev) => Math.max(0.32, Number((prev - 0.1).toFixed(2))));
  const handleResetZoom = () => {
    const next = computeFitZoom();
    setZoom(next !== null ? next : 0.85);
  };

  const handleDownloadPdf = async () => {
    if (currentConfig.isPro && !isUnlocked) {
      onOpenUpgradeModal(settings.templateId);
      return;
    }
    setIsExporting(true);
    const safeName = data.sender.fullName.trim().replace(/\s+/g, '_') || 'My_Cover_Letter';
    await exportCvToPdf('cover-letter-a4-document', `${safeName}_Cover_Letter.pdf`);
    setIsExporting(false);
  };

  const renderTemplate = () => {
    switch (settings.templateId) {
      case 'cl-student-classic':
        return <StudentClassicCoverLetter data={data} settings={settings} />;
      case 'cl-framed-internship':
        return <FramedInternshipCoverLetter data={data} settings={settings} />;
      case 'cl-emerald-minimal':
        return <EmeraldMinimalCoverLetter data={data} settings={settings} />;
      case 'cl-angkor-gold':
        return <AngkorGoldCoverLetter data={data} settings={settings} />;
      case 'cl-creative-gradient':
        return <CreativeGradientCoverLetter data={data} settings={settings} />;
      case 'cl-executive-navy':
        return <ExecutiveNavyCoverLetter data={data} settings={settings} />;
      case 'cl-phnom-penh-clean':
      default:
        return <PhnomPenhCleanCoverLetter data={data} settings={settings} />;
    }
  };

  return (
    <div
      ref={containerRef}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        width: '100%',
        height: '100%',
        position: 'relative',
      }}
    >
      {/* Top Control Bar */}
      <div
        className="preview-toolbar no-print"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '100%',
          maxWidth: '794px',
          marginBottom: '12px',
          backgroundColor: 'var(--bg-surface)',
          padding: '10px 16px',
          borderRadius: '12px',
          border: '1px solid var(--border-color)',
          boxShadow: 'var(--shadow-md)',
          gap: '12px',
          flexWrap: 'wrap',
          zIndex: 10,
        }}
      >
        {/* Zoom Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <button
            type="button"
            onClick={handleZoomOut}
            className="btn btn-secondary btn-sm"
            title="Zoom Out"
            style={{ padding: '6px 8px' }}
          >
            <ZoomOut size={16} />
          </button>

          <span
            style={{
              fontSize: '0.82rem',
              fontWeight: 600,
              minWidth: '45px',
              textAlign: 'center',
              color: 'var(--text-secondary)',
            }}
          >
            {Math.round(zoom * 100)}%
          </span>

          <button
            type="button"
            onClick={handleZoomIn}
            className="btn btn-secondary btn-sm"
            title="Zoom In"
            style={{ padding: '6px 8px' }}
          >
            <ZoomIn size={16} />
          </button>

          <button
            type="button"
            onClick={handleResetZoom}
            className="btn btn-secondary btn-sm"
            title="Reset Zoom"
            style={{ fontSize: '0.75rem', padding: '6px 10px' }}
          >
            Fit
          </button>
        </div>

        {/* Template Tier Indicator */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '0.78rem',
            color: '#059669',
            fontWeight: 600,
            background: 'rgba(16, 185, 129, 0.1)',
            padding: '4px 10px',
            borderRadius: '999px',
            border: '1px solid rgba(16, 185, 129, 0.25)',
          }}
        >
          <CheckCircle size={14} />
          <span>{isKm ? 'ម៉ូដឥតគិតថ្លៃ • A4 Ready' : 'Free Template • A4 Ready'}</span>
        </div>

        {/* Print & Download */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            type="button"
            onClick={printCv}
            className="btn btn-secondary btn-sm"
            title="Print Cover Letter directly"
          >
            <Printer size={15} />
            <span>{isKm ? 'ព្រីន' : 'Print'}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={isExporting}
            className="btn btn-primary btn-sm"
            style={{
              background:
                currentConfig.isPro && !isUnlocked
                  ? 'linear-gradient(135deg, #f59e0b 0%, #ea580c 100%)'
                  : 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
              border: 'none',
              boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)',
            }}
          >
            {isExporting ? (
              <span>{isKm ? 'កំពុងទាញយក...' : 'Rendering PDF...'}</span>
            ) : currentConfig.isPro && !isUnlocked ? (
              <>
                <Lock size={14} />
                <span>{isKm ? 'ដោះសោ & ទាញយក' : 'Unlock PRO PDF'}</span>
              </>
            ) : (
              <>
                <Download size={15} />
                <span>{isKm ? 'ទាញយក PDF' : 'Download PDF'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Lock Notice Banner for PRO templates */}
      {currentConfig.isPro && !isUnlocked && (
        <div
          onClick={() => onOpenUpgradeModal(settings.templateId)}
          style={{
            marginBottom: '16px',
            backgroundColor: 'rgba(245, 158, 11, 0.15)',
            border: '1px solid rgba(245, 158, 11, 0.4)',
            borderRadius: '999px',
            padding: '6px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            color: '#f59e0b',
            fontSize: '0.82rem',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          <Crown size={14} />
          <span>
            {isKm
              ? `ម៉ូដ "${currentConfig.nameKm}" គឺសម្រាប់សមាជិក PRO - ចុចដើម្បីដោះសោ`
              : `"${currentConfig.nameEn}" is a PRO theme - Click here to unlock`}
          </span>
        </div>
      )}

      {/* A4 Sheet Container */}
      <div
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
          <div id="cover-letter-a4-document" className="a4-page-wrapper">
            {renderTemplate()}
          </div>
        </div>
      </div>
    </div>
  );
};
