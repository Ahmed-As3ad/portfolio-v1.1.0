'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

type Line = { label: string; value: string; accent?: boolean };

export function TerminalTyping({ prompt, lines }: { prompt: string; lines: Line[] }) {
  const reduceMotion = useReducedMotion();
  const [promptLength, setPromptLength] = useState(reduceMotion ? prompt.length : 0);
  const [progress, setProgress] = useState({ line: reduceMotion ? lines.length : 0, chars: 0 });

  useEffect(() => {
    if (reduceMotion) return;

    let timer: ReturnType<typeof setTimeout>;
    let promptIndex = 0;
    let lineIndex = 0;
    let charIndex = 0;
    let cancelled = false;
    const typePrompt = () => {
      if (cancelled) return;
      promptIndex += 1;
      setPromptLength(promptIndex);
      if (promptIndex < prompt.length) timer = setTimeout(typePrompt, 18);
      else timer = setTimeout(typeLine, 250);
    };
    const typeLine = () => {
      if (cancelled) return;
      if (lineIndex >= lines.length) return;
      if (charIndex < lines[lineIndex].value.length) {
        charIndex += 1;
        setProgress({ line: lineIndex, chars: charIndex });
        timer = setTimeout(typeLine, 22);
      } else {
        lineIndex += 1;
        charIndex = 0;
        setProgress({ line: lineIndex, chars: 0 });
        timer = setTimeout(typeLine, 220);
      }
    };
    timer = setTimeout(typePrompt, 350);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [lines, prompt, reduceMotion]);

  const visiblePromptLength = reduceMotion ? prompt.length : promptLength;
  const visibleProgress = reduceMotion ? { line: lines.length, chars: 0 } : progress;
  const promptDone = visiblePromptLength >= prompt.length;
  return (
    <div className="min-h-[8.5em]" aria-label={`${prompt} ${lines.map((line) => `${line.label} ${line.value}`).join('. ')}`}>
      <code className="block min-h-[1.6em] text-green [direction:ltr] text-left [unicode-bidi:isolate]" aria-hidden="true">
        {prompt.slice(0, visiblePromptLength)}{!promptDone && <i className="ml-0.5 inline-block h-[1em] w-[.58em] animate-pulse bg-cyan align-[-.12em] motion-reduce:animate-none" />}
      </code>
      {promptDone && <div className="my-4 border-l-2 border-green bg-raised px-3 py-2 text-xs rtl:border-l-0 rtl:border-r-2" aria-hidden="true">
        {lines.map((line, index) => {
          if (index > visibleProgress.line) return null;
          const visible = index < visibleProgress.line ? line.value : index === visibleProgress.line ? line.value.slice(0, visibleProgress.chars) : '';
          const active = index === visibleProgress.line && visibleProgress.line < lines.length;
          return <p className="my-0.5" key={line.label}>
            <span>› </span><b>{line.label}:</b> {line.accent ? <span className="text-green">{visible}</span> : visible}{active && <i className="ml-0.5 inline-block h-[1em] w-[.58em] animate-pulse bg-cyan align-[-.12em] motion-reduce:animate-none" />}
          </p>;
        })}
      </div>}
    </div>
  );
}
