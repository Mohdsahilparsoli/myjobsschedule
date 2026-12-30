"use client";
import { useState, useEffect } from "react";

const texts = ["Home Inspectors"];

const TypingText = () => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const isComplete = !isDeleting && subIndex === texts[index].length;
    const isEmpty = isDeleting && subIndex === 0;

    // Pause on the finished text, otherwise type at 120ms and delete at 60ms
    const delay = isComplete ? 1000 : isDeleting ? 60 : 120;

    const timeout = setTimeout(() => {
      if (isComplete) {
        setIsDeleting(true);
      } else if (isEmpty) {
        setIsDeleting(false);
        setIndex((prev) => (prev + 1) % texts.length);
      } else {
        setSubIndex((prev) => prev + (isDeleting ? -1 : 1));
      }
    }, delay);

    return () => clearTimeout(timeout);
  }, [subIndex, isDeleting, index]);

  return (
    <div className={"typingContainer"}>
      <span className={"typingText"}>
        {texts[index].substring(0, subIndex)}
      </span>
      <span className={"cursor"}></span>
    </div>
  );
};

export default TypingText;
