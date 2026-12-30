import { copyrightYears } from './copyright';

const years = document.querySelector('#copyright-years');
if (years) {
  years.textContent = copyrightYears(2026, new Date().getFullYear());
}
