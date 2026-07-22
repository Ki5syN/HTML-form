
const widget = document.querySelector('.widget');
const btn = document.querySelector('.main-btn');
document.addEventListener('click', onClickWidget)

function onClickWidget(event) {

    if(event.target !== btn) return;

    btn.classList.add('hidden');
    widget.classList.remove('hidden')


}