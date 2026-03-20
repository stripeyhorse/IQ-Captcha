import { error, json } from '@sveltejs/kit';
import { getRandomQuestions } from '$lib/server/questions';
import type { RequestHandler } from './$types';

const sessionStore = new Map<
	string,
	{
		questions: ReturnType<typeof getRandomQuestions>;
		startTime: number;
		attempts: number;
	}
>();

export const GET: RequestHandler = async ({ cookies }) => {
	const sessionId = crypto.randomUUID();
	const questions = getRandomQuestions(5, 3);

	const session = {
		questions,
		startTime: Date.now(),
		attempts: 0
	};

	sessionStore.set(sessionId, session);

	// Auto-cleanup after 10 minutes
	setTimeout(() => sessionStore.delete(sessionId), 10 * 60 * 1000);

	cookies.set('captcha_session', sessionId, {
		path: '/',
		httpOnly: true,
		secure: false,
		maxAge: 600
	});

	// Return questions WITHOUT the correct answers
	return json({
		sessionId,
		questions: questions.map((q) => ({
			id: q.id,
			type: q.type,
			difficulty: q.difficulty,
			question: q.question,
			options: q.options,
			timeLimit: q.timeLimit
		})),
		totalQuestions: questions.length
	});
};

export const POST: RequestHandler = async ({ request, cookies }) => {
	const sessionId = cookies.get('captcha_session');
	if (!sessionId) {
		error(400, 'No active captcha session');
	}

	const session = sessionStore.get(sessionId);
	if (!session) {
		error(400, 'Session expired or invalid');
	}

	const body = await request.json();
	const { answers } = body as { answers: Record<string, number> };

	session.attempts++;

	let correct = 0;
	const results = session.questions.map((q) => {
		const userAnswer = answers[q.id];
		const isCorrect = userAnswer === q.correctIndex;
		if (isCorrect) correct++;
		return {
			id: q.id,
			correct: isCorrect,
			correctIndex: q.correctIndex,
			userAnswer,
			explanation: q.explanation
		};
	});

	const totalQuestions = session.questions.length;
	const percentage = (correct / totalQuestions) * 100;
	const timeElapsed = (Date.now() - session.startTime) / 1000;

	// IQ estimation based on performance
	// Base IQ 100, bonus for harder questions, speed bonus, accuracy bonus
	let estimatedIQ = 100;
	const avgDifficulty =
		session.questions.reduce((sum, q) => sum + q.difficulty, 0) / totalQuestions;
	const difficultyBonus = (avgDifficulty - 3) * 15;
	const accuracyBonus = percentage * 0.4;
	const speedBonus = Math.max(0, (120 - timeElapsed) * 0.1);
	estimatedIQ = Math.round(100 + difficultyBonus + accuracyBonus + speedBonus);

	const passed = percentage >= 60;

	// Clean up session after submission
	sessionStore.delete(sessionId);

	return json({
		passed,
		correct,
		totalQuestions,
		percentage: Math.round(percentage),
		estimatedIQ,
		timeElapsed: Math.round(timeElapsed),
		results,
		message: passed
			? estimatedIQ >= 120
				? 'Verified! Estimated IQ: ' + estimatedIQ
				: 'Passed, but barely...'
			: 'Failed. Try again with a clearer mind.'
	});
};
