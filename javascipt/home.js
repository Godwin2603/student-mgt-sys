const togglebtn = document.getElementById('togglebtn')
const main = document.querySelector('.main-section')
const footer = document.querySelector('footer')
togglebtn.addEventListener('click', ()=>{
    main.classList.toggle('hidden')
    footer.classList.toggle('hidden')
    main.scrollIntoView({ behavior: 'smooth' });

})