"use client";
import { useEffect } from "react";
import { motion, stagger, useAnimate } from "framer-motion";
import { cn } from "@/lib/utils";

export const TextGenerateEffect = ({
  words,
  className,
  filter = true,
  duration = 0.5,
  inline = false,
}: {
  words: string;
  className?: string;
  filter?: boolean;
  duration?: number;
  inline?: boolean;
}) => {
  const [scope, animate] = useAnimate();
  const wordsArray = words.split(" ");

  useEffect(() => {
    animate(
      "span",
      {
        opacity: 1,
        filter: filter ? "blur(0px)" : "none",
      },
      {
        duration: duration,
        delay: stagger(0.2),
      }
    );
  }, [scope.current]);

  const renderWords = () => {
    const Wrapper = inline ? motion.span : motion.div;
    return (
      <Wrapper ref={scope}>
        {wordsArray.map((word, idx) => {
          return (
            <motion.span
              key={word + idx}
              className="opacity-0"
              style={{
                filter: filter ? "blur(10px)" : "none",
              }}
            >
              {word}{" "}
            </motion.span>
          );
        })}
      </Wrapper>
    );
  };

  if (inline) {
    return (
      <span className={cn("font-normal", className)}>
        <span className="leading-relaxed tracking-wide">
          {renderWords()}
        </span>
      </span>
    );
  }

  return (
    <div className={cn("font-normal", className)}>
      <div className="leading-relaxed tracking-wide">
        {renderWords()}
      </div>
    </div>
  );
};
