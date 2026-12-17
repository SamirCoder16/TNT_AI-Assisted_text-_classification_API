// Custom confidence fallback function

export const calculateFallbackConfidence = (text, category) => {
  const lowerText = text.toLowerCase();

  const keywordMap = {
    Complaint: [
      "issue",
      "broken",
      "late",
      "worst",
      "refund",
      "not working",
      "bad",
      "angry",
      "delay",
      "error",
    ],

    Query: ["how", "what", "when", "where", "can i", "help", "price", "status"],

    Feedback: [
      "great",
      "love",
      "awesome",
      "good",
      "thanks",
      "smooth",
      "helpful",
      "suggest",
      "improve",
    ],
  };

  const keyword = keywordMap[category];

  if (!keyword) return 0.72; // Default confidence if category is not found

  const matches = keyword.filter((word) => {
    lowerText.includes(word.toLowerCase());
  }).length;

  return Number(Math.min(0.78 + matches * 0.04, 0.92).toFixed(2));
};
