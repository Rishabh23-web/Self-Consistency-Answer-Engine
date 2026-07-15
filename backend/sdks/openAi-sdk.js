import OpenAI from 'openai';
import { zodTextFormat } from "openai/helpers/zod";
import { z } from "zod";
import 'dotenv/config';

const client = new OpenAI();

const outputFormat = z.object({
    explanation: z.string(),
    output: z.string(),
});

export async function promptToopenAi(prompt, systemInstruction = "") {
    const res = await client.responses.create({
        model: 'gpt-4o-mini',
        input: [{
            role: "user",
            content: `Rules:
    1.give output in a clean format , do not answer in robotic manner 
    2.give answer in easy to read manner 
    3. limit your answer to strictlly less than 50 words 
    Your Prompt is: ${prompt} 
    `
        }],
        text: {
            format: zodTextFormat(outputFormat, "outputFormat"),
        },
    });
    console.log("OpenAI Finished!");
    return res.output_text;
}
