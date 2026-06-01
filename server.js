require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const GROQ_API_KEY = process.env.GROQ_API_KEY;

app.post("/ask", async (req, res) => {

    const message = req.body.message;
    const service = req.body.service;

    try {

        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${GROQ_API_KEY}`
            },
            body: JSON.stringify({
                model: "llama-3.1-8b-instant",
                messages: [
                    {
                        role: "system",
                        content: `Сен Қазпочта AI көмекшісісің. Қызмет: ${service}. Қазақша жауап бер.`
                    },
                    {
                        role: "user",
                        content: message
                    }
                ]
            })
        });

        const data = await response.json();

        console.log(data);

        res.json({
            answer: data.choices[0].message.content
        });

    } catch (error) {

        console.log(error);

        res.json({
            answer: "Сервер қатесі"
        });
    }
});

app.listen(3000, () => {
    console.log("Server started on http://localhost:3000");
});