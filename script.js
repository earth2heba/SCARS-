const left = document.querySelector('.sanctuary-left');
const main = document.querySelector('.sanctuary-main');
const right = document.querySelector('.sanctuary-right');
const prev = document.querySelector('.sanctuary-arrow-left');
const next = document.querySelector('.sanctuary-arrow-right');

const photos = [
    left.getAttribute('src'),
    main.getAttribute('src'),
    right.getAttribute('src')
];

let idx = 1;

function showImg() {
    if (idx >= photos.length) idx = 0;
    if (idx < 0) idx = photos.length - 1;

    left.src = photos[(idx - 1 + photos.length) % photos.length];
    main.src = photos[idx];
    right.src = photos[(idx + 1) % photos.length];
}

next.addEventListener('click', () => {
    idx++;
    showImg();
});

prev.addEventListener('click', () => {
    idx--;
    showImg();
});