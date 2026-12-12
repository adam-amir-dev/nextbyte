export function renderHero() {
  const mainContent = document.getElementById('main-content');
  if (!mainContent) return;

  const heroSection = document.createElement('section');
  heroSection.id = 'hero';
  heroSection.className = 'relative min-h-[90vh] pt-32 pb-20 md:pt-30 md:pb-28 overflow-hidden bg-[#ecf3f7] flex flex-col justify-center border-b-1';

  heroSection.innerHTML = `
    <div class="flex flex-col items-center justify-between gap-2 cursor-pointer h-[100vh] px-4 my-5">
      <div class="flex flex-col gap-3 text-1xl font-semibold">
        <h1 class="flex items-center justify-center text-5xl font-semibold text-center">We turn business challenges <br> into solution</h1>
        <p class="text-center">From business websites to custom applications and intelligent systems, we <br> build technology that helps businesses work smarter and grow.</p>
        <div class="flex items-center justify-center">
          <button class="bg-black text-white px-7 py-3 rounded-full" cursor-pointer>Contact</button>
        </div>
      </div>
      <div class="mt-6 p-4">
        <image src="./public/webImage.png" width=800 class="rounded-4xl">
      </div>
    </div>
  `;

  mainContent.appendChild(heroSection);
}