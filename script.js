const score = document.querySelector('.js-score');
const clicker = document.querySelector('.js-cookie');
const upgrade = document.querySelector('.js-upgrade');

let points = 0
let clickValue = 1

const pointThresholds = [
    { min: 250, size: '44px', color: 'red', weight: 'bold', style: 'normal' },
    { min: 200, size: '38px', color: 'purple', weight: 'bold', style: 'normal' },
    { min: 150, size: '32px', color: 'gold', weight: 'bold', style: 'normal' },
    { min: 100, size: '28px', color: 'orange', weight: 'bold', style: 'italic' },
    { min: 50,  size: '24px', color: 'brown', weight: 'normal', style: 'italic' },
    { min: 0,   size: '16px', color: 'black', weight: 'normal', style: 'normal' } // Noklusējuma stils
];

clicker.addEventListener('click', () => {
    points = points + clickValue 

    score.textContent = points

    // 2. Atrodam pareizo stilu pēc punktiem
    const currentStyle = pointThresholds.find(t => points >= t.min);

    // 3. Piešķiram stilus (vairs nav nekādu if-else!)
    score.style.fontSize = currentStyle.size;
    score.style.color = currentStyle.color;
    score.style.fontWeight = currentStyle.weight;
    score.style.fontStyle = currentStyle.style;
})

upgrade.addEventListener("click", () => {
    if(points < 50){
        alert('NEED MORE POINTS!!!')
    } else {
        points = points - 50
        clickValue = 2
        score.textContent = points
    }
})

