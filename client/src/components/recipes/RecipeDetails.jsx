import React from "react";
import {
    ArrowLeft,
    Clock,
    Users,
    ChefHat,
    Sparkles,
    CheckCircle2,
    Eye,
    Volume2,
    AlertCircle,
    Play,
    BookOpen,
    Heart,
    Utensils,
    Leaf,
} from "lucide-react";
import gajarHalwa from "../../assets/recipes/gajar-halwa.jpg";
import paneer from "../../assets/recipes/paneer.jpg";
import rajmaChawal from "../../assets/recipes/rajma-chawal.jpg";
import alooParatha from "../../assets/recipes/aloo-paratha.jpg";

const getRecipeImage = (title = "") => {
  const name = title.toLowerCase();

  if (name.includes("gajar") || name.includes("carrot halwa")) {
    return gajarHalwa;
  }

  if (name.includes("paneer")) {
    return paneer;
  }

  if (name.includes("rajma")) {
    return rajmaChawal;
  }

  if (name.includes("paratha") || name.includes("aloo")) {
    return alooParatha;
  }

  return heroKitchen;
};

function RecipeDetails({ recipe, onBack, onStartCooking }) {
    if (!recipe) return null;

    const ingredients = recipe.ingredients || [];
    const steps = recipe.steps || [];
    const familyNotes = recipe.familyNotes || [];
    const uncertainties = recipe.uncertainties || [];

    return (
        <div className="min-h-screen bg-[#F8F4ED] px-4 py-8 text-[#49382C] md:px-10">

            <div className="mx-auto max-w-6xl">

                <button
                    onClick={onBack}
                    className="mb-7 flex items-center gap-2 text-sm font-medium text-[#927966] transition hover:text-[#A45D3C]"
                >
                    <ArrowLeft size={17} />
                    Back to your kitchen
                </button>

                <div className="overflow-hidden rounded-[28px] border border-[#E9DED0] bg-[#FFFCF7] shadow-sm">

                    <div className="grid md:grid-cols-2">

                        <div className="relative min-h-[300px] md:min-h-[490px]">
                            <img
  src={recipe.image || getRecipeImage(recipe.title)}
  alt={recipe.title || "Indian recipe"}
/>

                            <div className="absolute left-5 top-5 rounded-full bg-[#FFF9F0]/95 px-4 py-2 text-xs font-semibold tracking-wider text-[#966044] shadow-sm">
                                <span className="flex items-center gap-2">
                                    <Heart size={14} />
                                    A RECIPE TO REMEMBER
                                </span>
                            </div>
                        </div>

                        <div className="flex flex-col justify-center p-7 md:p-12">

                            <p className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#AD7955]">
                                <Sparkles size={15} />
                                From our family kitchen
                            </p>

                            <h1 className="font-serif text-4xl leading-tight text-[#493326] md:text-5xl">
                                {recipe.title || "A Family Favourite"}
                            </h1>

                            <div className="my-5 h-px w-20 bg-[#C28A60]" />

                            <p className="max-w-md text-base leading-8 text-[#816D5C]">
                                {recipe.description ||
                                    "A special recipe preserved with love, memories and the flavours of home."}
                            </p>

                            <div className="mt-7 flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EFE2D2] text-[#986447]">
                                    <ChefHat size={21} />
                                </div>

                                <div>
                                    <p className="text-xs text-[#A18B78]">
                                        Shared with love by
                                    </p>
                                    <p className="font-semibold text-[#634633]">
                                        {recipe.storyteller || "Your Family Cook"}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-8 grid grid-cols-3 gap-3 border-y border-[#EDE2D5] py-5">

                                <div>
                                    <Clock size={19} className="mb-2 text-[#B77A51]" />
                                    <p className="text-xs text-[#A18B78]">Prep time</p>
                                    <p className="mt-1 text-sm font-semibold">
                                        {recipe.prepTime || "N/A"}
                                    </p>
                                </div>

                                <div>
                                    <Utensils size={19} className="mb-2 text-[#B77A51]" />
                                    <p className="text-xs text-[#A18B78]">Cook time</p>
                                    <p className="mt-1 text-sm font-semibold">
                                        {recipe.cookTime || "N/A"}
                                    </p>
                                </div>

                                <div>
                                    <Users size={19} className="mb-2 text-[#B77A51]" />
                                    <p className="text-xs text-[#A18B78]">Serves</p>
                                    <p className="mt-1 text-sm font-semibold">
                                        {recipe.servings || "N/A"}
                                    </p>
                                </div>

                            </div>

                            <button
                                onClick={() => onStartCooking(recipe)}
                                className="mt-7 flex w-fit items-center gap-3 rounded-full bg-[#A65F3D] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#884A30] hover:shadow-lg"
                            >
                                <Play size={17} fill="currentColor" />
                                Start Cooking
                            </button>

                        </div>
                    </div>

                    <div className="border-t border-[#E9DED0] bg-[#F5EDE2] px-7 py-5 text-center">
                        <p className="font-serif text-lg italic text-[#896B53]">
                            "Some flavours stay with us forever."
                        </p>
                    </div>

                </div>

                <div className="mt-12 mb-7 text-center">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#B17B56]">
                        The heart of the recipe
                    </p>
                    <h2 className="font-serif text-3xl text-[#493326] md:text-4xl">
                        Let's make something beautiful
                    </h2>
                    <p className="mt-3 text-sm text-[#927D6A]">
                        Everything you need to recreate this family favourite.
                    </p>
                </div>

                <div className="grid items-start gap-7 lg:grid-cols-5">

                    <section className="rounded-3xl border border-[#E9DED0] bg-[#FFFCF7] p-6 shadow-sm lg:col-span-2 md:p-8">

                        <div className="mb-7 flex items-center justify-between">
                            <div>
                                <p className="mb-1 text-xs uppercase tracking-widest text-[#B17B56]">
                                    Gather everything
                                </p>
                                <h2 className="font-serif text-2xl text-[#493326]">
                                    Ingredients
                                </h2>
                            </div>

                            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F2E7D9] text-[#A66C49]">
                                <Leaf size={21} />
                            </div>
                        </div>

                        <p className="mb-5 text-sm text-[#98816C]">
                            The little things that make this recipe special.
                        </p>

                        <div className="space-y-0">
                            {ingredients.map((item, index) => (
                                <div
                                    key={index}
                                    className="flex items-start justify-between gap-3 border-b border-[#EFE5DA] py-4 last:border-0"
                                >
                                    <div className="flex items-start gap-3">
                                        <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F3E8DB] text-xs text-[#A56A46]">
                                            {index + 1}
                                        </span>

                                        <div>
                                            <p className="text-sm font-medium text-[#574333]">
                                                {item.name}
                                            </p>

                                            {item.originalPhrase && (
                                                <p className="mt-1 font-serif text-sm italic text-[#A1846B]">
                                                    "{item.originalPhrase}"
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    <span className="shrink-0 text-sm font-semibold text-[#A36542]">
                                        {item.quantity || "As needed"}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className="mt-7 rounded-2xl bg-[#F4EBDD] p-4">
                            <p className="font-serif text-base italic text-[#795C43]">
                                Good food starts with good ingredients.
                            </p>
                        </div>

                    </section>

                    <section className="rounded-3xl border border-[#E9DED0] bg-[#FFFCF7] p-6 shadow-sm lg:col-span-3 md:p-8">

                        <div className="mb-7">
                            <p className="mb-1 text-xs uppercase tracking-widest text-[#B17B56]">
                                One step at a time
                            </p>

                            <h2 className="font-serif text-2xl text-[#493326]">
                                The cooking story
                            </h2>

                            <p className="mt-2 text-sm text-[#98816C]">
                                Follow each step and recreate the magic.
                            </p>
                        </div>

                        <div className="space-y-8">
                            {steps.map((step, index) => (
                                <div key={index} className="relative flex gap-5">

                                    <div className="flex shrink-0 flex-col items-center">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCC6AE] bg-[#F5EBDD] font-serif text-lg text-[#9D6748]">
                                            {step.stepNumber || index + 1}
                                        </div>

                                        {index !== steps.length - 1 && (
                                            <div className="mt-2 min-h-10 w-px flex-1 bg-[#E8DACA]" />
                                        )}
                                    </div>

                                    <div className="min-w-0 flex-1 pb-2">

                                        <div className="mb-3 flex flex-wrap items-center gap-3">
                                            <h3 className="font-serif text-xl text-[#493326]">
                                                Step {step.stepNumber || index + 1}
                                            </h3>

                                            {step.timestamp && (
                                                <span className="rounded-full bg-[#F4EBDD] px-3 py-1 text-xs text-[#A36B49]">
                                                    {step.timestamp}
                                                </span>
                                            )}
                                        </div>

                                        <p className="text-sm leading-7 text-[#786555]">
                                            {step.instruction}
                                        </p>

                                        {step.originalPhrase && (
                                            <div className="mt-4 rounded-r-xl border-l-[3px] border-[#BB865F] bg-[#F7F0E7] p-4">
                                                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#A16D4D]">
                                                    The original words
                                                </p>
                                                <p className="font-serif text-base italic leading-7 text-[#795B43]">
                                                    "{step.originalPhrase}"
                                                </p>
                                            </div>
                                        )}

                                        {step.visualCue && (
                                            <div className="mt-4 flex items-start gap-3 text-sm leading-6 text-[#847463]">
                                                <Eye size={17} className="mt-1 shrink-0 text-[#B77C53]" />
                                                <div>
                                                    <p className="mb-1 font-semibold text-[#72543E]">
                                                        Look for this
                                                    </p>
                                                    {step.visualCue}
                                                </div>
                                            </div>
                                        )}

                                        {step.sensoryCue && (
                                            <div className="mt-3 flex items-start gap-3 text-sm leading-6 text-[#847463]">
                                                <Volume2 size={17} className="mt-1 shrink-0 text-[#B77C53]" />
                                                <div>
                                                    <p className="mb-1 font-semibold text-[#72543E]">
                                                        Notice the aroma and texture
                                                    </p>
                                                    {step.sensoryCue}
                                                </div>
                                            </div>
                                        )}

                                    </div>
                                </div>
                            ))}
                        </div>

                    </section>
                </div>

                {familyNotes.length > 0 && (
                    <section className="mt-8 overflow-hidden rounded-3xl border border-[#E9D9C6] bg-[#F1E6D7] p-7 md:p-9">

                        <div className="mb-6 flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E5D1BC] text-[#A36A48]">
                                <Heart size={21} />
                            </div>

                            <div>
                                <p className="text-xs uppercase tracking-widest text-[#A47756]">
                                    Passed down with love
                                </p>
                                <h2 className="font-serif text-2xl text-[#493326]">
                                    Family Secrets
                                </h2>
                            </div>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2">
                            {familyNotes.map((note, index) => (
                                <div
                                    key={index}
                                    className="flex gap-3 rounded-2xl bg-[#FFFCF7]/80 p-5"
                                >
                                    <Sparkles size={17} className="mt-1 shrink-0 text-[#B17A51]" />
                                    <p className="text-sm leading-7 text-[#725B47]">
                                        {note}
                                    </p>
                                </div>
                            ))}
                        </div>

                    </section>
                )}

                {uncertainties.length > 0 && (
                    <section className="mt-7 rounded-3xl border border-[#E8D7B8] bg-[#FBF5E8] p-7">

                        <h2 className="mb-4 flex items-center gap-2 font-serif text-xl text-[#795C39]">
                            <AlertCircle size={20} />
                            A little note from AI
                        </h2>

                        <div className="space-y-3">
                            {uncertainties.map((item, index) => (
                                <p key={index} className="flex gap-3 text-sm leading-7 text-[#8B765D]">
                                    <CheckCircle2 size={17} className="mt-1 shrink-0 text-[#AE8955]" />
                                    {item}
                                </p>
                            ))}
                        </div>

                    </section>
                )}

                <div className="my-12 text-center">
                    <BookOpen size={25} className="mx-auto mb-3 text-[#B17B56]" />
                    <p className="font-serif text-xl italic text-[#8A7059]">
                        Made with love. Preserved for generations.
                    </p>
                    <p className="mt-2 text-xs tracking-widest text-[#B29A82]">
                        SWAAD SUTRA · RECIPES WITH A STORY
                    </p>
                </div>

            </div>
        </div>
    );
}

export default RecipeDetails;
