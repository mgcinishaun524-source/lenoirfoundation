import React, { useEffect, useState } from 'react';

interface TypedWordProps {
  /** The words to cycle through. The first is what non-animating visitors see. */
  words: string[];
  /** Extra classes for the typed text (colour, weight). */
  className?: string;
}

const TYPE_MS = 90;      // keystroke
const DELETE_MS = 45;    // backspace, faster than typing
const HOLD_MS = 1600;    // pause on a finished word
const BLANK_MS = 400;    // pause before the next word starts

// A headline word that types itself, deletes, and moves on to the next.
// Anyone who has asked their device to reduce motion just sees the first word.
export default function TypedWord({ words, className = '' }: TypedWordProps) {
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(reduced ? words[0].length : 0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduced || words.length === 0) return;

    const word = words[index];
    let delay: number;

    if (!deleting && length === word.length) delay = HOLD_MS;
    else if (deleting && length === 0) delay = BLANK_MS;
    else delay = deleting ? DELETE_MS : TYPE_MS;

    const timer = window.setTimeout(() => {
      if (!deleting && length === word.length) {
        setDeleting(true);
      } else if (deleting && length === 0) {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      } else {
        setLength((n) => n + (deleting ? -1 : 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [index, length, deleting, reduced, words]);

  // The longest word holds the line's width open, so nothing below it jumps.
  const widest = words.reduce((a, b) => (b.length > a.length ? b : a), '');

  return (
    <span className="relative inline-block align-top">
      {/* Invisible spacer: reserves the widest word's width, prevents layout shift.
          nowrap matters — if this wraps and the visible overlay does not, the two
          disagree on height and a gap opens under the line. Keep words short enough
          to sit on one line at the headline's largest size. */}
      <span aria-hidden="true" className={`invisible whitespace-nowrap ${className}`}>
        {widest}
      </span>
      <span className="absolute inset-0 whitespace-nowrap">
        {/* Screen readers get the plain list, not a letter-by-letter stutter */}
        <span className="sr-only">{words.join(', ')}</span>
        <span aria-hidden="true" className={className}>
          {words[index].slice(0, length)}
        </span>
        {!reduced && (
          <span
            aria-hidden="true"
            className={`inline-block w-[0.06em] -mb-[0.08em] h-[0.82em] ml-[0.04em] bg-terracotta animate-pulse ${
              length === words[index].length ? '' : 'opacity-100'
            }`}
          />
        )}
      </span>
    </span>
  );
}
