/**
 * StellarDash | Real-Time Analytics Dashboard
 * Core Logic: Navigation, Data Visualization, & Theme Management
 */

let trafficChart, deviceChart, statBarChart, audienceLineChart;

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Dashboard Components
    initNavigation();
    initTrafficChart();
    initDeviceChart();
    initStatsCharts();
    initSettings();

    // Initial Data loads
    populateTable();
    startRealTimeSimulation();
    initReportDownload();

    // Global Lucide Icon Refresh
    if (window.lucide) lucide.createIcons();
});

/**
 * Section Navigation Handler
 */
function initNavigation() {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            const sectionId = item.getAttribute('data-section');

            // Update Tab Selection
            document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            // Switch Content Section
            document.querySelectorAll('.content-section').forEach(section => {
                section.classList.remove('active');
            });
            const activeSection = document.getElementById(`section-${sectionId}`);
            if (activeSection) {
                activeSection.classList.add('active');
                // Trigger section-specific events
                if (sectionId === 'real-time') triggerRealTimeFeed();
            }
        });
    });
}

/**
 * Statistics Section Charts
 */
function initStatsCharts() {
    // Bar Chart: Revenue vs Projections
    const barCtx = document.getElementById('statBarChart')?.getContext('2d');
    if (barCtx) {
        statBarChart = new Chart(barCtx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Actual Revenue ($)',
                    data: [12000, 19000, 15000, 25000, 22000, 30000],
                    backgroundColor: '#74B9FF',
                    borderRadius: 6
                }, {
                    label: 'Projected ($)',
                    data: [10000, 17000, 18000, 23000, 25000, 28000],
                    backgroundColor: 'rgba(255, 118, 117, 0.2)',
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom' } }
            }
        });
    }

    // Retention Line Chart
    const audCtx = document.getElementById('audienceLineChart')?.getContext('2d');
    if (audCtx) {
        audienceLineChart = new Chart(audCtx, {
            type: 'line',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5'],
                datasets: [{
                    label: 'Retention Rate %',
                    data: [85, 82, 88, 91, 89],
                    borderColor: '#FF7675',
                    backgroundColor: 'rgba(255, 118, 117, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: { y: { beginAtZero: false, min: 70 } }
            }
        });
    }
}

/**
 * Settings Panel & Theme Engine
 */
function initSettings() {
    // 1. Theme Selection
    const swatches = document.querySelectorAll('.theme-swatch');
    swatches.forEach(swatch => {
        swatch.addEventListener('click', () => {
            const theme = swatch.getAttribute('data-theme');

            // UI Toggle
            swatches.forEach(s => s.classList.remove('active'));
            swatch.classList.add('active');

            // Apply Theme to Body
            document.body.className = '';
            if (theme !== 'default') document.body.classList.add(theme);

            // Console confirmation for the user
            console.log(`Theme switched to: ${theme}`);
        });
    });

    // 2. Profile Update Simulation
    const profileForm = document.getElementById('profile-form');
    if (profileForm) {
        profileForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nameInput = document.getElementById('setting-name').value;
            const userLabels = document.querySelectorAll('.user-name');
            userLabels.forEach(label => label.innerText = `Admin ${nameInput.split(' ')[0]}`);

            // Visual feedback
            const btn = profileForm.querySelector('.save-btn');
            const originalText = btn.innerText;
            btn.innerText = 'Settings Saved!';
            btn.style.background = '#2ECC71';

            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.background = '';
            }, 2000);
        });
    }
}

/**
 * Real-Time Feed Generator
 */
let feedInterval;
function triggerRealTimeFeed() {
    if (feedInterval) return; // Don't duplicate intervals

    const stream = document.getElementById('event-stream');
    const logs = [
        "User signed in from Mumbai, IN",
        "New purchase: $450.00 (TXID_882)",
        "API Latency spike detected in US-East",
        "Cache cleared for global-assets",
        "Weekly report generated successfully",
        "Security firewall updated",
        "New comment on Statistics module"
    ];

    feedInterval = setInterval(() => {
        if (!document.getElementById('section-real-time').classList.contains('active')) return;

        const log = logs[Math.floor(Math.random() * logs.length)];
        const li = document.createElement('li');
        li.className = 'event-item';
        li.innerHTML = `<span>${log}</span> <span class="event-time">${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>`;

        stream.prepend(li);
        if (stream.children.length > 6) stream.lastChild.remove();
    }, 3000);
}

/**
 * Core Dashboard Chart: Traffic
 */
