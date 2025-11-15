 const generateBtn = document.getElementById('generateBtn');
        const colorDisplay = document.getElementById('colorDisplay');
        const colorValue = document.getElementById('colorValue');
        const colorHistory = document.getElementById('colorHistory');
        
        let colorHistoryArray = [];
        
        generateBtn.addEventListener('click', function() {
            const randomColor = getRandomColor();
            
            // Update the display
            colorDisplay.style.backgroundColor = randomColor;
            colorValue.textContent = randomColor;
            
            // Add to history
            addToHistory(randomColor);
            
            // Add animation effect
            colorDisplay.style.transform = 'scale(1.05)';
            setTimeout(() => {
                colorDisplay.style.transform = 'scale(1)';
            }, 300);
        });
        
        function getRandomColor() {
            const red = Math.floor(Math.random() * 256);
            const green = Math.floor(Math.random() * 256);
            const blue = Math.floor(Math.random() * 256);
            
            return `rgb(${red}, ${green}, ${blue})`;
        }
        
        function addToHistory(color) {
            // Add to the beginning of the array
            colorHistoryArray.unshift(color);
            
            // Keep only the last 6 colors
            if (colorHistoryArray.length > 6) {
                colorHistoryArray.pop();
            }
            
            // Update the history display
            updateHistoryDisplay();
        }
        
        function updateHistoryDisplay() {
            colorHistory.innerHTML = '';
            
            colorHistoryArray.forEach(color => {
                const historyItem = document.createElement('div');
                historyItem.className = 'color-history-item';
                historyItem.style.backgroundColor = color;
                
                historyItem.addEventListener('click', function() {
                    colorDisplay.style.backgroundColor = color;
                    colorValue.textContent = color;
                    
                    // Add animation effect
                    colorDisplay.style.transform = 'scale(1.05)';
                    setTimeout(() => {
                        colorDisplay.style.transform = 'scale(1)';
                    }, 300);
                });
                
                colorHistory.appendChild(historyItem);
            });
        }
        
        // Generate an initial color on page load
        window.addEventListener('load', function() {
            const initialColor = getRandomColor();
            colorDisplay.style.backgroundColor = initialColor;
            colorValue.textContent = initialColor;
            addToHistory(initialColor);
        });