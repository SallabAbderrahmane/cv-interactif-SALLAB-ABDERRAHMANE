const links=document.querySelectorAll('a[href^="#"]');
links.forEach(l=>{
  l.addEventListener('click',e=>{
    e.preventDefault();
    const t=document.querySelector(l.getAttribute('href'));
    if(t){
      window.scrollTo({top:t.offsetTop-20,behavior:'smooth'});
    }
  });
});
const form=document.querySelector('form');
if(form){
  form.addEventListener('submit',e=>{
    e.preventDefault();
    alert('Message envoyé');
  });
}
