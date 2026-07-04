// Mobile Navigation
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Smooth Scrolling
function scrollTo(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

// Season Cards
document.querySelectorAll('.season-card').forEach(card => {
    card.addEventListener('click', () => {
        const season = card.dataset.season;
        alert(`🌱 ${season} Season Guide:
        
✅ Best Crops: Listed above
💰 Estimated Cost: Shown in card
🌡️ Ideal Temperature: 25-35°C
💧 Water Requirement: High/Medium
⏰ Harvest Time: 90-150 days

Pro Tip: Test soil pH before planting!`);
    });
});

// Pest Detection
const uploadArea = document.getElementById('uploadArea');
const imageInput = document.getElementById('imageInput');
const preview = document.getElementById('preview');
const analyzeBtn = document.getElementById('analyzeBtn');
const loading = document.getElementById('loading');
const result = document.getElementById('result');

// Upload functionality
uploadArea.addEventListener('click', () => imageInput.click());

uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('dragover');
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('dragover');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    const files = e.dataTransfer.files;
    if (files.length) handleImage(files[0]);
});

imageInput.addEventListener('change', (e) => {
    if (e.target.files[0]) handleImage(e.target.files[0]);
});

function handleImage(file) {
    if (file.size > 5 * 1024 * 1024) {
        alert('File too large! Max 5MB');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = (e) => {
        preview.src = e.target.result;
        preview.hidden = false;
        analyzeBtn.hidden = false;
    };
    reader.readAsDataURL(file);
}

// AI Analysis Simulation
analyzeBtn.addEventListener('click', async () => {
    loading.hidden = false;
    analyzeBtn.hidden = true;
    result.hidden = true;

    await new Promise(resolve => setTimeout(resolve, 3500));

    // Comprehensive pest database
    const pests = [
        {
            name: "Rice Stem Borer",
            confidence: 94,
            damage: "Larvae bore into stems causing 'dead hearts'",
            treatment: "Chlorpyrifos 20% EC (2ml/liter) OR Cartap Hydrochloride 4G (10kg/acre)",
            cost: "₹800-1200/acre",
            precaution: "Apply at tillering stage, 7-10 days interval"
        },
        {
            name: "Aphids",
            confidence: 89,
            damage: "Suck plant sap, transmit viruses",
            treatment: "Imidacloprid 17.8% SL (0.3ml/liter) OR Neem oil (3ml/liter)",
            cost: "₹400-700/acre",
            precaution: "Apply early morning/evening"
        },
        {
            name: "Fruit Borer",
            confidence: 91,
            damage: "Bores into fruits causing rotting",
            treatment: "Spinosad 45% SC (0.5ml/liter) OR Indoxacarb 14.5% WG (1g/liter)",
            cost: "₹1200-1800/acre",
            precaution: "Alternate with different chemicals"
        },
        {
            name: "Healthy Plant",
            confidence: 98,
            damage: "No pests detected",
            treatment: "Continue regular monitoring",
            cost: "₹0",
            precaution: "Maintain good farm hygiene"
        }
    ];

    const pest = pests[Math.floor(Math.random() * pests.length)];
    
    result.innerHTML = `
        <h3><i class="fas fa-${pest.name === 'Healthy Plant' ? 'check-circle' : 'exclamation-triangle'}"></i> ${pest.name}</h3>
        <p><strong>AI Confidence:</strong> ${pest.confidence}%</p>
        <div class="treatment">
            <h4>💊 Recommended Treatment:</h4>
            <p>${pest.treatment}</p>
            <p><strong>Cost:</strong> ${pest.cost}</p>
            <p><strong>Application:</strong> ${pest.precaution}</p>
        </div>
        <div class="damage">
            <h4>🐛 Damage Symptoms:</h4>
            <p>${pest.damage}</p>
        </div>
        <p><em>⚠️ Always read pesticide labels & follow safety guidelines</em></p>
    `;
    
    result.className = `result ${pest.name === 'Healthy Plant' ? 'success' : 'danger'}`;
    result.hidden = false;
    loading.hidden = true;
});

// Fertilizer Cards
document.querySelectorAll('.fert-card').forEach(card => {
    card.addEventListener('click', () => {
        const type = card.dataset.type;
        const details = {
            npk: "NPK 14-28-14: Apply 50kg/acre at planting. Provides balanced nutrition for cereals.",
            urea: "Urea: Top dress 40kg/acre at 30-35 days. Nitrogen for vegetative growth.",
            dap: "DAP: Basal application 50kg/acre. Phosphorus for roots & early growth.",
            organic: "Organic: 2-5 tons/acre. Improves soil structure & microbial activity."
        };
        alert(`📋 ${card.querySelector('h3').textContent}\n\n${details[type]}\n\n💡 Pro Tip: Always do soil test first!`);
    });
});

// Weather (Mock data - replace with real API)
function updateWeather() {
    // Mock weather data
    document.getElementById('currentTemp').textContent = '28°C';
    document.getElementById('currentCondition').textContent = 'Partly Cloudy';
    document.getElementById('humidity').textContent = '68%';
    document.getElementById('wind').textContent = '12 km/h';

    document.getElementById('forecastDays').innerHTML = `
        <div class="forecast-day">
            <strong>Tomorrow</strong><br>🌤️ 30°C / 22°C
        </div>
        <div class="forecast-day">
            <strong>Wed</strong><br>🌧️ 27°C / 20°C
        </div>
        <div class="forecast-day">
            <strong>Thu</strong><br>☀️ 32°C / 24°C
        </div>
    `;
}

// Initialize
updateWeather();
setInterval(updateWeather, 60000); // Update every minute

// Weather API (Free)
const apiKey = 'YOUR_OPENWEATHER_KEY';
fetch(`https://api.openweathermap.org/data/2.5/weather?q=Delhi&appid=${apiKey}&units=metric`)

