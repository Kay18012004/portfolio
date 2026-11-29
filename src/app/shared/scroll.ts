export function scrollToSection(id: string, event?: Event) {
  event?.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}