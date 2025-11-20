'use client';

import React, { useState, useEffect } from 'react';

interface UseTypewriterProps {
  words: string[];
  speed?: number;
  deleteSpeed?: number;
  loop?: boolean;
}

export default function UseTypewriter({
  words,
  speed = 100,
  deleteSpeed = 75,
}: UseTypewriterProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const currentWord = words[wordIndex];

    const timeout = setTimeout(() => {
      if (isDeleting) {
        setDisplayedText(currentWord.substring(0, index - 1));
        setIndex((prev) => prev - 1);
      } else {
        setDisplayedText(currentWord.substring(0, index + 1));
        setIndex((prev) => prev + 1);
      }

      if (!isDeleting && index === currentWord.length) {
        setTimeout(() => {
          setIsDeleting(true);
        }, 100); 
      }

      if (isDeleting && index === 0) {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    }, isDeleting ? deleteSpeed : speed);

    return () => clearTimeout(timeout);
  }, [index, isDeleting, wordIndex, words, speed, deleteSpeed]);

  return <span className='border-r-1 pe'>{displayedText}</span>;
}