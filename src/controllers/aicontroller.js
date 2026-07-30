const smokeTest = async (req, res) => {
  const url =
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": process.env.GEMINI_API_KEY,
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [{ text: "Reply with exactly: Merkato AI is ready" }],
        },
      ],
    }),
  });
  const data = await response.json();
  if (!response.ok) {
    return res
      .status(502)
      .json({ error: "Gemini request failed", details: data });
  }
  const answer =
    data.candidates?.[0]?.content?.parts?.[0]?.text ?? "No answer returned";
  res.json({ answer });
};
module.exports = { smokeTest };
