// All canonical angle pairs [degrees, radian_string, radian_decimal]
const ANGLES = [
    [0,   '0',      0],
    [30,  'π/6',    Math.PI/6],
    [45,  'π/4',    Math.PI/4],
    [60,  'π/3',    Math.PI/3],
    [90,  'π/2',    Math.PI/2],
    [120, '2π/3',   2*Math.PI/3],
    [135, '3π/4',   3*Math.PI/4],
    [150, '5π/6',   5*Math.PI/6],
    [180, 'π',      Math.PI],
    [210, '7π/6',   7*Math.PI/6],
    [225, '5π/4',   5*Math.PI/4],
    [240, '4π/3',   4*Math.PI/3],
    [270, '3π/2',   3*Math.PI/2],
    [300, '5π/3',   5*Math.PI/3],
    [315, '7π/4',   7*Math.PI/4],
    [330, '11π/6',  11*Math.PI/6],
    [360, '2π',     2*Math.PI],
];

// Accepted alias strings for each radian value
const RAD_ALIASES = {
    '0':     ['0'],
    'π/6':   ['pi/6', 'π/6'],
    'π/4':   ['pi/4', 'π/4'],
    'π/3':   ['pi/3', 'π/3'],
    'π/2':   ['pi/2', 'π/2'],
    '2π/3':  ['2pi/3', '2π/3'],
    '3π/4':  ['3pi/4', '3π/4'],
    '5π/6':  ['5pi/6', 'π5/6', '5π/6'],
    'π':     ['pi', 'π'],
    '7π/6':  ['7pi/6', '7π/6'],
    '5π/4':  ['5pi/4', '5π/4'],
    '4π/3':  ['4pi/3', '4π/3'],
    '3π/2':  ['3pi/2', '3π/2'],
    '5π/3':  ['5pi/3', '5π/3'],
    '7π/4':  ['7pi/4', '7π/4'],
    '11π/6': ['11pi/6', '11π/6'],
    '2π':    ['2pi', '2π'],
};

let mode = 'mixed';
let correct = 0;
let total = 0;
let current = null; // { deg, radStr, direction: 'toRad'|'toDeg' }

function pickQuestion() {
    const angle = ANGLES[Math.floor(Math.random() * ANGLES.length)];
    let direction;
    if (mode === 'toRad') direction = 'toRad';
    else if (mode === 'toDeg') direction = 'toDeg';
    else direction = Math.random() < 0.5 ? 'toRad' : 'toDeg';

    current = { deg: angle[0], radStr: angle[1], radVal: angle[2], direction };
}

function renderQuestion() {
    const label = document.getElementById('questionLabel');
    const value = document.getElementById('questionValue');
    const input = document.getElementById('answerInput');
    const feedback = document.getElementById('feedback');
    const checkBtn = document.getElementById('checkBtn');
    const nextBtn = document.getElementById('nextBtn');

    if (current.direction === 'toRad') {
        label.textContent = 'Degrees → Radians:';
        value.textContent = current.deg + '°';
        input.placeholder = 'e.g. π/6 or pi/6';
    } else {
        label.textContent = 'Radians → Degrees:';
        value.textContent = current.radStr;
        input.placeholder = 'e.g. 30';
    }

    input.value = '';
    feedback.textContent = '';
    feedback.className = 'feedback';
    checkBtn.style.display = '';
    nextBtn.style.display = 'none';
    input.disabled = false;
    input.focus();
}

function normalise(s) {
    return s.trim().toLowerCase().replace(/\s+/g, '').replace(/×/g, '*');
}

function checkAnswer() {
    const raw = document.getElementById('answerInput').value;
    const feedback = document.getElementById('feedback');
    const checkBtn = document.getElementById('checkBtn');
    const nextBtn = document.getElementById('nextBtn');
    const input = document.getElementById('answerInput');

    if (!raw.trim()) return;

    let isCorrect = false;

    if (current.direction === 'toRad') {
        const ans = normalise(raw);
        const accepted = (RAD_ALIASES[current.radStr] || []).map(normalise);
        isCorrect = accepted.includes(ans);
        if (!isCorrect) {
            feedback.textContent = `✗  ${current.deg}° = ${current.radStr}`;
        } else {
            feedback.textContent = `✓  ${current.deg}° = ${current.radStr}`;
        }
    } else {
        const ans = parseInt(raw.trim(), 10);
        isCorrect = ans === current.deg;
        if (!isCorrect) {
            feedback.textContent = `✗  ${current.radStr} = ${current.deg}°`;
        } else {
            feedback.textContent = `✓  ${current.radStr} = ${current.deg}°`;
        }
    }

    total++;
    if (isCorrect) correct++;
    updateScore();

    feedback.className = 'feedback ' + (isCorrect ? 'correct' : 'wrong');
    input.disabled = true;
    checkBtn.style.display = 'none';
    nextBtn.style.display = '';
}

function nextQuestion() {
    pickQuestion();
    renderQuestion();
}

function updateScore() {
    document.getElementById('scoreText').textContent = `${correct} / ${total}`;
}

document.addEventListener('DOMContentLoaded', function () {
    // Mode buttons
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            mode = this.dataset.mode;
            document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            correct = 0; total = 0;
            updateScore();
            pickQuestion();
            renderQuestion();
        });
    });

    document.getElementById('checkBtn').addEventListener('click', checkAnswer);
    document.getElementById('nextBtn').addEventListener('click', nextQuestion);
    document.getElementById('resetBtn').addEventListener('click', function () {
        correct = 0; total = 0;
        updateScore();
        pickQuestion();
        renderQuestion();
    });

    // Submit on Enter
    document.getElementById('answerInput').addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
            if (document.getElementById('checkBtn').style.display !== 'none') {
                checkAnswer();
            } else {
                nextQuestion();
            }
        }
    });

    pickQuestion();
    renderQuestion();
});
