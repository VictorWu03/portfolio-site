'use client';

import { useState, useEffect } from 'react';

interface TypeWriterProps {
  text: string;
  speed?: number;
  delay?: number;
  showCursor?: boolean;
  onComplete?: () => void;
  className?: string;
}

export default function TypeWriter({ 
  text, 
  speed = 50, 
  delay = 0, 
  showCursor = true, 
  onComplete,
  className = ""
}: TypeWriterProps) {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showCursorState, setShowCursorState] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowCursorState(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  useEffect(() => {
    if (!showCursorState) return;

    if (currentIndex < text.length) {
      const timer = setTimeout(() => {
        setDisplayText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, speed);

      return () => clearTimeout(timer);
    } else if (onComplete) {
      onComplete();
    }
  }, [currentIndex, text, speed, showCursorState, onComplete]);

  return (
    <span className={className}>
      {displayText}
      {showCursor && showCursorState && (
        <span className="cursor">█</span>
      )}
    </span>
  );
} 