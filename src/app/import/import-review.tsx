import type { ValidationReport } from '../../domain/validate-import';

export function ImportReview({
  fileName,
  report,
  onRegister,
}: {
  fileName: string;
  report: ValidationReport;
  onRegister: () => void;
}) {
  return (
    <section className="import-review" aria-label="Import validation report">
      <h3>Validation report</h3>
      <p className={report.valid ? 'notice notice-success' : 'notice notice-error'} role="status">
        {report.valid ? 'Validation passed' : 'Validation failed'} for {fileName}.
      </p>
      {report.errors.length > 0 ? (
        <IssueList title="Errors" issues={report.errors} />
      ) : null}
      {report.warnings.length > 0 ? (
        <IssueList title="Warnings" issues={report.warnings} />
      ) : null}
      {report.valid && report.data ? (
        <div className="import-preview">
          <p>
            <strong>{report.data.course.title}</strong>
          </p>
          <p className="muted">
            {report.data.questionBanks.reduce((count, bank) => count + bank.questions.length, 0)} questions ·{' '}
            {report.data.exams.length} exams · {report.data.course.topics.length} topics
          </p>
          <button type="button" className="app-button" onClick={onRegister}>
            Register imported course
          </button>
        </div>
      ) : null}
    </section>
  );
}

function IssueList({
  title,
  issues,
}: {
  title: string;
  issues: ValidationReport['errors'];
}) {
  return (
    <section className="import-issues" aria-label={title}>
      <h4>{title}</h4>
      <ul>
        {issues.map((issue, index) => (
          <li key={`${issue.path}-${issue.code}-${index}`}>
            <code>{issue.path}</code> {issue.message}
          </li>
        ))}
      </ul>
    </section>
  );
}
