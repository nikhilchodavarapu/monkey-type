export const createScreen = (width = 70, height = 20) => {
  const screen = Array.from(
    { length: height },
    (_) => Array.from({ length: width }, (_) => " "),
  );
  return screen;
};

const placeTextInScreen = (screen, text, typedText) => {
  let row = 0;
  let col = 0;
  for (let i = 0; i < text.length; i++) {
    screen[row][col] = text[i];
    col++;
    if (col === screen[row].length) {
      row++;
      col = 0;
    }
  }
  row += 2;
  col = 0;
  for (let i = 0; i < typedText.length; i++) {
    screen[row][col] = typedText[i];
    col++;
    if (col === screen[row].length) {
      row++;
      col = 0;
    }
  }
};

export const displayInScreen = (
  screen,
  text,
  typedText,
  writer,
  padding = 20,
) => {
  placeTextInScreen(screen, text, typedText);
  const spaces = " ".repeat(padding);
  const currentText = screen.map((x) => spaces + x.join("")).join("\n");
  const trimmedText = currentText.trimEnd();
  let textToDisplay = trimmedText;
  if (
    typedText.at(-1) &&
    typedText.at(-1).includes(" ")
  ) {
    textToDisplay = currentText.slice(0, trimmedText.length);
  }
  writer.write(new Uint8Array([10, 10]));
  writer.write(
    new TextEncoder().encode(
      textToDisplay,
    ),
  );
};
