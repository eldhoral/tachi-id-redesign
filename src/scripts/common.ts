// Behaviour shared by every page: WhatsApp click counting, scroll reveals and the phone
// WhatsApp bar.

// Count WhatsApp clicks (unit + button + language) via api/wa.js; sendBeacon survives the
// navigation to wa.me. Nothing personal is sent.
document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest<HTMLAnchorElement>('a[data-wa]');
  if (!a) return;
  const [unit, place] = a.dataset.wa!.split(':');
  navigator.sendBeacon?.('/api/wa/', JSON.stringify({ unit, place, lang: document.documentElement.lang }));
});

// Scroll reveals, once each: photos wipe in from the bottom.
const reveal = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); }
}, { rootMargin: '0px 0px -12% 0px' });
document.querySelectorAll('[data-reveal]').forEach((el) => reveal.observe(el));

// Phone WhatsApp bar: hidden over the hero, the service picker, the contact block and the
// footer, which carry their own WhatsApp links, and over the legality scans it would cover. Over a unit card it names that unit.
const dock = document.querySelector<HTMLAnchorElement>('[data-dock]');
if (dock) {
  const seen = new Set<Element>();
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) e.isIntersecting ? seen.add(e.target) : seen.delete(e.target);
    dock.classList.toggle('on', seen.size === 0);
  });
  document.querySelectorAll('.hero, #layanan .picker, .legal, #kontak, footer').forEach((el) => io.observe(el));

  const label = dock.querySelector('span')!;
  const plain = { unit: dock.dataset.wa!.split(':')[0], text: label.textContent!, href: dock.href };
  const show = (d: { unit: string; text: string; href: string }) => {
    dock.dataset.wa = `${d.unit}:dock`;
    label.textContent = d.text;
    dock.href = d.href;
  };
  // A card counts while it crosses the middle of the screen. The next card can arrive before the last
  // one leaves, so leaving only resets the bar when no newer card has taken over.
  let current: Element | null = null;
  const cards = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) current = target;
      else if (current === target) current = null;
    }
    const d = (current as HTMLElement | null)?.dataset;
    show(d ? { unit: d.dockUnit!, text: d.dockText!, href: d.dockHref! } : plain);
  }, { rootMargin: '-50% 0px -50% 0px' });
  document.querySelectorAll('[data-dock-unit]').forEach((el) => cards.observe(el));
}

// Header: once the hero has scrolled away it comes back as a slim bar (wide screens only, see .stuck).
const bar = document.querySelector('[data-top]');
const hero = document.querySelector('.hero');
if (bar && hero) new IntersectionObserver(([e]) => bar.classList.toggle('stuck', !e.isIntersecting), { rootMargin: '-80px 0px 0px' }).observe(hero);

// Links to a section of this page close the phone menu; everything else about it is native.
const menu = document.querySelector<HTMLElement>('#menu');
menu?.addEventListener('click', (e) => {
  if ((e.target as Element).closest('a')) menu.hidePopover();
});
