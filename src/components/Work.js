export function renderWork() {
  const mainContent = document.getElementById('main-content');
  if (!mainContent) return;

  const workSection = document.createElement('section');
  workSection.id = 'for-doctors';
  workSection.className = 'py-16 md:py-24 px-4 sm:px-6 bg-white text-slate-900 relative overflow-hidden';

  workSection.innerHTML = `
    <div class="mx-auto w-full max-w-5xl">
      <!-- Eyebrow Pill & Heading -->
      <div class="text-center mb-12">

        <h2 class="mt-4 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 leading-tight">
          The NextByte Approach:
        </h2>

        <div class="mt-1 inline-flex items-center justify-center gap-2.5 text-2xl sm:text-3xl max-sm:flex-col font-semibold tracking-tight text-slate-900 leading-tight">
          <span>From Business Challenges</span>
          <span class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#eef6b8] text-[#4d6b18] shrink-0" aria-hidden="true">
            <!-- Clipboard / Process icon -->
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 7h6m-6 4h4" />
            </svg>
          </span>
          <span>to Digital Solutions.</span>
        </div>
      </div>

      <!-- 3-Step Process Cards -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <!-- Step 01 -->
        <article class="bg-[#f6f7fb] rounded-2xl p-6 sm:p-7 flex flex-col items-center text-center">
          <span class="self-start text-xs font-semibold text-slate-500">01</span>

          <div class="mt-3 mb-6 w-36 h-36 rounded-full border border-slate-200/80 p-1.5 bg-white/60 flex items-center justify-center">
            <img
              src="https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?auto=format&fit=crop&w=320&q=80"
              alt="Patient registering on mobile phone"
              class="w-full h-full rounded-full object-cover object-center"
            />
          </div>

          <h3 class="text-base font-semibold text-slate-900 leading-snug">
            Registration<br />of clients
          </h3>
          <p class="mt-2.5 text-xs text-slate-500 leading-relaxed max-w-[220px]">
            Making business operations simpler and more efficient through thoughtful digital solutions.
          </p>
        </article>

        <!-- Step 02 -->
        <article class="bg-[#f6f7fb] rounded-2xl p-6 sm:p-7 flex flex-col items-center text-center">
          <span class="self-start text-xs font-semibold text-slate-500">02</span>

          <div class="mt-3 mb-6 w-36 h-36 rounded-full border border-slate-200/80 p-1.5 bg-white/60 flex items-center justify-center">
            <img
              src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=320&q=80"
              alt="Medical personnel smiling"
              class="w-full h-full rounded-full object-cover object-top"
            />
          </div>

          <h3 class="text-base font-semibold text-slate-900 leading-snug">
            Business<br />Process Automation
          </h3>
          <p class="mt-2.5 text-xs text-slate-500 leading-relaxed max-w-[220px]">
            Simplifying repetitive tasks and streamlining everyday business operations.
          </p>
        </article>

        <!-- Step 03 -->
        <article class="bg-[#f6f7fb] rounded-2xl p-6 sm:p-7 flex flex-col items-center text-center">
          <span class="self-start text-xs font-semibold text-slate-500">03</span>

          <div class="mt-3 mb-6 w-36 h-36 rounded-full border border-slate-200/80 p-1.5 bg-white/60 flex items-center justify-center">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=320&q=80"
              alt="Online medical consultation on laptop"
              class="w-full h-full rounded-full object-cover object-center"
            />
          </div>

          <h3 class="text-base font-semibold text-slate-900 leading-snug">
            Digital<br />Process Automation
          </h3>
          <p class="mt-2.5 text-xs text-slate-500 leading-relaxed max-w-[220px]">
            Helping businesses work smarter with solutions built around their needs.
          </p>
        </article>
      </div>
    </div>
  `;

  mainContent.appendChild(workSection);
}