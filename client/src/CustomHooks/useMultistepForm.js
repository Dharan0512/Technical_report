import { ReactElement, useState } from "react";

export const useMultistepForm = (steps) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  function next() {
    setCurrentStepIndex((i) => {
      if (i >= steps.length - 1) return i;
      return i + 1;
    });
  }

  function back() {
    setCurrentStepIndex((i)=>{
        if(i <= 0) return i;
        return i - 1
    })
  }

  function goto(number) {
    setCurrentStepIndex(number)
  }

  return {
    currentStepIndex,
    steps: steps[currentStepIndex],
    goto,
    next, 
    back
  };
};
