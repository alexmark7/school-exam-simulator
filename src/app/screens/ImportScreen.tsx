import { useState } from 'react';
import { AppLink } from '../components/AppLink';
import { ImportReview } from '../import/import-review';
import { readImportFile, type ImportReadResult } from '../import/import-file';
import type { AppStore, AppState } from '../state/app-store';

/**
 * The local-only import entry point. Files are read in the browser, validated
 * in memory, and registered only after the learner confirms a clean report.
 */
export function ImportScreen({ store, state }: { store: AppStore; state: AppState }) {
  const count = state.courses.length;
  const [result, setResult] = useState<ImportReadResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (file: File | undefined): Promise<void> => {
    if (!file) return;
    setError(null);
    setResult(await readImportFile(file));
  };

  return (
    <>
      <header className="screen-header">
        <p className="eyebrow">Course registry</p>
        <h2>Import a course</h2>
        <p className="muted">Choose a JSON course bundle. It stays in this browser session and is never uploaded.</p>
        <p className="muted">
          {count} {count === 1 ? 'course is' : 'courses are'} currently registered in this browser
          session.
        </p>
        <AppLink to={{ name: 'landing' }} store={store}>
          Back to course selection
        </AppLink>
      </header>
      <section className="import-panel" aria-labelledby="import-file-title">
        <h3 id="import-file-title">Course bundle file</h3>
        <label className="file-field">
          Course bundle JSON file
          <input
            type="file"
            accept="application/json,.json"
            aria-label="Course bundle JSON file"
            onChange={(event) => void handleFile(event.currentTarget.files?.[0])}
          />
        </label>
        {error ? <p role="alert" className="notice notice-error">{error}</p> : null}
        {result ? (
          <ImportReview
            fileName={result.fileName}
            report={result.report}
            onRegister={() => {
              if (!result.report.data) return;
              const registration = store.registerImportedCourse(result.report.data);
              if (registration.status !== 'registered') setError(registration.message);
            }}
          />
        ) : null}
      </section>
    </>
  );
}
