import { describe, expect, it } from 'vitest';
import { getCourse } from '../../src/domain/course-registry';
import type { Question } from '../../src/domain/types';
import { notesManifest } from '../../src/data/pools/notes-manifest';
import { allPools, POOL_ALLOWLIST } from '../../src/data/pools';

const typeKey = (question: Question) =>
  question.type === 'code-completion' && question.inputMode === 'typed' ? 'typed' : question.type;

/** What a learner reads as "the question": the prompt plus any code it shows. */
function shownText(question: Question): string {
  const materials = [question.material, ...(question.materials ?? [])]
    .map((material) => (material && 'content' in material ? String(material.content) : ''))
    .join('\n');
  const code = 'code' in question ? question.code : '';
  return [question.prompt.trim(), materials.trim(), code.trim()].join('\n---\n');
}

describe('notes manifest', () => {
  it('lists every numbered Java and Web note once, without overview notes', () => {
    const ids = notesManifest.map((note) => note.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(notesManifest.filter((note) => note.courseId === 'pro1')).toHaveLength(34);
    expect(notesManifest.filter((note) => note.courseId === 'web1')).toHaveLength(78);
    ids.forEach((id) => expect(id).toMatch(/^(java|web\.html|web\.css|web\.js)\.\d{2}-[a-z0-9-]+$/));
    expect(ids).toContain('java.26-exceptions');
    expect(ids).toContain('web.css.05-box-model');
  });

  it('derives the minimum from the word count and drops link-only sections', () => {
    notesManifest.forEach((note) => {
      expect(note.minimum).toBe(note.words < 200 ? 6 : note.words <= 1500 ? 12 : 20);
      expect(note.sections.length).toBeGreaterThan(0);
      expect(note.sections).not.toContain('Related notes');
      expect(note.topicIds.length).toBeGreaterThan(0);
    });
  });

  it('keeps streams, lambdas, javadoc and drill-only Web notes out of mocks', () => {
    const eligible = (id: string) => notesManifest.find((note) => note.id === id)?.mockEligible;
    expect(eligible('java.32-lambda-expressions')).toBe(false);
    expect(eligible('java.33-streams')).toBe(false);
    expect(eligible('java.26-exceptions')).toBe(true);
    expect(eligible('web.js.19-regular-expressions')).toBe(false);
    expect(eligible('web.css.11-grid')).toBe(true);
    const topicsOf = (id: string) => notesManifest.find((note) => note.id === id)?.topicIds;
    expect(topicsOf('java.27-objects')).toEqual(['pro1.s10', 'pro1.s11']);
    expect(topicsOf('web.css.09-color-contrast')).toEqual(['web1.web-accessibility']);
    expect(topicsOf('web.css.18-ux-and-ui')).toEqual(['web1.web-design-ux']);
  });
});

describe('note pools', () => {
  const manifestById = new Map(notesManifest.map((note) => [note.id, note]));

  it('allowlists only real notes, and never a note whose pool is complete', () => {
    POOL_ALLOWLIST.forEach((id) => expect(manifestById.has(id), id).toBe(true));
    expect(POOL_ALLOWLIST.has('java.26-exceptions')).toBe(false);
    allPools.forEach((pool) => expect(manifestById.has(pool.noteId), pool.noteId).toBe(true));
    const pooled = new Set(allPools.map((pool) => pool.noteId));
    notesManifest
      .filter((note) => !POOL_ALLOWLIST.has(note.id))
      .forEach((note) => expect(pooled.has(note.id), `${note.id} has no pool`).toBe(true));
  });

  describe.each(allPools.filter((pool) => !POOL_ALLOWLIST.has(pool.noteId)).map((pool) => [pool.noteId, pool] as const))(
    '%s',
    (noteId, pool) => {
      const note = manifestById.get(noteId)!;

      it('meets the note minimum', () => {
        expect(pool.questions.length + (pool.generatorIds?.length ?? 0)).toBeGreaterThanOrEqual(note.minimum);
      });

      it('mixes interaction types', () => {
        if (note.minimum >= 12) expect(new Set(pool.questions.map(typeKey)).size).toBeGreaterThanOrEqual(4);
      });

      it('covers every section of the note', () => {
        const covered = new Set(pool.questions.map((question) => question.noteSection));
        expect(note.sections.filter((section) => !covered.has(section))).toEqual([]);
      });

      it('tags every question with this note, a real section and the note topics', () => {
        pool.questions.forEach((question) => {
          expect(question.id.startsWith(`${note.courseId}.${noteId}.`), question.id).toBe(true);
          expect(question.noteId).toBe(noteId);
          expect(note.sections).toContain(question.noteSection);
          question.topics.forEach((topic) => expect(note.topicIds).toContain(topic));
        });
      });

      it('checks typed Java and JavaScript answers by running them', () => {
        pool.questions
          .filter((question) => typeKey(question) === 'typed')
          .filter((question) => question.type === 'code-completion' && ['java', 'javascript'].includes(question.language ?? ''))
          .forEach((question) => expect(question.type === 'code-completion' && question.codeCheck, question.id).toBeTruthy());
      });

      it('never repeats a question', () => {
        const seen = new Map<string, string>();
        pool.questions.forEach((question) => {
          const text = shownText(question);
          expect(seen.get(text), `${question.id} repeats ${seen.get(text)}`).toBeUndefined();
          seen.set(text, question.id);
        });
      });

      it('is registered in its course so drills can draw it', () => {
        const registered = new Set(
          getCourse(note.courseId)!.questionBanks.flatMap((bank) => bank.questions.map((question) => question.id)),
        );
        pool.questions.forEach((question) => expect(registered.has(question.id), question.id).toBe(true));
      });
    },
  );
});
