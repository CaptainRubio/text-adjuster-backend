export function convertToExplicitStyle(text) {
  if (!text) return "";

  let result = text
    .replace(/—/g, " and ")
    .replace(/;/g, " and ")
    .replace(/,/g, "")
    .replace(/\bwho\b/gi, "and who")
    .replace(/\bwhich\b/gi, "and which");

  const nominalizations = {
    analyze: "analysis",
    discover: "discovery",
    create: "creation",
    study: "research",
    develop: "development",
    explain: "explanation"
  };
  for (const [verb, noun] of Object.entries(nominalizations)) {
    result = result.replace(new RegExp(`\\b${verb}(ed|es|ing)?\\b`, "gi"), noun);
  }

  result = result.replace(/\.\s+([A-Z])/g, " and $1");
  return result.trim();
}
