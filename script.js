// Navigation
function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.classList.remove('active'));
    
    // Show selected section
    document.getElementById(sectionId).classList.add('active');
    
    // Update active button
    const buttons = document.querySelectorAll('nav button');
    buttons.forEach(button => button.classList.remove('active'));
    event.target.classList.add('active');
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// Area details
function showArea(areaId) {
    const areaDetail = document.getElementById('area-detail');
    
    const areas = {
        'biologia': {
            title: '🔬 Biología - Geografía',
            content: `
                <div class="trimestre">
                    <h3>Tercer Trimestre</h3>
                    <ul>
                        <li><strong>Uso sustentable de los recursos de la Madre Tierra</strong></li>
                        <li><strong>El agua como recurso fundamental de la vida</strong></li>
                        <li><strong>Regiones ecológicas de Bolivia:</strong> características y estado de conservación</li>
                        <li>Estructura y procesos vitales en las plantas: utilidades</li>
                    </ul>
                    <div class="actividad">
                        <h4>💡 Actividades Sugeridas:</h4>
                        <p>• Investigar sobre las 11 ecorregiones de Bolivia<br>
                        • Crear un plan de conservación del agua en el colegio<br>
                        • Identificar plantas útiles de la región<br>
                        • Mapa interactivo de las ecorregiones bolivianas</p>
                    </div>
                    <div class="actividad">
                        <h4>🔗 Recursos Adicionales:</h4>
                        <p>• Video: "Ecorregiones de Bolivia"<br>
                        • Lectura: Ley de Derechos de la Madre Tierra (Ley 071)<br>
                        • Infografía: Ciclo del agua</p>
                    </div>
                </div>
            `
        },
        'fisica': {
            title: '⚡ Física',
            content: `
                <div class="trimestre">
                    <h3>Segundo Trimestre</h3>
                    <ul>
                        <li><strong>La energía mecánica sostenible y sustentable en la comunidad I</strong></li>
                        <li><strong>La energía mecánica sostenible y sustentable en la comunidad II</strong></li>
                        <li>El trabajo mecánico y sus aplicaciones en el entorno industrial</li>
                    </ul>
                    <div class="actividad">
                        <h4>💡 Actividades Sugeridas:</h4>
                        <p>• Investigar sobre energías renovables en Bolivia<br>
                        • Calcular el ahorro energético con paneles solares<br>
                        • Diseñar un proyecto de energía limpia para el colegio<br>
                        • Experimento: construcción de un molino de viento</p>
                    </div>
                    <div class="actividad">
                        <h4>🔗 Recursos Adicionales:</h4>
                        <p>• Video: "Energía solar en Bolivia"<br>
                        • Documental: "Parques eólicos en el altiplano"<br>
                        • Tutorial: Cómo calcular eficiencia energética</p>
                    </div>
                </div>
            `
        },
        'quimica': {
            title: '⚗️ Química',
            content: `
                <div class="trimestre">
                    <h3>Tercer Trimestre</h3>
                    <ul>
                        <li><strong>Propiedades coligativas de las soluciones en la comunidad</strong></li>
                        <li><strong>Cinética química y equilibrio químico en los procesos productivos</strong></li>
                        <li><strong>Equilibrio ácido y base en los procesos productivos</strong></li>
                    </ul>
                    <div class="actividad">
                        <h4>💡 Actividades Sugeridas:</h4>
                        <p>• Analizar la contaminación del agua mediante pH<br>
                        • Experimento: purificación natural del agua<br>
                        • Investigar químicos contaminantes en productos cotidianos<br>
                        • Crear detergentes ecológicos caseros</p>
                    </div>
                    <div class="actividad">
                        <h4>🔗 Recursos Adicionales:</h4>
                        <p>• Video: "Química verde y sostenibilidad"<br>
                        • Lectura: Alternativas químicas sustentables<br>
                        • Infografía: Ciclo del nitrógeno y contaminación</p>
                    </div>
                </div>
            `
        },
        'matematica': {
            title: '📊 Matemática',
            content: `
                <div class="trimestre">
                    <h3>Primer Trimestre</h3>
                    <ul>
                        <li><strong>Estadística descriptiva y fenómenos sociales</strong></li>
                        <li>Aplicaciones de las progresiones en la cotidianidad</li>
                    </ul>
                    <div class="actividad">
                        <h4>💡 Actividades Sugeridas:</h4>
                        <p>• Graficar estadísticas de deforestación en Bolivia<br>
                        • Calcular tasas de crecimiento de contaminación<br>
                        • Analizar datos de consumo de agua en el colegio<br>
                        • Proyectar el crecimiento poblacional y recursos naturales</p>
                    </div>
                    <div class="actividad">
                        <h4>🔗 Recursos Adicionales:</h4>
                        <p>• Bases de datos ambientales de Bolivia<br>
                        • Gráficos: Cambio climático en números<br>
                        • Software: Excel para análisis ambiental</p>
                    </div>
                </div>
            `
        },
        'lengua': {
            title: '📝 Lengua Castellana',
            content: `
                <div class="trimestre">
                    <h3>Tercer Trimestre</h3>
                    <ul>
                        <li><strong>Estudio de la palabra y su aplicación en la investigación científica</strong></li>
                        <li><strong>Textos científicos</strong></li>
                        <li>Estilos de referencias bibliográficas</li>
                        <li>Pasos o etapas del perfil de investigación</li>
                        <li>Tipos de investigación</li>
                    </ul>
                    <div class="actividad">
                        <h4>💡 Actividades Sugeridas:</h4>
                        <p>• Escribir ensayos sobre problemática ambiental local<br>
                        • Realizar investigación sobre especies en peligro<br>
                        • Redactar propuestas de proyectos ecológicos<br>
                        • Crear artículos científicos sobre el agua en Bolivia</p>
                    </div>
                    <div class="actividad">
                        <h4>🔗 Recursos Adicionales:</h4>
                        <p>• Guía: Cómo escribir un ensayo ambiental<br>
                        • Ejemplos de textos científicos ecológicos<br>
                        • Normas APA para investigación ambiental</p>
                    </div>
                </div>
            `
        },
        'sociales': {
            title: '🌍 Ciencias Sociales',
            content: `
                <div class="trimestre">
                    <h3>Tercer Trimestre</h3>
                    <ul>
                        <li><strong>Ciudadanía boliviana, derechos y deberes I</strong></li>
                        <li><strong>Ciudadanía boliviana, derechos y deberes II</strong></li>
                    </ul>
                    <div class="actividad">
                        <h4>💡 Actividades Sugeridas:</h4>
                        <p>• Estudiar la Ley 071 de Derechos de la Madre Tierra<br>
                        • Analizar la Constitución Política sobre medio ambiente<br>
                        • Debatir sobre responsabilidad ciudadana ambiental<br>
                        • Investigar movimientos ambientalistas en Bolivia</p>
                    </div>
                    <div class="actividad">
                        <h4>🔗 Recursos Adicionales:</h4>
                        <p>• Lectura: Ley 300 - Ley de la Madre Tierra<br>
                        • Video: Historia del movimiento ecologista boliviano<br>
                        • Documental: Conflictos ambientales en Bolivia</p>
                    </div>
                </div>
            `
        },
        'religion': {
            title: '🙏 Religión',
            content: `
                <div class="trimestre">
                    <h3>Primer Trimestre</h3>
                    <ul>
                        <li><strong>Respeto a la biodiversidad y la correspondencia con la vida (Hinduismo)</strong></li>
                        <li>Práctica espiritual del yoga para una vida armoniosa</li>
                    </ul>
                </div>
                <div class="trimestre">
                    <h3>Segundo Trimestre</h3>
                    <ul>
                        <li><strong>El carácter femenino y maternal de la Pachamama</strong></li>
                        <li>Religiosidad popular y advocaciones en los pueblos andinos</li>
                    </ul>
                </div>
                <div class="trimestre">
                    <h3>Tercer Trimestre</h3>
                    <ul>
                        <li><strong>Importancia del diálogo interreligioso para la convivencia armónica</strong></li>
                        <li>La religiosidad presente en la vida del ser humano</li>
                    </ul>
                    <div class="actividad">
                        <h4>💡 Actividades Sugeridas:</h4>
                        <p>• Investigar rituales andinos de respeto a la Pachamama<br>
                        • Reflexionar sobre la espiritualidad y naturaleza<br>
                        • Comparar cosmovisiones sobre la Madre Tierra<br>
                        • Organizar una ceremonia de agradecimiento a la Pachamama</p>
                    </div>
                    <div class="actividad">
                        <h4>🔗 Recursos Adicionales:</h4>
                        <p>• Video: Rituales andinos y medio ambiente<br>
                        • Lectura: Cosmovisión andina del suma qamaña<br>
                        • Documental: Espiritualidad de pueblos indígenas</p>
                    </div>
                </div>
            `
        },
        'ingles': {
            title: '🗣️ Inglés',
            content: `
                <div class="trimestre">
                    <h3>Segundo Trimestre</h3>
                    <ul>
                        <li><strong>Touristic places around Bolivia</strong></li>
                        <li><strong>Protected areas in Bolivia</strong></li>
                        <li>My Bolivia: Activities (trekking, gliding)</li>
                    </ul>
                    <div class="actividad">
                        <h4>💡 Actividades Sugeridas:</h4>
                        <p>• Crear presentaciones sobre áreas protegidas en inglés<br>
                        • Escribir guías turísticas ecológicas de Bolivia<br>
                        • Vocabulario: términos ambientales en inglés<br>
                        • Debate: Climate change in Bolivia (en inglés)</p>
                    </div>
                    <div class="actividad">
                        <h4>🔗 Recursos Adicionales:</h4>
                        <p>• Video: National Parks of Bolivia (subtítulos)<br>
                        • Glosario: Environmental vocabulary<br>
                        • Reading: International environmental campaigns</p>
                    </div>
                </div>
            `
        },
        'artes': {
            title: '🎨 Artes Plásticas',
            content: `
                <div class="trimestre">
                    <h3>Primer Trimestre</h3>
                    <ul>
                        <li><strong>Diseño editorial: afiche, dípticos, trípticos</strong></li>
                        <li>Producción de papelería y diseño editorial</li>
                    </ul>
                </div>
                <div class="trimestre">
                    <h3>Segundo Trimestre</h3>
                    <ul>
                        <li><strong>Composición artística pictórica en manifestaciones sociales</strong></li>
                        <li>Psicología del color en diferentes contextos</li>
                    </ul>
                </div>
                <div class="trimestre">
                    <h3>Tercer Trimestre</h3>
                    <ul>
                        <li><strong>Apreciación del arte de pueblos originarios y campesinos</strong></li>
                        <li><strong>La escultura: técnicas con materiales del contexto</strong></li>
                    </ul>
                    <div class="actividad">
                        <h4>💡 Actividades Sugeridas:</h4>
                        <p>• Crear afiches con mensajes ecológicos<br>
                        • Arte con materiales reciclados (papel maché, cartón)<br>
                        • Murales sobre la biodiversidad boliviana<br>
                        • Esculturas con elementos naturales y reutilizables</p>
                    </div>
                    <div class="actividad">
                        <h4>🔗 Recursos Adicionales:</h4>
                        <p>• Galería: Arte ecológico contemporáneo<br>
                        • Tutorial: Técnicas de reciclaje artístico<br>
                        • Inspiración: Artistas bolivianos comprometidos con el ambiente</p>
                    </div>
                </div>
            `
        },
        'musica': {
            title: '🎵 Música',
            content: `
                <div class="trimestre">
                    <h3>Segundo Trimestre</h3>
                    <ul>
                        <li><strong>Artistas de Bolivia con transmisión de saberes indígenas sobre el cuidado de la Madre Tierra</strong></li>
                        <li><strong>Vivir bien en armonía</strong></li>
                        <li>Ejecución de instrumentos musicales del contexto</li>
                    </ul>
                    <div class="actividad">
                        <h4>💡 Actividades Sugeridas:</h4>
                        <p>• Investigar canciones bolivianas con mensaje ambiental<br>
                        • Componer música sobre la Pachamama<br>
                        • Presentar artistas comprometidos con el medio ambiente<br>
                        • Crear instrumentos musicales con material reciclado</p>
                    </div>
                    <div class="actividad">
                        <h4>🔗 Recursos Adicionales:</h4>
                        <p>• Playlist: Música boliviana sobre la naturaleza<br>
                        • Video: Instrumentos andinos y su conexión con la tierra<br>
                        • Tutorial: Cómo hacer instrumentos con materiales reciclados</p>
                    </div>
                </div>
            `
        },
        'edfisica': {
            title: '⚽ Educación Física',
            content: `
                <div class="trimestre">
                    <h3>Primer Trimestre</h3>
                    <ul>
                        <li><strong>Salud comunitaria</strong></li>
                        <li><strong>Prevención ante el consumo de drogas</strong></li>
                        <li>Actividades de condición física y salud general</li>
                    </ul>
                    <div class="actividad">
                        <h4>💡 Actividades Sugeridas:</h4>
                        <p>• Organizar caminatas ecológicas por el barrio<br>
                        • Deportes al aire libre en contacto con la naturaleza<br>
                        • Campañas de limpieza deportiva (plogging)<br>
                        • Yoga y meditación en espacios verdes</p>
                    </div>
                    <div class="actividad">
                        <h4>🔗 Recursos Adicionales:</h4>
                        <p>• Video: Beneficios del ejercicio al aire libre<br>
                        • Guía: Plogging - deporte y ecología juntos<br>
                        • Rutas: Senderos ecológicos cerca del colegio</p>
                    </div>
                </div>
            `
        },
        'filosofia': {
            title: '🧠 Filosofía - Psicología',
            content: `
                <div class="trimestre">
                    <h3>Primer Trimestre</h3>
                    <ul>
                        <li><strong>Luis Tapia y el Estado Plurinacional de Bolivia</strong></li>
                        <li><strong>Juan José Bautista y la descolonización</strong></li>
                    </ul>
                </div>
                <div class="trimestre">
                    <h3>Tercer Trimestre</h3>
                    <ul>
                        <li><strong>Teoría del conocimiento</strong></li>
                        <li><strong>Epistemología</strong></li>
                    </ul>
                    <div class="actividad">
                        <h4>💡 Actividades Sugeridas:</h4>
                        <p>• Debatir sobre ética ambiental y responsabilidad<br>
                        • Reflexionar sobre la cosmovisión andina del suma qamaña<br>
                        • Analizar el pensamiento crítico sobre consumismo<br>
                        • Discutir los derechos de la naturaleza desde la filosofía</p>
                    </div>
                    <div class="actividad">
                        <h4>🔗 Recursos Adicionales:</h4>
                        <p>• Lectura: "Filosofía andina" de Josef Estermann<br>
                        • Video: Ética ambiental en el siglo XXI<br>
                        • Ensayo: Ecología profunda y pensamiento boliviano</p>
                    </div>
                </div>
            `
        },
        'informatica': {
            title: '💻 Informática',
            content: `
                <div class="trimestre">
                    <h3>Tercer Trimestre</h3>
                    <ul>
                        <li><strong>Tecnología para fortalecer el pensamiento global</strong></li>
                        <li>Surviving on the internet</li>
                        <li>Computer terms and commands</li>
                    </ul>
                    <div class="actividad">
                        <h4>💡 Actividades Sugeridas:</h4>
                        <p>• Desarrollar apps ambientales (este proyecto web)<br>
                        • Investigar sobre tecnología verde y huella digital<br>
                        • Crear campañas digitales sobre reciclaje electrónico<br>
                        • Diseñar sistemas de monitoreo ambiental</p>
                    </div>
                    <div class="actividad">
                        <h4>🔗 Recursos Adicionales:</h4>
                        <p>• Video: Basura electrónica y su impacto ambiental<br>
                        • Tutorial: Cómo reducir tu huella digital<br>
                        • Lectura: Tecnologías limpias y sustentables</p>
                    </div>
                </div>
            `
        }
    };
    
    if (areas[areaId]) {
        areaDetail.innerHTML = `
            <div class="area-content">
                <h2>${areas[areaId].title}</h2>
                ${areas[areaId].content}
            </div>
        `;
    } else {
        areaDetail.innerHTML = `
            <div class="area-content">
                <h2>Contenido en construcción</h2>
                <p>Estamos preparando el contenido de esta área. Próximamente...</p>
            </div>
        `;
    }
}