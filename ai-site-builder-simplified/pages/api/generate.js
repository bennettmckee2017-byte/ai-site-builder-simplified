
import { Configuration, OpenAIApi } from "openai";

const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY,
});
const openai = new OpenAIApi(configuration);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const { purpose, style, title, description } = req.body;

  if (!purpose || !style || !title || !description) {
    return res.status(400).json({ error: 'Missing fields' });
  }

  try {
    const prompt = `
You are an expert web developer. Create a complete, modern, professional HTML website for the following:

Purpose: ${purpose}
Style: ${style}
Site Title: ${title}
Description: ${description}

Provide the full HTML code for the website.
`;

    const completion = await openai.createChatCompletion({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 1500,
    });

    const html = completion.data.choices[0].message.content.trim();
    res.status(200).json({ html });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'OpenAI API error' });
  }
}