function initTrafficChart() {
    const ctx = document.getElementById('trafficChart')?.getContext('2d');
    if (!ctx) return;

    const gradient = ctx.createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, 'rgba(116, 185, 255, 0.4)');
    gradient.addColorStop(1, 'rgba(116, 185, 255, 0.0)');

    trafficChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['10:00', '10:05', '10:10', '10:15', '10:20', '10:25', '10:30'],
            datasets: [{
                label: 'Global Visitors',
                data: [420, 590, 450, 650, 520, 710, 680],
                borderColor: '#74B9FF',
                backgroundColor: gradient,
                fill: true,
                tension: 0.4,
                pointRadius: 4,
                pointBackgroundColor: '#FFF'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } }
        }
    });
}

/**
 * Core Dashboard Chart: Devices
 */
function initDeviceChart() {
    const ctx = document.getElementById('deviceChart')?.getContext('2d');
    if (!ctx) return;

    deviceChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Desktop', 'Mobile', 'Tablet'],
            datasets: [{
                data: [62, 28, 10],
                backgroundColor: ['#74B9FF', '#FF7675', '#FDFBF7'],
                borderColor: '#fff',
                borderWidth: 4
            }]
        },
        options: {
            cutout: '75%',
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom' } }
        }
    });
}

/**
 * General Dashboard Simulation
 */
function startRealTimeSimulation() {
    setInterval(() => {
        // Only update active counters if Dashboard is active
        if (document.getElementById('section-dashboard').classList.contains('active')) {
            const activeUsers = document.getElementById('active-users');
            if (activeUsers) {
                let val = parseInt(activeUsers.innerText.replace(',', ''));
                activeUsers.innerText = (val + Math.floor(Math.random() * 10 - 5)).toLocaleString();
            }
        }
    }, 4000);
}

/**
 * Static Data Population
 */
function populateTable() {
    const body = document.getElementById('activity-body');
    if (!body) return;

    const data = [
        { id: '#TRX-9001', customer: 'Alex Rivera', status: 'Success', amount: '$1,200', time: '2 mins ago' },
        { id: '#TRX-9002', customer: 'Sarah Connor', status: 'Pending', amount: '$850', time: '5 mins ago' },
        { id: '#TRX-9003', customer: 'John Wick', status: 'Success', amount: '$3,400', time: '12 mins ago' },
        { id: '#TRX-9004', customer: 'Priya Jha', status: 'Success', amount: '$2,100', time: '1 hr ago' }
    ];

    body.innerHTML = data.map(row => `
        <tr>
            <td><strong>${row.id}</strong></td>
            <td>${row.customer}</td>
            <td><span class="badge ${row.status === 'Success' ? 'status-success' : 'status-pending'}">${row.status}</span></td>
            <td>${row.amount}</td>
            <td style="color: var(--text-muted); font-size: 13px;">${row.time}</td>
        </tr>
    `).join('');
}

/**
 * Report Generation & Download
 */
function initReportDownload() {
    const downloadBtn = document.getElementById('download-report-btn');
    if (!downloadBtn) return;

    downloadBtn.addEventListener('click', () => {
        const originalText = downloadBtn.innerText;
        downloadBtn.innerHTML = '<span class="loader-inner"></span> Generating...';

        // Mocking a short delay for report generation
        setTimeout(() => {
            const stats = {
                activeUsers: document.getElementById('active-users')?.innerText || 'N/A',
                revenue: document.getElementById('total-revenue')?.innerText || 'N/A',
                sessions: document.getElementById('total-sessions')?.innerText || 'N/A',
                conversion: document.getElementById('conversion-rate')?.innerText || 'N/A'
            };

            const csvContent = "data:text/csv;charset=utf-8,"
                + "Metric,Value\n"
                + `Active Users,${stats.activeUsers}\n`
                + `Total Revenue,${stats.revenue}\n`
                + `Sessions,${stats.sessions}\n`
                + `Conversion Rate,${stats.conversion}\n`
                + `Generated On,${new Date().toLocaleString()}`;

            const encodedUri = encodeURI(csvContent);
            const link = document.createElement("a");
            link.setAttribute("href", encodedUri);
            link.setAttribute("download", `StellarDash_Report_${Date.now()}.csv`);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            downloadBtn.innerText = "Report Downloaded!";
            downloadBtn.style.background = "#2ECC71";

            setTimeout(() => {
                downloadBtn.innerText = originalText;
                downloadBtn.style.background = "";
            }, 2000);
        }, 1500);
    });
}

