export interface CaptchaQuestion {
	id: string;
	type: 'sequence' | 'logic' | 'spatial' | 'math' | 'analogy' | 'pattern';
	difficulty: number; // 1-5, higher = harder (IQ 120+ territory)
	question: string;
	options: string[];
	correctIndex: number;
	explanation: string;
	timeLimit: number; // seconds
}

// All questions require ~120+ IQ to solve
// Covers Raven's-style matrices, number sequences, logic, and abstract reasoning
export const questionBank: CaptchaQuestion[] = [
	// === NUMBER SEQUENCES ===
	{
		id: 'seq-001',
		type: 'sequence',
		difficulty: 3,
		question: 'What comes next? 2, 6, 14, 30, 62, ?',
		options: ['126', '124', '128', '130'],
		correctIndex: 0,
		explanation: 'Pattern: each term = previous × 2 + 2. 62×2+2 = 126',
		timeLimit: 30
	},
	{
		id: 'seq-002',
		type: 'sequence',
		difficulty: 4,
		question: 'Find the next number: 1, 1, 2, 3, 5, 8, 13, 21, ?',
		options: ['34', '29', '31', '36'],
		correctIndex: 0,
		explanation: 'Fibonacci sequence: sum of two previous terms. 13+21 = 34',
		timeLimit: 20
	},
	{
		id: 'seq-003',
		type: 'sequence',
		difficulty: 4,
		question: 'Complete: 3, 7, 15, 31, 63, ?',
		options: ['127', '125', '129', '126'],
		correctIndex: 0,
		explanation: 'Pattern: 2ⁿ - 1. Next is 2⁷ - 1 = 127',
		timeLimit: 25
	},
	{
		id: 'seq-004',
		type: 'sequence',
		difficulty: 5,
		question: 'What replaces the question mark? 0, 1, 8, 27, 64, 125, ?',
		options: ['216', '196', '225', '256'],
		correctIndex: 0,
		explanation: 'Perfect cubes: 0³, 1³, 2³, 3³, 4³, 5³, 6³ = 216',
		timeLimit: 25
	},
	{
		id: 'seq-005',
		type: 'sequence',
		difficulty: 5,
		question: 'Find the missing number: 2, 3, 5, 7, 11, 13, 17, 19, ?',
		options: ['23', '21', '25', '22'],
		correctIndex: 0,
		explanation: 'Prime numbers. Next prime after 19 is 23',
		timeLimit: 20
	},
	{
		id: 'seq-006',
		type: 'sequence',
		difficulty: 4,
		question: 'What comes next? 1, 4, 9, 16, 25, 36, ?',
		options: ['49', '48', '50', '45'],
		correctIndex: 0,
		explanation: 'Perfect squares: 1², 2², 3², 4², 5², 6², 7² = 49',
		timeLimit: 15
	},
	{
		id: 'seq-007',
		type: 'sequence',
		difficulty: 5,
		question: 'Continue the pattern: 2, 12, 36, 80, 150, ?',
		options: ['252', '240', '216', '288'],
		correctIndex: 0,
		explanation: 'n³ + n²: 1+1=2, 8+4=12, 27+9=36, 64+16=80, 125+25=150, 216+36=252',
		timeLimit: 35
	},
	{
		id: 'seq-008',
		type: 'sequence',
		difficulty: 5,
		question: 'What is the next term? 1, 2, 6, 24, 120, 720, ?',
		options: ['5040', '4320', '3600', '5760'],
		correctIndex: 0,
		explanation: 'Factorials: 1!, 2!, 3!, 4!, 5!, 6!, 7! = 5040',
		timeLimit: 25
	},

	// === LOGIC PUZZLES ===
	{
		id: 'log-001',
		type: 'logic',
		difficulty: 3,
		question:
			'All Bloops are Razzies. All Razzies are Lazzies. All Bloops are definitely...?',
		options: ['Lazzies', 'Razzies', 'Neither', 'Both Razzies and Lazzies'],
		correctIndex: 0,
		explanation: 'Syllogism: If A⊂B and B⊂C, then A⊂C. All Bloops are Lazzies.',
		timeLimit: 30
	},
	{
		id: 'log-002',
		type: 'logic',
		difficulty: 4,
		question:
			'Five houses in a row. The green house is left of the white house. The green house owner drinks coffee. The person in the middle house drinks milk. Who drinks milk?',
		options: [
			'The person in the middle house',
			'The green house owner',
			'The white house owner',
			'Cannot determine'
		],
		correctIndex: 0,
		explanation: 'Directly stated: the person in the middle house drinks milk.',
		timeLimit: 45
	},
	{
		id: 'log-003',
		type: 'logic',
		difficulty: 5,
		question:
			'A says "B is a liar." B says "C is a liar." C says "A and B are both liars." Who is telling the truth? (Each is either always truthful or always lies)',
		options: [
			'Only B',
			'Only A',
			'Only C',
			'A and B'
		],
		correctIndex: 0,
		explanation:
			'If A truth → B liar → C truth → A and B both liars (contradiction). If A liar → B truth → C liar → A and B both liars (contradiction since B is truth). Actually: A liar, B truth, C liar → B says C is liar (true), C says A and B both liars (false, B is truth). Consistent.',
		timeLimit: 45
	},
	{
		id: 'log-004',
		type: 'logic',
		difficulty: 4,
		question:
			'If it takes 5 machines 5 minutes to make 5 widgets, how long would it take 100 machines to make 100 widgets?',
		options: ['5 minutes', '100 minutes', '20 minutes', '1 minute'],
		correctIndex: 0,
		explanation: 'Each machine makes 1 widget in 5 minutes. 100 machines make 100 widgets in 5 minutes.',
		timeLimit: 30
	},
	{
		id: 'log-005',
		type: 'logic',
		difficulty: 5,
		question:
			'There are 3 boxes. One has only apples, one has only oranges, one has both. All labels are WRONG. You pick one fruit from the "Both" box and get an apple. What is in the "Oranges" box?',
		options: ['Apples', 'Oranges', 'Both', 'Cannot determine'],
		correctIndex: 2,
		explanation:
			'"Both" box has apples (since labels are wrong, it can\'t be both). "Oranges" label is wrong so it must be both. "Apples" label is wrong so it has oranges.',
		timeLimit: 45
	},
	{
		id: 'log-006',
		type: 'logic',
		difficulty: 3,
		question: 'If some Smeds are Smoids, and all Smoids are Smads, then:',
		options: [
			'Some Smeds are Smads',
			'All Smeds are Smads',
			'No Smeds are Smads',
			'All Smads are Smeds'
		],
		correctIndex: 0,
		explanation: 'Some Smeds are Smoids, and Smoids are Smads, so some Smeds must be Smads.',
		timeLimit: 30
	},

	// === MATH REASONING ===
	{
		id: 'mth-001',
		type: 'math',
		difficulty: 4,
		question:
			'A bat and ball cost $1.10 total. The bat costs $1.00 more than the ball. How much does the ball cost?',
		options: ['$0.05', '$0.10', '$0.15', '$0.01'],
		correctIndex: 0,
		explanation: 'Ball = x, bat = x + 1.00. 2x + 1.00 = 1.10, so x = $0.05.',
		timeLimit: 25
	},
	{
		id: 'mth-002',
		type: 'math',
		difficulty: 4,
		question:
			'If you count from 1 to 100, how many times does the digit 7 appear?',
		options: ['20', '19', '21', '18'],
		correctIndex: 0,
		explanation: '7 appears in units place 10 times (7,17..97) and tens place 10 times (70-79). Total = 20.',
		timeLimit: 35
	},
	{
		id: 'mth-003',
		type: 'math',
		difficulty: 5,
		question: 'What is 1 + 2 + 3 + ... + 100?',
		options: ['5050', '5000', '5100', '4950'],
		correctIndex: 0,
		explanation: "Gauss's formula: n(n+1)/2 = 100×101/2 = 5050",
		timeLimit: 20
	},
	{
		id: 'mth-004',
		type: 'math',
		difficulty: 5,
		question:
			'A snail is at the bottom of a 30-foot well. Each day it climbs 3 feet, each night it slips back 2 feet. How many days to reach the top?',
		options: ['28', '30', '15', '27'],
		correctIndex: 0,
		explanation: 'Net gain 1ft/day. After 27 days at 27ft. Day 28: climbs 3ft to 30ft and escapes before slipping.',
		timeLimit: 30
	},
	{
		id: 'mth-005',
		type: 'math',
		difficulty: 4,
		question:
			'In a lake, there is a patch of lily pads. Every day the patch doubles in size. If it takes 48 days to cover the entire lake, how long to cover half?',
		options: ['47 days', '24 days', '46 days', '25 days'],
		correctIndex: 0,
		explanation: 'If it doubles each day, the day before covering the whole lake it covered half. 48 - 1 = 47.',
		timeLimit: 20
	},

	// === SPATIAL / PATTERN ===
	{
		id: 'pat-001',
		type: 'pattern',
		difficulty: 4,
		question:
			'A clock shows 3:15. What is the angle between the hour and minute hands?',
		options: ['7.5°', '0°', '15°', '22.5°'],
		correctIndex: 0,
		explanation:
			'Minute hand at 90°. Hour hand at 3×30 + 15×0.5 = 97.5°. Difference = 7.5°.',
		timeLimit: 40
	},
	{
		id: 'pat-002',
		type: 'pattern',
		difficulty: 5,
		question:
			'If you fold a piece of paper in half 3 times, then cut the folded paper in half, how many pieces do you have when unfolded?',
		options: ['8', '6', '4', '16'],
		correctIndex: 0,
		explanation: '3 folds = 8 layers. Cutting through all layers = 8 separate pieces.',
		timeLimit: 30
	},
	{
		id: 'pat-003',
		type: 'spatial',
		difficulty: 4,
		question:
			'How many cubes have at least one face painted if a 3×3×3 cube is painted on the outside?',
		options: ['26', '27', '18', '24'],
		correctIndex: 0,
		explanation: 'Only the center cube has no painted face. 27 - 1 = 26.',
		timeLimit: 30
	},
	{
		id: 'pat-004',
		type: 'pattern',
		difficulty: 5,
		question:
			'Which number replaces the "?" in the grid:\n3  8  13\n7  ?  17\n11 16 21',
		options: ['12', '10', '14', '15'],
		correctIndex: 0,
		explanation: 'Each row increases by 5. Row 2: 7, 12, 17. Each column increases by 4.',
		timeLimit: 35
	},
	{
		id: 'pat-005',
		type: 'pattern',
		difficulty: 5,
		question:
			'How many triangles are in a pentagon with all diagonals drawn from one vertex?',
		options: ['3', '4', '5', '6'],
		correctIndex: 0,
		explanation: 'Drawing all diagonals from one vertex of a pentagon creates 3 triangles (n-2 rule).',
		timeLimit: 30
	},

	// === ANALOGY ===
	{
		id: 'ana-001',
		type: 'analogy',
		difficulty: 3,
		question: 'Bird is to Sky as Fish is to ___?',
		options: ['Water', 'Scale', 'Fins', 'Swim'],
		correctIndex: 0,
		explanation: 'A bird lives in/moves through the sky, a fish lives in/moves through water.',
		timeLimit: 15
	},
	{
		id: 'ana-002',
		type: 'analogy',
		difficulty: 4,
		question: 'Pen is to Writer as Brush is to ___?',
		options: ['Painter', 'Canvas', 'Paint', 'Art'],
		correctIndex: 0,
		explanation: 'A pen is the primary tool of a writer, a brush is the primary tool of a painter.',
		timeLimit: 15
	},
	{
		id: 'ana-003',
		type: 'analogy',
		difficulty: 4,
		question: 'Tree is to Leaf as Book is to ___?',
		options: ['Page', 'Cover', 'Word', 'Author'],
		correctIndex: 0,
		explanation: 'A leaf is a structural unit/part of a tree, a page is a structural unit/part of a book.',
		timeLimit: 20
	},
	{
		id: 'ana-004',
		type: 'analogy',
		difficulty: 5,
		question: 'Microscope is to Microscope as Telescope is to ___?',
		options: ['Macrocosm', 'Stars', 'Distance', 'Sky'],
		correctIndex: 0,
		explanation: 'A microscope reveals the very small (microcosm), a telescope reveals the very large (macrocosm).',
		timeLimit: 25
	},

	// Additional hard sequence/number problems
	{
		id: 'seq-009',
		type: 'sequence',
		difficulty: 5,
		question: 'Find the missing number: 1, 11, 21, 1211, 111221, ?',
		options: ['312211', '1112221', '221112', '311221'],
		correctIndex: 0,
		explanation: 'Look-and-say sequence. "111221" reads as "three 1s, two 2s, one 1" = 312211.',
		timeLimit: 45
	},
	{
		id: 'seq-010',
		type: 'sequence',
		difficulty: 5,
		question: 'What is the next number? 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, ?',
		options: ['89', '87', '91', '88'],
		correctIndex: 0,
		explanation: 'Fibonacci: 34 + 55 = 89',
		timeLimit: 15
	},
	{
		id: 'mth-006',
		type: 'math',
		difficulty: 5,
		question: 'What is the remainder when 2^100 is divided by 7?',
		options: ['2', '1', '4', '6'],
		correctIndex: 0,
		explanation: 'Powers of 2 mod 7 cycle: 2,4,1,2,4,1... Period 3. 100 mod 3 = 1. So remainder is 2.',
		timeLimit: 40
	},
	{
		id: 'log-007',
		type: 'logic',
		difficulty: 5,
		question: 'You have 12 identical balls and a balance scale. One ball is heavier. What is the minimum weighings needed to find it?',
		options: ['3', '4', '2', '6'],
		correctIndex: 0,
		explanation: 'Split into 3 groups of 4. Weigh 2 groups (1st weighing). Narrow to 4 balls, split 1-1-2, weigh 1 vs 1 (2nd). Narrow to 1 or 2, weigh if needed (3rd).',
		timeLimit: 40
	}
];

export function getRandomQuestions(count: number, minDifficulty = 3): CaptchaQuestion[] {
	const pool = questionBank.filter((q) => q.difficulty >= minDifficulty);
	const shuffled = [...pool].sort(() => Math.random() - 0.5);
	return shuffled.slice(0, Math.min(count, shuffled.length));
}

export function getQuestionsByType(
	type: CaptchaQuestion['type'],
	count: number
): CaptchaQuestion[] {
	const pool = questionBank.filter((q) => q.type === type);
	const shuffled = [...pool].sort(() => Math.random() - 0.5);
	return shuffled.slice(0, Math.min(count, shuffled.length));
}
