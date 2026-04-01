"use client";
import { useState } from "react";

function Page() {
  const [ingredient, setIngredient] = useState("");
  const [dietaryGoal, setDietaryGoal] = useState("Allergies");
  const [cookingMethod, setCookingMethod] = useState("Baking");
  const [cuisineType, setCuisineType] = useState("Any");
  const accent = "orange";
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!ingredient.trim()) { setError("Please enter an ingredient."); return; }
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ingredient, dietaryGoal, cookingMethod, cuisineType }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const btnClass = loading
    ? `px-8 py-3 rounded-lg font-semibold text-white bg-${accent}-700 cursor-not-allowed`
    : `px-8 py-3 rounded-lg font-semibold text-white bg-${accent}-600 hover:bg-${accent}-500 transition-all`;

  return (
    <main className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className={`text-4xl font-bold mb-3 bg-gradient-to-r from-${accent}-400 to-${accent}-600 bg-clip-text text-transparent`}>
          AI Food Science Explainer
        </h1>
        <p className="text-gray-400 text-sm">Understand the science behind ingredients and get accurate substitution recommendations</p>
      </div>
      <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4 text-gray-200">Ingredient & Context</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-1">Ingredient to Substitute *</label>
            <input value={ingredient} onChange={e => setIngredient(e.target.value)} placeholder="e.g., eggs, butter, wheat flour, cream" className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-orange-500" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Dietary Goal</label>
            <select value={dietaryGoal} onChange={e => setDietaryGoal(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-orange-500">
              <option>Allergies</option><option>Vegan</option><option>Keto</option><option>Gluten-Free</option><option>Dairy-Free</option><option>Low-Sodium</option><option>Sugar-Free</option><option>Nut-Free</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Cooking Method</label>
            <select value={cookingMethod} onChange={e => setCookingMethod(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-orange-500">
              <option>Baking</option><option>Frying</option><option>Boiling</option><option>Grilling</option><option>Steaming</option><option>Roasting</option><option>No-Cook</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-1">Cuisine Type</label>
            <select value={cuisineType} onChange={e => setCuisineType(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-orange-500">
              <option>Any</option><option>Italian</option><option>French</option><option>Japanese</option><option>Mexican</option><option>Indian</option><option>Chinese</option><option>American</option><option>Mediterranean</option><option>Thai</option>
            </select>
          </div>
        </div>
      </div>
      <div className="flex justify-center mb-6">
        <button onClick={handleGenerate} disabled={loading} className={btnClass}>
          {loading ? "Analyzing..." : "Analyze & Generate Substitutes"}
        </button>
      </div>
      {error && <div className="bg-red-900/30 border border-red-700 rounded-lg p-4 text-red-300 text-sm mb-6">{error}</div>}
      {output && (
        <div className="bg-gray-800/70 border border-gray-700 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-200">Scientific Analysis & Substitutes</h2>
          <pre className="text-gray-300 text-sm whitespace-pre-wrap font-sans">{output}</pre>
        </div>
      )}
    </main>
  );
}

export default Page;
