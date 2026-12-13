import { useState } from 'react';
import { getCharacterForPage } from '../data/characters';
import { FEATURED_BOOK } from '../data/bookMetadata';
import { ComicPanel } from './ComicPanel';
import { FactBox } from './FactBox';
import { CharacterCutout } from './CharacterCutout';

/**
 * Renders one full comic page inside the open ancient tome:
 * - Page number, Chapter title, Short subtitle, Learning objective
 * - 2–4 Visual panels with speech bubbles
 * - Optional editable academic placeholder fields on Page 1 & Page 2
 * - Educational Fact Box + Closing line
 * - Unique page-specific CharacterCutout
 */
export function ComicPage({ page, turnDirection }) {
  const character = getCharacterForPage(page.id);

  // Optional session-only editable academic placeholders (Page 1 & Page 2).
  // Pre-filled with explicit placeholder labels; never invents real details.
  const [academicDetails, setAcademicDetails] = useState({
    collegeName: FEATURED_BOOK.editableAcademicPlaceholders.collegeName,
    department: FEATURED_BOOK.editableAcademicPlaceholders.department,
    subject: FEATURED_BOOK.editableAcademicPlaceholders.subject,
    branch: FEATURED_BOOK.editableAcademicPlaceholders.branch,
    projectTitle: FEATURED_BOOK.editableAcademicPlaceholders.projectTitle,
    projectTeam: FEATURED_BOOK.editableAcademicPlaceholders.projectTeam,
  });

  const handleFieldChange = (field, value) => {
    setAcademicDetails((prev) => ({ ...prev, [field]: value }));
  };

  const turnClass =
    turnDirection === 'prev'
      ? 'comic-spread--turn-prev'
      : 'comic-spread--turn-next';

  return (
    <div key={page.id} className={`comic-spread ${turnClass}`}>
      {/* Left Parchment Leaf: Title, Panels & Dialogue */}
      <section className="comic-leaf comic-leaf--story" aria-labelledby="comic-chapter-heading">
        <header className="comic-page-header">
          <div className="comic-page-meta-row">
            <span className="comic-page-badge">PAGE {page.pageCode} / 15</span>
            <span className="comic-objective-tag">{page.learningObjective}</span>
          </div>
          <h2 id="comic-chapter-heading" className="comic-chapter-title">
            {page.pageCode} — {page.chapterTitle}
          </h2>
          <p className="comic-chapter-subtitle">{page.subtitle}</p>
        </header>

        <div className="comic-panels-grid">
          {page.visualPanels.map((panel) => (
            <ComicPanel key={`${page.id}-panel-${panel.panelNumber}`} panel={panel} />
          ))}
        </div>

        {page.hasEditableAcademicForm ? (
          <div className="editable-academic-card" aria-label="Editable academic placeholder fields">
            <p className="editable-academic-title">
              Editable Academic Details (Supplied by Student)
            </p>
            <div className="editable-academic-grid">
              <div className="editable-field">
                <label htmlFor="field-college">College Name</label>
                <input
                  id="field-college"
                  type="text"
                  value={academicDetails.collegeName}
                  onChange={(e) => handleFieldChange('collegeName', e.target.value)}
                />
              </div>
              <div className="editable-field">
                <label htmlFor="field-department">Department</label>
                <input
                  id="field-department"
                  type="text"
                  value={academicDetails.department}
                  onChange={(e) => handleFieldChange('department', e.target.value)}
                />
              </div>
              <div className="editable-field">
                <label htmlFor="field-subject">Subject</label>
                <input
                  id="field-subject"
                  type="text"
                  value={academicDetails.subject}
                  onChange={(e) => handleFieldChange('subject', e.target.value)}
                />
              </div>
              <div className="editable-field">
                <label htmlFor="field-branch">Branch</label>
                <input
                  id="field-branch"
                  type="text"
                  value={academicDetails.branch}
                  onChange={(e) => handleFieldChange('branch', e.target.value)}
                />
              </div>
              <div className="editable-field">
                <label htmlFor="field-title">Project Title</label>
                <input
                  id="field-title"
                  type="text"
                  value={academicDetails.projectTitle}
                  onChange={(e) => handleFieldChange('projectTitle', e.target.value)}
                />
              </div>
              <div className="editable-field">
                <label htmlFor="field-team">Project Team</label>
                <input
                  id="field-team"
                  type="text"
                  value={academicDetails.projectTeam}
                  onChange={(e) => handleFieldChange('projectTeam', e.target.value)}
                />
              </div>
            </div>
          </div>
        ) : null}

        <div className="comic-closing-banner">{page.closingLine}</div>
      </section>

      {/* Right Parchment Leaf: Unique Character Cutout + Educational Fact Box */}
      <aside className="comic-leaf comic-leaf--mentor" aria-label="Character guide and fact file">
        <CharacterCutout character={character} />
        <FactBox title={page.factTitle} content={page.factContent} />
      </aside>
    </div>
  );
}
