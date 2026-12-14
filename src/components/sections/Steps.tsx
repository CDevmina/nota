import type { Finish, StepsSection } from '@/lib/types';
import ScrollStage from '../ScrollStage';
import StintCanvas from '../stint/StintCanvas';

/**
 * How it works. The steps really are a sequence, so they carry numbers; the
 * one on screen is full strength and the object acts it out beside it.
 */
export default function Steps({
  section,
  finish,
  dialMinutes,
}: {
  section: StepsSection;
  finish: Finish | null;
  dialMinutes: number;
}) {
  const steps = section.steps;

  return (
    <section id={section.anchorId ?? undefined} data-surface="dark" className="steps">
      <ScrollStage screens={1 + steps.length * 0.9} steps={steps.length}>
        <div className="camera steps__camera">
          <div className="steps__text">
            <h2 className="section-heading">{section.heading}</h2>
            <ol className="steps__list">
              {steps.map((step, i) => (
                <li key={step.id ?? i} className="step">
                  <span className="step__number">{i + 1}</span>
                  <div>
                    <h3 className="step__title">{step.title}</h3>
                    <p className="step__body">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="steps__object">
            <StintCanvas
              mode={{ kind: 'steps', poses: steps.map((s) => s.pose), dialMinutes }}
              finish={finish}
              label={steps.map((s) => s.title).join(', then ')}
            />
          </div>
        </div>
      </ScrollStage>
    </section>
  );
}
