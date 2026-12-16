export function renderHero() {
  const mainContent = document.getElementById('main-content');
  if (!mainContent) return;

  const heroSection = document.createElement('section');
  heroSection.id = 'hero';
  heroSection.className =
    'relative min-h-[90vh] pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-[#ecf3f7] flex flex-col justify-center border-b border-slate-200/80';

  heroSection.innerHTML = `
    <div class="mx-auto flex w-full max-w-5xl flex-col items-center px-4 sm:px-6 lg:px-8 text-center">
      <!-- Copy & CTA -->
      <div class="flex max-w-3xl flex-col items-center gap-4 sm:gap-5">
        <h1 class="text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-slate-900 leading-[1.15]">
          We turn business challenges <br class="hidden sm:inline" /> into solutions
        </h1>

        <p class="max-w-2xl text-base sm:text-lg font-normal leading-relaxed text-slate-600">
          From business websites to custom applications and intelligent systems, we
          build technology that helps businesses work smarter and grow.
        </p>

        <div class="mt-2 flex items-center justify-center">
          <button
            type="button"
            id="contact-button"
            class="cursor-pointer rounded-full bg-black px-8 py-3.5 text-sm sm:text-base font-medium text-white shadow-sm transition duration-200 hover:bg-slate-800 active:scale-[0.98]"
          >
            Contact
          </button>
        </div>
      </div>

      <!-- Hero Showcase Image -->
      <div class="mt-10 sm:mt-14 w-full max-w-4xl">
        <div class="overflow-hidden rounded-2xl sm:rounded-3xl bg-white/60 p-2 sm:p-3 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.12)] ring-1 ring-black/5">
          <img
            src="./public/webImage.png"
            alt="Business technology solutions preview"
            class="w-full h-auto rounded-xl sm:rounded-2xl object-cover"
          />
        </div>
      </div>
    </div>
  `;

  mainContent.appendChild(heroSection);

  
  document.getElementById('contact-button')?.addEventListener('click', () =>{
    document.querySelector('#waitlist').scrollIntoView({
      behavior: "smooth"
    })
  });

}