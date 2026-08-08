
const arrayContainer = document.getElementById('arrayContainer');
const algoSelect = document.getElementById('algoSelect');
const arraySizeInput = document.getElementById('arraySize');
const sizeValue = document.getElementById('sizeValue');
const speedSelect = document.getElementById('speedSelect');
const generateBtn = document.getElementById('generateBtn');
const startBtn = document.getElementById('startBtn');

const compCountEl = document.getElementById('compCount');
const swapCountEl = document.getElementById('swapCount');
const timeElapsedEl = document.getElementById('timeElapsed');
const timeComplexityEl = document.getElementById('timeComplexity');

let array = [];
let isSorting = false;
let comparisons = 0;
let swaps = 0;
let timerInterval = null;
let startTime = 0;


const getDelay = () => Math.max(5, (101 - parseInt(speedSelect.value)) * 8);


const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));


function generateArray() {
    if (isSorting) return;

    const size = parseInt(arraySizeInput.value);
    array = [];
    arrayContainer.innerHTML = '';
    resetMetrics();

    for (let i = 0; i < size; i++) {
        // Random bar height between 20px and 380px
        const val = Math.floor(Math.random() * 360) + 20;
        array.push(val);

        const bar = document.createElement('div');
        bar.classList.add('bar');
        bar.style.height = `${val}px`;
        arrayContainer.appendChild(bar);
    }
}

function resetMetrics() {
    comparisons = 0;
    swaps = 0;
    compCountEl.textContent = '0';
    swapCountEl.textContent = '0';
    timeElapsedEl.textContent = '0.00s';
    clearInterval(timerInterval);
    updateComplexityText();
}

function startTimer() {
    startTime = performance.now();
    timerInterval = setInterval(() => {
        const elapsed = (performance.now() - startTime) / 1000;
        timeElapsedEl.textContent = `${elapsed.toFixed(2)}s`;
    }, 50);
}

function stopTimer() {
    clearInterval(timerInterval);
}

function updateComplexityText() {
    const algo = algoSelect.value;
    if (algo === 'bubble' || algo === 'selection' || algo === 'insertion') {
        timeComplexityEl.textContent = 'O(n²)';
    }
}

function setControlsDisabled(disabled) {
    isSorting = disabled;
    generateBtn.disabled = disabled;
    startBtn.disabled = disabled;
    arraySizeInput.disabled = disabled;
    algoSelect.disabled = disabled;
}


async function bubbleSort() {
    const bars = arrayContainer.children;
    const n = array.length;

    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (!isSorting) return;

            
            bars[j].classList.add('comparing');
            bars[j + 1].classList.add('comparing');

            comparisons++;
            compCountEl.textContent = comparisons;
            await sleep(getDelay());

            if (array[j] > array[j + 1]) {
               
                bars[j].classList.add('swapping');
                bars[j + 1].classList.add('swapping');

           
                let temp = array[j];
                array[j] = array[j + 1];
                array[j + 1] = temp;

                
                bars[j].style.height = `${array[j]}px`;
                bars[j + 1].style.height = `${array[j + 1]}px`;

                swaps++;
                swapCountEl.textContent = swaps;
                await sleep(getDelay());

                bars[j].classList.remove('swapping');
                bars[j + 1].classList.remove('swapping');
            }

            bars[j].classList.remove('comparing');
            bars[j + 1].classList.remove('comparing');
        }
    
        bars[n - i - 1].classList.add('sorted');
    }
    bars[0].classList.add('sorted');
}


async function selectionSort() {
    const bars = arrayContainer.children;
    const n = array.length;

    for (let i = 0; i < n; i++) {
        let minIdx = i;
        bars[minIdx].classList.add('comparing');

        for (let j = i + 1; j < n; j++) {
            if (!isSorting) return;

            bars[j].classList.add('comparing');
            comparisons++;
            compCountEl.textContent = comparisons;
            await sleep(getDelay());

            if (array[j] < array[minIdx]) {
                bars[minIdx].classList.remove('comparing');
                minIdx = j;
                bars[minIdx].classList.add('comparing');
            } else {
                bars[j].classList.remove('comparing');
            }
        }

        if (minIdx !== i) {
            bars[i].classList.add('swapping');
            bars[minIdx].classList.add('swapping');

            let temp = array[i];
            array[i] = array[minIdx];
            array[minIdx] = temp;

            bars[i].style.height = `${array[i]}px`;
            bars[minIdx].style.height = `${array[minIdx]}px`;

            swaps++;
            swapCountEl.textContent = swaps;
            await sleep(getDelay());

            bars[i].classList.remove('swapping');
            bars[minIdx].classList.remove('swapping');
        }

        bars[minIdx].classList.remove('comparing');
        bars[i].classList.add('sorted');
    }
}


async function insertionSort() {
    const bars = arrayContainer.children;
    const n = array.length;

    bars[0].classList.add('sorted');

    for (let i = 1; i < n; i++) {
        let key = array[i];
        let j = i - 1;

        bars[i].classList.add('comparing');
        await sleep(getDelay());

        while (j >= 0 && array[j] > key) {
            if (!isSorting) return;

            comparisons++;
            compCountEl.textContent = comparisons;

            bars[j].classList.add('swapping');
            bars[j + 1].classList.add('swapping');

            array[j + 1] = array[j];
            bars[j + 1].style.height = `${array[j + 1]}px`;

            swaps++;
            swapCountEl.textContent = swaps;
            await sleep(getDelay());

            bars[j].classList.remove('swapping');
            bars[j + 1].classList.remove('swapping');

            j--;
        }

        array[j + 1] = key;
        bars[j + 1].style.height = `${key}px`;
        bars[i].classList.remove('comparing');

        for (let k = 0; k <= i; k++) {
            bars[k].classList.add('sorted');
        }
    }
}


arraySizeInput.addEventListener('input', () => {
    sizeValue.textContent = arraySizeInput.value;
    generateArray();
});

algoSelect.addEventListener('change', updateComplexityText);
generateBtn.addEventListener('click', generateArray);

startBtn.addEventListener('click', async () => {
    if (isSorting) return;

    setControlsDisabled(true);
    resetMetrics();
    startTimer();

    const algorithm = algoSelect.value;
    if (algorithm === 'bubble') {
        await bubbleSort();
    } else if (algorithm === 'selection') {
        await selectionSort();
    } else if (algorithm === 'insertion') {
        await insertionSort();
    }

    stopTimer();
    setControlsDisabled(false);
});
generateArray();