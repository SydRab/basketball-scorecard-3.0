let homeScoreEl = document.getElementById('home-score')
let awayScoreEl = document.getElementById('away-score')
let homeScore = 0
let awayScore = 0
let homeScorebox = document.getElementById("home-score")
let awayScorebox = document.getElementById("away-score")
let homeFouls = 0
let homeFoulsEl = document.getElementById("home-fouls")
let awayFouls = 0
let awayFoulsEl = document.getElementById("away-fouls")

function highlightLeader() {
  if (homeScore > awayScore) {
    homeScorebox.classList.add("highlight")
    awayScorebox.classList.remove("highlight")
  } else if (awayScore > homeScore) {
    awayScorebox.classList.add("highlight")
    homeScorebox.classList.remove("highlight")
  } else {
    homeScorebox.classList.remove("highlight")
    awayScorebox.classList.remove("highlight")
  }
}

function addHome1() {
  homeScore += 1
  homeScoreEl.textContent = homeScore
  highlightLeader()
}

function addHome2() {
  homeScore += 2
  homeScoreEl.textContent = homeScore
  highlightLeader()
}

function addHome3() {
  homeScore += 3
  homeScoreEl.textContent = homeScore
  playSound('score')
  triggerShake('home-score')
    
  // Trigger confetti on big shots or milestone scores
  if (homeScore >= 10 && homeScore - 3 < 10) triggerConfetti()
  highlightLeader()
}

function addAway1() {
  awayScore += 1
  awayScoreEl.textContent = awayScore
  highlightLeader()
}

function addAway2() {
  awayScore += 2
  awayScoreEl.textContent = awayScore
  highlightLeader()
}

function addAway3() {
  awayScore += 3
  awayScoreEl.textContent = awayScore
  playSound('score')
  triggerShake('away-score')
    
  // Trigger confetti on big shots or milestone scores
  if (awayScore >= 10 && awayScore - 3 < 10) triggerConfetti()
  highlightLeader()
}

function newGameBtn() {
  homeScore = 0
  homeScoreEl.textContent = homeScore
  awayScore = 0
  awayScoreEl.textContent = awayScore
  highlightLeader()
  homeFouls = 0
  awayFouls = 0
  homeFoulsEl.textContent = 0
  awayFoulsEl.textContent = 0
}

function addHomeFoul() {
  homeFouls += 1
  homeFoulsEl.textContent = homeFouls
  playSound('foul')
}

function addAwayFoul() {
  awayFouls += 1
  awayFoulsEl.textContent = awayFouls
  playSound('foul')
}

// 1. Synthesize 8-bit Arcade Sound Effects (No external audio files required)
const audioCtx = new (window.AudioContext || window.webkitAudioContext)()

function playSound(type) {
    if (audioCtx.state === 'suspended') audioCtx.resume()
    
    const osc = audioCtx.createOscillator()
    const gain = audioCtx.createGain()
    osc.connect(gain)
    gain.connect(audioCtx.destination)

    if (type === 'score') {
        osc.type = 'square'
        osc.frequency.setValueAtTime(440, audioCtx.currentTime)
        osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.1)
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1)
        osc.start()
        osc.stop(audioCtx.currentTime + 0.1)
    } else if (type === 'foul') {
        osc.type = 'sawtooth'
        osc.frequency.setValueAtTime(150, audioCtx.currentTime)
        osc.frequency.linearRampToValueAtTime(60, audioCtx.currentTime + 0.2)
        gain.gain.setValueAtTime(0.2, audioCtx.currentTime)
        gain.gain.linearRampToValueAtTime(0.01, audioCtx.currentTime + 0.2)
        osc.start()
        osc.stop(audioCtx.currentTime + 0.2)
    }
}

// 2. Screen Shake Trigger
function triggerShake(elementId) {
    const el = document.getElementById(elementId)
    el.classList.add('shake')
    setTimeout(() => el.classList.remove('shake'), 300)
}

// 3. Confetti Explosion
function triggerConfetti() {
    if (typeof confetti === 'function') {
        confetti({
            particleCount: 80,
            spread: 60,
            origin: { y: 0.6 }
        })
    }
}

// Expose functions globally for inline HTML event handlers
window.addHome1 = addHome1
window.addHome2 = addHome2
window.addHome3 = addHome3
window.addAway1 = addAway1
window.addAway2 = addAway2
window.addAway3 = addAway3
window.addHomeFoul = addHomeFoul
window.addAwayFoul = addAwayFoul
window.newGameBtn = newGameBtn