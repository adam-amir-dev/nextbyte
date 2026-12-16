export function renderServices() {
  const mainContent = document.getElementById('main-content');
  if (!mainContent) return;


  const practiceSection = document.createElement('section');
  practiceSection.id = 'grow-practice';
  practiceSection.className = 'py-16 md:py-24 px-4 sm:px-6 bg-[#eef2f6] text-slate-800 relative overflow-hidden';

  practiceSection.innerHTML = `
    <div class="mx-auto w-full max-w-5xl">
      <!-- Top Lime Accent Bar -->

      <!-- Section Header -->
      <div class="mt-7 mb-9 text-center">
        <h2 class="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 leading-snug">
          Build Better Systems and
        </h2>
        <div class="mt-0.5 inline-flex items-center justify-center gap-2 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 leading-snug">
          <span>Grow</span>
          <span class="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#1e6f68] text-white shrink-0" aria-hidden="true">
            <!-- Upward trend arrow -->
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 16.5l6-6 4 4 5-5.5M15 9h4.5v4.5" />
            </svg>
          </span>
          <span>Beyond Limits.</span>
        </div>
      </div>

      <!-- 3-Column Feature Cards -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
        <!-- Card 1: Doctor Avatars Row -->
        <article class="bg-[#f7f8fa] rounded-xl p-5 flex flex-col justify-between">
          <div class="h-36 flex items-center justify-center gap-2 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=160&q=80"
              alt="Doctor"
              class="w-11 h-11 rounded-full object-cover object-top ring-2 ring-white shadow-sm"
            />
            <img
              src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=160&q=80"
              alt="Doctor"
              class="w-12 h-12 rounded-full object-cover object-top ring-2 ring-white shadow-sm"
            />
            <img
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=180&q=80"
              alt="Doctor"
              class="w-14 h-14 rounded-full object-cover object-top ring-2 ring-white shadow-sm"
            />
            <img
              src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=160&q=80"
              alt="Doctor"
              class="w-12 h-12 rounded-full object-cover object-top ring-2 ring-white shadow-sm"
            />
            <img
              src="https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=160&q=80"
              alt="Doctor"
              class="w-11 h-11 rounded-full object-cover object-top ring-2 ring-white shadow-sm"
            />
          </div>
          <div class="mt-4">
            <h3 class="text-sm font-semibold text-slate-900 leading-snug">
              Join Us And Take Your Business To New Heights
            </h3>
            <p class="mt-1.5 text-xs text-slate-500 leading-relaxed">
              With our user-friendly application, you can efficiently serve a larger number of customers while increasing your earnings.
            </p>
          </div>
        </article>

        <!-- Card 2: Featured Doctors Portrait -->
        <article class="bg-[#f7f8fa] rounded-xl p-5 flex flex-col justify-between">
          <div class="h-36 rounded-lg bg-[#eef1f5] overflow-hidden flex items-end justify-center pt-2">
            <img
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=500&q=80"
              alt="Medical professionals collaborating"
              class="w-full h-full object-cover object-top"
            />
          </div>
          <div class="mt-4">
            <p class="text-xs text-slate-600 leading-relaxed">
              Our platform offers you the opportunity to expand your product like never before.
            </p>
          </div>
        </article>

        <!-- Card 3: Telehealth / Remote Care Orbit -->
        <article class="bg-[#f7f8fa] rounded-xl p-5 flex flex-col justify-between relative overflow-hidden">
          <div class="relative h-36 flex items-center justify-center">
            <!-- Subtle concentric orbit rings -->
            <div class="w-24 h-24 rounded-full border border-slate-200/90 flex items-center justify-center">
              <div class="w-14 h-14 rounded-full border border-slate-200/90"></div>
            </div>

            <!-- Orbiting patient/care avatars -->
            <img
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80"
              alt="Patient"
              class="w-7 h-7 rounded-full object-cover ring-2 ring-white absolute top-3 left-10 shadow-sm"
            />
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80"
              alt="Patient"
              class="w-6 h-6 rounded-full object-cover ring-2 ring-white absolute top-6 right-9 shadow-sm"
            />
            <img
              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&q=80"
              alt="Patient"
              class="w-6 h-6 rounded-full object-cover ring-2 ring-white absolute bottom-7 left-8 shadow-sm"
            />
            <img
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80"
              alt="Patient"
              class="w-8 h-8 rounded-full object-cover ring-2 ring-white absolute bottom-4 right-12 shadow-sm"
            />
            <span class="w-2.5 h-2.5 rounded-full bg-slate-300 absolute top-14 left-14"></span>
            <span class="w-2 h-2 rounded-full bg-slate-300 absolute top-11 right-16"></span>
          </div>
          <div class="mt-4">
            <h3 class="text-sm font-semibold text-slate-900 leading-snug">
              Take Care Of Your Business Control From Home
            </h3>
          </div>
        </article>
      </div>

      <!-- Bottom Stats Row -->
      <div class="mt-10 pt-2 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
        <div>
          <div class="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">100%</div>
          <div class="mt-1 text-xs text-slate-500">Built around your needs</div>
        </div>
        <div>
          <div class="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">3+</div>
          <div class="mt-1 text-xs text-slate-500">Solution categories</div>
        </div>
        <div>
          <div class="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">∞</div>
          <div class="mt-1 text-xs text-slate-500">Room to grow</div>
        </div>
        <div>
          <div class="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">24/7</div>
          <div class="mt-1 text-xs text-slate-500">Digital accessibility</div>
        </div>
      </div>
    </div>
  `;

  mainContent.appendChild(practiceSection);
}