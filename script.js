let i = 0; const h = document.querySelectorAll('.hoja');
function pasar(n) {
    h[i].classList.remove('activa');
    i = (i + n + h.length) % h.length;
    h[i].classList.add('activa');
}