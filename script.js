let selectedEvents = [];
let currentFilter = 'all';


document.addEventListener('DOMContentLoaded', () => {
    renderEvents();
    setupFilters();
    setupGenerateButton();
    updateStats();
});


function renderEvents() {
    const grid = document.getElementById('eventsGrid');
    const filteredEvents = currentFilter === 'all' 
        ? festivalEvents 
        : festivalEvents.filter(e => e.category === currentFilter);
    
    grid.innerHTML = filteredEvents.map(event => `
        <div class="event-card ${selectedEvents.includes(event.id) ? 'selected' : ''}" 
             onclick="toggleEvent(${event.id})">
            <div class="event-category">${event.category}</div>
            <div class="event-title">${event.title}</div>
            <div class="event-description">${event.description}</div>
            <div class="event-details">
                <div class="event-detail"> ${event.time}</div>
                <div class="event-detail"> ${event.location}</div>
            </div>
        </div>
    `).join('');
}


function setupFilters() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.category;
            renderEvents();
        });
    });
}


function toggleEvent(eventId) {
    const index = selectedEvents.indexOf(eventId);
    if (index > -1) {
        selectedEvents.splice(index, 1);
    } else {
        selectedEvents.push(eventId);
    }
    renderEvents();
    updateStats();
    updateGenerateButton();
}

function updateStats() {
    const selected = festivalEvents.filter(e => selectedEvents.includes(e.id));
    const totalDuration = selected.reduce((sum, e) => sum + e.duration, 0);
    const categories = [...new Set(selected.map(e => e.category))];
    
    document.getElementById('totalEvents').textContent = selected.length;
    document.getElementById('totalDuration').textContent = totalDuration;
    document.getElementById('categoriesCount').textContent = categories.length;
}

function updateGenerateButton() {
    const btn = document.getElementById('generateBtn');
    btn.disabled = selectedEvents.length < 2;
}

function setupGenerateButton() {
    document.getElementById('generateBtn').addEventListener('click', generateSchedules);
}

function generateSchedules() {
    const selected = festivalEvents.filter(e => selectedEvents.includes(e.id));
    const schedules = [
        generateScheduleByPriority(selected),
        generateScheduleByTime(selected),
        generateScheduleByCategory(selected)
    ];
    
    renderSchedules(schedules);
}

function generateScheduleByPriority(events) {
    const sorted = [...events].sort((a, b) => a.startHour - b.startHour);
    const schedule = [];
    
    sorted.forEach(event => {
        const hasConflict = schedule.some(e => 
            (event.startHour >= e.startHour && event.startHour < e.startHour + e.duration) ||
            (event.startHour + event.duration > e.startHour && event.startHour < e.startHour)
        );
        
        if (!hasConflict) {
            schedule.push(event);
        }
    });
    
    return {
        name: "Максимум событий",
        description: "Максимальное количество мероприятий без конфликтов",
        events: schedule
    };
}

function generateScheduleByTime(events) {
    const sorted = [...events].sort((a, b) => a.startHour - b.startHour);
    const schedule = [];
    
    for (const event of sorted) {
        const hasConflict = schedule.some(e => 
            (event.startHour >= e.startHour && event.startHour < e.startHour + e.duration) ||
            (event.startHour + event.duration > e.startHour && event.startHour < e.startHour)
        );
        
        if (!hasConflict) {
            schedule.push(event);
        }
        
        if (schedule.length >= Math.min(5, events.length)) break;
    }
    
    return {
        name: "Ранний старт",
        description: "Приоритет ранним мероприятиям",
        events: schedule
    };
}

function generateScheduleByCategory(events) {
    const byCategory = {};
    events.forEach(e => {
        if (!byCategory[e.category]) byCategory[e.category] = [];
        byCategory[e.category].push(e);
    });
    
    const selected = [];
    const categories = Object.keys(byCategory);
    
    while (selected.length < events.length) {
        let added = false;
        for (const category of categories) {
            const available = byCategory[category].filter(e => {
                const hasConflict = selected.some(s => 
                    (e.startHour >= s.startHour && e.startHour < s.startHour + s.duration) ||
                    (e.startHour + e.duration > s.startHour && e.startHour < s.startHour)
                );
                return !hasConflict && !selected.includes(e);
            });
            
            if (available.length > 0) {
                selected.push(available[0]);
                added = true;
            }
        }
        if (!added) break;
    }
    
    return {
        name: "Разнообразие",
        description: "Равномерное распределение по категориям",
        events: selected.sort((a, b) => a.startHour - b.startHour)
    };
}

function renderSchedules(schedules) {
    const container = document.getElementById('schedulesContainer');
    container.innerHTML = schedules.map((schedule, index) => `
        <div class="schedule-card">
            <div class="schedule-header">
                <div class="schedule-title">${schedule.name}</div>
                <div class="schedule-meta">
                    ${schedule.description} • ${schedule.events.length} событий
                </div>
            </div>
            <div class="schedule-events">
                ${schedule.events.map(event => `
                    <div class="schedule-event">
                        <div class="schedule-event-title">${event.title}</div>
                        <div class="schedule-event-time"> ${event.time}</div>
                        <div class="schedule-event-location"> ${event.location}</div>
                    </div>
                `).join('')}
            </div>
            <button class="btn-save" onclick="saveSchedule(${index})">
                Сохранить маршрут
            </button>
        </div>
    `).join('');
    
    container.scrollIntoView({ behavior: 'smooth' });
}

function saveSchedule(index) {
    alert('Маршрут успешно сохранён! ');
}
