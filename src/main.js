import { renderNavigation } from './components/Navigation.js';
import { renderHero } from './components/Hero.js';
import { renderBrandIntro } from './components/BrandIntro.js';
import { renderServices } from './components/Services.js';
import { renderSolutions } from './components/Solutions.js';
import { renderContactSection } from './components/Contact.js';
import { renderWork } from './components/Work.js';
import { renderFooter } from './components/Footer.js';

document.addEventListener('DOMContentLoaded', () => {
  // Section 01: Navigation Header
  renderNavigation();
  
  // Section 02: Hero Section
  renderHero();

  // Section 03: Brand Introduction & Philosophy
  renderBrandIntro();

  // Section 04: Services (Dark Accent Section)
  renderServices();

  // Section 05: Industry Solutions (Education & Business)
  renderSolutions();

  // Section 06: Selected Work & Demonstration Projects
  renderWork();

  // Section 10: interactive Contact Brief Intake
  renderContactSection();

  // Section 11: Footer & Closing Statement
  renderFooter();
});