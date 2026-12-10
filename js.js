const lista = document.querySelector('.listalojas');

const esquerda = document.querySelector('.setaesquerda');

const direita = document.querySelector('.setadireita');


direita.addEventListener('click', function() {
    lista.scrollLeft += 200;
});


esquerda.addEventListener('click', function() {
    lista.scrollLeft -= 200;
});