import 'dotenv/config';
import OpenAI from "openai";
import express from "express";

const app = express();
app.use(express.json());

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

try {
  const response = await client.responses.create({
    model: "gpt-4o-mini",
    input: "Write a short bedtime story about a unicorn.",
  });
  console.log({ text: response.output_text });
} catch (err) {
  console.log({ error: err.message });
}
app.post("/api/story", async (req, res) => {
});

app.listen(3000, () => console.log("Server running on port 3000"));
