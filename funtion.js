// BASE DE DATOS DE ARTISTAS Y ESTUDIOS
// =========================================================
const artistasData = [
    {
        id: "winsdor",
        nombre: "WINSDOR",
        apellido: "TORREZ",
        especialidad: "Fine Line · Realismo",
        zona: "Sopocachi - La Paz",
        whatsapp: "71518156",
        foto: "images/windsor.jpg",
        estudio: "Ink Tattoo Studio",
        direccion: "ed. V centenario nro:2006, Av.6 de Agosto,",
        horario: "Lunes-Sabado 9:00 am / 10:00pm",
        coords: "-68.125,-16.5115",
        portafolio: [
            "images/windsor-1.jpg",
            "images/windsor-2.jpg",
            "images/windsor-3.jpg",
            "images/windsor-4.jpg",
            "images/windsor-5.jpg",
            "images/windsor-6.jpg",
            "images/windsor-7.jpg",
            "images/windsor-8.jpg"
        ]
    },
    {
        id: "alexander",
        nombre: "ALEXANDER",
        apellido: "LIONEL",
        especialidad: "Fine Line · Realismo",
        zona: "Sopocachi - La Paz",
        whatsapp: "71518156",
        foto: "images/alexander.jpg",
        estudio: "Ink Tattoo Studio",
        direccion: "ed. V centenario nro:2006, Av.6 de Agosto,",
        horario: "Lunes-Sabado 9:00 am / 10:00pm",
        coords: "-68.125,-16.5115",
        portafolio: [
            "images/alexander-1.jpg",
            "images/alexander-2.jpg",
            "images/alexander-3.jpg",
            "images/alexander-4.jpg",
            "images/alexander-5.jpg",
            "images/alexander-6.jpg",
            "images/alexander-7.jpg",
            "images/alexander-8.jpg"

        ]
    },
    {
        id: "andres",
        nombre: "ANDRES",
        apellido: "PORRAS",
        especialidad: "premium Black And Grey · premium Full Color",
        zona: "Sopocachi - La Paz",
        whatsapp: "78881536",
        foto: "images/andres.jpg",
        estudio: "Ink Tattoo Studio",
        direccion: "ed. V centenario nro:2006, Av.6 de Agosto,",
        horario: "Lunes-Sabado 9:00 am / 10:00pm",
        coords: "-68.125,-16.5115",
        portafolio: [
            "images/andres-1.jpg",
            "images/andres-2.jpg",
            "images/andres-3.jpg",
            "images/andres-4.jpg",
            "images/andres-5.jpg",
            "images/andres-6.jpg",
            "images/andres-7.jpg",
            "images/andres-8.jpg"
        ]
    },
    {
        id: "kramer",
        nombre: "KRAMER",
        apellido: "ESCOBAR",
        especialidad: "Blackwork · black and grey",
        zona: "Los Andes - El Alto",
        whatsapp: "71518156",
        foto: "images/kramer.jpg",
        estudio: "Black Soul Ink",
        direccion: "Zona Los Andes, El Alto",
        horario: "Martes-Domingo 10:00 am / 9:00 pm",
        coords: "-68.163,-16.5040",
        portafolio: [
            "images/kramer-1.jpg",
            "images/kramer-2.jpg",
            "images/kramer-3.jpg",
            "images/kramer-4.jpg",
            "images/kramer-5.jpg",
            "images/kramer-6.jpg",
            "images/kramer-7.jpg",
            "images/kramer-8.jpg"
        ]
    },
    {
        id: "josman",
        nombre: "JOSMAN",
        apellido: "TATTOOER",
        especialidad: "Fine Line · Realismo",
        zona: "Sopocachi - La Paz",
        whatsapp: "71518156",
        foto: "images/josman.jpg",
        estudio: "Ink Tattoo Studio",
        direccion: "ed. V centenario nro:2006, Av.6 de Agosto,",
        horario: "Lunes-Sabado 9:00 am / 10:00pm",
        coords: "-68.125,-16.5115",
        portafolio: [
            "images/josman-1.jpg",
            "images/josman-2.jpg",
            "images/josman-3.jpg",
            "images/josman-4.jpg",
            "images/josman-5.jpg",
            "images/josman-6.jpg",
            "images/josman-7.jpg",
            "images/josman-8.jpg"
        ]
    },
    {
        id: "joseph",
        nombre: "JOSEPH",
        apellido: "BEYMAT",
        especialidad: "Fine Line · Realismo",
        zona: "Sopocachi - La Paz",
        whatsapp: "71518156",
        foto: "images/joseph.jpg",
        estudio: "Ink Tattoo Studio",
        direccion: "ed. V centenario nro:2006, Av.6 de Agosto,",
        horario: "Lunes-Sabado 9:00 am / 10:00pm",
        coords: "-68.125,-16.5115",
        portafolio: [
            "images/joseph-1.jpg",
            "images/joseph-2.jpg",
            "images/joseph-3.jpg",
            "images/joseph-4.jpg",
            "images/joseph-5.jpg",
            "images/joseph-6.jpg",
            "images/joseph-7.jpg",
            "images/joseph-8.jpg"
        ]
    },
    {
        id: "lyon",
        nombre: "LYON G",
        apellido: "PA-CHECO",
        especialidad: "Fine Line · Realismo",
        zona: "Sopocachi - La Paz",
        whatsapp: "71518156",
        foto: "images/lyon.jpg",
        estudio: "Ink Tattoo Studio",
        direccion: "ed. V centenario nro:2006, Av.6 de Agosto,",
        horario: "Lunes-Sabado 9:00 am / 10:00pm",
        coords: "-68.125,-16.5115",
        portafolio: [
            "images/lyon-1.jpg",
            "images/lyon-2.jpg",
            "images/lyon-3.jpg",
            "images/lyon-4.jpg",
            "images/lyon-5.jpg",
            "images/lyon-6.jpg",
            "images/lyon-7.jpg",
            "images/lyon-8.jpg"
        ]
    },
    {
        id: "zerch",
        nombre: "ZERCH",
        apellido: "TICONA",
        especialidad: "Fine Line · Realismo",
        zona: "Sopocachi - La Paz",
        whatsapp: "71518156",
        foto: "images/zerch.jpg",
        estudio: "Ink Tattoo Studio",
        direccion: "ed. V centenario nro:2006, Av.6 de Agosto,",
        horario: "Lunes-Sabado 9:00 am / 10:00pm",
        coords: "-68.125,-16.5115",
        portafolio: [
            "images/zerch-1.jpg",
            "images/zerch-2.jpg",
            "images/zerch-3.jpg",
            "images/zerch-4.jpg",
            "images/zerch-5.jpg",
            "images/zerch-6.jpg",
            "images/zerch-7.jpg",
            "images/zerch-8.jpg"
        ]
    },
    {
        id: "mateo",
        nombre: "MATEO",
        apellido: "NOGALES",
        especialidad: "Fine Line · Realismo",
        zona: "Sopocachi - La Paz",
        whatsapp: "71518156",
        foto: "images/mateo.jpg",
        estudio: "Ink Tattoo Studio",
        direccion: "ed. V centenario nro:2006, Av.6 de Agosto,",
        horario: "Lunes-Sabado 9:00 am / 10:00pm",
        coords: "-68.125,-16.5115",
        portafolio: [
            "images/mateo-1.jpg",
            "images/mateo-2.jpg",
            "images/mateo-3.jpg",
            "images/mateo-4.jpg",
            "images/mateo-5.jpg",
            "images/mateo-6.jpg",
            "images/mateo-7.jpg",
            "images/mateo-8.jpg"
        ]
    },
    {
        id: "sergio",
        nombre: "SERGIO",
        apellido: "CORDERO",
        especialidad: "Fine Line · Realismo",
        zona: "Sopocachi - La Paz",
        whatsapp: "71518156",
        foto: "images/sergio.jpg",
        estudio: "Ink Tattoo Studio",
        direccion: "ed. V centenario nro:2006, Av.6 de Agosto,",
        horario: "Lunes-Sabado 9:00 am / 10:00pm",
        coords: "-68.125,-16.5115",
        portafolio: [
            "images/sergio-1.jpg",
            "images/sergio-2.jpg",
            "images/sergio-3.jpg",
            "images/sergio-4.jpg",
            "images/sergio-5.jpg",
            "images/sergio-6.jpg",
            "images/sergio-7.jpg",
            "images/sergio-8.jpg"
        ]
    },
    {
        id: "aldomar",
        nombre: "ALDOMAR",
        apellido: "MONTERREY",
        especialidad: "Fine Line · Realismo",
        zona: "Sopocachi - La Paz",
        whatsapp: "71518156",
        foto: "images/aldomar.jpg",
        estudio: "Ink Tattoo Studio",
        direccion: "ed. V centenario nro:2006, Av.6 de Agosto,",
        horario: "Lunes-Sabado 9:00 am / 10:00pm",
        coords: "-68.125,-16.5115",
        portafolio: [
            "images/aldomar-1.jpg",
            "images/aldomar-2.jpg",
            "images/aldomar-3.jpg",
            "images/aldomar-4.jpg",
            "images/aldomar-5.jpg",
            "images/aldomar-6.jpg",
            "images/aldomar-7.jpg",
            "images/aldomar-8.jpg"
        ]
    },
    {
        id: "javier",
        nombre: "JAVIER",
        apellido: "SHOCK",
        especialidad: "Fine Line · Realismo",
        zona: "Sopocachi - La Paz",
        whatsapp: "71518156",
        foto: "images/javier.jpg",
        estudio: "Ink Tattoo Studio",
        direccion: "ed. V centenario nro:2006, Av.6 de Agosto,",
        horario: "Lunes-Sabado 9:00 am / 10:00pm",
        coords: "-68.125,-16.5115",
        portafolio: [
            "images/javier-1.jpg",
            "images/javier-2.jpg",
            "images/javier-3.jpg",
            "images/javier-4.jpg",
            "images/javier-5.jpg",
            "images/javier-6.jpg",
            "images/javier-7.jpg",
            "images/javier-8.jpg"
        ]
    },
    {
        id: "manu",
        nombre: "EL",
        apellido: "MANU",
        especialidad: "Fine Line · Realismo",
        zona: "Sopocachi - La Paz",
        whatsapp: "71518156",
        foto: "images/manu.jpg",
        estudio: "Ink Tattoo Studio",
        direccion: "ed. V centenario nro:2006, Av.6 de Agosto,",
        horario: "Lunes-Sabado 9:00 am / 10:00pm",
        coords: "-68.125,-16.5115",
        portafolio: [
            "images/manu-1.jpg",
            "images/manu-2.jpg",
            "images/manu-3.jpg",
            "images/manu-4.jpg",
            "images/manu-5.jpg",
            "images/manu-6.jpg",
            "images/manu-7.jpg",
            "images/manu-8.jpg"
        ]
    },
    {
        id: "matt",
        nombre: "MATT",
        apellido: "PIERCER",
        especialidad: "Piercing · Modificación",
        zona: "Sopocachi - La Paz",
        whatsapp: "71518156",
        foto: "images/matt.jpg",
        estudio: "Ink Tattoo Studio",
        direccion: "ed. V centenario nro:2006, Av.6 de Agosto,",
        horario: "Lunes-Sabado 9:00 am / 10:00pm",
        coords: "-68.125,-16.5115",
        portafolio: [
            "images/matt-1.jpg",
            "images/matt-2.jpg",
            "images/matt-3.jpg",
            "images/matt-4.jpg",
            "images/matt-5.jpg",
            "images/matt-6.jpg",
            "images/matt-7.jpg",
            "images/matt-8.jpg"
        ]
    }
];

