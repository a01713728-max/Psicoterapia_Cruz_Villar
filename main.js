/* =========================================
   DINÁMICA DE NAVBAR & ACTIVE LINKS
   ========================================= */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

/* =========================================
   SCROLL REVEAL (ANIMACIONES SUAVES)
   ========================================= */
const reveals = document.querySelectorAll('.reveal');
const revealOnScroll = () => {
    for (let i = 0; i < reveals.length; i++) {
        let windowHeight = window.innerHeight;
        let elementTop = reveals[i].getBoundingClientRect().top;
        let elementVisible = 100;
        
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add('active');
        }
    }
};
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

/* =========================================
   SISTEMA DEL CALENDARIO INTERACTIVO
   ========================================= */
const monthYearDisplay = document.getElementById('month-year-display');
const daysContainer = document.getElementById('days-container');
const prevMonthBtn = document.getElementById('prev-month');
const nextMonthBtn = document.getElementById('next-month');

let currentDate = new Date();
let selectedDateStr = "";
let selectedTimeStr = "";

const months = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", 
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

function renderCalendar() {
    daysContainer.innerHTML = "";
    let year = currentDate.getFullYear();
    let month = currentDate.getMonth();

    monthYearDisplay.innerText = `${months[month]} ${year}`;

    let firstDayIndex = new Date(year, month, 1).getDay();
    let lastDay = new Date(year, month + 1, 0).getDate();

    // Rellenar espacios vacíos del mes anterior
    for (let i = 0; i < firstDayIndex; i++) {
        let emptyDiv = document.createElement('div');
        emptyDiv.classList.add('day', 'empty');
        daysContainer.appendChild(emptyDiv);
    }

    // Crear días del mes actual
    let today = new Date();
    for (let day = 1; day <= lastDay; day++) {
        let dayDiv = document.createElement('div');
        dayDiv.classList.add('day');
        dayDiv.innerText = day;

        // Deshabilitar días pasados por ética de agendamiento
        let checkDate = new Date(year, month, day);
        if (checkDate < today && checkDate.toDateString() !== today.toDateString()) {
            dayDiv.classList.add('disabled');
        } else {
            dayDiv.addEventListener('click', () => {
                document.querySelectorAll('.day').forEach(d => d.classList.remove('selected'));
                dayDiv.classList.add('selected');
                selectedDateStr = `${day} de ${months[month]}, ${year}`;
            });
        }
        daysContainer.appendChild(dayDiv);
    }
}

prevMonthBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
});

nextMonthBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
});

// Inicializar el calendario
renderCalendar();

// Control de Slots de Horas
const slots = document.querySelectorAll('.slot');
slots.forEach(slot => {
    slot.addEventListener('click', () => {
        slots.forEach(s => s.classList.remove('selected'));
        slot.classList.add('selected');
        selectedTimeStr = slot.getAttribute('data-time');
    });
});

/* =========================================
   GENERADOR AUTOMÁTICO DE ENLACE DE WHATSAPP
   ========================================= */
const form = document.getElementById('appointment-form');
if(form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        if (!selectedDateStr) {
            alert("Por favor, selecciona una fecha en el calendario.");
            return;
        }
        if (!selectedTimeStr) {
            alert("Por favor, selecciona un horario disponible.");
            return;
        }

        const fullname = document.getElementById('fullname').value;
        const age = document.getElementById('age').value;
        const phone = document.getElementById('phone').value;
        const email = document.getElementById('email').value;
        const modality = document.getElementById('modality').value;
        const reason = document.getElementById('reason').value;
        const comments = document.getElementById('comments').value || "Ninguno";

        // Estructura del mensaje solicitado con formato limpio
        const message = `Hola, buen día.
Mi nombre es ${fullname} y me gustaría agendar una sesión de terapia psicológica.

Mis datos son:
• Nombre: ${fullname}
• Edad: ${age}
• Teléfono: ${phone}
• Correo: ${email}
• Modalidad: ${modality}
• Fecha solicitada: ${selectedDateStr}
• Hora solicitada: ${selectedTimeStr}
• Motivo de consulta:
${reason}

Comentarios adicionales:
${comments}

Quedo atento(a) a su disponibilidad.
Muchas gracias.`;

        // Codificación limpia de caracteres especiales para la URL de WhatsApp
        const whatsappNumber = "5217721674407";
        const encodedText = encodeURIComponent(message);
        const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedText}`;

        // Apertura automática de pestaña externa
        window.open(whatsappURL, '_blank');
    });
}