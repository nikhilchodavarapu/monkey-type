Deno.stdin.setRaw(true);

for await (const chunk of Deno.stdin.readable) {
  const key = new TextDecoder().decode(chunk);

  if (key === " ") {
    console.log("Space pressed!");
  }

  if (key === "\u0003") {
    console.log("Exit");
    Deno.exit();
  }
}
