/* Bryan's English mistakes (错题本).
   To add a question, copy one entry and change it:
   id      — unique, never change it once used (his progress is stored against it)
   date    — when it was added
   source  — where it came from
   topic   — short topic name
   q       — the question: ____ for the blank, {…} around an underlined word
   a       — the options, in the paper's order
   c       — index of the correct option (0 = option 1)
   was     — index of the option Bryan chose the first time (null = left blank)
   why     — why the right answer is right
   trap    — the thinking slip behind the wrong option
   habit   — one exam habit to take away
*/
window.ENG_MISTAKES = [
  {
    id: '2023-p6-prelim-q2', date: '2026-12-26', source: '2023 P6 Prelim Paper 2 · Q2', topic: 'Grammar: I or me?',
    q: 'Mr Ahmad has asked my brother and ____ to help him water the plants as he will not be at home the next few days.',
    a: ['I', 'me', 'mine', 'myself'], c: 1, was: 0,
    why: 'Mr Ahmad is the one asking. "My brother and ____" receive the action, so they are the OBJECT of "asked". The object form of "I" is "me".',
    trap: '"My brother and I" sounds polite and familiar, but it only works as the SUBJECT: "My brother and I watered the plants."',
    habit: 'Cover up "my brother and" and read again: "Mr Ahmad has asked I" ✗, "Mr Ahmad has asked me" ✓.'
  },
  {
    id: '2023-p6-prelim-q6', date: '2026-12-26', source: '2023 P6 Prelim Paper 2 · Q6', topic: 'Grammar: "Try as she might"',
    q: 'Try as she ____, she could not find a solution to the problem.',
    a: ['could', 'ought', 'might', 'should'], c: 2, was: 0,
    why: '"Try as she might" is a fixed phrase. It means "although she tried very hard". The second half then tells us that she still did not succeed.',
    trap: '"Could" appears later in the sentence ("she could not find"), so it feels like a match. But this phrase always uses "might" or "may", never "could".',
    habit: 'Learn it as one chunk: Try as I / he / she / they MIGHT, … could not …. Example: Try as he might, he could not open the jar.'
  },
  {
    id: '2023-p6-prelim-q7', date: '2026-12-26', source: '2023 P6 Prelim Paper 2 · Q7', topic: 'Grammar: subject-verb agreement',
    q: "Devi's train of thoughts ____ interrupted when she heard a woman scream.",
    a: ['is', 'are', 'was', 'were'], c: 2, was: 3,
    why: 'The real subject is "train", which is singular, so we need "is" or "was". "Heard" tells us it happened in the past, so the answer is "was".',
    trap: '"Thoughts" is plural and sits right beside the blank, so "were" sounds right. But "of thoughts" only describes the train. You got the past tense right; only the number was wrong.',
    habit: 'Cross out the "of …" part, then choose the verb: "Devi\'s train (of thoughts) was interrupted." Same idea: A box of pencils IS on the table.'
  },
  {
    id: '2023-p6-prelim-q10', date: '2026-12-26', source: '2023 P6 Prelim Paper 2 · Q10', topic: 'Grammar: "devoted to" + -ing',
    q: 'Throughout her life, she has been devoted to ____ the poor.',
    a: ['help', 'helping', 'be helping', 'having helped'], c: 1, was: 0,
    why: 'In "devoted to", the word "to" is a preposition, like "in" or "about". After a preposition, a verb takes the -ing form: "devoted to helping".',
    trap: 'We often see "to" + base verb ("want to help"), so "to help" feels automatic. Here "to" belongs to "devoted", not to the verb.',
    habit: 'Swap in a noun. "Devoted to HER FAMILY" works, so "to" is a preposition → use -ing. Others like it: look forward to, be used to, object to.'
  },
  {
    id: '2023-p6-prelim-q11', date: '2026-12-26', source: '2023 P6 Prelim Paper 2 · Q11', topic: 'Vocabulary: idioms',
    q: 'She is not one to ____ just because everyone has bought the latest mobile phone.',
    a: ['break a leg', 'rock the boat', 'bite the bullet', 'jump on the bandwagon'], c: 3, was: 2,
    why: '"Jump on the bandwagon" means to do something because many other people are doing it. The clue is "just because EVERYONE has bought" the phone.',
    trap: '"Bite the bullet" means to be brave and do something hard or unpleasant that you cannot avoid. Buying a popular phone is not like that. (Break a leg = good luck! Rock the boat = cause trouble when things are calm.)',
    habit: 'Underline the clue in the sentence first, say the meaning in your own words ("follow the crowd"), then look for the idiom that matches.'
  },
  {
    id: '2023-p6-prelim-q17', date: '2026-12-26', source: '2023 P6 Prelim Paper 2 · Q17', topic: 'Vocabulary: closest meaning',
    q: 'Today, what remains of its first premises is its {distinctive} clock tower. Which word is closest in meaning?',
    a: ['majestic', 'significant', 'picturesque', 'characteristic'], c: 3, was: 1,
    why: '"Distinctive" means having a special quality that makes something easy to recognise. "Characteristic" as an adjective means typical of one particular thing, so it helps you recognise it. That is the closest.',
    trap: '"Significant" means important. The clock tower may well be important, but that is not what "distinctive" says. A word can fit the sentence and still have a different meaning.',
    habit: 'Find the small word inside: DISTINCTive → distinct → different from the rest. Match the meaning of the WORD, not just what sounds good in the sentence.'
  },
  {
    id: '2023-p6-prelim-q18', date: '2026-12-26', source: '2023 P6 Prelim Paper 2 · Q18', topic: 'Vocabulary: closest meaning',
    q: 'The hospital was restructured to meet the demands of the {rapidly} advancing changes in healthcare services. Which word is closest in meaning?',
    a: ['fast', 'high', 'clear', 'huge'], c: 0, was: null,
    why: '"Rapidly" means quickly. "Fast" can be an adverb too, as in "run fast", so "fast advancing changes" means the same thing.',
    trap: 'There was no answer on the paper. "Fast" may look wrong because it has no -ly, but "fast" is both an adjective and an adverb. "Fastly" is not a word.',
    habit: 'Never leave an MCQ blank. Cross out what is clearly wrong, then choose from what is left.'
  }
];
