import { PERSONAS } from "./personas.js";

export async function evaluateAnswer(question, answer, personaKey) {
  const systemPrompt = PERSONAS[personaKey];

  if (!systemPrompt) {
    throw new Error("Invalid persona selected");
  }

  // Dynamic mock response based on inputs
  const answerLength = answer.length;
  const questionWords = question.split(' ').length;
  const hasCode = answer.includes('function') || answer.includes('class') || answer.includes('import');

  // Vary score based on answer length and content
  let score = 5;
  if (answerLength > 100) score += 2;
  if (answerLength > 200) score += 2;
  if (hasCode) score += 1;
  score = Math.min(score, 10);

  // Strengths based on persona and content
  let strengths = [];
  if (personaKey === 'interviewer') {
    strengths.push('- Demonstrates technical knowledge');
    if (hasCode) strengths.push('- Includes code examples');
  } else if (personaKey === 'tutor') {
    strengths.push('- Shows understanding of basics');
    if (answerLength > 50) strengths.push('- Provides detailed explanation');
  } else if (personaKey === 'engineer') {
    strengths.push('- Focuses on practical implementation');
    if (hasCode) strengths.push('- Code is readable and structured');
  }

  // Weaknesses
  let weaknesses = [];
  if (answerLength < 50) weaknesses.push('- Answer is too brief');
  if (!hasCode && personaKey === 'engineer') weaknesses.push('- Lacks code examples');
  weaknesses.push('- Could elaborate more on edge cases');

  // Improved answer variation
  const improvedAnswer = `An improved version: ${answer} (with added details and examples based on ${personaKey} perspective).`;

  // Follow-up question based on persona
  let followUp = '';
  if (personaKey === 'interviewer') {
    followUp = 'Can you discuss potential challenges in implementing this?';
  } else if (personaKey === 'tutor') {
    followUp = 'What would you do if this scenario changed?';
  } else if (personaKey === 'engineer') {
    followUp = 'How would you optimize this for performance?';
  }

  const mockResponse = `
Score: ${score} / 10

Strengths:
${strengths.map(s => `- ${s}`).join('\n')}

Weaknesses:
${weaknesses.map(w => `- ${w}`).join('\n')}

Improved Answer:
${improvedAnswer}

Follow-up Question:
${followUp}
`;

  return mockResponse.trim();
}
