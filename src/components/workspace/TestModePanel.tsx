import { useEffect, useState } from 'react';
import { Award, CheckCircle2, XCircle } from 'lucide-react';
import { getQuizForAlgo } from '../../data/quizzes';
import { useLocusStore } from '../../store/useLocusStore';

export function TestModePanel() {
  const algoId = useLocusStore((s) => s.algoId);
  const mistakes = useLocusStore((s) => s.mistakes);
  const totalChecks = useLocusStore((s) => s.totalChecks);
  const correctChecks = useLocusStore((s) => s.correctChecks);
  const masteredIds = useLocusStore((s) => s.masteredIds);
  const quizScores = useLocusStore((s) => s.quizScores);
  const recordQuizResult = useLocusStore((s) => s.recordQuizResult);

  const questions = getQuizForAlgo(algoId);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
  }, [algoId]);

  const accuracy = totalChecks > 0 ? Math.round((correctChecks / totalChecks) * 100) : 100;
  const isMastered = masteredIds.includes(algoId);
  const bestQuiz = quizScores[algoId];

  const handleSubmitQuiz = () => {
    let correct = 0;
    for (const q of questions) {
      if (answers[q.id] === q.correctIndex) correct++;
    }
    const pct = Math.round((correct / questions.length) * 100);
    setSubmitted(true);
    recordQuizResult(algoId, pct);
  };

  const allAnswered = questions.every((q) => answers[q.id] !== undefined);

  return (
    <div className="flex flex-col gap-3 text-xs">
      {/* Live Score & Accuracy */}
      <div className="grid grid-cols-2 gap-2">
        <div className="border border-codec-line bg-codec-void/70 p-2.5">
          <div className="codec-label !text-[9px]">TRACE ACCURACY</div>
          <div className="mt-1 text-xl font-bold tabular-nums text-codec-green">{accuracy}%</div>
          <div className="text-[10px] text-codec-green/60">
            {correctChecks}/{totalChecks} checks passed
          </div>
        </div>
        <div className="border border-codec-line bg-codec-void/70 p-2.5">
          <div className="codec-label !text-[9px]">MASTERY STATUS</div>
          <div className="mt-1 flex items-center gap-1.5 text-sm font-bold">
            {isMastered ? (
              <span className="flex items-center gap-1 text-codec-green">
                <Award size={16} /> MASTERED
              </span>
            ) : (
              <span className="text-codec-amber">IN PROGRESS</span>
            )}
          </div>
          {bestQuiz !== undefined && (
            <div className="text-[10px] text-codec-green/60">Best Quiz: {bestQuiz}%</div>
          )}
        </div>
      </div>

      {/* Mistake Replay */}
      <div className="border border-codec-dimline bg-codec-void/50 p-2.5">
        <div className="codec-label mb-1.5 !text-codec-red">
          ◈ MISTAKE REPLAY ({mistakes.length})
        </div>
        {mistakes.length === 0 ? (
          <p className="text-[11px] text-codec-green/65">No mistakes logged yet — clean execution!</p>
        ) : (
          <div className="max-h-36 space-y-1.5 overflow-y-auto pr-1">
            {mistakes.map((m, idx) => (
              <div key={idx} className="border border-codec-red/40 bg-codec-red/5 p-2 text-[11px]">
                <div className="text-codec-green/70">Step #{m.stepIndex + 1}</div>
                <div className="mt-0.5 grid grid-cols-2 gap-2">
                  <span className="text-codec-red">Your move: {m.userMove}</span>
                  <span className="text-codec-green">Expected: {m.expectedMove}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Concept Quiz */}
      <div className="border border-codec-line bg-codec-panel2/80 p-2.5">
        <div className="codec-label mb-2 !text-codec-amber">
          ◈ QUICK CONCEPT QUIZ (≥66% UNLOCKS MASTERY)
        </div>
        <div className="space-y-3">
          {questions.map((q, qi) => {
            const chosen = answers[q.id];
            return (
              <div key={q.id} className="space-y-1.5 border-b border-codec-dimline pb-2.5 last:border-b-0">
                <div className="text-[11px] font-bold text-codec-bright">
                  {qi + 1}. {q.question}
                </div>
                <div className="space-y-1">
                  {q.options.map((opt, oi) => {
                    const isPicked = chosen === oi;
                    const isRight = q.correctIndex === oi;
                    let cls = 'border-codec-dimline bg-codec-void/50 text-codec-green/85';
                    if (submitted) {
                      if (isRight) cls = 'border-codec-green bg-codec-green/20 text-codec-green font-bold';
                      else if (isPicked && !isRight) cls = 'border-codec-red bg-codec-red/20 text-codec-red';
                    } else if (isPicked) {
                      cls = 'border-codec-blue bg-codec-blue/20 text-codec-blue font-bold';
                    }

                    return (
                      <button
                        key={oi}
                        type="button"
                        disabled={submitted}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oi }))}
                        className={`flex w-full items-center justify-between border px-2 py-1 text-left text-[11px] transition-colors ${cls}`}
                      >
                        <span>{opt}</span>
                        {submitted && isRight && <CheckCircle2 size={12} />}
                        {submitted && isPicked && !isRight && <XCircle size={12} />}
                      </button>
                    );
                  })}
                </div>
                {submitted && (
                  <div className="text-[10px] leading-relaxed text-codec-green/75">
                    → {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-2.5 flex items-center gap-2">
          {!submitted ? (
            <button
              type="button"
              disabled={!allAnswered}
              onClick={handleSubmitQuiz}
              className="codec-btn codec-btn-solid w-full py-1.5 text-[11px] font-bold"
            >
              Submit Concept Quiz
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setSubmitted(false);
              }}
              className="codec-btn w-full py-1.5 text-[11px]"
            >
              Retake Quiz
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
