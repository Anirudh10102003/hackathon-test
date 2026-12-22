
require("dotenv").config();
const express = require("express");
const OpenAI = require("openai");
const path = require("path");

const app = express();
app.use(express.json());

const gemini = new OpenAI({
    apiKey: process.env.GEMINI_API_KEY,
    baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/"
});

const groq = new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: "https://api.groq.com/openai/v1"
});

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.post("/chat", async (req, res) => {
    const { message } = req.body;

    if (typeof message !== "string" || !message.trim()) {
        return res.status(400).json({ reply: "Enter a message" });
    }

    const messages = [{ role: "user", content: message }];

    try {
        const response = await gemini.chat.completions.create({
            model: "gemini-2.5-flash",
            messages
        });

        res.json({
            reply: response.choices[0].message.content,
            provider: "Gemini"
        });

    } catch (error) {
        console.log("Gemini failed. Switching to Groq.");

        try {
            const response = await groq.chat.completions.create({
                model: "openai/gpt-oss-20b",
                messages
            });

            res.json({
                reply: response.choices[0].message.content,
                provider: "Groq"
            });

        } catch (error) {
            res.status(500).json({
                reply: "Both AI services failed."
            });
        }
    }
});

app.listen(3000, "127.0.0.1", () => {
    console.log("Server running at http://localhost:3000");
});
