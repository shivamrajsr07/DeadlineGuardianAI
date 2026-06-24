const { GoogleGenerativeAI } = require('@google/generative-ai')

const modelName = 'gemini-1.5-flash'

async function generateJson(prompt, fallback) {
  if (!process.env.GEMINI_API_KEY) return fallback
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
  const model = genAI.getGenerativeModel({ model: modelName })
  const result = await model.generateContent(`${prompt}\nReturn strict JSON only.`)
  const text = result.response.text().replace(/```json|```/g, '').trim()
  try {
    return JSON.parse(text)
  } catch {
    return fallback
  }
}

async function generateText(prompt, fallback) {
  if (!process.env.GEMINI_API_KEY) return fallback
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
  const model = genAI.getGenerativeModel({ model: modelName })
  const result = await model.generateContent(prompt)
  return result.response.text()
}

module.exports = { generateJson, generateText }
