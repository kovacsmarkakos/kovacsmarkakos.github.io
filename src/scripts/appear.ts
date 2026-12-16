// Scroll-in animation for elements marked data-appear="<offset px>": a fade (offset 0, replays on every
// entry) or a fade-and-rise that runs once. Skipped entirely for visitors who prefer reduced motion.
const motion = window.matchMedia('(prefers-reduced-motion: reduce)')

const observer = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    if (!isIntersecting || motion.matches || !(target instanceof HTMLElement)) continue
    const offset = Number(target.dataset.appear)
    target.getAnimations().forEach((animation) => animation.cancel())
    target.animate([{ opacity: 0, transform: `translateY(${offset}px)` }, { opacity: 1, transform: 'none' }], {
      duration: offset ? 600 : 400,
      easing: 'cubic-bezier(.215,.61,.355,1)',
    })
    if (offset) observer.unobserve(target)
  }
})

document.querySelectorAll('[data-appear]').forEach((element) => observer.observe(element))
