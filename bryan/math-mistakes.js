/* Bryan's math mistakes (错题本).
   To add a question, copy one entry and change it:
   id      — unique, e.g. '2026-11-work-rate'
   date    — when it was added
   source  — where it came from
   topic   — short topic name
   q       — the question (blank lines start a new paragraph)
   pic     — optional: key of a drawing in PICS (math-mistakes.html); it goes just before the last paragraph of q
   answer  — the final number (used to check Bryan's typed answer)
   unit    — shown after the answer box, e.g. 'days'
   hint    — a nudge, shown only if Bryan asks for it
   steps   — the worked solution, one line per step
   trap    — the common wrong idea and why it fails
   check   — how to check the answer
   habit   — one exam habit to take away
*/
window.MATH_MISTAKES = [
  {
    id: '2026-12-painted-cubes',
    date: '2026-12-20',
    source: 'Practice paper · Q13(b)',
    topic: 'Volume · painted block cut into cubes',
    q: 'Gerry had a rectangular block of wood 15 cm by 8 cm by 20 cm. He painted all the faces of the block.\n\nGerry cut the block into 1-cm cubes. How many of these cubes have 2 of the faces painted?',
    pic: 'paintedBlock',
    answer: 148,
    unit: 'cubes',
    hint: 'Where on the block does a cube with exactly 2 painted faces sit? How many painted faces does a cube at a corner have?',
    steps: [
      'A cube with exactly 2 painted faces sits along an edge, but NOT at a corner. Corner cubes have 3 painted faces.',
      'Each edge has a corner cube at both ends, so take away 2 from each length.',
      '20 − 2 = 18,  15 − 2 = 13,  8 − 2 = 6',
      'The block has 12 edges: 4 of each length.',
      '(18 + 13 + 6) × 4 = 37 × 4 = 148'
    ],
    trap: '(20 + 15 + 8) × 4 = 172 counts every corner cube 3 times, because 3 edges meet at each corner. Taking away only 16 gives 156, which still has the 8 corner cubes in it once each. Corner cubes have 3 painted faces, so they must go completely: 172 − 8 × 3 = 148.',
    check: 'Count every type of cube. 3 faces: 8. 2 faces: 148. 1 face: 2 × (18 × 13 + 18 × 6 + 13 × 6) = 840. 0 faces: 18 × 13 × 6 = 1404. Total 8 + 148 + 840 + 1404 = 2400 = 15 × 8 × 20 ✓',
    habit: 'Painted cubes: corner = 3 faces, edge = 2 faces, middle of a face = 1 face, inside = 0 faces. Decide where the cubes sit first, then take 2 off each length before you multiply.'
  },
  {
    id: '2026-12-equal-number-packs',
    date: '2026-12-20',
    source: 'Practice paper · Q9',
    topic: 'Equal number · different pack sizes',
    q: 'Miss Siti bought an equal number of notebooks and pencils for her class. The notebooks were sold in packs of 8 for $7 and the pencils were sold in packs of 5 for $4.80. She paid $293.60 in total.\n\nHow many notebooks and pencils did she buy altogether?',
    answer: 320,
    unit: 'items',
    hint: 'Keep buying packs of 8 notebooks and packs of 5 pencils. What is the first number where you have the same number of each?',
    steps: [
      'Equal number, packs of 8 and packs of 5 → the lowest common multiple of 8 and 5 is 40.',
      'Make one group = 40 notebooks + 40 pencils.',
      '40 notebooks = 5 packs → 5 × $7 = $35',
      '40 pencils = 8 packs → 8 × $4.80 = $38.40',
      'One group costs $35 + $38.40 = $73.40',
      'Number of groups = $293.60 ÷ $73.40 = 4',
      'Each group has 40 + 40 = 80 items, so 4 × 80 = 320'
    ],
    trap: 'Using fractions, with u = the number of each item: u/8 × 7 + u/5 × 4.80 = 293.60 is correct, but u/5 × 24/5 is 24/25 u, NOT 24/5 u. Forgetting the second ÷ 5 gives 227/40 u = 293.60, which does not divide exactly. Another slip is stopping at 160, which is only the notebooks (or only the pencils).',
    check: '160 notebooks = 20 packs → 20 × $7 = $140. 160 pencils = 32 packs → 32 × $4.80 = $153.60. $140 + $153.60 = $293.60 ✓',
    habit: '"Equal number" + different pack sizes → find the lowest common multiple and make one group. If a "how many" answer is not a whole number, stop and look back for a slip.'
  },
  {
    id: '2026-11-work-rate-together',
    date: '2026-11-22',
    source: 'Think Academy · Challenge',
    topic: 'Work rate · efficiency drops when working together',
    q: 'Team A needs 10 days to complete a project alone, while Team B needs 15 days to complete the same project. When the two teams work together, their efficiency decreases. Team A can complete only 4/5 of the work it could complete alone, while Team B can complete only 9/10 of the work it could complete alone.\n\nGiven that the project is completed in 8 days, for how many days did the two teams work together if they tried to minimise the number of days they worked together?',
    answer: 5,
    unit: 'days',
    hint: 'On a day when only ONE team works, which team should it be if you want as few "together" days as possible?',
    steps: [
      'Take the whole project as 1.',
      'Alone: A does 1/10 per day, B does 1/15 per day.',
      'Together: A does 1/10 × 4/5 = 4/50, B does 1/15 × 9/10 = 3/50. Together = 7/50 per day.',
      'On the other days only ONE team works. To have the fewest "together" days, let the faster team, A (1/10 per day), work alone.',
      'Let x = days together, so A works alone for (8 − x) days.',
      '7/50 × x + 1/10 × (8 − x) = 1',
      '7x/50 + 4/5 − 5x/50 = 1  →  2x/50 = 1/5  →  x = 5'
    ],
    trap: 'Thinking that on the "not together" days, A and B both still work, each at full speed. If both teams work on the same day, that IS working together, so their efficiency drops. Also, if that reading were right, A + B would do 1/10 + 1/15 = 1/6 per day and finish in 6 days without ever working together. The equation gives x = 12.5, which is more than 8 days, so it cannot be right.',
    check: '5 days together: 5 × 7/50 = 7/10. A alone for 3 days: 3 × 1/10 = 3/10. 7/10 + 3/10 = 1 ✓. (If B worked alone instead, x = 70/11 ≈ 6.4 days, more than 5, so A is the right choice.)',
    habit: '"Minimise" means there is a choice to make. Ask: "What can I choose here, and which choice gives the smallest number?" Then check that the answer makes sense (it must be less than 8 days).'
  },
  {
    id: '2026-11-marbles-xyz',
    date: '2026-11-22',
    source: 'Practice paper · Q19',
    topic: 'Ratio · before and after changes',
    q: 'Three boxes, X, Y and Z, contained a total of 848 marbles at first. 120 marbles were removed from Box X. The number of marbles in Box Y was doubled. 1/5 of the marbles in Box Z were given away. In the end, the ratio of the number of marbles in Box X to that of Box Y to that of Box Z was 1 : 2 : 1.\n\nHow many marbles were there in Box X at first?',
    answer: 344,
    unit: 'marbles',
    hint: 'Let the END amount in Box X be 1 unit. Then work backwards: how many units were in X, Y and Z at first?',
    steps: [
      'In the end: X = 1 u, Y = 2 u, Z = 1 u.',
      'X at first: 120 were removed, so X = 1 u + 120.',
      'Y at first: it was doubled to 2 u, so Y = 1 u.',
      'Z at first: 4/5 of Z was left = 1 u, so Z = 5/4 u.',
      'Total at first: (1 u + 120) + 1 u + 5/4 u = 848',
      '13/4 u = 728  →  1 u = 224',
      'X at first = 224 + 120 = 344'
    ],
    trap: 'Easy slips: (1) forgetting to add back the 120 at the end and answering 224; (2) treating Y "at first" as 2 u, when 2 u is Y AFTER doubling. Write a clear "at first" line and an "in the end" line for every box before you add anything up.',
    check: 'At first X = 344, Y = 224, Z = 280. Total 344 + 224 + 280 = 848 ✓. After: X = 224, Y = 448, Z = 224 (280 − 56). 224 : 448 : 224 = 1 : 2 : 1 ✓.',
    habit: 'Before / after questions: let the END ratio be units, then undo each change to get the "at first" amounts. Always add back what was removed before writing the answer.'
  },
  {
    id: '2026-11-two-squares-a',
    date: '2026-11-22',
    source: 'Practice paper · Q18(a)',
    topic: 'Geometry · two identical squares (a)',
    q: 'The figure is made up of two identical squares, ABCD and CEFG, a trapezium DEKJ and a triangle DEJ. The line DE is parallel to the line JK. ∠CDE = 54° and ∠EJK = 33°.\n\n(a) Find ∠BCG.',
    pic: 'twoSquares',
    answer: 108,
    unit: '°',
    hint: '"Identical squares" means CD = CE. What kind of triangle is CDE?',
    steps: [
      'The squares are identical, so CD = CE. Triangle CDE is isosceles.',
      '∠CED = ∠CDE = 54°.',
      '∠DCE = 180° − 54° − 54° = 72°.',
      'Angles at a point C add up to 360°: ∠BCD = 90°, ∠ECG = 90°.',
      '∠BCG = 360° − 90° − 90° − 72° = 108°'
    ],
    trap: 'Missing that "identical squares" is a clue: it tells you CD = CE, which makes triangle CDE isosceles. Without that, you cannot find ∠DCE.',
    check: '90° + 72° + 90° + 108° = 360° ✓',
    habit: 'Circle words like "identical", "equal" or "isosceles" in the question. They usually mean two sides are equal, so two angles are equal too.'
  },
  {
    id: '2026-11-two-squares-b',
    date: '2026-11-22',
    source: 'Practice paper · Q18(b)',
    topic: 'Geometry · two identical squares (b)',
    q: 'The figure is made up of two identical squares, ABCD and CEFG, a trapezium DEKJ and a triangle DEJ. The line DE is parallel to the line JK. ∠CDE = 54° and ∠EJK = 33°.\n\n(b) Find ∠DHJ.',
    pic: 'twoSquares',
    answer: 87,
    unit: '°',
    hint: 'DE is parallel to JK. Which angle at E is equal to ∠EJK = 33°?',
    steps: [
      'DE ∥ JK, so ∠DEJ = ∠EJK = 33° (alternate angles).',
      'In triangle DHE: ∠HDE = ∠CDE = 54° and ∠HED = 33°.',
      '∠DHE = 180° − 54° − 33° = 93°.',
      'J, H and E lie on a straight line, so ∠DHJ = 180° − 93° = 87°'
    ],
    trap: 'Stopping at ∠DHE = 93° and writing that as the answer. The question asks for ∠DHJ, which is the angle NEXT to it on the straight line JE.',
    check: '∠DHJ + ∠DHE = 87° + 93° = 180° (angles on a straight line) ✓',
    habit: 'See parallel lines (the arrows) → look for alternate angles (the "Z" shape). Before writing, read the angle name again: which three letters?'
  },
  {
    id: '2026-12-rubber-bands-b',
    date: '2026-12-20',
    source: 'Practice paper · Q16(b)',
    topic: 'Excess · rubber bands in bags (b)',
    q: 'Rina has a total of 1284 red and yellow rubber bands. She has 828 fewer red rubber bands than yellow rubber bands. She packs all the red rubber bands equally into red paper bags and packs all the yellow rubber bands into yellow paper bags. There are four times as many yellow paper bags as red paper bags. Each yellow paper bag contains 6 more rubber bands than each red paper bag.\n\n(b) How many bags of red rubber bands does Rina have?',
    answer: 6,
    unit: 'bags',
    hint: 'Pretend every yellow bag holds the SAME number as a red bag. How many yellow rubber bands would there be then? Compare that with the real number.',
    steps: [
      'Yellow = (1284 + 828) ÷ 2 = 1056. Red = 1284 − 1056 = 228.',
      'Pretend each yellow bag holds the same number as a red bag. There are 4 times as many yellow bags, so yellow would be 228 × 4 = 912.',
      'The real number is 1056, so the extra is 1056 − 912 = 144.',
      'The extra comes from the 6 more in every yellow bag. Each red bag is matched with 4 yellow bags, so each red bag brings 4 × 6 = 24 extra.',
      'Number of red bags = 144 ÷ 24 = 6'
    ],
    trap: 'Writing 228. That is the number of red rubber BANDS, but the question asks for the number of BAGS. The other trap is guessing the number of bags (1, 2, 3, ...) and testing each one. The "pretend they are the same" step gets there directly.',
    check: '6 red bags: 228 ÷ 6 = 38 in each. 24 yellow bags: 1056 ÷ 24 = 44 in each. 44 − 38 = 6 more ✓',
    habit: 'See "each ... has 6 more than each ..."? Pretend they are equal first, find the total extra, then ask where the extra came from. Circle what the question wants: bands or bags?'
  },
  {
    id: '2026-12-rubber-bands-c',
    date: '2026-12-20',
    source: 'Practice paper · Q16(c)',
    topic: 'Excess · rubber bands in bags (c)',
    q: 'Rina has a total of 1284 red and yellow rubber bands. She has 828 fewer red rubber bands than yellow rubber bands. She packs all the red rubber bands equally into red paper bags and packs all the yellow rubber bands into yellow paper bags. There are four times as many yellow paper bags as red paper bags. Each yellow paper bag contains 6 more rubber bands than each red paper bag.\n\n(c) How many rubber bands are there in each yellow bag?',
    answer: 44,
    unit: 'rubber bands',
    hint: 'Use your answer to (b). How many yellow bags are there?',
    steps: [
      'From (b), there are 6 red bags.',
      'Yellow bags = 4 × 6 = 24.',
      'Yellow rubber bands = 1056.',
      'In each yellow bag: 1056 ÷ 24 = 44'
    ],
    trap: 'Mixing up the two 6s. In 4 × 6 = 24 yellow bags, the 6 is the number of RED BAGS from (b). It is not the "6 more rubber bands" in the question. They just happen to be the same number.',
    check: 'Each red bag: 228 ÷ 6 = 38. 38 + 6 = 44 ✓',
    habit: 'Write a label next to every number: 6 bags, 6 more bands, 24 yellow bags. Then two numbers that look the same cannot confuse you.'
  }
];
