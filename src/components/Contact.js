export function renderContactSection() {
  const mainContent = document.getElementById('main-content');
  if (!mainContent) return;

  const contactSection = document.createElement('section');
  contactSection.id = 'waitlist';
  contactSection.className = 'py-16 md:py-24 px-4 sm:px-6 bg-white text-slate-900 relative overflow-hidden';

  contactSection.innerHTML = `
    <div class="mx-auto w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      <!-- Left Column: Email & Headline -->
      <div class="lg:col-span-5 pt-2">
        <a
          href="mailto:hi@docinpoc.com"
          class="inline-flex items-center gap-2.5 text-xs font-medium text-slate-700 hover:text-slate-900 transition-colors"
        >
          <span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#eef6b8] text-[#4d6b18]" aria-hidden="true">
            <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
            </svg>
          </span>
          <span>hi@nextbyte.com</span>
        </a>

        <h2 class="mt-6 text-3xl sm:text-4xl font-normal tracking-tight text-slate-900 leading-[1.2]">
          Discover what’s <span class="bg-[#f3f5f8] px-1.5 py-0.5 rounded-md">possible</span><br />
          for your business<br />
          with NextByte
        </h2>
      </div>

      <!-- Right Column: Waitlist Form Card -->
      <div class="lg:col-span-7 bg-[#f6f7f9] rounded-2xl p-6 sm:p-10">
        <form id="waitlist-form" class="space-y-6">
          <!-- First & Last Name Row -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label for="waitlist-first-name" class="block text-xs font-medium text-slate-700">
                First Name
              </label>
              <input
                type="text"
                id="waitlist-first-name"
                name="firstName"
                value="Emily"
                placeholder="First Name"
                required
                class="mt-2 w-full bg-transparent border-b border-slate-300 pb-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label for="waitlist-last-name" class="block text-xs font-medium text-slate-700">
                Business Name
              </label>
              <input
                type="text"
                id="waitlist-last-name"
                name="lastName"
                placeholder="Business Name"
                required
                class="mt-2 w-full bg-transparent border-b border-slate-300 pb-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none transition-colors"
              />
            </div>
          </div>

          <!-- Your Email -->
          <div>
            <label for="waitlist-email" class="block text-xs font-medium text-slate-700">
              Your Email
            </label>
            <input
              type="email"
              id="waitlist-email"
              name="email"
              placeholder="your@email.com"
              required
              class="mt-2 w-full bg-transparent border-b border-slate-300 pb-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none transition-colors"
            />
          </div>

          <!-- Phone -->
          <div>
            <label for="waitlist-phone" class="block text-xs font-medium text-slate-700">
              Phone
            </label>
            <input
              type="tel"
              id="waitlist-phone"
              name="phone"
              placeholder="Phone"
              class="mt-2 w-full bg-transparent border-b border-slate-300 pb-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none transition-colors"
            />
          </div>

          <!-- Description -->
          <div>
            <label for="waitlist-specialization" class="block text-xs font-medium text-slate-700">
              Description
            </label>
            <input
              type="textarea"
              id="waitlist-specialization"
              name="specialization"
              placeholder="Description"
              class="mt-2 w-full bg-transparent border-b border-slate-300 pb-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none transition-colors"
            />
          </div>

          <!-- Submit Button -->
          <div class="pt-3 flex justify-end">
            <button
              type="submit"
              class="inline-flex items-center gap-2 rounded-full bg-[#1c1d1f] px-5 py-2.5 text-xs font-medium text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <span>Contact us</span>
              <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </div>
  `;

  mainContent.appendChild(contactSection);
}