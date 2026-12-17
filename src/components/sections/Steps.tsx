import type { StepsSection } from '@/lib/types';
import { stepClip } from '@/lib/shots';
import ScrollStage from '../ScrollStage';
import ScrubClip from '../ScrubClip';

/**
 * How it works. The steps really are a sequence, so they carry numbers. The
 * one on screen is full strength, and beside it a short clip of that step
 * plays as you scroll.
 */
export default function Steps({ section }: { section: StepsSection }) {
  const steps = section.steps;

  return (
    <section id={section.anchorId ?? undefined} className="steps">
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
          <div className="photo-stack steps__photos">
            <ScrubClip
              clips={steps.map((step) => stepClip(step.pose))}
              label={steps.map((step, i) => `${i + 1}. ${step.title}`).join(' ')}
            />
          </div>
        </div>
      </ScrollStage>
    </section>
  );
}
