const cursor = document.querySelector('.cursor');
const elementosInterativos = document.querySelectorAll('a, button, input, textarea, audio, video');

document.addEventListener('mousemove', (_e) => {
    cursor.style.left = `${_e.clientX}px`;
    cursor.style.top = `${_e.clientY}px`;
});

elementosInterativos.forEach((el) => {
    el.addEventListener('mouseenter', () => {
        cursor.classList.add('ativo');
    });

    el.addEventListener('mouseleave', () => {
        cursor.classList.remove('ativo');
    });
});