// Bryan's daily English oral practice (PSLE style), one entry per session, oldest first.
// Shown on ../parent.html. The same rows are kept in the Claude doc "Bryan English Oral – Progress Log".
// conv = stimulus-based conversation, estimate out of 25 (null = not assessed). cs/org/flu/ind = 1-4 skill scores (null = not assessed).
window.ORAL_LOG = [
  { date: '2026-11-14', topic: 'Baseline: morning routine, school canteen picture', conv: null, reading: 'Not done',
    cs: 3, org: 3, flu: 2, ind: 3, retry: 'Yes', focus: 'Pause silently before each sentence; "many" vs "much"' },
  { date: '2026-11-21', topic: 'Stage 1: Saturday morning jog and exercise with mother', conv: null, reading: 'Not done',
    cs: 3, org: 3, flu: 2, ind: 3, retry: 'Not completed', focus: 'Reduce long pauses; use complete sentences and a clear sequence',
    evidence_summary: '“After breakfast, I rested for a bit before brushing my teeth and going outdoors...” and “I shouldn’t pause that much during my sentences.”',
    strength: 'Gave relevant details about the morning routine and independently identified a useful speaking goal.',
    priority: 'Reduce hesitation and organise the answer into a smooth sequence.',
    retry_detail: 'Retry was not completed in this session.' },
  { date: '2026-11-22', topic: 'PSLE SBC: Picture 1 – Eco Club Recycling Drive', conv: null, reading: 'Not done',
    cs: 3, org: 2, flu: 2, ind: 2, retry: 'Yes – improved after coaching; retry focused on the beach-cleanup story (Q2), not the unanswered Q3',
    focus: 'Answer the exact question first; structure each response as main point, reason/example, and concluding thought',
    evidence_summary: 'Q1: “First of all, I know how to recycle myself.” / “I don’t have that much rubbish at home that needs to be recycled.” Q2: “Once my family and I went to the beach to pick up trash.” Q2 retry: “I saw a shocking amount of trash, mainly plastic and styrofoam. Some of it was even from other countries.” Q3 was not answered.',
    strength: 'Gave relevant reasons for not joining the drive and a vivid personal example of a family beach clean-up, including observations about plastic and Styrofoam.',
    priority: 'Stay on the question asked. For opinion questions, state a clear view and give two relevant actions or examples; avoid continuing the previous story.',
    retry_detail: 'The coached retry of the beach-cleanup account was shorter and clearer, with a strong opening sentence and supporting details. The requested Q3 retry was not completed.' },
  { date: '2026-11-28', topic: 'PSLE SBC: Picture 2 – At the Hawker Centre', conv: null, reading: 'Not done',
    cs: 3, org: 2, flu: 2, ind: 3,
    retry: 'Yes – partial; the poster suggestion was clearer, but the suggestion to mock people who do not return trays remained inappropriate',
    focus: 'Answer the exact question directly; organise each response as point → reason → example or explanation. Suggest positive ways to encourage good behaviour, not mocking or shaming.',
    evidence_summary: 'Q1: “I see a boy returning his tray ... back to the tray return station.” He observed that the man left his tray and that birds were eating the leftovers. Q2: “I believe it is the customer’s responsibility to return the meals that they had eaten and clean up after themselves so that the next customer could use the space properly to eat their meals.” Q3: “They may be too busy or think it is a hassle to return the trays back to the tray return station.”',
    strength: 'Understood the expected behaviour and explained why returning trays helps the next customer use a clean space.',
    priority: 'Improve fluency by reducing repeated starts, and make suggestions constructive and specific. Avoid repeating the same point.',
    retry_detail: 'After the tip to give one clear reason and one clear solution, Bryan’s retry gave a clearer poster suggestion: “The government should put up posters all around food centres to encouraging people to return their trays.” However, he repeated the suggestion to mock people, so the retry showed only partial improvement.',
    transcript: 'Q1 opening: “This picture shows us a scene of a Singapore food centre.” “I believe this is Kampong Lane food centre. There is a sign in the picture which says so.” After prompting: “I see a boy returning his tray ... back to the tray return station.” About the man: “The tray on the table next to the man in purple seems to be his. Instead of returning it ... he seems to be in a hurry to leave the food centre ... Some birds are chewing on the leftover food on the tray.” Q2: “Yes, I usually return my tray when I eat out.” Follow-up: “I believe it is the customer’s responsibility to return the meals that they had eaten and clean up after themselves so that the next customer could use the space properly to eat their meals.” Q3: “Some people still don’t return their tray ... because they might be too busy or think it is a hassle to return the trays back to the tray return station. ... I think that we could put up posters ... We can also encourage people to mock those who do not follow responsible behaviour.” Retry: “The government should put up posters all around food centres to encouraging people to return their trays. Also the government could encourage people to mock at those who do not follow responsible behavior.”'
  }
  ,
  { date: '2026-12-16', topic: 'Conversation: Helping someone (my brother) + one change to my school (less AI art)', conv: null, reading: 'Not done',
    cs: 3, org: 2, flu: 2, ind: 2,
    retry: 'Yes – partial; added a reflective ending but did not redo the whole answer',
    focus: 'Fluency: pause silently instead of repeating words; answer in one go using point → reason → example → solution.',
    evidence_summary: 'Complete sentences: “If I could change one thing about my school, I would change their use of AI.” Organisation: reasons and solution only came after separate prompts. Fluency: “I think the school I think the school needs needs to show that they actually put put in hard work work into into making…” Independence: needed prompts for feelings, reasons and the solution.',
    strength: 'Honest, thoughtful opinions. On AI art he saw both sides (“the school saves time and resources… but too much of it… can look bad”) and offered a practical solution: hire real artists or let teachers and students volunteer.',
    priority: 'Reduce repeated words and restarts (“put put”, “work work”, “into into”). Think first, then speak each sentence once.',
    retry_detail: 'After the tip to end with a short reflection, Bryan said: “Even though he was annoyed, I was glad he understood the work in the end. I hope he did at least.” The ending was more complete, but he did not repeat the whole answer in one go.',
    transcript: 'Q1 (helping someone): “Once I helped my little brother complete his homework.” “I think it was math homework. I explained the questions to him and taught him the correct answer… I helped him many times like this before, as he struggles to finish his homework sometimes.” Feelings: “After I helped my brother, I didn’t feel any strong emotions, since that was what I normally do. And I think he felt slightly annoyed, maybe because he didn’t really feel happy or ready to listen to my explanation.” Q2 (change school): “I think the school should use less AI posters and AI art, as the school is currently using what I think is an excessive amount.” “The school saves time and resources by using AI art. But too much of it, in my opinion, can look disorganised and bad.” “Using AI prevents that feeling [of hard work] in me.” Solution: “The school could spend more time on hand-making posters. And if they don’t have enough personnel, they could try to hire real artists, or teachers and students that want to volunteer.” (Quotes lightly cleaned of repeated words, except the fluency evidence.)'
  }
];
