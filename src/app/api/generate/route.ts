"use server";
import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { ingredient, dietaryGoal, cookingMethod, cuisineType } = await req.json();
    const openai = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.OPENAI_API_KEY });
    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: "You are an expert food scientist and culinary chemist. For the given ingredient, explain: (1) The molecular/chemical reason it works in recipes, (2) Its functional role (binding, leavening, texture, flavor), (3) 3-5 substitution options ranked by how well they match the molecular function, (4) How each substitute affects texture, flavor, and appearance, (5) Adjusted cooking notes for each substitute. Format with clear headers and bullet points." },
        { role: "user", content: `Ingredient: ${ingredient}\nDietary Goal: ${dietaryGoal}\nCooking Method: ${cookingMethod}\nCuisine: ${cuisineType}` },
      ],
      temperature: 0.7,
      max_tokens: 2048,
    });
    return NextResponse.json({ output: completion.choices[0].message.content });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
