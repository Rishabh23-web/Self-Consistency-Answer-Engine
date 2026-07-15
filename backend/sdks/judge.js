import OpenAI from 'openai';
import { zodTextFormat } from "openai/helpers/zod";
import { z } from "zod";
import 'dotenv/config';

const client = new OpenAI();

const judgeFormat = z.object({
    explanation: z.string(),
    winner: z.enum(["A", "B"]),
});

export async function evaluateWithJudge(prompt, systemInstruction) {
    const res = await client.responses.create({
        model: 'gpt-4o-mini',
        input: [{
            role: "user",
            content: `${systemInstruction}\n\n${prompt}`
        }],
        text: {
            format: zodTextFormat(judgeFormat, "judgeFormat"),
        },
    });
    console.log("Judge Finished!");
    return res.output_text;
}
