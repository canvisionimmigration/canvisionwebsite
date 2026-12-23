// ============================================================
// VISA INTERVIEW PRACTICE QUESTIONS
// Typical practice questions to help applicants prepare.
// These are NOT official or guaranteed government interview questions.
// Staff can add or edit questions here.
// ============================================================
export type QType = 'Student' | 'Visitor' | 'Work';
export const interviewCountries = ['USA', 'Canada', 'UK', 'Australia', 'New Zealand', 'Europe'] as const;

const student = [
  'Why did you choose this course?',
  'Why do you want to study in this country instead of at home?',
  'Why did you choose this university or college?',
  'How does this course connect to your previous education?',
  'Who is paying for your studies, and what do they do?',
  'What are your plans after you finish your course?',
  'Which other universities did you apply to?',
  'What do you know about the city where you will study?',
];
const visitor = [
  'What is the purpose of your trip?',
  'How long will you stay, and where?',
  'Who will pay for your trip?',
  'What do you do for work in your home country?',
  'Do you have family in the country you are visiting?',
  'Have you travelled abroad before?',
  'What will you do when you return home?',
];
const work = [
  'Tell me about the job you have been offered.',
  'How did you find this employer?',
  'What experience do you have for this role?',
  'What will your salary be?',
  'Why does the employer need to hire someone from abroad?',
  'Where will you live, and will your family join you?',
];

export const questionBank: Record<string, Record<QType, string[]>> = {
  USA: { Student: [...student, 'Why did you choose the United States?', 'What is your intended major, and why?'], Visitor: [...visitor, 'Have you ever been refused a U.S. visa?'], Work: [...work, 'What does your U.S. company do?'] },
  Canada: { Student: [...student, 'Why did you choose Canada?', 'How will you pay your living costs in Canada?'], Visitor: [...visitor, 'Who are you visiting in Canada?'], Work: work },
  UK: { Student: [...student, 'Why did you choose the UK?', 'How will this UK qualification help your career?'], Visitor: visitor, Work: [...work, 'What is your occupation code and job title?'] },
  Australia: { Student: [...student, 'Why did you choose Australia?', 'What will you do if your course is harder than expected?'], Visitor: visitor, Work: work },
  'New Zealand': { Student: [...student, 'Why did you choose New Zealand?'], Visitor: visitor, Work: [...work, 'Is your employer accredited?'] },
  Europe: { Student: [...student, 'Why did you choose this European country?', 'Do you speak any of the local language?'], Visitor: [...visitor, 'Which Schengen countries will you visit?'], Work: work },
};
