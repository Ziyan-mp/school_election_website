const positions = [
	{
		id: "school-Leader",
		title: "School Leader",
		candidates: [
			{
				id: "Aditya",
				name: "Aditya Dev K",
				grade: "Class 10 D",
				symbol: "A",
				motto: "Discipline and teamwork.",
				photo:
					"tv 2026-06-24 at 5.59.47 PM.jpeg",
			},
			{
				id: "Diya",
				name: "Diya Vinod K",
				grade: "Class 10 C",
				symbol: "R",
				motto: "Every student should be heard.",
				photo:
					"phone 2026-06-24 at 5.59.49 PM.jpeg",
			},
			{
				id: "⁠Anvija",
				name: "⁠Anvija Vijilesh",
				grade: "Class 10 C",
				symbol: "R",
				motto: "Every student should be heard.",
				photo:
					"cycle2026-06-24 at 5.59.47 PM.jpeg",
			},
			{
				id: "Najah",
				name: "Najah Akbar",
				grade: "Class 10 A",
				symbol: "R",
				motto: "Every student should be heard.",
				photo:
					"auto2026-06-24 at 5.59.47 PM.jpeg",
			},
		],
	},
	{
		id: "Assistant School Leader",
		title: "Assistant School Leader",
		candidates: [
			{
				id: "Janak",
				name: "Janak Suneesh",
				grade: "Class 9 D",
				symbol: "K",
				motto: "Better events and faster solutions.",
				photo:
					"candle at 6.50.20 PM.jpeg",
			},
			{
				id: "Pranav ",
				name: "Pranav Sudheer",
				grade: "Class 9 B",
				symbol: "A",
				motto: "Kind leadership for everyone.",
				photo:
					"clock at 6.50.17 PM.jpeg",
			},
			{
				id: "Jyothika" ,
				name: "Jyothika S ",
				grade: "Class 9 D",
				symbol: "A",
				motto: "Kind leadership for everyone.",
				photo:
					"pot 2026-06-24 at 5.59.49 PM.jpeg",
			},
			{
				id: "Kasinath ",
				name: "Kasinath R",
				grade: "Class 9 A",
				symbol: "A",
				motto: "Kind leadership for everyone.",
				photo:
					"pen 2026-06-24 at 5.59.48 PM.jpeg",
			},
			{
				id: "Nihara ",
				name: "Nihara Sreejith",
				grade: "Class 9 C",
				symbol: "A",
				motto: "Kind leadership for everyone.",
				photo:
					"bus2026-06-24 at 5.59.48 PM.jpeg",
			},{
				id: "Helen ",
				name: "Helen Zella",
				grade: "Class 9 D",
				symbol: "A",
				motto: "Kind leadership for everyone.",
				photo:
					"umberla2026-06-24 at 5.59.49 PM.jpeg",
			},
		],
	},
  
];

const resultsKey = "AMRUTHA PUBLIC SCHOOL-election-results";
const resultPassword = "apsresult";

let results = loadResults();

const positionsEl = document.querySelector("#positions");
const resultListEl = document.querySelector("#result-list");
const ballotCountEl = document.querySelector("#ballot-count");
const voteStatus = document.querySelector("#vote-status");
const form = document.querySelector("#vote-form");
const resetResultsButton = document.querySelector("#reset-results");
const resultIconButton = document.querySelector("#result-icon");
const teacherLogin = document.querySelector("#teacher-login");
const resultLoginForm = document.querySelector("#result-login-form");
const resultPasswordInput = document.querySelector("#result-password");
const loginError = document.querySelector("#login-error");
const resultsSection = document.querySelector("#results");
const hideResultsButton = document.querySelector("#hide-results");
const toast = document.querySelector("#toast");
let voteSuccessTimer;
let submitAudioContext;

function emptyResults() {
	return positions.reduce((acc, position) => {
		acc[position.id] = position.candidates.reduce((candidateAcc, candidate) => {
			candidateAcc[candidate.id] = 0;
			return candidateAcc;
		}, {});
		return acc;
	}, {});
}

function loadResults() {
	const saved = localStorage.getItem(resultsKey);

	if (!saved) {
		return emptyResults();
	}

	try {
		const parsed = JSON.parse(saved);
		const normalized = emptyResults();

		for (const position of positions) {
			for (const candidate of position.candidates) {
				const savedCount = parsed?.[position.id]?.[candidate.id];
				normalized[position.id][candidate.id] =
					typeof savedCount === "number" ? savedCount : 0;
			}
		}

		return normalized;
	} catch {
		return emptyResults();
	}
}

function saveElection() {
	localStorage.setItem(resultsKey, JSON.stringify(results));
}

function totalBallots() {
	const firstPosition = positions[0];
	return Object.values(results[firstPosition.id]).reduce(
		(sum, count) => sum + count,
		0,
	);
}

function renderBallot() {
	positionsEl.innerHTML = positions
		.map(
			(position, index) => `
				<fieldset class="position" style="--delay: ${index * 90}ms">
					<div class="position-header">
						<div>
							<p class="eyebrow">Position</p>
							<h3>${position.title}</h3>
						</div>
						<span class="required-tag">Choose one</span>
					</div>
					<div class="candidate-grid">
						${position.candidates
							.map(
								(candidate) => `
									<label class="candidate-card">
										<input
											type="radio"
											name="${position.id}"
											value="${candidate.id}"
											required
										/>
										<img
											class="candidate-photo"
											src="${candidate.photo}"
											alt="${candidate.name}"
										/>
										<span>
											<span class="candidate-name">${candidate.name}</span>
											<span class="candidate-class">${candidate.grade}</span>
											<span class="candidate-motto">${candidate.motto}</span>
										</span>
									</label>
								`,
							)
							.join("")}
					</div>
				</fieldset>
			`,
		)
		.join("");
}

