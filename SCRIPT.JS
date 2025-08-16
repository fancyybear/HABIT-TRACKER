const quotes = [
            "Success is the sum of small efforts repeated day in and day out. - Robert Collier",
            "We are what we repeatedly do. Excellence, then, is not an act, but a habit. - Aristotle",
            "The secret of getting ahead is getting started. - Mark Twain",
            "A journey of a thousand miles begins with a single step. - Lao Tzu",
            "The only impossible journey is the one you never begin. - Tony Robbins",
            "Motivation is what gets you started. Habit is what keeps you going. - Jim Ryun",
            "Champions don't become champions in the ring. They become champions in their training. - Muhammad Ali",
            "The groundwork for all happiness is good health. - Leigh Hunt",
            "Take care of your body. It's the only place you have to live. - Jim Rohn",
            "Every master was once a disaster. - T. Harv Eker"
        ];
        let habits = [];
        function toggleTheme() {
            const body = document.body;
            const themeToggle = document.getElementById('themeToggle');
            const currentTheme = body.getAttribute('data-theme');
            
            if (currentTheme === 'dark') {
                body.setAttribute('data-theme', 'light');
                themeToggle.textContent = '☀️';
            } else {
                body.setAttribute('data-theme', 'dark');
                themeToggle.textContent = '🌙';
            }
        }
        function addHabit(event) {
            event.preventDefault();
            
            const habitName = document.getElementById('habitName').value.trim();
            const habitGoal = parseInt(document.getElementById('habitGoal').value);
            
            if (!habitName) return;
            
            const newHabit = {
                id: Date.now(),
                name: habitName,
                goal: habitGoal,
                completed: 0,
                streak: 0,
                lastCompleted: null,
                createdAt: new Date().toISOString()
            };
            
            habits.push(newHabit);
            document.getElementById('habitName').value = '';
            document.getElementById('habitGoal').value = '1';
            renderHabits();
        }

        // Delete habit
        function deleteHabit(id) {
            habits = habits.filter(habit => habit.id !== id);
            renderHabits();
        }

        // Log habit completion
        function logHabit(id) {
            const habit = habits.find(h => h.id === id);
            if (!habit) return;
            
            const today = new Date().toDateString();
            const lastCompleted = habit.lastCompleted ? new Date(habit.lastCompleted).toDateString() : null;
            
            // Check if already completed today
            if (lastCompleted === today) {
                return;
            }
            
            habit.completed++;
            habit.lastCompleted = new Date().toISOString();
            
            // Update streak
            if (lastCompleted === new Date(Date.now() - 86400000).toDateString()) {
                habit.streak++;
            } else if (lastCompleted !== today) {
                habit.streak = 1;
            }
            
            renderHabits();
            showMotivationModal();
            
            // Add completion animation
            const habitCard = document.querySelector(`[data-habit-id="${id}"]`);
            if (habitCard) {
                habitCard.classList.add('completed');
                setTimeout(() => habitCard.classList.remove('completed'), 600);
            }
        }

        // Show motivational quote modal
        function showMotivationModal() {
            const modal = document.getElementById('motivationModal');
            const quote = document.getElementById('motivationQuote');
            const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
            
            quote.textContent = randomQuote;
            modal.style.display = 'block';
            
            // Auto close after 3 seconds
            setTimeout(() => {
                closeModal();
            }, 3000);
        }

        // Close modal
        function closeModal() {
            const modal = document.getElementById('motivationModal');
            modal.style.display = 'none';
        }

        // Calculate progress percentage
        function calculateProgress(completed, goal) {
            return Math.min((completed / goal) * 100, 100);
        }

        // Check if habit was completed today
        function isCompletedToday(habit) {
            if (!habit.lastCompleted) return false;
            const today = new Date().toDateString();
            const lastCompleted = new Date(habit.lastCompleted).toDateString();
            return today === lastCompleted;
        }

        // Render all habits
        function renderHabits() {
            const container = document.getElementById('habitsContainer');
            
            if (habits.length === 0) {
                container.innerHTML = `
                    <div class="empty-state">
                        <div class="empty-icon">🌱</div>
                        <h3>No habits yet!</h3>
                        <p>Add your first habit above to start building better routines.</p>
                    </div>
                `;
                return;
            }
            
            container.innerHTML = habits.map(habit => {
                const progress = calculateProgress(habit.completed, habit.goal);
                const completedToday = isCompletedToday(habit);
                
                return `
                    <div class="habit-card" data-habit-id="${habit.id}">
                        <div class="habit-header">
                            <h3 class="habit-name">${habit.name}</h3>
                            <div class="habit-streak">🔥 ${habit.streak} day${habit.streak !== 1 ? 's' : ''}</div>
                        </div>
                        
                        <div class="progress-container">
                            <div class="progress-label">
                                <span>Progress</span>
                                <span>${habit.completed}/${habit.goal}</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: ${progress}%"></div>
                            </div>
                        </div>
                        
                        <div class="habit-actions">
                            <button class="btn btn-success" onclick="logHabit(${habit.id})" ${completedToday ? 'disabled' : ''}>
                                ${completedToday ? '✅ Done Today' : '✓ Complete'}
                            </button>
                            <button class="btn btn-danger" onclick="deleteHabit(${habit.id})">🗑️ Delete</button>
                        </div>
                    </div>
                `;
            }).join('');
        }
        window.onclick = function(event) {
            const modal = document.getElementById('motivationModal');
            if (event.target === modal) {
                closeModal();
            }
        }
        renderHabits();