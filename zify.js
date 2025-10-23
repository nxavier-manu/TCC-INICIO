 Toggle password visibility 
  const togglePassword = document.getElementById('togglePassword');
const password = document.getElementById('password'); 
togglePassword.addEventListener('click', function () {
    const type = password.getAttribute('type') === 'password' ? 'text' : 'password';
    password.setAttribute('type', type); this.innerHTML = type === 'password' ? '<i class="fas fa-eye"></i>' :
        '<i class="fas fa-eye-slash"></i>';
});  
  Form submission handling  const loginForm = document.getElementById('loginForm');
loginForm.addEventListener('submit', function (e) { e.preventDefault();
    const email = document.getElementById('email').value; 
    const password = document.getElementById('password').value;                    
    if(email && password) {                  
 alert('Login realizado com sucesso! Redirecionando...');          
window.location.href = 'dashboard.html';     
         } 
 else { 
    alert('Por favor, preencha todos os campos!'); 
 }
});