import { validateImport, type ValidationReport } from '../../domain/validate-import';

/** The browser File surface needed by the local-only importer. */
export interface ImportFileLike {
  name: string;
  text(): Promise<string>;
}

export interface ImportReadResult {
  fileName: string;
  report: ValidationReport;
}

/** Parses and validates a JSON bundle without registering or mutating it. */
export function parseImportText(text: string, fileName = 'course.json'): ImportReadResult {
  try {
    const parsed: unknown = JSON.parse(text);
    return { fileName, report: validateImport(parsed) };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return {
      fileName,
      report: {
        valid: false,
        errors: [{ path: '$', message: `Could not parse ${fileName}: ${message}`, code: 'invalid-json' }],
        warnings: [],
      },
    };
  }
}

/** Reads a local file in the browser and returns its validation report. */
export async function readImportFile(file: ImportFileLike): Promise<ImportReadResult> {
  try {
    return parseImportText(await file.text(), file.name);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return {
      fileName: file.name,
      report: {
        valid: false,
        errors: [{ path: '$', message: `Could not read ${file.name}: ${message}`, code: 'file-read-error' }],
        warnings: [],
      },
    };
  }
}
