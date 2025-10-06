

document.addEventListener('DOMContentLoaded', function(){
    document.getElementById('year').textContent = new Date().getFullYear();
  
    const menuBtn = document.getElementById('menuBtn');
    const navLinks = document.getElementById('navLinks');
    menuBtn.addEventListener('click', function(){
      document.body.classList.toggle('menu-open');
    });
  
    navLinks.querySelectorAll('a').forEach(a=>{
      a.addEventListener('click', ()=> document.body.classList.remove('menu-open'));
    });
  });
  
  function handleSubmit(e){
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const msg = document.getElementById('message').value.trim();
    if(!name || !email || !msg){ alert('Please fill all fields.'); return false; }
  
    alert('Thank you, ' + name + '! Your message was received. We will contact you soon.');
    document.getElementById('contactForm').reset();
    return false;
  }
  