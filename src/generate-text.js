export const generateRandomText = async () => {
  const res = await fetch(
    "https://en.wikipedia.org/api/rest_v1/page/random/summary",
  );

  const data = await res.json();
  return data.extract;
};
