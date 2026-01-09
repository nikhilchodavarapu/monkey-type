import { cyan, red } from "./colors.js";
import { generateRandomText } from "./generate-text.js";
import { createScreen, displayInScreen } from "./screen.js";
import { findAccuracy, findWPM } from "./score.js";

const encodeText = (text) => new TextEncoder().encode(text);

const renderTypedText = (wholeText, currentText) => {
  const typedText = [];
  for (let i = 0; i < currentText.length; i++) {
    typedText[i] = currentText[i] === wholeText[i]
      ? cyan(currentText[i])
      : red(currentText[i]);
  }
  return typedText;
};

const displayText = (wholeText, currentText, writer) => {
  console.clear();
  const typedText = renderTypedText(wholeText, currentText);
  const textToDisplay = wholeText.split("");
  // const padLeft = " ".repeat(20);
  // textToDisplay.push("\n\n" + padLeft);
  const screen = createScreen();
  displayInScreen(screen, textToDisplay, typedText, writer, 20);
};

const type = async (text) => {
  Deno.stdin.setRaw(true);
  const writer = Deno.stdout.writable.getWriter();
  const currentText = [];
  displayText(text, "", writer);
  const startTime = Date.now();
  for await (const chunk of Deno.stdin.readable) {
    const key = new TextDecoder().decode(chunk);
    if (key === "\x7f" || key === "\x08") {
      currentText.pop();
    } else {
      currentText.push(key);
    }

    if (key === "\u0003") {
      Deno.exit();
    }
    displayText(text, currentText.join(""), writer);
    if (currentText.length === text.length) {
      const endTime = Date.now();
      const wpm = findWPM((endTime - startTime) / 1000, text.length);
      const accuracy = findAccuracy(text, currentText);
      writer.write(
        encodeText(`\nWPM: ${wpm}\nAccuracy: ${accuracy}`),
      );
      return;
    }
  }
};

// type(await generateRandomText());
type("Some apps calculate accuracy based on expected text");
