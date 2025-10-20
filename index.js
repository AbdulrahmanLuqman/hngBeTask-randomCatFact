import express from "express";
import axios from "axios";

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/me", async (req, res) => {
    try {
        const response = await axios.get("https://catfact.ninja/fact")
        const fact = response.data.fact;

        const data = {
            status: "success",
            user: {
                email: "luqmanola60@gmail.com",
                name: "Luqman Abdulrahman",
                stack: "Nodejs",
            },
            timestamp: new Date().toISOString(),
            fact: fact
        }

        res.setHeader("Content-Type", "application/json");
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ status: "error", message: "Failed to fetch" });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});