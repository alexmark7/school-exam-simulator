export function App() {
  return (
    <main className="app-shell">
      <header className="app-header">
        <p className="eyebrow">Local-first practice</p>
        <h1>School Exam Simulator</h1>
        <p className="intro">
          Practise course exams, review your progress, and import validated course material in your
          browser.
        </p>
      </header>

      <section className="registry-panel" aria-labelledby="course-registry-title">
        <div>
          <p className="eyebrow">Course registry</p>
          <h2 id="course-registry-title">No courses are registered yet.</h2>
          <p className="muted">
            Add a course import to begin. Your imported material stays in this browser session.
          </p>
        </div>
        <button type="button" className="primary-button" disabled>
          Add a course
        </button>
      </section>
    </main>
  );
}