// CAMBIO DE VISTAS es para mostrar y ocultar secciones según la navegación
function mostrarVista(nombreVista) {
    document.querySelectorAll('.vista').forEach(v => v.classList.remove('activa'));

    const vistaActiva = document.getElementById(`vista-${nombreVista}`);
    if (vistaActiva) {
        vistaActiva.classList.add('activa');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    document.querySelectorAll('.navegacion a').forEach(link => link.style.color = 'white');
    const navMap = { inicio: 0, directorio: 1, filtrar: 2 };
    const navLinks = document.querySelectorAll('.navegacion a');
    if (navMap[nombreVista] !== undefined && navLinks[navMap[nombreVista]]) {
        navLinks[navMap[nombreVista]].style.color = 'var(--rojo)';
    }

    if (nombreVista === 'directorio') {
        filtrarDirectorio();
    }
}

// DIRECTORIO Y FILTROS es para mostrar la lista de artistas y aplicar filtros de búsqueda
function renderizarDirectorio(lista) {
    const grid = document.getElementById('grid-artistas');
    if (!grid) return;
    if (lista.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px;">
                <p style="color: #aaa; margin-bottom: 15px;">No se encontraron artistas con esos criterios.</p>
                <button class="boton-portada" onclick="limpiarFiltros()">Ver todos</button>
            </div>
        `;
        return;
    }

    grid.innerHTML = lista.map(artista => `
        <article class="card-directorio" onclick="abrirPerfil('${artista.id}')">
            <img src="${artista.foto}" 
                 alt="${artista.nombre}" 
                 onerror="this.style.opacity='0.2';">
            <div class="card-info">
                <h3>${artista.nombre}</h3>
                <div class="apellido">${artista.apellido}</div>
                <div class="detalles">
                    <div>${artista.especialidad}</div>
                    <div>${artista.zona}</div>
                </div>
                <div class="ver-perfil">Ver perfil →</div>
            </div>
        </article>
    `).join('');
}

function aplicarFiltros() {
    const esp = document.getElementById('filtro-especialidad').value;
    const zona = document.getElementById('filtro-zona').value;

    document.getElementById('busqueda-especialidad').value = esp === 'todos' ? '' : esp;
    document.getElementById('busqueda-lugar').value = zona === 'todas' ? '' : zona;

    mostrarVista('directorio');
}

function filtrarDirectorio() {
    const textoEsp = document.getElementById('busqueda-especialidad').value.toLowerCase().trim();
    const textoLugar = document.getElementById('busqueda-lugar').value.toLowerCase().trim();

    const filtrados = artistasData.filter(artista => {
        const nombreCompleto = `${artista.nombre} ${artista.apellido}`.toLowerCase();
        const coincideEsp = artista.especialidad.toLowerCase().includes(textoEsp) || nombreCompleto.includes(textoEsp);
        const coincideLugar = artista.zona.toLowerCase().includes(textoLugar) || artista.estudio.toLowerCase().includes(textoLugar);
        return coincideEsp && coincideLugar;
    });

    renderizarDirectorio(filtrados);
}

function limpiarFiltros() {
    document.getElementById('busqueda-especialidad').value = '';
    document.getElementById('busqueda-lugar').value = '';
    renderizarDirectorio(artistasData);
}


// PERFIL DEL ARTISTA Y PORTAFOLIO DINÁMICO es 
// para mostrar la información completa del artista seleccionado
function abrirPerfil(id) {
    const artista = artistasData.find(a => a.id === id);
    if (!artista) return;

    const [lon, lat] = artista.coords.split(',');
    const mensajeWhatsApp = encodeURIComponent(`Hola ${artista.nombre}, vi tu portafolio en Tinta La Paz.`);

    // Genera dinámicamente todas las imágenes que tenga el artista 
    const galeriaHTML = artista.portafolio.map((rutaImg, index) => `
        <div class="portafolio-item">
            <img src="${rutaImg}" 
                 alt="Trabajo ${index + 1} de ${artista.nombre}" 
                 onclick="abrirLightbox(this.src)"
                 onerror="this.parentElement.style.display='none';">
        </div>
    `).join('');

    const contenedor = document.getElementById('contenido-perfil');
    contenedor.innerHTML = `
        <button class="btn-volver" onclick="mostrarVista('directorio')">← Volver a Artistas</button>

        <!-- Cabecera del Perfil -->
        <div class="perfil-cabecera">
            <div class="perfil-foto-principal">
                <img src="${artista.foto}" alt="${artista.nombre}" onerror="this.style.opacity='0.2';">
            </div>

            <div class="perfil-datos">
                <h2>${artista.nombre} ${artista.apellido}</h2>
                <p>La Paz - Bolivia 🇧🇴</p>
                <p>${artista.especialidad.replace('·', '<br>')}</p>
                <a class="whatsapp-link" href="https://wa.me/591${artista.whatsapp}?text=${mensajeWhatsApp}" target="_blank">
                    WhatsApp 👉🏽 ${artista.whatsapp}
                </a>
            </div>
        </div>

        <!-- Portafolio Dinámico -->
        <h3 class="portafolio-titulo">PORTAFOLIO</h3>
        <div class="portafolio-dinamico">
            ${galeriaHTML}
        </div>

        <!-- Información del Estudio -->
        <div class="estudio-seccion">
            <div class="estudio-info">
                <h3>${artista.estudio}</h3>
                <p>${artista.direccion}</p>
                <div class="horario-box">
                    <strong>HORARIOS DE ATENCIÓN</strong>
                    <span>${artista.horario}</span>
                </div>
            </div>

            <div class="estudio-mapa">
                <iframe 
                    width="100%" 
                    height="100%" 
                    frameborder="0" 
                    style="border:0;" 
                    src="https://www.openstreetmap.org/export/embed.html?bbox=${parseFloat(lon)-0.005}%2C${parseFloat(lat)-0.003}%2C${parseFloat(lon)+0.005}%2C${parseFloat(lat)+0.003}&layer=mapnik&marker=${lat}%2C${lon}" 
                    allowfullscreen>
                </iframe>
            </div>
        </div>
    `;

    mostrarVista('perfil');
}

//FOTOS DEL PORTAFOLIO funciona 
// cuando el usuario hace clic en una imagen del portafolio

function abrirLightbox(src) {
    let modal = document.getElementById('lightbox-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'lightbox-modal';
        modal.style.cssText = `
            position: fixed; inset: 0; background: rgba(0,0,0,0.92);
            display: flex; justify-content: center; align-items: center;
            z-index: 9999; cursor: zoom-out; padding: 20px;
        `;
        modal.onclick = () => modal.style.display = 'none';
        document.body.appendChild(modal);
    }
    modal.innerHTML = `<img src="${src}" style="max-width: 90%; max-height: 90vh; border: 2px solid var(--rojo); border-radius: 10px;">`;
    modal.style.display = 'flex';
}

document.addEventListener('DOMContentLoaded', () => {
    renderizarDirectorio(artistasData);
});