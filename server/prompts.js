const prompts = {
  prompt1: {
    role: 'user',
    content: 'What is the capital of France?',
  },
  listOfCoaches: [
    { name: 'Alice', role: 'Career Advisor', email: 'alice@example.com' },
    { name: 'Bob', role: 'Language Instructor', email: 'bob@example.com' },
    {
      name: 'Charlie',
      role: 'Job Placement Specialist',
      email: 'charlie@example.com',
    },
  ],
  prompt2: {
    role: 'user',
    content:
      'These answers did not help me. Can you put me in touch with the best person to help me?',
  },
  languageSelection: 'english',
  supportNeeded: 'Career support',
  frequentlyAnsweredQuestions: `1. How can I find a job as a refugee?
2. What are the best resources for learning a new language?
3. How do I create a resume that stands out?
4. Where can I find free or affordable language classes?
5. What are some tips for acing a job interview?
6. How can I network effectively in a new country?
7. What legal rights do I have as a refugee seeking employment?
8. Are there any organizations that help refugees with job placement?
9. How can I improve my communication skills in a professional setting?
10. What are some common challenges refugees face when looking for work, and how can I overcome them?`,
}

module.exports = prompts
