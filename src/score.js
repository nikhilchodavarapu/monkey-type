export const findWPM = (timeInSeconds, totalChars) => {
  const minutes = timeInSeconds / 60;
  const wpm = (totalChars / 5) / minutes;
  const indexOfDot = wpm.toString().indexOf(".");
  const wpmWithPrecision = wpm.toPrecision(indexOfDot + 2);
  return +wpmWithPrecision;
};

export const findAccuracy = (givenText, typedText) => {
  let correctChars = 0;
  for (let i = 0; i < givenText.length; i++) {
    correctChars += givenText[i] === typedText[i] ? 1 : 0;
  }
  const totalChars = givenText.length;
  return (correctChars / totalChars) * 100;
};
