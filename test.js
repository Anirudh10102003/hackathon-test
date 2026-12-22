
require("dotenv").config();
const OpenAI = require("openai");

async function test(name, baseURL, apiKey, model) {
    try {
        const client = new OpenAI({
            baseURL,
            apiKey
        });

        const response = await client.chat.completions.create({
            model,
            messages: [
                {
                    role: "user",
                    content: "Say hello in one line"
                }
            ]
        });

        console.log(name + " SUCCESS:");
        console.log(response.choices[0].message.content);
    } catch (error) {
        console.log(name + " FAILED:", error.status,error.code);
    }
}

async function main() {
    await test(
        "Gemini",
        "https://generativelanguage.googleapis.com/v1beta/openai/",
        process.env.GEMINI_API_KEY,
        "gemini-2.5-flash"
    );

    await test(
    "Groq",
    "https://api.groq.com/openai/v1",
    process.env.GROQ_API_KEY,
    "openai/gpt-oss-20b"
    );
}

main();
