import { PORTFOLIO_DATA } from '../data/resume.js';

function wrapWords(text, extraClass = '') {
  return text
    .split(/\s+/)
    .map(
      (word) =>
        `<span class="word-mask"><span class="word-inner ${extraClass}">${word}</span></span>`
    )
    .join(' ');
}

export function renderSections(container, { onPageSelect } = {}) {
  const data = PORTFOLIO_DATA;

  container.innerHTML = `
    <!-- 1. INTRO PAGE -->
    <section id="page-intro" data-page="intro" class="section-page hidden relative min-h-screen flex flex-col pt-28 md:pt-20 pb-14 px-6 sm:px-10 lg:px-14">
      <div class="w-full max-w-6xl mx-auto my-auto">
        <div class="max-w-3xl">
          <div class="flex flex-wrap items-center gap-3 mb-7">
            <span class="micro-label px-3 py-1 rounded-full glass-panel">Intro</span>
            <span class="text-xs text-[#A1A1AA]/40">·</span>
            <span class="micro-label">${data.identity.location}</span>
          </div>

          <h1 class="text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.03em] text-white leading-[1.04] mb-6" data-reveal-headline>
            ${wrapWords('Full-stack systems')}
            <span class="font-serif-italic font-normal text-white/95 block mt-1 text-[2.85rem] sm:text-[4rem] lg:text-[4.75rem] leading-[1.02]">
              ${wrapWords('& applied AI, built to hold.')}
            </span>
          </h1>

          <p class="text-base sm:text-lg text-[#A1A1AA] leading-relaxed mb-9 max-w-2xl">
            ${data.identity.subheadline}
          </p>

          <div class="flex flex-wrap items-center gap-3 mb-12">
            <a
              href="#work"
              data-page-link="work"
              class="tactile-btn px-7 py-3.5 rounded-full bg-white text-[#050507] font-semibold text-sm hover:bg-white/90 transition-[background-color,transform] duration-200 min-h-[44px] inline-flex items-center justify-center"
            >
              Explore Projects & Stack →
            </a>
            <a
              href="${data.identity.github}"
              target="_blank"
              rel="noreferrer"
              class="tactile-btn px-7 py-3.5 rounded-full glass-panel text-white text-sm font-medium min-h-[44px] inline-flex items-center justify-center"
            >
              GitHub ↗
            </a>
          </div>
        </div>

        <!-- 4 Key Metrics -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl">
          ${data.metrics
            .map(
              (metric) => `
            <div class="glass-panel rounded-2xl p-5">
              <div class="text-2xl sm:text-3xl font-semibold tracking-tight text-white font-mono-code">
                ${metric.value}<span class="text-sm text-[#A1A1AA] font-normal">${metric.suffix}</span>
              </div>
              <div class="text-xs text-[#A1A1AA] mt-1">${metric.label}</div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- 2. EDUCATION PAGE -->
    <section id="page-education" data-page="education" class="section-page hidden relative min-h-screen flex flex-col pt-28 md:pt-24 pb-16 px-6 sm:px-10 lg:px-14">
      <div class="w-full max-w-6xl mx-auto my-auto">
        <div class="max-w-2xl mb-10">
          <span class="micro-label block mb-3">Education</span>
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.025em] text-white leading-tight" data-reveal-headline>
            ${wrapWords('Academic')}
            <span class="font-serif-italic font-normal">${wrapWords('record.')}</span>
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          ${data.education
            .map(
              (edu) => `
            <article class="glass-panel-interactive rounded-3xl p-7 flex flex-col justify-between gap-5">
              <div>
                <div class="flex items-center justify-between gap-2 mb-3">
                  <span class="text-xs font-mono-code text-[#A1A1AA]">${edu.period}</span>
                  <span class="px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-[11px] font-mono-code text-white">${edu.grade}</span>
                </div>
                <h3 class="text-lg font-semibold text-white leading-snug mb-1">${edu.institution}</h3>
                <div class="text-xs text-white/75 mb-3">${edu.degree}</div>
                <p class="text-xs text-[#A1A1AA] leading-relaxed">${edu.focus}</p>
              </div>
            </article>
          `
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- 3. EXPERIENCE PAGE -->
    <section id="page-experience" data-page="experience" class="section-page hidden relative min-h-screen flex flex-col pt-28 md:pt-24 pb-16 px-6 sm:px-10 lg:px-14">
      <div class="w-full max-w-6xl mx-auto my-auto">
        <div class="max-w-2xl mb-10">
          <span class="micro-label block mb-3">Experience & Credentials</span>
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.025em] text-white leading-tight" data-reveal-headline>
            ${wrapWords('Production work &')}
            <span class="font-serif-italic font-normal">${wrapWords('recognition.')}</span>
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          ${data.experience
            .map(
              (exp) => `
            <article class="glass-panel-interactive rounded-3xl p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div class="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                  <h3 class="text-xl font-semibold tracking-tight text-white">${exp.company}</h3>
                  <span class="text-xs font-mono-code text-[#A1A1AA]">${exp.period}</span>
                </div>
                <div class="text-xs text-white/80 font-medium mb-4">${exp.role}</div>
                <p class="text-sm text-[#A1A1AA] leading-relaxed mb-4">${exp.summary}</p>
                <ul class="space-y-2">
                  ${exp.bullets
                    .map(
                      (b) => `
                    <li class="flex items-start gap-2.5 text-xs text-[#A1A1AA] leading-relaxed">
                      <span class="text-white/50 mt-0.5">—</span>
                      <span>${b}</span>
                    </li>
                  `
                    )
                    .join('')}
                </ul>
              </div>

              <div class="flex flex-wrap gap-1.5 pt-5 border-t border-white/[0.08]">
                ${exp.stack
                  .map(
                    (s) =>
                      `<span class="px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] text-[11px] font-mono-code text-[#A1A1AA]">${s}</span>`
                  )
                  .join('')}
              </div>
            </article>
          `
            )
            .join('')}
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
          ${data.credentials
            .map(
              (cred) => `
            <div class="glass-panel-interactive rounded-2xl p-6">
              <h3 class="text-base font-semibold text-white mb-1.5">${cred.title}</h3>
              <p class="text-xs text-[#A1A1AA] leading-relaxed">${cred.line}</p>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- 4. PROJECTS & STACK PAGE -->
    <section id="page-work" data-page="work" class="section-page hidden relative min-h-screen flex flex-col pt-28 md:pt-24 pb-20 px-6 sm:px-10 lg:px-14">
      <div class="w-full max-w-6xl mx-auto my-auto space-y-14">
        <!-- Flagship Projects -->
        <div>
          <div class="max-w-2xl mb-8">
            <span class="micro-label block mb-3">Projects & Stack</span>
            <h2 class="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.025em] text-white leading-tight" data-reveal-headline>
              ${wrapWords('Selected')}
              <span class="font-serif-italic font-normal">${wrapWords('systems.')}</span>
            </h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            ${data.projects
              .map(
                (proj) => `
              <article class="glass-panel-interactive rounded-3xl p-7 sm:p-8 flex flex-col justify-between gap-6">
                <div>
                  <span class="micro-label block mb-3">${proj.category}</span>
                  <h3 class="text-2xl font-semibold tracking-tight text-white mb-3">${proj.title}</h3>
                  <p class="text-sm text-[#A1A1AA] leading-relaxed">${proj.summary}</p>
                </div>

                <div class="pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                  <div class="flex flex-wrap gap-1.5">
                    ${proj.stack
                      .map(
                        (tech) =>
                          `<span class="px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] text-[11px] font-mono-code text-[#A1A1AA]">${tech}</span>`
                      )
                      .join('')}
                  </div>
                  <a
                    href="${proj.github}"
                    target="_blank"
                    rel="noreferrer"
                    class="tactile-btn silver-link-hover inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1AA] px-3.5 py-2 rounded-full glass-panel whitespace-nowrap"
                  >
                    ${proj.linkLabel}
                  </a>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        </div>

        <!-- Technical Stack & Core CS Coursework -->
        <div>
          <div class="max-w-2xl mb-7">
            <span class="micro-label block mb-2">Technical Stack</span>
            <h3 class="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-white">
              Tools, databases & <span class="font-serif-italic font-normal">CS foundations.</span>
            </h3>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
            ${data.technicalStack.groups
              .map(
                (group) => `
              <div class="glass-panel-interactive rounded-2xl p-5">
                <span class="micro-label block mb-4">${group.title}</span>
                <ul class="space-y-2">
                  ${group.items
                    .map(
                      (item) =>
                        `<li class="text-sm text-white/90 font-normal py-1 border-b border-white/[0.05] last:border-b-0">${item}</li>`
                    )
                    .join('')}
                </ul>
              </div>
            `
              )
              .join('')}
          </div>

          <div class="glass-panel rounded-2xl p-6">
            <span class="micro-label block mb-4">Core Computer Science Coursework</span>
            <div class="flex flex-wrap gap-2">
              ${data.technicalStack.coursework
                .map(
                  (course) =>
                    `<span class="px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-xs text-[#A1A1AA]">${course}</span>`
                )
                .join('')}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. CONTACT PAGE -->
    <section id="page-contact" data-page="contact" class="section-page hidden relative min-h-screen flex flex-col pt-28 md:pt-24 pb-16 px-6 sm:px-10 lg:px-14">
      <div class="w-full max-w-4xl mx-auto my-auto">
        <div class="glass-panel-interactive rounded-3xl p-8 sm:p-14">
          <span class="micro-label block mb-4">Contact</span>

          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.025em] text-white leading-tight mb-4" data-reveal-headline>
            ${wrapWords("Let's build something")}
            <span class="font-serif-italic font-normal">${wrapWords('dependable.')}</span>
          </h2>

          <p class="text-sm sm:text-base text-[#A1A1AA] leading-relaxed max-w-xl mb-8">
            ${data.identity.contactInvite}
          </p>

          <div class="flex flex-wrap items-center gap-3 mb-10">
            <a
              href="mailto:${data.identity.email}"
              class="tactile-btn px-7 py-3.5 rounded-full bg-white text-[#050507] font-semibold text-sm hover:bg-white/90 transition-[background-color,transform] duration-200 min-h-[44px] inline-flex items-center justify-center"
            >
              Send Email ↗
            </a>

            <button
              id="copy-email-btn"
              type="button"
              class="tactile-btn px-6 py-3.5 rounded-full glass-panel text-white text-xs font-mono-code min-h-[44px] inline-flex items-center gap-2.5"
            >
              <span id="copy-email-icon" class="text-[#A1A1AA]">⧉</span>
              <span id="copy-email-text">${data.identity.email}</span>
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-7 border-t border-white/[0.08]">
            <div>
              <span class="micro-label block mb-1">GitHub</span>
              <a
                href="${data.identity.github}"
                target="_blank"
                rel="noreferrer"
                class="silver-link-hover text-sm text-[#A1A1AA] transition-colors duration-200"
              >
                github.com/Bunny276-luffy ↗
              </a>
            </div>
            <div>
              <span class="micro-label block mb-1">LinkedIn</span>
              <a
                href="${data.identity.linkedin}"
                target="_blank"
                rel="noreferrer"
                class="silver-link-hover text-sm text-[#A1A1AA] transition-colors duration-200"
              >
                in/yashasvi-beesam ↗
              </a>
            </div>
            <div>
              <span class="micro-label block mb-1">Location</span>
              <span class="text-sm text-[#A1A1AA]">${data.identity.location}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  setupInteractions({ onPageSelect });
}

function setupInteractions({ onPageSelect }) {
  document.querySelectorAll('a[data-page-link]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const pageId = link.getAttribute('data-page-link');
      if (pageId && onPageSelect) {
        onPageSelect(pageId);
      }
    });
  });

  const copyBtn = document.getElementById('copy-email-btn');
  const copyText = document.getElementById('copy-email-text');
  const copyIcon = document.getElementById('copy-email-icon');

  if (copyBtn && copyText && copyIcon) {
    const showCopiedState = () => {
      copyText.textContent = 'Copied to Clipboard';
      copyIcon.textContent = '✓';
      setTimeout(() => {
        copyText.textContent = PORTFOLIO_DATA.identity.email;
        copyIcon.textContent = '⧉';
      }, 2200);
    };

    const fallbackCopy = (text) => {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    };

    copyBtn.addEventListener('click', () => {
      const email = PORTFOLIO_DATA.identity.email;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(email)
          .then(showCopiedState)
          .catch(() => {
            if (fallbackCopy(email)) showCopiedState();
          });
      } else if (fallbackCopy(email)) {
        showCopiedState();
      }
    });
  }
}
