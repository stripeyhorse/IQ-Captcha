<script lang="ts">
	import { onMount } from 'svelte';

	interface Question {
		id: string;
		type: string;
		difficulty: number;
		question: string;
		options: string[];
		timeLimit: number;
	}

	interface CaptchaResult {
		passed: boolean;
		correct: number;
		totalQuestions: number;
		percentage: number;
		estimatedIQ: number;
		timeElapsed: number;
		results: Array<{
			id: string;
			correct: boolean;
			correctIndex: number;
			userAnswer: number;
			explanation: string;
		}>;
		message: string;
	}

	let {
		onComplete,
		onVerified
	}: {
		onComplete?: (result: CaptchaResult) => void;
		onVerified?: () => void;
	} = $props();

	let questions = $state<Question[]>([]);
	let currentQuestion = $state(0);
	let answers = $state<Record<string, number>>({});
	let submitting = $state(false);
	let result = $state<CaptchaResult | null>(null);
	let error = $state('');
	let timeLeft = $state(0);
	let totalTimeLeft = $state(300); // 5 min total
	let timerInterval = $state<ReturnType<typeof setInterval> | null>(null);
	let totalTimerInterval = $state<ReturnType<typeof setInterval> | null>(null);
	let selectedOption = $state<number | null>(null);
	let phase = $state<'loading' | 'quiz' | 'results'>('loading');
	let animatingQuestion = $state(false);

	function getDifficultyLabel(d: number): string {
		return ['', 'Easy', 'Medium', 'Hard', 'Very Hard', 'Genius'][d] || 'Unknown';
	}

	function getDifficultyColor(d: number): string {
		return ['', 'text-green-400', 'text-yellow-400', 'text-orange-400', 'text-red-400', 'text-purple-400'][d] || 'text-gray-400';
	}

	function getTypeIcon(type: string): string {
		const icons: Record<string, string> = {
			sequence: '🔢',
			logic: '🧠',
			spatial: '📐',
			math: '➕',
			analogy: '🔗',
			pattern: '🔮'
		};
		return icons[type] || '❓';
	}

	function getTypeLabel(type: string): string {
		const labels: Record<string, string> = {
			sequence: 'Number Sequence',
			logic: 'Logic Puzzle',
			spatial: 'Spatial Reasoning',
			math: 'Mathematical',
			analogy: 'Analogy',
			pattern: 'Pattern Recognition'
		};
		return labels[type] || type;
	}

	function startTimer() {
		if (timerInterval) clearInterval(timerInterval);
		const q = questions[currentQuestion];
		if (!q) return;
		timeLeft = q.timeLimit;
		timerInterval = setInterval(() => {
			timeLeft--;
			if (timeLeft <= 0) {
				if (timerInterval) clearInterval(timerInterval);
				// Auto-advance on timeout
				if (currentQuestion < questions.length - 1) {
					nextQuestion();
				}
			}
		}, 1000);
	}

	function startTotalTimer() {
		if (totalTimerInterval) clearInterval(totalTimerInterval);
		totalTimerInterval = setInterval(() => {
			totalTimeLeft--;
			if (totalTimeLeft <= 0) {
				if (totalTimerInterval) clearInterval(totalTimerInterval);
				submitAnswers();
			}
		}, 1000);
	}

	function formatTime(s: number): string {
		const m = Math.floor(s / 60);
		const sec = s % 60;
		return `${m}:${sec.toString().padStart(2, '0')}`;
	}

	function selectOption(index: number) {
		selectedOption = index;
		answers[questions[currentQuestion].id] = index;
	}

	function nextQuestion() {
		if (currentQuestion < questions.length - 1) {
			animatingQuestion = true;
			setTimeout(() => {
				currentQuestion++;
				selectedOption = answers[questions[currentQuestion]?.id] ?? null;
				animatingQuestion = false;
				startTimer();
			}, 200);
		}
	}

	function prevQuestion() {
		if (currentQuestion > 0) {
			animatingQuestion = true;
			setTimeout(() => {
				currentQuestion--;
				selectedOption = answers[questions[currentQuestion]?.id] ?? null;
				animatingQuestion = false;
				startTimer();
			}, 200);
		}
	}

	async function fetchQuestions() {
		try {
			const res = await fetch('/api/captcha');
			if (!res.ok) throw new Error('Failed to fetch questions');
			const data = await res.json();
			questions = data.questions;
			phase = 'quiz';
			startTimer();
			startTotalTimer();
		} catch (_e) {
			error = 'Failed to load questions. Please refresh.';
		}
	}

	async function submitAnswers() {
		if (submitting) return;
		submitting = true;
		if (timerInterval) clearInterval(timerInterval);
		if (totalTimerInterval) clearInterval(totalTimerInterval);

		try {
			const res = await fetch('/api/captcha', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ answers })
			});
			if (!res.ok) throw new Error('Submission failed');
			result = await res.json();
			phase = 'results';
			onComplete?.(result!);
			if (result?.passed) onVerified?.();
		} catch (_e) {
			error = 'Failed to submit. Please try again.';

		} finally {
			submitting = false;
		}
	}

	function reset() {
		questions = [];
		currentQuestion = 0;
		answers = {};
		result = null;
		error = '';
		selectedOption = null;
		phase = 'loading';
		fetchQuestions();
	}

	onMount(() => {
		fetchQuestions();
		return () => {
			if (timerInterval) clearInterval(timerInterval);
			if (totalTimerInterval) clearInterval(totalTimerInterval);
		};
	});

	let progress = $derived(questions.length > 0 ? ((currentQuestion + 1) / questions.length) * 100 : 0);
	let answeredCount = $derived(Object.keys(answers).length);
	let canSubmit = $derived(answeredCount > 0);
