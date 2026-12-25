const model=document.querySelector('.model');
model.querySelectorAll('button').forEach(button=>button.onclick=()=>{
 model.querySelector('[aria-pressed=true]').setAttribute('aria-pressed','false');
 button.setAttribute('aria-pressed','true');
 model.querySelector('strong').textContent=button.textContent;
 model.querySelector('[aria-live] p').textContent=button.dataset.note
});
const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){e.target.classList.add('seen');reveal.unobserve(e.target)}
}),{threshold:.12});
document.querySelectorAll('.model,.repair,.journey,.roads').forEach(n=>reveal.observe(n));
