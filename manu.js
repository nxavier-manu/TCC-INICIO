        document.addEventListener('DOMContentLoaded', function() {
            const chartContainer = document.getElementById('mainChart');
            const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'];
            const values = [0, 0, 0, 0, 0, 0];
            const maxValue = Math.max(...values);
            const spacing = 40;
            
            months.forEach((month, index) => {
                const barContainer = document.createElement('div');
                barContainer.className = 'inline-block text-center mr-4';
                barContainer.style.width = '40px';
                
                const barHeight = (values[index] / maxValue) * 180;
                const bar = document.createElement('div');
                bar.className = 'chart-bar mx-auto';
                bar.style.height = `${barHeight}px`;
                bar.title = `R$ ${values[index].toLocaleString()}`;
                
                const label = document.createElement('div');
                label.className = 'text-xs text-gray-500 mt-1';
                label.textContent = month;
                
                barContainer.appendChild(bar);
                barContainer.appendChild(label);
                chartContainer.appendChild(barContainer);
            });
            
          
            for (let i = 0; i <= 4; i++) {
                const line = document.createElement('div');
                line.className = 'absolute left-0 right-0 border-t border-gray-200';
                line.style.bottom = `${i * 50}px`;
                chartContainer.appendChild(line);
                
                const valueLabel = document.createElement('div');
                valueLabel.className = 'absolute text-xs text-gray-500';
                valueLabel.style.right = '-30px';
                valueLabel.style.bottom = `${i * 50 - 6}px`;
                valueLabel.textContent = `R$ ${Math.round((maxValue / 4) * (4 - i)).toLocaleString()}`;
                chartContainer.appendChild(valueLabel);
            }
        });