</script>

<div class="w-full max-w-2xl mx-auto">
	<!-- Outer glow container -->
	<div class="relative">
		<div class="absolute -inset-1 bg-gradient-to-r from-purple-600 via-brain-500 to-neon-500 rounded-2xl blur-lg opacity-40 animate-pulse-glow"></div>

		<div class="relative bg-gray-900/95 backdrop-blur-xl border border-gray-700/50 rounded-2xl overflow-hidden shadow-2xl">
			<!-- Header -->
			<div class="bg-gradient-to-r from-purple-900/60 to-brain-900/60 px-6 py-4 border-b border-gray-700/50">
				<div class="flex items-center justify-between">
					<div class="flex items-center gap-3">
						<div class="text-3xl animate-float">🧠</div>
						<div>
							<h2 class="text-xl font-bold text-white tracking-tight">IQ Captcha</h2>
							<p class="text-xs text-gray-400">Prove you're above average</p>
						</div>
					</div>
					{#if phase === 'quiz'}
						<div class="flex items-center gap-3">
							<div class="text-right">
								<div class="text-xs text-gray-500 uppercase tracking-wider">Total Time</div>
								<div class="text-lg font-mono font-bold {totalTimeLeft <= 30 ? 'text-red-400' : 'text-brain-300'}">{formatTime(totalTimeLeft)}</div>
							</div>
						</div>
					{/if}
				</div>
			</div>

			<!-- Loading state -->
			{#if phase === 'loading'}
				<div class="p-12 text-center">
					<div class="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-purple-600 to-brain-600 mb-6 animate-pulse-glow">
						<span class="text-4xl animate-brain-wave">🧠</span>
					</div>
					<h3 class="text-xl font-semibold text-white mb-2">Preparing Your Challenge</h3>
					<p class="text-gray-400 text-sm">Calibrating questions for 120+ IQ...</p>
					<div class="mt-6 w-48 h-1 bg-gray-700 rounded-full mx-auto overflow-hidden">
						<div class="h-full bg-gradient-to-r from-purple-500 to-brain-400 rounded-full animate-pulse" style="width: 60%"></div>
					</div>
				</div>

			<!-- Quiz phase -->
			{:else if phase === 'quiz' && questions.length > 0}
				{@const q = questions[currentQuestion]}

				<!-- Progress bar -->
				<div class="h-1 bg-gray-800">
					<div
						class="h-full bg-gradient-to-r from-purple-500 via-brain-400 to-neon-400 transition-all duration-500 ease-out"
						style="width: {progress}%"
					></div>
				</div>

				<!-- Question counter & type badge -->
				<div class="px-6 pt-4 flex items-center justify-between">
					<div class="flex items-center gap-2">
						<span class="text-lg">{getTypeIcon(q.type)}</span>
						<span class="text-xs font-medium text-gray-400 uppercase tracking-wider">{getTypeLabel(q.type)}</span>
					</div>
					<div class="flex items-center gap-3">
						<span class="text-xs {getDifficultyColor(q.difficulty)} font-semibold">{getDifficultyLabel(q.difficulty)}</span>
						<span class="text-xs text-gray-500">Q{currentQuestion + 1}/{questions.length}</span>
					</div>
				</div>

				<!-- Timer bar -->
				<div class="px-6 py-2">
					<div class="flex items-center gap-2">
						<span class="text-xs text-gray-500">⏱</span>
						<div class="flex-1 h-1.5 bg-gray-800 rounded-full overflow-hidden">
							<div
								class="h-full rounded-full transition-all duration-1000 ease-linear {timeLeft <= 5 ? 'bg-red-500' : timeLeft <= 10 ? 'bg-yellow-500' : 'bg-gradient-to-r from-brain-500 to-purple-500'}"
								style="width: {(timeLeft / q.timeLimit) * 100}%"
							></div>
						</div>
						<span class="text-xs font-mono {timeLeft <= 5 ? 'text-red-400 font-bold' : 'text-gray-400'}">{timeLeft}s</span>
					</div>
				</div>

				<!-- Question -->
				<div class="px-6 pb-2">
					<div
						class="transition-all duration-200 {animatingQuestion ? 'opacity-0 translate-x-4' : 'opacity-100 translate-x-0'}"
					>
						<div class="bg-gray-800/50 border border-gray-700/50 rounded-xl p-5 mb-4">
							<p class="text-white text-lg font-medium leading-relaxed whitespace-pre-line">{q.question}</p>
						</div>

						<!-- Options -->
						<div class="space-y-2">
							{#each q.options as option, i (option)}
								<button
									class="w-full text-left px-4 py-3.5 rounded-xl border transition-all duration-200 group
										{selectedOption === i
											? 'bg-brain-600/30 border-brain-500 text-white shadow-lg shadow-brain-500/20'
											: 'bg-gray-800/30 border-gray-700/50 text-gray-300 hover:bg-gray-700/50 hover:border-gray-600'}"
									onclick={() => selectOption(i)}
								>
									<div class="flex items-center gap-3">
										<div
											class="w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-all
												{selectedOption === i
													? 'border-brain-400 bg-brain-500 text-white'
													: 'border-gray-600 text-gray-500 group-hover:border-gray-400'}"
										>
											{String.fromCharCode(65 + i)}
										</div>
										<span class="font-medium">{option}</span>
									</div>
								</button>
							{/each}
						</div>
					</div>
				</div>

				<!-- Navigation -->
				<div class="px-6 py-4 flex items-center justify-between border-t border-gray-700/50">
					<button
						class="px-4 py-2 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-gray-700/50 transition disabled:opacity-30 disabled:cursor-not-allowed"
						onclick={prevQuestion}
						disabled={currentQuestion === 0}
					>
						← Previous
					</button>

					<div class="flex items-center gap-1.5">
						{#each questions as question, i (question.id)}
							<button
								aria-label="Go to question {i + 1}"
								class="w-2.5 h-2.5 rounded-full transition-all
									{i === currentQuestion
										? 'bg-brain-400 scale-125'
										: answers[questions[i].id] !== undefined
											? 'bg-green-500'
											: 'bg-gray-600'}"
								onclick={() => {
									currentQuestion = i;
									selectedOption = answers[questions[i]?.id] ?? null;
									startTimer();
								}}
							></button>
						{/each}
					</div>

					{#if currentQuestion < questions.length - 1}
						<button
							class="px-4 py-2 rounded-lg text-sm font-medium bg-brain-600 hover:bg-brain-500 text-white transition shadow-lg shadow-brain-600/30"
							onclick={nextQuestion}
						>
							Next →
						</button>
					{:else}
						<button
							class="px-6 py-2 rounded-lg text-sm font-bold bg-gradient-to-r from-green-600 to-emerald-500 hover:from-green-500 hover:to-emerald-400 text-white transition shadow-lg shadow-green-600/30 disabled:opacity-50 disabled:cursor-not-allowed"
							onclick={submitAnswers}
							disabled={!canSubmit || submitting}
						>
							{submitting ? 'Analyzing...' : 'Submit'}
						</button>
					{/if}
				</div>

			<!-- Results phase -->
			{:else if phase === 'results' && result}
				<div class="p-8 text-center">
					<!-- Score circle -->
					<div class="relative inline-flex items-center justify-center mb-6">
						<svg class="w-32 h-32 -rotate-90" viewBox="0 0 120 120">
							<circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" stroke-width="6" class="text-gray-700" />
							<circle
								cx="60"
								cy="60"
								r="54"
								fill="none"
								stroke="url(#scoreGradient)"
								stroke-width="6"
								stroke-linecap="round"
								stroke-dasharray="{result.percentage * 3.39} 339"
								class="transition-all duration-1000 ease-out"
							/>
							<defs>
								<linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
									{#if result.passed}
										<stop offset="0%" stop-color="#8b5cf6" />
										<stop offset="100%" stop-color="#10b981" />
									{:else}
										<stop offset="0%" stop-color="#ef4444" />
										<stop offset="100%" stop-color="#f97316" />
									{/if}
								</linearGradient>
							</defs>
						</svg>
						<div class="absolute flex flex-col items-center">
							<span class="text-4xl font-bold {result.passed ? 'text-white' : 'text-red-400'}">{result.percentage}%</span>
							<span class="text-xs text-gray-400 uppercase tracking-wider">Score</span>
						</div>
					</div>

					<!-- IQ Estimate -->
					<div class="mb-6 animate-success-pop">
						<div class="inline-flex items-center gap-2 px-4 py-2 rounded-full {result.estimatedIQ >= 120 ? 'bg-purple-900/50 border border-purple-500/50' : 'bg-gray-800 border border-gray-600'}">
							<span class="text-2xl">🧠</span>
							<div class="text-left">
								<div class="text-xs text-gray-400 uppercase tracking-wider">Estimated IQ</div>
								<div class="text-2xl font-bold {result.estimatedIQ >= 120 ? 'text-purple-300' : 'text-gray-300'}">{result.estimatedIQ}</div>
							</div>
						</div>
					</div>

					<h3 class="text-2xl font-bold {result.passed ? 'text-green-400' : 'text-red-400'} mb-2">
						{result.passed ? '✓ Verified Genius' : '✗ Not Quite'}
					</h3>
					<p class="text-gray-400 mb-2">{result.message}</p>
					<p class="text-sm text-gray-500 mb-6">{result.correct}/{result.totalQuestions} correct in {result.timeElapsed}s</p>

					<!-- Per-question results -->
					<div class="space-y-2 text-left mb-6">
						{#each result.results as r, i (r.id)}
							<div class="flex items-start gap-3 px-4 py-3 rounded-lg {r.correct ? 'bg-green-900/20 border border-green-800/30' : 'bg-red-900/20 border border-red-800/30'}">
								<span class="text-lg mt-0.5">{r.correct ? '✓' : '✗'}</span>
								<div class="flex-1 min-w-0">
									<p class="text-sm font-medium {r.correct ? 'text-green-300' : 'text-red-300'}">Q{i + 1}: {questions[i]?.question.slice(0, 60)}...</p>
									<p class="text-xs text-gray-400 mt-1">{r.explanation}</p>
								</div>
							</div>
						{/each}
					</div>

					<div class="flex gap-3 justify-center">
						<button
							class="px-6 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-purple-600 to-brain-600 hover:from-purple-500 hover:to-brain-500 text-white transition shadow-lg"
							onclick={reset}
						>
							Try Again
						</button>
						{#if result.passed}
							<button
								class="px-6 py-2.5 rounded-xl text-sm font-semibold bg-green-600 hover:bg-green-500 text-white transition shadow-lg"
								onclick={() => onVerified?.()}
							>
								Continue →
							</button>
						{/if}
					</div>
				</div>
			{/if}

			<!-- Error state -->
			{#if error}
				<div class="mx-6 mb-4 px-4 py-3 rounded-lg bg-red-900/30 border border-red-700/50 text-red-300 text-sm">
					{error}
				</div>
			{/if}

			<!-- Footer -->
			<div class="px-6 py-3 border-t border-gray-800/50 flex items-center justify-between">
				<div class="flex items-center gap-2">
					<span class="text-xs text-gray-600">Powered by</span>
					<span class="text-xs font-bold bg-gradient-to-r from-purple-400 to-brain-400 bg-clip-text text-transparent">IQ Captcha</span>
				</div>
				<div class="flex items-center gap-1">
					<span class="text-xs text-gray-600">120+ IQ Required</span>
					<span class="text-sm">🧠</span>
				</div>
			</div>
		</div>
	</div>
</div>
