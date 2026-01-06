setInterval(() => {
    let day = new Date();
    let hh = day.getHours() * 30; // 360/12 = 30 deg per hour
    let mm = day.getMinutes() * 6; // 360/60 = 6 deg per minute
    let ss = day.getSeconds() * 6; // 6 deg per second

    // Rotate Hands
    document.getElementById('hr').style.transform = `rotateZ(${hh + (mm/12)}deg)`;
    document.getElementById('mn').style.transform = `rotateZ(${mm}deg)`;
    document.getElementById('sc').style.transform = `rotateZ(${ss}deg)`;

    // Digital Time Logic
    let hours = day.getHours().toString().padStart(2, '0');
    let minutes = day.getMinutes().toString().padStart(2, '0');
    let seconds = day.getSeconds().toString().padStart(2, '0');
    
    document.getElementById('time-text').innerHTML = `${hours}:${minutes}:${seconds}`;
    
    // Date Logic
    let options = { year: 'numeric', month: 'short', day: '2-digit' };
    document.getElementById('date-text').innerHTML = day.toLocaleDateString('en-US', options);
}, 1000);