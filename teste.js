        function togglePassword(id) {
            const input = document.getElementById(id);
            const icon = input.nextElementSibling.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.replace('fa-eye', 'fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.replace('fa-eye-slash', 'fa-eye');
            }
        }
        
        document.getElementById('registerForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = document.getElementById('submitBtn');
            const btnText = document.getElementById('btnText');
            const btnSpinner = document.getElementById('btnSpinner');
            const password = document.getElementById('password');
            const confirmPassword = document.getElementById('confirmPassword');
            
            if (password.value !== confirmPassword.value) {
                password.classList.add('border-red-500', 'shake');
                confirmPassword.classList.add('border-red-500', 'shake');
                
                setTimeout(() => {
                    password.classList.remove('shake');
                    confirmPassword.classList.remove('shake');
                }, 500);
                
                return;
            }
            
            submitBtn.disabled = true;
            btnText.textContent = 'Processando...';
            btnSpinner.classList.remove('hidden');
            
            setTimeout(() => {
                document.getElementById('successModal').classList.remove('hidden');
                
                submitBtn.disabled = false;
                btnText.textContent = 'Cadastrar';
                btnSpinner.classList.add('hidden');
            }, 1500);
        });
        
        function closeModal() {
            document.getElementById('successModal').classList.add('hidden');
            setTimeout(() => {
                window.location.href = '#';
            }, 300);
        }