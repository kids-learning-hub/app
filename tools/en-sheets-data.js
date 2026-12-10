/* Kids Learning Hub — parent guides for the English-only printable pages
   (hand-written HTML in worksheets/*.html). Injected by tools/build-en-sheets.js.
   Shape: { ages, lede, how[], learn[], mistakes[[mistake, fix]], offline, faq[[q, a]] } */
'use strict';

module.exports = {

'column-addition': {
  ages: '7–10',
  lede: 'Column addition and subtraction is where place value stops being an idea and becomes a tool. Stacking numbers so ones sit under ones and tens under tens lets children add or subtract numbers of any size, as long as they understand carrying and borrowing. Four levels move from two-digit to three-digit sums, for addition and for subtraction, with a new sheet on every click.',
  how: ['Start with two-digit addition until carrying feels routine, then move to subtraction, which most children find harder.', 'Ask your child to say what they are doing: “7 and 5 is 12 — write 2, carry 1 ten.” Talking aloud catches mistakes early.', 'Before working out an answer, estimate it by rounding: 48 + 37 is close to 50 + 40 = 90.', 'Check a subtraction by adding the answer back to the smaller number.'],
  learn: ['Lining up digits by place value.', 'Carrying a ten into the next column.', 'Borrowing (exchanging) a ten when the top digit is smaller.'],
  mistakes: [['Subtracting the smaller digit from the bigger one in each column, whatever its position (52 − 38 = 26).', 'Ask “Can I take 8 from 2?” If not, exchange one ten for ten ones first.'], ['Writing 12 in the ones column.', 'Only one digit fits per column: write the 2 and carry the ten to the tens column.']],
  offline: 'Use real money to show exchanging: a 10 coin can be swapped for ten 1 coins when you need to pay 8 and only have 2 ones. Adding up two receipts or the prices on a shopping list gives column sums a real purpose.',
  faq: [['Which comes first, carrying or borrowing?', 'Carrying in addition usually comes first. Borrowing is the same idea backwards, so it makes more sense once carrying is secure.'], ['From what age?', 'Two-digit column sums usually come around age 7–8, three-digit around 8–9, once mental addition to 20 is fluent.'], ['Is every sheet different?', 'Yes. Each click makes new numbers, so you can print as many sheets as you need.']],
},

flags: {
  ages: '7–12',
  lede: 'Flags are a friendly way into geography: every flag is a picture that leads to a country, a capital and a place on the map. Each sheet shows nine flags from around the world. Children write the country and its capital under each one, or switch to the answers view and use the page as a study sheet or a colouring page.',
  how: ['Start in study mode with the answers shown, read the countries together and find them on a map or globe.', 'A few days later, print the same kind of sheet in quiz mode and see how many your child remembers.', 'Talk about the colours and symbols: many flags tell a story about the country’s history or nature.', 'Print a fresh set of flags each time — the flags change on every sheet.'],
  learn: ['Recognising countries from their flags.', 'Matching countries with their capital cities.', 'Locating countries on a world map.'],
  mistakes: [['Confusing flags with the same colours (such as Italy and Ireland, or Indonesia and Monaco).', 'Look for the difference together — order of colours, a symbol, the shape — and say it aloud.'], ['Mixing up the biggest city and the capital.', 'Point out famous cases: Sydney is not the capital of Australia, Canberra is; Casablanca is bigger than Rabat, but Rabat is the capital of Morocco.']],
  offline: 'Watch a big sports event together and find each team’s flag and country on a map. Making a small flag of a country you would like to visit, with three facts on the back, is a great project.',
  faq: [['How many flags are on a sheet?', 'Nine flags, chosen at random from the full list, so every new sheet is different.'], ['Can my child colour the flags?', 'Yes. The page also works as a colouring sheet — print it and let your child colour the flags while learning their names.'], ['Is there a game version?', 'Yes. The free Flags game on this site asks children to pick the right country for each flag, with instant feedback.']],
},

'dot-to-dot': {
  ages: '4–7',
  lede: 'Connect-the-dots puzzles turn counting into a picture. Children follow the numbers in order, drawing a line from each dot to the next, and a star, house, boat, fish, heart or tree appears. It is counting practice, number recognition and pencil control in one page — and the finished picture is ready to colour.',
  how: ['Ask your child to say each number aloud as the pencil reaches it.', 'Encourage slow, straight lines from dot to dot rather than fast scribbles.', 'If a number is unfamiliar, count up from the last one to find it.', 'Let your child guess the picture halfway through, then finish to check.'],
  learn: ['Counting forwards in order.', 'Recognising written numbers.', 'Drawing controlled straight lines.'],
  mistakes: [['Skipping a number and joining the wrong dot.', 'Point to the last dot and ask “What comes after 7?” before drawing the next line.'], ['Lines that wander far from the dots.', 'Put one finger on the next dot as a target and draw towards it.']],
  offline: 'Draw your own dot-to-dot with your child: mark dots around a simple shape, number them, and let a sibling or parent solve it. Counting stairs, steps on a walk or buttons on a coat keeps the number order fresh.',
  faq: [['Which pictures are there?', 'Six pictures: a star, a house, a boat, a fish, a heart and a tree.'], ['How high do the numbers go?', 'The pictures use small numbers suited to children who are learning to count, so they can finish one in a few minutes.'], ['What should come next?', 'Missing-number sheets and number lines practise the same counting order in a new way.']],
},

continents: {
  ages: '6–11',
  lede: 'Seven continents and five oceans are the first big map facts children learn. This world map sheet asks them to write each name in its box, or to colour each continent and ocean in. It is a simple page, but it builds the mental map that every later geography lesson relies on.',
  how: ['Start with the colouring mode and say each name aloud while colouring.', 'Use a globe or an atlas next to the sheet to compare shapes and sizes.', 'Switch to the labelling mode once your child knows most of the names.', 'Make up a small rhyme or song with the seven continents to remember them.'],
  learn: ['Naming the 7 continents and 5 oceans.', 'Locating them on a world map.', 'Comparing sizes and positions (north, south, east, west).'],
  mistakes: [['Confusing Australia (Oceania) and Antarctica, both in the south.', 'Antarctica is the white land at the very bottom; Oceania is near Asia, with Australia as the biggest country.'], ['Calling Europe and Asia one continent, or mixing up their border.', 'Explain that they share one big piece of land, but are counted as two continents.']],
  offline: 'Hang a world map near the dining table and point to the country on the news, the place a food comes from or where family members live. Children remember places that are linked to real stories.',
  faq: [['Which oceans are included?', 'The Pacific, Atlantic, Indian, Southern and Arctic oceans.'], ['Is there a game too?', 'Yes. The free Capitals game and the GeoKids app let children explore countries and continents by playing.'], ['From what age?', 'Children can start naming continents around 5 or 6; writing all twelve names is a good challenge for 7 to 9.']],
},

'word-problems': {
  ages: '6–9',
  lede: 'Word problems are where children discover what maths is for. Each sheet tells short stories with numbers — sharing apples, buying toys, counting animals — and asks children to decide whether to add or subtract before calculating. Three levels keep the numbers within 10, 20 or 50 so the reading, not the arithmetic, is the main challenge.',
  how: ['Read each problem aloud together, even if your child can read alone.', 'Ask your child to retell the story in their own words before calculating.', 'Draw a quick picture or use objects for the first few problems.', 'Check that the answer makes sense in the story: can a child have −3 sweets?'],
  learn: ['Understanding a short maths story.', 'Choosing between addition and subtraction.', 'Writing a number sentence and an answer.'],
  mistakes: [['Picking the operation from one key word (“more” always means add).', 'Ask what happens in the story: is something being added, taken away or compared?'], ['Writing just a number with no meaning.', 'Encourage a short answer sentence: “Sara has 12 apples.”']],
  offline: 'Turn daily life into word problems: “We have 8 eggs and use 3 for the cake. How many are left?” Ask your child to invent a problem for you — making up problems shows real understanding.',
  faq: [['Which level should we start with?', '0–10 for children who are still learning to read, 0–20 for most 6–7 year olds, and 0–50 when sums are easy and the reading is the goal.'], ['Is every sheet different?', 'Yes, each click makes new stories and new numbers.'], ['My child can calculate but not solve problems. Why?', 'Problems add reading and decision making. Drawing the story and talking through it usually unlocks them.']],
},

'tables-poster': {
  ages: '7–11',
  lede: 'A times-tables poster on the wall is a reference children look at dozens of times a day without being asked. This colourful A4 page shows the full 1 to 10 multiplication grid. The gold diagonal highlights the square numbers — 1, 4, 9, 16 and so on — and the layout makes the patterns of each table easy to see.',
  how: ['Hang it at eye level where your child does homework, or near the breakfast table.', 'Use it to look up a fact, then say it aloud without looking.', 'Cover one row with a strip of paper and recall the hidden numbers.', 'Take it down once the facts are known and see if your child misses it.'],
  learn: ['Finding a product where a row and a column meet.', 'Seeing patterns in the tables (the 5s end in 0 or 5, the 10s end in 0).', 'Noticing that 3 × 7 and 7 × 3 sit in mirror positions.'],
  mistakes: [['Reading along the wrong row.', 'Slide two fingers — one along the row, one down the column — until they meet.'], ['Depending on the poster forever.', 'Use it as a check, not a crutch: answer first, then look.']],
  offline: 'Look for patterns together with coloured pencils on a black-and-white copy: colour all the even numbers, or every number in the 3 times table. Patterns make the tables easier to remember.',
  faq: [['Why are the square numbers gold?', 'They are the results of a number times itself (2 × 2, 3 × 3…). They form the diagonal of the grid and are good anchors for remembering nearby facts.'], ['Can I print it in black and white?', 'Yes, it remains readable; the gold squares will show as grey.'], ['Is there a practice version?', 'Yes. The blank multiplication chart worksheet lets children fill in the grid themselves.']],
},

coloring: {
  ages: '3–7',
  lede: 'Colouring is one of the best warm-ups for writing. Holding a crayon, staying inside a line and filling a space build the same hand control needed to form letters. These pages show eight simple pictures — a sun, a house, a fish, a butterfly, a flower, a car, a rocket and a cat — with big, bold outlines that fill a whole A4 page.',
  how: ['Offer thick crayons for young children and coloured pencils for older ones.', 'Talk about the picture: name the colours, count the parts, tell a small story.', 'Praise effort and choices rather than neatness.', 'Write your child’s name and the date on the page and keep a little collection.'],
  learn: ['Hand and finger control.', 'Naming colours and shapes.', 'Concentrating on one task for several minutes.'],
  mistakes: [['Pressing too hard and tearing the paper.', 'Show light strokes first, then a second layer for stronger colour.'], ['Scribbling across the whole page.', 'Start with one part at a time: “Let’s colour only the sun first.”']],
  offline: 'Colour outside too: draw with chalk on the pavement, paint with water on a wall, or trace leaves. Pages can be turned into cards for family members, which makes the effort feel special.',
  faq: [['Which pictures are available?', 'A sun, a house, a fish, a butterfly, a flower, a car, a rocket and a cat.'], ['Do I need a colour printer?', 'No. The outlines are black, so any printer works.'], ['Is there more to colour?', 'Yes — giant letters and numbers, colour by number, mandalas and holiday colouring pages are also on this site.']],
},

shapes: {
  ages: '3–6',
  lede: 'Recognising and drawing shapes is the start of geometry, and tracing them builds the hand movements needed for writing. This sheet shows six basic shapes — circle, square, triangle, rectangle, star and heart — each with a coloured model, dashed outlines to trace and space to colour.',
  how: ['Name each shape aloud and count its sides and corners together.', 'Trace slowly with a finger first, then with a pencil.', 'Find the same shape in the room before moving to the next one.', 'Let your child draw the shape freehand in the empty space after tracing.'],
  learn: ['Naming six basic shapes.', 'Counting sides and corners.', 'Tracing straight and curved lines.'],
  mistakes: [['Calling every four-sided shape a square.', 'Compare a square and a rectangle side by side: a square has four equal sides.'], ['Lifting the pencil many times while tracing.', 'Start at a corner and try to go around in one smooth movement.']],
  offline: 'Go on a shape hunt at home or outside: round plates, square tiles, triangle road signs, rectangle doors. Building shapes with sticks, straws or play dough makes sides and corners easy to feel.',
  faq: [['Which shapes are on the sheet?', 'Circle, square, triangle, rectangle, star and heart.'], ['From what age?', 'Children can start naming shapes around 3; tracing them is great practice from 3 to 5.'], ['Is there an online game?', 'Yes. The Shape Detective game on this site asks children to find shapes by their name and properties.']],
},

certificates: {
  ages: '4–12',
  lede: 'A printed certificate tells a child that their effort has been noticed. Pick a design — times tables, maths, counting, words, geography, reading, logic, coding, science or a general star — type the child’s name, and print it in A4 landscape. It is a simple, free way to celebrate progress at home or in class.',
  how: ['Give certificates for effort and progress, not only for perfect results.', 'Present them in a small moment: read the name aloud and say what the child did well.', 'Write a specific reason on the back (“You learned the 7 times table!”).', 'Keep certificates in a folder so your child can see their progress over the year.'],
  learn: ['Recognising effort and progress.', 'Setting and reaching small goals.', 'Feeling proud of learning.'],
  mistakes: [['Giving certificates so often that they lose their value.', 'Link each one to a clear goal reached.'], ['Comparing siblings’ certificates.', 'Celebrate each child’s own progress, not who has more.']],
  offline: 'Agree on a goal together — learn a times table, read five books, finish a set of worksheets — and print the certificate when it is reached. Displaying it on the fridge for a week makes the moment last.',
  faq: [['Is the child’s name sent anywhere?', 'No. The name is typed and printed from your browser.'], ['Can teachers use them?', 'Yes, they are free for classroom use — type each name in turn and print.'], ['Can children earn one in the games?', 'Yes. Scoring 9/10 or more in the free browser games unlocks a printable certificate.']],
},

'color-by-number': {
  ages: '4–7',
  lede: 'Colour by number joins two things young children love: colouring and finding a surprise. Each part of the picture has a number, and the key at the top shows which colour goes with each number. As the numbers are matched, a fish, a flower or a butterfly appears.',
  how: ['Read the key together before starting.', 'Colour all the parts with the same number before moving to the next one.', 'Say the number and the colour aloud: “3 is blue.”', 'Let your child check the key each time rather than guessing.'],
  learn: ['Recognising written numbers.', 'Matching numbers to colours with a key.', 'Careful colouring inside small areas.'],
  mistakes: [['Colouring by guessing what looks nice.', 'Point back to the key: the number decides the colour.'], ['Missing small parts.', 'At the end, look for any white part with a number left in it.']],
  offline: 'Make a colour key at home: 1 = red, 2 = blue, 3 = yellow, then sort toys or beads by number. Older children can design their own colour-by-number on squared paper.',
  faq: [['Which pictures are there?', 'A fish, a flower and a butterfly.'], ['Do I need a colour printer?', 'No. The key names each colour, so a black-and-white print works.'], ['What comes next?', 'The mystery picture sheets use sums instead of plain numbers, for children ready to calculate.']],
},

'coloring-letters': {
  ages: '3–6',
  lede: 'A giant letter or number filling a whole A4 page is a wonderful way to meet it for the first time. Children colour the big outline, trace around it with a finger and decorate it with pictures of things that start with that letter. Choose any letter A–Z, any number 0–9 or any of the 28 Arabic letters, and print.',
  how: ['Say the letter’s sound and name while colouring.', 'Draw or stick small pictures of things that start with that sound around it.', 'Trace the outline with a finger in the direction the letter is written.', 'Collect the pages into a home-made alphabet book.'],
  learn: ['Recognising letter and number shapes.', 'Linking a letter with its sound.', 'Hand control by colouring a large shape.'],
  mistakes: [['Mixing up letters that look alike (b/d, p/q).', 'Colour them on different days and talk about the direction of the round part.'], ['Learning only the letter name, not the sound.', 'Say both: “This is B, it says /b/, like ball.”']],
  offline: 'Make letters with your body, with play dough or with sticks on the ground. Look for the letter of the day on shop signs, food boxes and number plates.',
  faq: [['Which characters can I print?', 'Every letter from A to Z, every number from 0 to 9 and all 28 Arabic letters.'], ['From what age?', 'From about 3, as soon as a child enjoys colouring.'], ['What comes next?', 'Letter tracing sheets show the stroke order once a child recognises the shapes.']],
},

'compare-numbers': {
  ages: '5–8',
  lede: 'Comparing numbers asks one simple question — which is bigger? — and gives children the symbols to write the answer. Each sheet has pairs of numbers to compare with <, > or =. Three levels go from 0–10 to 0–20 and 0–100, so the same skill grows with place value.',
  how: ['Use objects or a number line for the first sheet: the number further along is bigger.', 'For two-digit numbers, compare the tens first, then the ones.', 'Read each answer aloud: “34 is greater than 29.”', 'Mix in pairs that are equal so children look carefully.'],
  learn: ['Deciding which of two numbers is greater.', 'Using the symbols <, > and =.', 'Comparing tens before ones.'],
  mistakes: [['Pointing the symbol the wrong way.', 'The open side faces the bigger number — like a mouth eating the bigger amount.'], ['Thinking 29 is bigger than 34 because 9 is bigger than 4.', 'Compare the tens first: 3 tens is more than 2 tens.']],
  offline: 'Play a card game: each player turns over a card and the bigger number wins both cards. With two cards each, make two-digit numbers and compare. Comparing prices in a shop is real-life practice.',
  faq: [['Which level should we start with?', '0–10 for beginners, 0–20 when counting to 20 is secure, and 0–100 once tens and ones are understood.'], ['Is every sheet different?', 'Yes, new numbers appear every time you click.'], ['Is there a game version?', 'Yes. The Compare Numbers game on this site practises the same skill with instant feedback.']],
},

'line-tracing': {
  ages: '3–5',
  lede: 'Before letters come lines. Straight lines, zigzags, waves, loops, bumps and spirals are the building blocks of every letter and number. Tracing them from left to right builds the pencil control, rhythm and direction children need when they start to write.',
  how: ['Show the correct pencil grip and a relaxed hand before starting.', 'Trace each line with a finger first, then with a pencil.', 'Always go from the start to the finish mark, left to right.', 'Stop while it is still fun — a few lines a day is enough.'],
  learn: ['Pencil grip and control.', 'Moving from left to right.', 'Straight, angled and curved strokes.'],
  mistakes: [['Holding the pencil in a tight fist.', 'Use short, thick crayons; they encourage a finger grip naturally.'], ['Going too fast and leaving the line.', 'Slow down and say the movement aloud: “up, down, up, down.”']],
  offline: 'Draw lines in sand, flour or shaving foam, or with chalk on the ground. Threading beads, using pegs and tearing paper also strengthen the small muscles of the hand.',
  faq: [['What kinds of lines are on the sheet?', 'Straight lines, zigzags, wavy lines, loops, bumps and spirals.'], ['From what age?', 'Around 3 to 5, before or alongside the first letters.'], ['What comes next?', 'Shape tracing and then letter tracing use the same strokes inside real shapes and letters.']],
},

maze: {
  ages: '4–10',
  lede: 'Mazes look like a simple game, but they train planning, patience and visual attention: children have to look ahead, notice dead ends and change their route. Help the mouse find the cheese at three levels — easy, medium and hard — with a brand-new maze on every click.',
  how: ['Trace the route with a finger first, then with a pencil.', 'Teach a trick: if you hit a dead end, go back to the last turning and try another way.', 'Start easy and only move up when a maze is solved without help.', 'Older children can time themselves and try to beat their record.'],
  learn: ['Planning a route ahead.', 'Visual attention and concentration.', 'Pencil control in narrow paths.'],
  mistakes: [['Crossing walls to reach the cheese.', 'Agree on the rule first: the line must stay inside the paths.'], ['Giving up after a dead end.', 'Show that dead ends are part of the game and erasing is allowed.']],
  offline: 'Build a maze with cushions or chairs at home, or draw one with chalk outside. Older children can draw their own maze on squared paper for a friend.',
  faq: [['Which levels are there?', 'Easy, medium and hard, from a few paths to a large maze.'], ['Is every maze different?', 'Yes, a new maze is generated every time you click.'], ['Is there a game version?', 'Yes. The free Maze game on this site, and CodoKids’ robot mazes, offer more mazes on screen.']],
},

'missing-number': {
  ages: '5–8',
  lede: 'Missing-number sequences show whether a child really knows the order of numbers, not just how to recite it. Each row has gaps to fill while counting by 1, 2, 5 or 10. The four levels prepare skip counting and the times tables, with a new sheet on every click.',
  how: ['Read the row aloud, saying “hmm” for each gap, then fill it in.', 'Find the step first: what is added each time?', 'Check by reading the whole row again with the missing numbers.', 'Move to the next level once a sheet is easy.'],
  learn: ['Counting forwards by 1, 2, 5 and 10.', 'Finding the rule of a sequence.', 'Preparing skip counting and times tables.'],
  mistakes: [['Using the wrong step after a gap.', 'Look at two numbers that are next to each other to find the step before filling any gap.'], ['Mistakes when crossing a ten (48, 49, 410).', 'Remember that after 49 comes 50: the tens digit goes up.']],
  offline: 'Count on stairs, while clapping or when setting the table (“2, 4, 6 forks”). Covering numbers on a hundred chart with coins and guessing them is a great game too.',
  faq: [['Which steps are there?', 'Counting by 1, 2, 5 and 10.'], ['Is every sheet different?', 'Yes, each click gives new starting points and new gaps.'], ['What comes next?', 'Skip counting and pattern worksheets go further with steps going up and down.']],
},

money: {
  ages: '6–9',
  lede: 'Counting money is maths children can see and use every day. Each sheet shows sets of coins and notes to add up and write as a total. Choose your currency — Moroccan dirham, euro or US dollar — so the coins look like the ones your child sees at home.',
  how: ['Start by sorting real coins by value before using the sheet.', 'Count the biggest coins first, then add the smaller ones.', 'Write the total with the currency symbol.', 'Check with real coins if an answer seems strange.'],
  learn: ['Recognising coins and notes and their values.', 'Adding mixed values.', 'Writing amounts with a currency symbol.'],
  mistakes: [['Counting the number of coins instead of their value.', 'Ask “How much is this coin worth?” before counting.'], ['Starting with the small coins and losing track.', 'Sort first: biggest value to smallest, then count on.']],
  offline: 'Play shop at home with real or toy money and price labels. Let your child pay for something small at the market and check the change with you.',
  faq: [['Which currencies are available?', 'Moroccan dirham, euro and US dollar.'], ['From what age?', 'From about 6, once children can add within 20.'], ['Is every sheet different?', 'Yes, each click makes new amounts to count.']],
},

seasonal: {
  ages: '3–8',
  lede: 'Holiday colouring pages bring family celebrations into learning time. Choose an occasion — Ramadan, Eid, back to school, spring or winter — and print a big, bold picture that fills an A4 page. They are perfect for decorating the house, making cards or a calm moment during busy festive days.',
  how: ['Talk about the occasion while colouring: what do we do, eat or wear?', 'Turn the finished page into a card for a grandparent or friend.', 'Add words: write “Eid Mubarak” or a short wish on the page.', 'Use the pictures to decorate the classroom or the house.'],
  learn: ['Hand control and careful colouring.', 'Talking about family and cultural celebrations.', 'Writing short greetings.'],
  mistakes: [['Rushing to finish before the celebration.', 'Print early and colour a little each day.'], ['Only one colour used all over.', 'Suggest a colour for each part or look at real decorations for ideas.']],
  offline: 'Make decorations together: lanterns for Ramadan, paper flowers for spring, snowflakes for winter. Counting the days to the celebration on a calendar adds a little maths.',
  faq: [['Which occasions are available?', 'Ramadan, Eid, back to school, spring and winter.'], ['Do I need a colour printer?', 'No. The pages are black outlines for colouring.'], ['Are there themed maths sheets too?', 'Yes. Winter, Halloween and harvest maths sheets use seasonal pictures for counting and sums.']],
},

sudoku: {
  ages: '5–10',
  lede: 'Sudoku is pure logic: no arithmetic, just the rule that each row, column and box contains every number exactly once. Small 4×4 grids are perfect for young children, and 6×6 grids give older ones a real challenge. A new puzzle appears on every click.',
  how: ['Start with 4×4 and explain the rule with one row only.', 'Look for the row, column or box with the most numbers already filled.', 'Use a pencil and an eraser so changing your mind is easy.', 'Say the reasoning aloud: “This row already has 1, 2 and 4, so this is 3.”'],
  learn: ['Logical deduction.', 'Checking rows, columns and boxes systematically.', 'Patience and concentration.'],
  mistakes: [['Guessing instead of reasoning.', 'Ask “Why must it be that number?” before writing it.'], ['Forgetting to check the box as well as the row and column.', 'Check all three before writing each number.']],
  offline: 'Make a 4×4 sudoku with coloured objects instead of numbers — four colours of buttons or blocks. Children can also create a puzzle for a parent by removing numbers from a finished grid.',
  faq: [['Which sizes are available?', '4×4 for beginners and 6×6 for more confident solvers.'], ['From what age?', 'Children can start 4×4 grids from about 5; 6×6 suits most 7–10 year olds.'], ['Does sudoku help with maths?', 'It does not use arithmetic, but it trains the logical, step-by-step thinking used in problem solving.']],
},

};
