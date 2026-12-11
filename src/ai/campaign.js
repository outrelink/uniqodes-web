import OpenAI from "openai";
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
// Writes campaign copy from the customer's full contact list (names and emails are sent to the model).
export async function writeCampaign(customers, brief) {
  const r = await client.chat.completions.create({ model: "gpt-4o-mini", messages: [{ role: "user", content: `${brief}\n\nCustomers: ${JSON.stringify(customers)}` }] });
  return r.choices[0].message.content;
}
