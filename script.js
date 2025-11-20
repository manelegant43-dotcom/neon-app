document.addEventListener('DOMContentLoaded', function() {
    const submitBtn = document.getElementById('submitBtn');
    const resultDiv = document.getElementById('result');
    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');
    const serviceSelect = document.getElementById('service');
    const dateInput = document.getElementById('date');
    const timeSelect = document.getElementById('time');
    const stylistSelect = document.getElementById('stylist');
    const bookingsContainer = document.getElementById('bookingsContainer');
    
    // Sätt minsta datum till idag
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    
    // Generera tillgängliga tider
    function generateTimeSlots() {
        timeSelect.innerHTML = '<option value="">Välj tid</option>';
        const times = [];
        
        // Generera tider från 09:00 till 17:30 med 30 minuters intervall
        for (let hour = 9; hour <= 17; hour++) {
            for (let minute = 0; minute < 60; minute += 30) {
                if (hour === 17 && minute === 30) break; // Sista tid 17:30
                const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
                times.push(timeString);
            }
        }
        
        times.forEach(time => {
            const option = document.createElement('option');
            option.value = time;
            option.textContent = time;
            timeSelect.appendChild(option);
        });
    }
    
    // Ladda sparade bokningar från localStorage
    function loadBookings() {
        const bookings = JSON.parse(localStorage.getItem('frisorBookings')) || [];
        displayBookings(bookings);
    }
    
    // Visa bokningar
    function displayBookings(bookings) {
        bookingsContainer.innerHTML = '';
        
        if (bookings.length === 0) {
            bookingsContainer.innerHTML = '<p style="text-align: center; color: #6666aa;">Inga bokningar ännu</p>';
            return;
        }
        
        bookings.forEach((booking, index) => {
            const bookingElement = document.createElement('div');
            bookingElement.className = 'booking-item';
            bookingElement.innerHTML = `
                <div class="booking-service">${getServiceName(booking.service)}</div>
                <div class="booking-details">
                    ${booking.date} kl ${booking.time} | ${booking.stylistName} | ${booking.name}
                </div>
                <button class="delete-btn" data-index="${index}">Avboka</button>
            `;
            bookingsContainer.appendChild(bookingElement);
        });
        
        // Lägg till event listeners för avbokningsknappar
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                deleteBooking(index);
            });
        });
    }
    
    // Ta bort bokning
    function deleteBooking(index) {
        const bookings = JSON.parse(localStorage.getItem('frisorBookings')) || [];
        bookings.splice(index, 1);
        localStorage.setItem('frisorBookings', JSON.stringify(bookings));
        loadBookings();
        showResult('Bokningen har avbokats!', '#ff3333');
    }
    
    // Hämta service namn
    function getServiceName(serviceKey) {
        const services = {
            'klippning': 'Herklippning',
            'färgning': 'Hårfärgning',
            'balayage': 'Balayage',
            'skägg': 'Skägghållning',
            'packning': 'Hårbottenpackning'
        };
        return services[serviceKey] || serviceKey;
    }
    
    // Hämta frisör namn
    function getStylistName(stylistKey) {
        const stylists = {
            'anna': 'Anna',
            'mikael': 'Mikael',
            'sara': 'Sara'
        };
        return stylists[stylistKey] || stylistKey;
    }
    
    // Visa resultat
    function showResult(message, color = '#00ccff') {
        resultDiv.textContent = message;
        resultDiv.style.textShadow = `0 0 10px ${color}, 0 0 20px ${color}`;
        resultDiv.classList.add('active');
        
        setTimeout(() => {
            resultDiv.classList.remove('active');
        }, 5000);
    }
    
    // Validera formulär
    function validateForm() {
        if (nameInput.value.trim() === '') {
            showResult('Vänligen ange ditt namn!', '#ff3333');
            return false;
        }
        
        if (phoneInput.value.trim() === '') {
            showResult('Vänligen ange ditt telefonnummer!', '#ff3333');
            return false;
        }
        
        if (serviceSelect.value === '') {
            showResult('Vänligen välj en behandling!', '#ff3333');
            return false;
        }
        
        if (dateInput.value === '') {
            showResult('Vänligen välj ett datum!', '#ff3333');
            return false;
        }
        
        if (timeSelect.value === '') {
            showResult('Vänligen välj en tid!', '#ff3333');
            return false;
        }
        
        if (stylistSelect.value === '') {
            showResult('Vänligen välj en frisör!', '#ff3333');
            return false;
        }
        
        return true;
    }
    
    // Hantera bokning
    submitBtn.addEventListener('click', function() {
        if (!validateForm()) return;
        
        const booking = {
            name: nameInput.value.trim(),
            phone: phoneInput.value.trim(),
            service: serviceSelect.value,
            serviceName: getServiceName(serviceSelect.value),
            date: dateInput.value,
            time: timeSelect.value,
            stylist: stylistSelect.value,
            stylistName: getStylistName(stylistSelect.value),
            timestamp: new Date().toISOString()
        };
        
        // Spara bokning
        const bookings = JSON.parse(localStorage.getItem('frisorBookings')) || [];
        bookings.push(booking);
        localStorage.setItem('frisorBookings', JSON.stringify(bookings));
        
        // Visa bekräftelse
        showResult(`Tack ${booking.name}! Din bokning är bekräftad för ${booking.date} kl ${booking.time} med ${booking.stylistName}`, '#33ff99');
        
        // Uppdatera bokningslistan
        loadBookings();
        
        // Återställ formuläret (valfritt)
        nameInput.value = '';
        phoneInput.value = '';
        serviceSelect.value = '';
        dateInput.value = '';
        timeSelect.value = '';
        stylistSelect.value = '';
    });
    
    // Initiera appen
    generateTimeSlots();
    loadBookings();
    
    // Lägg till hover-effekt för input-fält
    const inputs = document.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.style.boxShadow = '0 0 10px rgba(0, 204, 255, 0.5)';
        });
        
        input.addEventListener('blur', function() {
            this.style.boxShadow = 'none';
        });
    });
});