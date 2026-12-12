export function renderHero() {
  const mainContent = document.getElementById('main-content');
  if (!mainContent) return;

  const heroSection = document.createElement('section');
  heroSection.id = 'hero';
  heroSection.className = 'relative min-h-[90vh] pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-[#ecf3f7] flex flex-col justify-center';

  heroSection.innerHTML = `
    <div>
      
    
    </div>
  `;

  mainContent.appendChild(heroSection);
}