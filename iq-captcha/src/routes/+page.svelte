<script lang="ts">
	import IQCaptcha from '$lib/components/IQCaptcha.svelte';

	let verified = $state(false);
	let showCaptcha = $state(false);
	let iqResult = $state<number | null>(null);

	function handleVerified() {
		verified = true;
	}

	function handleComplete(result: { estimatedIQ: number }) {
		iqResult = result.estimatedIQ;
	}
</script>

<svelte:head>
	<title>IQ Captcha - Smart Captcha for Hackathons</title>
	<meta name="description" content="A CAPTCHA system that requires 120+ IQ to pass. Built for Kilo Code Virtual Hackathon." />
</svelte:head>

<div class="min-h-screen bg-gray-950 text-white overflow-hidden">
	<!-- Animated background -->
	<div class="fixed inset-0 overflow-hidden pointer-events-none">
		<div class="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
		<div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brain-600/10 rounded-full blur-3xl animate-pulse" style="animation-delay: 1s"></div>
		<div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-600/5 rounded-full blur-3xl"></div>
	</div>

	<div class="relative z-10">
		<!-- Nav -->
		<nav class="border-b border-gray-800/50 backdrop-blur-md bg-gray-950/80 sticky top-0 z-50">
			<div class="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
				<div class="flex items-center gap-3">
					<span class="text-2xl">🧠</span>
					<span class="text-lg font-bold bg-gradient-to-r from-purple-400 to-brain-400 bg-clip-text text-transparent">IQ Captcha</span>
				</div>
				<div class="flex items-center gap-4">
					{#if verified}
						<div class="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-900/30 border border-green-700/50">
							<span class="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
							<span class="text-xs font-medium text-green-300">Verified{iqResult ? ` (IQ: ${iqResult})` : ''}</span>
						</div>
					{:else}
						<div class="flex items-center gap-2 px-3 py-1.5 rounded-full bg-yellow-900/30 border border-yellow-700/50">
							<span class="w-2 h-2 rounded-full bg-yellow-400"></span>
							<span class="text-xs font-medium text-yellow-300">Not Verified</span>
						</div>
					{/if}
					<a href="https://github.com" target="_blank" aria-label="GitHub" class="text-gray-400 hover:text-white transition">
						<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
					</a>
				</div>
			</div>
		</nav>

		<!-- Hero -->
		<section class="max-w-5xl mx-auto px-6 pt-16 pb-12">
			<div class="text-center mb-12">
				<div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-900/30 border border-purple-700/50 mb-6">
					<span class="text-sm">🏆</span>
					<span class="text-xs font-medium text-purple-300">Kilo Code Virtual Hackathon</span>
				</div>

				<h1 class="text-5xl md:text-7xl font-black tracking-tight mb-6">
					<span class="bg-gradient-to-r from-purple-400 via-brain-400 to-neon-400 bg-clip-text text-transparent">IQ Captcha</span>
				</h1>

				<p class="text-xl text-gray-400 max-w-2xl mx-auto mb-4">
					The CAPTCHA that only geniuses can solve.<br/>
					<span class="text-gray-500">IQ 120+ required to pass.</span>
				</p>

				<div class="flex items-center justify-center gap-6 text-sm text-gray-500 mb-8">
					<div class="flex items-center gap-2">
						<span>🧩</span>
						<span>Logic Puzzles</span>
					</div>
					<div class="flex items-center gap-2">
						<span>🔢</span>
						<span>Number Sequences</span>
					</div>
					<div class="flex items-center gap-2">
						<span>📐</span>
						<span>Spatial Reasoning</span>
					</div>
				</div>

				{#if !showCaptcha}
					<button
						class="px-8 py-3.5 rounded-xl text-base font-bold bg-gradient-to-r from-purple-600 via-brain-500 to-neon-500 hover:from-purple-500 hover:via-brain-400 hover:to-neon-400 text-white transition shadow-2xl shadow-purple-600/30 hover:shadow-purple-500/40 hover:scale-105 transform"
						onclick={() => showCaptcha = true}
					>
						Prove Your Intelligence
					</button>
				{/if}
			</div>
		</section>

		<!-- Captcha -->
		{#if showCaptcha}
			<section class="max-w-5xl mx-auto px-6 pb-16" id="captcha-section">
				<IQCaptcha onComplete={handleComplete} onVerified={handleVerified} />
			</section>
		{/if}

		<!-- Features -->
		{#if !showCaptcha}
			<section class="max-w-5xl mx-auto px-6 pb-16">
				<div class="grid md:grid-cols-3 gap-6">
					<div class="bg-gray-900/50 border border-gray-800/50 rounded-xl p-6 hover:border-purple-700/50 transition group">
						<div class="text-3xl mb-4 group-hover:scale-110 transition-transform">🧠</div>
						<h3 class="text-lg font-bold text-white mb-2">Cognitive Challenge</h3>
						<p class="text-sm text-gray-400">Hard questions from real IQ tests covering logic, sequences, spatial reasoning, and pattern recognition.</p>
					</div>
					<div class="bg-gray-900/50 border border-gray-800/50 rounded-xl p-6 hover:border-brain-700/50 transition group">
						<div class="text-3xl mb-4 group-hover:scale-110 transition-transform">⏱</div>
						<h3 class="text-lg font-bold text-white mb-2">Time Pressure</h3>
						<p class="text-sm text-gray-400">Per-question timers add pressure, simulating real cognitive testing conditions.</p>
					</div>
					<div class="bg-gray-900/50 border border-gray-800/50 rounded-xl p-6 hover:border-neon-700/50 transition group">
						<div class="text-3xl mb-4 group-hover:scale-110 transition-transform">📊</div>
						<h3 class="text-lg font-bold text-white mb-2">IQ Estimation</h3>
						<p class="text-sm text-gray-400">Get an estimated IQ score based on accuracy, difficulty, and response time.</p>
					</div>
				</div>
			</section>
		{/if}

		<!-- Footer -->
		<footer class="border-t border-gray-800/50 py-8">
			<div class="max-w-5xl mx-auto px-6 flex items-center justify-between">
				<p class="text-xs text-gray-600">Built for Kilo Code Virtual Hackathon 2026</p>
				<div class="flex items-center gap-4 text-xs text-gray-600">
					<span>SvelteKit</span>
					<span>·</span>
					<span>TypeScript</span>
					<span>·</span>
					<span>Tailwind CSS</span>
				</div>
			</div>
		</footer>
	</div>
</div>
