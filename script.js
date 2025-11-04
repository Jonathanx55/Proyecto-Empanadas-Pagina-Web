const loadQuoteBtn = document.getElementById('load-quote-btn');
const quoteContainer = document.getElementById('quote-container');
const quoteError = document.getElementById('quote-error');

const QUOTE_API_URL = 'https://api.quotable.io/random';
const TRANSLATE_API_URL = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=es&dt=t&q=';

// Traduce el texto de inglés a español
async function translateText(text) {
  try {
    const response = await fetch(TRANSLATE_API_URL + encodeURIComponent(text));
    const data = await response.json();
    return data[0][0][0];
  } catch (error) {
    console.error('Error al traducir:', error);
    return text;
  }
}

// Obtiene y muestra una frase aleatoria
async function getRandomQuote() {
  if (quoteError) quoteError.textContent = '';
  if (quoteContainer) quoteContainer.innerHTML = 'Cargando...';

  try {
    const response = await fetch(QUOTE_API_URL);
    if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);

    const data = await response.json();
    if (!data.content || !data.author) throw new Error('Respuesta de API incompleta');

    const translatedQuote = await translateText(data.content);
    const translatedAuthor = await translateText(data.author);

    if (quoteContainer) {
      quoteContainer.innerHTML = `
        <blockquote>${translatedQuote}</blockquote>
        <p class="author">— ${translatedAuthor}</p>
      `;
    }
  } catch (error) {
    console.error('Error:', error);
    if (quoteContainer) quoteContainer.innerHTML = '';
    if (quoteError) {
      quoteError.textContent = 'No se pudo cargar la frase. Por favor, intenta de nuevo.';
    }
  }
}

if (loadQuoteBtn) {
  loadQuoteBtn.addEventListener('click', getRandomQuote);
}

// Configuración del menú
document.addEventListener('DOMContentLoaded', () => {
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mainNav = document.getElementById('main-nav');

  if (hamburgerBtn && mainNav) {
    // Función para alternar el menú
    const toggleMenu = () => {
      const isOpen = mainNav.classList.contains('open');
      mainNav.classList.toggle('open');
      hamburgerBtn.setAttribute('aria-expanded', !isOpen);
      mainNav.setAttribute('aria-hidden', isOpen);
    };

    // Event listener para el botón hamburguesa
    hamburgerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMenu();
    });

    // Event listener para los enlaces del menú
    const navLinks = mainNav.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
          // Cerrar el menú
          mainNav.classList.remove('open');
          hamburgerBtn.setAttribute('aria-expanded', 'false');
          mainNav.setAttribute('aria-hidden', 'true');
          
          // Scroll suave
          targetElement.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start' 
          });
          
          // Actualizar URL sin recargar
          history.pushState(null, '', targetId);
        }
      });
    });

    // Cerrar el menú al hacer clic fuera de él
    document.addEventListener('click', (e) => {
      if (!mainNav.contains(e.target) && !hamburgerBtn.contains(e.target)) {
        mainNav.classList.remove('open');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
        mainNav.setAttribute('aria-hidden', 'true');
      }
    });
  }
});