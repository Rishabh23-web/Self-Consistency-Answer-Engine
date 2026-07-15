import express from "express";
import cors from "cors";
import { promptToGemini } from "./sdks/gemini_sdk.js";
import { promptToopenAi } from "./sdks/openAi-sdk.js";
import { evaluateWithJudge } from "./sdks/judge.js";
import "dotenv/config";
import { success } from "zod";

const app =express();
app.use(cors());
app.use(express.json());

function validation(userPrompt,resA,resB){
    return  `${userPrompt} this is the question asked by the user
    Response A -> ${resA}
    Response B -> ${resB}
    Please select which one is the best response based on the evaluation criteria. 
    `
}

app.get("/", (req, res) => {
    res.json({ message: "Backend server is running correctly!" });
});

app.post("/api/evaluate",async (req,res)=>{
    console.log("🚀 Initializing Self-Consistency Multi-Agent Engine...");
    try{
        const { prompt } = req.body;
        if(!prompt){
            return res.status(400).json({error : "Prompt is required, Cannot proceed without prompt."});
        }
        console.log("📨 Sending prompts to OpenAI and Gemini simultaneously...");
        const [openAIResponse,geminiResponse] = await Promise.all([
            promptToopenAi(prompt),
            promptToGemini(prompt),
            
        ]);
        // Randomize A and B to eliminate positional bias
        const isOpenAIA = Math.random() < 0.5;
        const resA = isOpenAIA ? openAIResponse : geminiResponse;
        const resB = isOpenAIA ? geminiResponse : openAIResponse;

        const validatePrompt = validation(prompt, resA, resB);
        const finalOutput = await evaluateWithJudge(validatePrompt, `You are an AI judge. Pick the best response out of the given prompts. Evaluate based on how similar and close the response is to the topic, and how easy to understand it is. Return your reasoning in 'explanation' and exactly "A" or "B" in 'winner'.`);
        
        let cleanAns = finalOutput;
        try{
            const parsed = typeof finalOutput ==="string" ? JSON.parse(finalOutput):finalOutput;
            // Map the blind evaluation back to the real model
            const winningModel = parsed.winner === "A" 
                ? (isOpenAIA ? "OpenAI" : "Gemini") 
                : (isOpenAIA ? "Gemini" : "OpenAI");

            cleanAns = {
                explanation: parsed.explanation,
                model: winningModel
            };
        }catch {
            cleanAns = finalOutput;
        }
        res.json({
            success: true,
            userPrompt: prompt,
            geminiResponse,
            openAIResponse,
            cleanAns            
        });
    }catch(err){
        console.error(err);
        res.status(500).json({ error: "Something went wrong in the orchestration layer." });
    }
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
});