function renderResults() {
	ballotCountEl.textContent = totalBallots();

	resultListEl.innerHTML = positions
		.map((position) => {
			const positionTotal = Object.values(results[position.id]).reduce(
				(sum, count) => sum + count,
				0,
			);

			return `
				<article class="result-position">
					<h3>${position.title}</h3>
					${position.candidates
						.map((candidate) => {
							const count = results[position.id][candidate.id];
							const percent = positionTotal
								? Math.round((count / positionTotal) * 100)
								: 0;

							return `
								<div class="result-row">
									<span class="result-name">${candidate.name}</span>
									<span class="bar-track" aria-hidden="true">
										<span class="bar-fill" style="width: ${percent}%"></span>
									</span>
									<span class="result-count">${count} (${percent}%)</span>
								</div>
							`;
						})
						.join("")}
				</article>
			`;
		})
		.join("");
}

function showToast(message) {
	toast.textContent = message;
	toast.classList.add("show");

	window.setTimeout(() => {
		toast.classList.remove("show");
	}, 2300);
}

function showVoteSuccessPopup() {
	window.clearTimeout(voteSuccessTimer);
	voteStatus.hidden = false;
	voteStatus.classList.remove("blink");

	window.requestAnimationFrame(() => {
		voteStatus.classList.add("blink");
	});

	voteSuccessTimer = window.setTimeout(() => {
		voteStatus.hidden = true;
		voteStatus.classList.remove("blink");
		window.scrollTo({ top: 0, behavior: "smooth" });
	}, 5200);
}

function playSubmitBeeps() {
	const AudioContext = window.AudioContext || window.webkitAudioContext;

	if (!AudioContext) {
		return;
	}

	if (submitAudioContext) {
		submitAudioContext.close();
	}

	const audioContext = new AudioContext();
	submitAudioContext = audioContext;
	const now = audioContext.currentTime;
	const beeps = [0.15, 1.5, 2.5, 3.5, 4.5];

	for (const start of beeps) {
		const oscillator = audioContext.createOscillator();
		const gain = audioContext.createGain();

		oscillator.type = "square";
		oscillator.frequency.setValueAtTime(880, now + start);
		gain.gain.setValueAtTime(0.001, now + start);
		gain.gain.exponentialRampToValueAtTime(0.13, now + start + 0.015);
		gain.gain.exponentialRampToValueAtTime(
			0.001,
			now + start + 0.14,
		);

		oscillator.connect(gain);
		gain.connect(audioContext.destination);
		oscillator.start(now + start);
		oscillator.stop(now + start + 0.14);
	}

	const finalOscillator = audioContext.createOscillator();
	const finalGain = audioContext.createGain();
	const finalStart = 5.05;
	const finalDuration = 0.85;

	finalOscillator.type = "sine";
	finalOscillator.frequency.setValueAtTime(520, now + finalStart);
	finalGain.gain.setValueAtTime(0.001, now + finalStart);
	finalGain.gain.exponentialRampToValueAtTime(0.16, now + finalStart + 0.04);
	finalGain.gain.exponentialRampToValueAtTime(
		0.001,
		now + finalStart + finalDuration,
	);

	finalOscillator.connect(finalGain);
	finalGain.connect(audioContext.destination);
	finalOscillator.start(now + finalStart);
	finalOscillator.stop(now + finalStart + finalDuration);

	window.setTimeout(() => {
		audioContext.close();
		if (submitAudioContext === audioContext) {
			submitAudioContext = null;
		}
	}, 6100);
}

form.addEventListener("submit", (event) => {
	event.preventDefault();

	const formData = new FormData(form);

	for (const position of positions) {
		const selectedCandidate = formData.get(position.id);
		results[position.id][selectedCandidate] += 1;
	}

	saveElection();
	renderResults();
	form.reset();
	playSubmitBeeps();
	showVoteSuccessPopup();
	showToast("Vote successfully submitted.");
});

resetResultsButton.addEventListener("click", () => {
	results = emptyResults();
	saveElection();
	renderResults();
	voteStatus.hidden = true;
	showToast("Election data reset.");
});

resultIconButton.addEventListener("click", () => {
	teacherLogin.hidden = !teacherLogin.hidden;
	loginError.textContent = "";

	if (!teacherLogin.hidden) {
		resultPasswordInput.focus();
	}
});

resultLoginForm.addEventListener("submit", (event) => {
	event.preventDefault();

	if (resultPasswordInput.value === resultPassword) {
		teacherLogin.hidden = true;
		resultsSection.hidden = false;
		resultLoginForm.reset();
		renderResults();
		resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
		showToast("Results opened.");
		return;
	}

	loginError.textContent = "Wrong password.";
	resultPasswordInput.value = "";
	resultPasswordInput.focus();
});

hideResultsButton.addEventListener("click", () => {
	resultsSection.hidden = true;
	showToast("Results hidden.");
});

// initialize
renderBallot();
renderResults();

