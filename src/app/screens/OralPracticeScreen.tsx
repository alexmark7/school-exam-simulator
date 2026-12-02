import { useEffect, useRef, useState } from 'react';
import { oralCases } from '../../data/pro1/oral-cases';
import { CodeBlock } from '../../components/questions/CodeBlock';
import { AppLink } from '../components/AppLink';
import type { AppStore } from '../state/app-store';

const targetSeconds = 25 * 60;

function javaDownload(source: string): string {
  return `data:text/plain;charset=utf-8,${encodeURIComponent(source)}`;
}

export default function OralPracticeScreen({ store }: { store: AppStore }) {
  const [caseIndex, setCaseIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [clock, setClock] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const practise = oralCases[caseIndex];
  const step = practise.steps[stepIndex];
  const finalStep = stepIndex === practise.steps.length - 1;
  const seconds = Math.max(
    0,
    targetSeconds - Math.floor((elapsed + (startedAt === null ? 0 : clock - startedAt)) / 1000),
  );
  const time = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;

  useEffect(() => {
    if (startedAt === null) return;
    const timer = window.setInterval(() => setClock(Date.now()), 250);
    return () => window.clearInterval(timer);
  }, [startedAt]);

  function chooseCase(index: number) {
    setCaseIndex(index);
    setStepIndex(0);
    setShowAnswer(false);
    setStartedAt(null);
    setElapsed(0);
  }

  function goToStep(index: number) {
    setShowAnswer(false);
    setStepIndex(index);
    heading.current?.focus();
  }

  function toggleTimer() {
    const now = Date.now();
    if (startedAt === null) {
      if (seconds === 0) setElapsed(0);
      setClock(now);
      setStartedAt(now);
    } else {
      setElapsed(elapsed + now - startedAt);
      setStartedAt(null);
    }
  }

  return (
    <div className="oral-practice">
      <header className="screen-header">
        <h2 lang="da">Mundtlig PRO1</h2>
        <p lang="da">
          Øv den mundtlige prøve: forklar UML på dansk, programmér i dit eget IDE, og tænk højt
          undervejs.
        </p>
        <p lang="en" className="muted">
          Explain the UML in Danish, code in your own IDE, and think aloud. These are practice
          cases, not official exam questions.
        </p>
        <AppLink to={{ name: 'course', courseId: 'pro1' }} store={store}>
          Tilbage til PRO1 / Back to PRO1
        </AppLink>
      </header>

      <div className="oral-controls">
        <label>
          Opgave / Case
          <select
            value={practise.id}
            onChange={(event) =>
              chooseCase(oralCases.findIndex(({ id }) => id === event.target.value))
            }
          >
            {oralCases.map(({ id, title }) => (
              <option key={id} value={id}>
                {title.da} / {title.en}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className="app-button is-quiet"
          onClick={() => {
            const offset = 1 + Math.floor(Math.random() * (oralCases.length - 1));
            chooseCase((caseIndex + offset) % oralCases.length);
          }}
        >
          Træk en anden / Draw another
        </button>
        <button type="button" className="app-button is-quiet" onClick={toggleTimer}>
          {startedAt === null ? 'Start ur / Start timer' : 'Sæt på pause / Pause timer'}
        </button>
        <span className="oral-clock" aria-label="Øvetid tilbage / Practice time remaining">
          {time}
        </span>
      </div>
      <p className="muted" lang="da">
        25 minutter som øvemål. Du kan fortsætte, når tiden er gået. Tjek selv dine svar; der gives
        ingen automatisk karakter.
      </p>

      <section className="oral-workbench" aria-label="Mundtlig øveopgave / Oral practice case">
        <div className="oral-task">
          <p className="muted">
            Trin / Step {stepIndex + 1} / {practise.steps.length}
          </p>
          <h3 lang="da" ref={heading} tabIndex={-1}>
            {step.title.da}
          </h3>
          <p lang="da">{step.prompt.da}</p>
          <details key={`${practise.id}-${stepIndex}`} lang="en">
            <summary>English</summary>
            <p>
              <strong>{step.title.en}</strong>
            </p>
            <p>{step.prompt.en}</p>
          </details>
          <div className="oral-step-actions">
            <button
              type="button"
              className="app-button is-quiet"
              disabled={stepIndex === 0}
              onClick={() => goToStep(stepIndex - 1)}
            >
              Forrige / Previous
            </button>
            <button
              type="button"
              className="app-button"
              disabled={finalStep}
              onClick={() => goToStep(stepIndex + 1)}
            >
              Næste / Next
            </button>
          </div>
          <button
            type="button"
            className="app-button is-quiet"
            aria-expanded={showAnswer}
            onClick={() => setShowAnswer(!showAnswer)}
          >
            {showAnswer ? 'Skjul eksempel / Hide example' : 'Tjek dit svar / Check your answer'}
          </button>
          {showAnswer ? (
            <section aria-label="Eksempel på løsning / Example solution">
              <h4 lang="da">Eksempel på løsning</h4>
              <p lang="da">{step.check.da}</p>
              <p lang="en" className="muted">
                {step.check.en}
              </p>
              {step.example ? <CodeBlock code={step.example} language="Java" /> : null}
              {finalStep ? (
                <>
                  <a
                    className="app-link"
                    href={javaDownload(practise.solution.source)}
                    download={practise.solution.filename}
                  >
                    Hent fuld løsning / Download full solution
                  </a>
                  <details>
                    <summary>Vis fuld løsning / View full solution</summary>
                    <CodeBlock code={practise.solution.source} language="Java" />
                  </details>
                </>
              ) : null}
            </section>
          ) : null}
        </div>
        <div className="oral-reference">
          <h3 lang="da">{practise.title.da}</h3>
          <p lang="da">{practise.context.da}</p>
          <p lang="en" className="muted">
            {practise.context.en}
          </p>
          <CodeBlock code={practise.diagram} language="UML" title="Klassediagram / Class diagram" />
          <a
            className="app-link"
            href={javaDownload(practise.starter.source)}
            download={practise.starter.filename}
          >
            Hent Java-skelet / Download Java starter
          </a>
          <details>
            <summary>Vis Java-skelet / View Java starter</summary>
            <CodeBlock code={practise.starter.source} language="Java" />
          </details>
        </div>
      </section>
    </div>
  );
}
