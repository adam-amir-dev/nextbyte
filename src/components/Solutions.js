export function renderSolutions() {
  const mainContent = document.getElementById('main-content');
  if (!mainContent) return;

  const solutionsSection = document.createElement('section');
  solutionsSection.id = 'for-patients';
  solutionsSection.className = 'py-16 md:py-24 px-4 sm:px-6 bg-white text-slate-900 relative overflow-hidden';

  solutionsSection.innerHTML = `
    <div class="mx-auto w-full max-w-5xl">
      <!-- Eyebrow Pill & Heading -->
      <div class="text-center mb-10">

        <h2 class="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 leading-tight">
          From Ideas to Execution
        </h2>

        <div class="mt-1 inline-flex items-center justify-center gap-2 text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 leading-tight">
          <span>We Build</span>
          <span class="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#eef2f6] text-slate-700 shrink-0" aria-hidden="true">
            <!-- Message / Consultation icon -->
            <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
            </svg>
          </span>
          <span>What Your Business Needs.</span>
        </div>
      </div>

      <!-- Bento Grid Layout -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <!-- Left Column: Phone Mockup & Doctor Cards -->
        <div class="lg:col-span-6 bg-[#f5f6f8] rounded-2xl p-5 sm:p-6 relative overflow-hidden min-h-[300px] sm:min-h-[340px] flex items-end justify-center">
          <!-- Center Phone Frame -->
          <div class="w-44 sm:w-48 bg-white rounded-t-[2rem] border-x-4 border-t-4 border-slate-900 shadow-lg pt-2.5 px-2.5 pb-4 z-10 translate-y-1">
            <!-- Dynamic Island / Notch -->
            <div class="mx-auto w-14 h-3.5 bg-slate-900 rounded-full mb-2"></div>

            <!-- App Header -->
            <div class="flex items-center justify-between text-[10px] text-slate-500 px-1 mb-2">
              <span class="font-bold text-[#1e6f68] text-xs">+</span>
              <span class="truncate">Your Members</span>
            </div>

            <!-- Mini Doctor Grid Inside Phone -->
            <div class="grid grid-cols-2 gap-1.5 mb-2.5">
              <div class="h-14 rounded-md bg-slate-100 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=160&q=80"
                  alt="Doctor"
                  class="w-full h-full object-cover object-top"
                />
              </div>
              <div class="h-14 rounded-md bg-slate-100 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=160&q=80"
                  alt="Doctor"
                  class="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <!-- Recent Doctors Strip -->
            <div class="text-[9px] font-medium text-slate-600 px-1 mb-1">Your recent members</div>
            <div class="flex items-center justify-between gap-1 px-1">
              <img
                src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=80&q=80"
                alt="Recent doctor"
                class="w-6 h-6 rounded-full object-cover object-top"
              />
              <img
                src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=80&q=80"
                alt="Recent doctor"
                class="w-6 h-6 rounded-full object-cover object-top"
              />
              <img
                src="https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=80&q=80"
                alt="Recent doctor"
                class="w-6 h-6 rounded-full object-cover object-top"
              />
              <img
                src="https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=80&q=80"
                alt="Recent doctor"
                class="w-6 h-6 rounded-full object-cover object-top"
              />
            </div>
          </div>

          <!-- Flanking Doctor Portrait Cards -->
          <div class="hidden sm:block absolute left-3 top-1/2 -translate-y-1/2 w-24 h-36 rounded-xl overflow-hidden bg-white shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=240&q=80"
              alt="Specialist"
              class="w-full h-full object-cover object-top"
            />
          </div>
          <div class="hidden sm:block absolute right-3 top-1/2 -translate-y-1/2 w-24 h-36 rounded-xl overflow-hidden bg-white shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=240&q=80"
              alt="Specialist"
              class="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        <!-- Right Column: Top Hero Card + 3 Feature Tiles -->
        <div class="lg:col-span-6 flex flex-col gap-4">
          <!-- Top Right: At-Home Consultation Photo Card -->
          <article class="relative rounded-2xl overflow-hidden bg-slate-200 min-h-[180px] sm:min-h-[195px] flex items-end">
            <img
              src="https://images.unsplash.com/photo-1516585427167-9f4f9622e030?auto=format&fit=crop&w=800&q=80"
              alt="Patient relaxing at home with mobile phone"
              class="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/25 to-transparent"></div>

            <!-- Top-left floating badge -->
            <span class="relative z-10 self-start m-4 inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/90 text-slate-800 shadow-sm" aria-hidden="true">
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z" />
              </svg>
            </span>

            <p class="relative z-10 p-4 sm:p-5 text-xs sm:text-sm font-medium text-white leading-snug max-w-md">
              With our app, you can get expert medical advice right at your fingertips.
            </p>
          </article>

          <!-- Bottom Right: 3 Small Feature Cards -->
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1">
            <!-- Tile 1: No Long Waits -->
            <article class="bg-[#f5f6f8] rounded-2xl p-4 flex flex-col justify-between min-h-[135px]">
              <span class="inline-flex items-center justify-center w-7 h-7 rounded-md bg-white text-slate-700 shadow-2xs" aria-hidden="true">
                <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
                </svg>
              </span>
              <p class="mt-4 text-xs font-medium text-slate-700 leading-snug">
                Say goodbye to long business documentation.
              </p>
            </article>

            <!-- Tile 2: Instant Consultations -->
            <article class="bg-[#f5f6f8] rounded-2xl p-4 flex flex-col justify-between min-h-[135px]">
              <div class="flex justify-end">
                <span class="inline-flex items-center justify-center w-7 h-7 rounded-md bg-white text-slate-700 shadow-2xs" aria-hidden="true">
                  <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                  </svg>
                </span>
              </div>
              <h3 class="mt-4 text-xs font-semibold text-slate-800 leading-snug">
                Instant Access to ypur products
              </h3>
            </article>

            <!-- Tile 3: Health Journey -->
            <article class="bg-[#f5f6f8] rounded-2xl p-4 flex flex-col justify-between min-h-[135px]">
              <div class="flex justify-end">
                <span class="inline-flex items-center justify-center w-7 h-7 rounded-md bg-white text-slate-700 shadow-2xs" aria-hidden="true">
                  <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                  </svg>
                </span>
              </div>
              <h3 class="mt-4 text-xs font-semibold text-slate-800 leading-snug">
                Be customers favorite
              </h3>
            </article>
          </div>
        </div>
      </div>
    </div>
  `;

  mainContent.appendChild(solutionsSection);
}