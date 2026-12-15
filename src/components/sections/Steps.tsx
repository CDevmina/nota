import Image from 'next/image';
import type { StepsSection } from '@/lib/types';
import { stepShot } from '@/lib/shots';
import ScrollStage from '../ScrollStage';

/**
 * How it works. The steps really are a sequence, so they carry numbers. The
 * one on screen is full strength and its photo fades in beside it.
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
            {steps.map((step, i) => (
              <Image
                key={step.id ?? i}
                src={stepShot(step.pose)}
                alt={step.title}
                fill
                sizes="(max-width: 899px) 100vw, 60vw"
                className="photo-stack__item"
              />
            ))}
          </div>
        </div>
      </ScrollStage>
    </section>
  );
}
