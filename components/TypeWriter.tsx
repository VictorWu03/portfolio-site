'use client';

import { useState, useEffect } from 'react';

interface TypeWriterProps {
  text: string;
  speed?: number;
  delay?: number;
  showCursor?: boolean;
  onComplete?: () => void;
  className?: string;
  isVisible?: boolean; // New prop to trigger restart
}

export default function TypeWriter({ 
  text, 
  speed = 50, 
  delay = 0, 
  showCursor = true, 
  onComplete,
  className = "",
  isVisible = true
}: TypeWriterProps) {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showCursorState, setShowCursorState] = useState(false);

  // Reset animation when isVisible changes to true
  useEffect(() => {
    if (isVisible) {
      setDisplayText('');
      setCurrentIndex(0);
      setShowCursorState(false);
    }
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;
    
    const timer = setTimeout(() => {
      setShowCursorState(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay, isVisible]);

  useEffect(() => {
    if (!showCursorState || !isVisible) return;

    if (currentIndex < text.length) {
      const timer = setTimeout(() => {
        setDisplayText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, speed);

      return () => clearTimeout(timer);
    } else if (onComplete) {
      onComplete();
    }
  }, [currentIndex, text, speed, showCursorState, onComplete, isVisible]);

  return (
    <span className={className}>
      {displayText}
      {showCursor && showCursorState && (
        <span className="cursor">█</span>
      )}
    </span>
  );
} 