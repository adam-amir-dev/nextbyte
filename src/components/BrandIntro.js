export function renderBrandIntro() {
  const mainContent = document.getElementById('main-content');
  if (!mainContent) return;

  const introSection = document.createElement('section');
  introSection.id = 'brand-intro';
  introSection.className = 'bg-ivory border-t border-stone/20 relative overflow-hidden';

  introSection.innerHTML = `
    <section class="w-full bg-[#f7f6f2] py-20 px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center">
        <!-- Heading -->
        <h2 class="text-3xl sm:text-4xl font-medium tracking-tight text-[#5c3a21]">
          Understand Your Product
        </h2>

        <!-- Supporting Copy -->
        <p class="mx-auto mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#6b6761]">
          Before we build, we take the time to understand your business, your goals, and the people you're trying to reach.
          This allows us to create digital solutions that solve real problems, deliver value, and support your growth
        </p>

        <!-- Floating Search & Quick-Action Card -->
        <div class="mx-auto mt-10 max-w-lg rounded-2xl bg-white p-4 sm:p-5 shadow-[0_18px_40px_-15px_rgba(24,24,27,0.14)] ring-1 ring-black/5 text-left">
          <!-- Top Row: Input + Avatar -->
          <div class="flex items-center justify-between gap-3">
            <div class="flex flex-1 items-center gap-2.5">
              <svg
                class="h-4 w-4 shrink-0 text-stone-400"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-4.35-4.35m0 0A7.5 7.5 0 1 0 5.5 5.5a7.5 7.5 0 0 0 11.15 11.15Z" />
              </svg>
              <input
                type="text"
                placeholder="Search for a solution..."
                aria-label="Search for a solution"
                class="w-full bg-transparent text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none"
              />
            </div>

            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80"
              alt="User profile"
              class="h-7 w-7 rounded-full object-cover ring-1 ring-black/10"
            />
          </div>

          <!-- Middle Row: Filter Pill / Dropdown -->
          <div class="mt-3 flex flex-wrap items-center gap-2 border-b border-stone-100 pb-3">
            <button
              type="button"
              class="inline-flex items-center gap-1.5 rounded-lg bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700 transition hover:bg-stone-200/70"
            >
              <span>Solution Database</span>
              <svg
                class="h-3.5 w-3.5 text-stone-500"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
              </svg>
            </button>
          </div>

          <!-- Bottom Row: Helper Hint & Secondary Action -->
          <div class="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-stone-400">
            <span>View solutions, benefits, and composition</span>
            <button
              type="button"
              class="inline-flex items-center gap-1 font-medium text-stone-600 transition hover:text-stone-900"
            >
              <svg
                class="h-3.5 w-3.5"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.8"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 6A2.25 2.25 0 0 1 15.75 3.75H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
              </svg>
              <span>Compare problems</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  `;

  mainContent.appendChild(introSection);
}