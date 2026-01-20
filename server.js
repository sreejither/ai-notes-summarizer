const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const HF_API_KEY = "hf_xxxxxxxxxxxxxxxxx";

app.post("/summarize", async (req, res) => {
    try {
        const response = await fetch(
            "https://api-inference.huggingface.co/models/facebook/bart-large-cnn",
            {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${HF_API_KEY}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    inputs: req.body.text
                })
            }
        );

        const data = await response.json();
        res.json(data);

    } catch (error) {
        res.status(500).json({ error: "Failed to summarize" });
    }
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
