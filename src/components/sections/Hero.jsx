import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import SkillSnow from '../ui/SkillSnow';

const STACKS = [
  ['MongoDB', 'Express', 'React', 'Node'],
  ['Go', 'PostgreSQL', 'React', 'TypeScript'],
  ['Next.js', 'TypeScript', 'Socket.io'],
  ['Node', 'NestJS', 'PostgreSQL', 'Docker'],
];

const TITLE =
  'text-[clamp(60px,10vw,136px)] leading-[0.88] tracking-[-0.045em] font-extrabold my-5';
const GRID =
  'relative w-[min(1200px,100%)] mx-auto grid md:grid-cols-[1.15fr_1fr] gap-12 md:gap-14 items-center';
const INTRO =
  'I build end-to-end web applications from clean REST APIs to polished UIs. Crafting projects with the MERN stack, Next.js and TypeScript.';

const Hero = () => {
  const heroRef = useRef(null);
  const stackRef = useRef(null);
  const [stack, setStack] = useState(0);

  useEffect(() => {
    const h = heroRef.current;
    if (!h) return;

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const buttons = h.querySelectorAll('.hero-btn');
    let tx = 0, ty = 0, x = 0, y = 0, r = 0, tr = 0, raf = 0;
    let overStack = false;

    const tick = () => {
      const k = calm ? 1 : 0.14;
      x += (tx - x) * k;
      y += (ty - y) * k;
      r += (tr - r) * k;

      const b = h.getBoundingClientRect();
      h.style.setProperty('--mx', `${x}px`);
      h.style.setProperty('--my', `${y}px`);
      h.style.setProperty('--r', `${r}px`);

      if (!calm) {
        h.style.setProperty('--ry', `${tr ? (x / b.width - 0.5) * 14 : 0}deg`);
        h.style.setProperty('--rx', `${tr ? (0.5 - y / b.height) * 10 : 0}deg`);
      }

      const moving = Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(tr - r) > 0.3;
      raf = moving ? requestAnimationFrame(tick) : 0;
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const checkStack = (e) => {
      const s = stackRef.current?.getBoundingClientRect();
      const inside =
        !!s &&
        e.clientX >= s.left && e.clientX <= s.right &&
        e.clientY >= s.top && e.clientY <= s.bottom;

      if (inside && !overStack) {
        setStack((prev) => {
          const step = 1 + Math.floor(Math.random() * (STACKS.length - 1));
          return (prev + step) % STACKS.length;
        });
      }
      overStack = inside;
    };

    const move = (e) => {
      const b = h.getBoundingClientRect();
      tx = e.clientX - b.left;
      ty = e.clientY - b.top;
      if (!r) {
        x = tx;
        y = ty;
      }
      tr = e.buttons ? 260 : 160;

      buttons.forEach((n) => {
        const q = n.getBoundingClientRect();
        const dx = e.clientX - q.left - q.width / 2;
        const dy = e.clientY - q.top - q.height / 2;
        const near = !calm && Math.hypot(dx, dy) < 110;
        n.style.setProperty('--tx', `${near ? dx * 0.18 : 0}px`);
        n.style.setProperty('--ty', `${near ? dy * 0.18 : 0}px`);
      });

      checkStack(e);
      schedule();
    };

    const leave = () => {
      tr = 0;
      overStack = false;
      buttons.forEach((n) => {
        n.style.setProperty('--tx', '0px');
        n.style.setProperty('--ty', '0px');
      });
      schedule();
    };

    const events = ['pointermove', 'pointerdown', 'pointerup'];
    events.forEach((t) => h.addEventListener(t, move));
    h.addEventListener('pointerleave', leave);

    let seen = false;
    try {
      seen = Boolean(sessionStorage.getItem('intro'));
    } catch {
      seen = false;
    }

    const skipEvents = ['pointerdown', 'keydown', 'wheel', 'touchstart'];
    let introTimer = 0;
    const done = () => {
      h.classList.remove('hero-intro');
      try {
        sessionStorage.setItem('intro', '1');
      } catch {
        // ignore storage errors
      }
    };

    if (!seen && !calm) {
      h.classList.add('hero-intro');
      introTimer = window.setTimeout(done, 2000);
      skipEvents.forEach((t) =>
        window.addEventListener(t, done, { once: true, passive: true })
      );
    }

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(introTimer);
      events.forEach((t) => h.removeEventListener(t, move));
      h.removeEventListener('pointerleave', leave);
      skipEvents.forEach((t) => window.removeEventListener(t, done));
    };
  }, []);

  return (
    <section id="hero" ref={heroRef} className="hero-root">
      {/* Normal UI layer */}
      <div className="hero-scene hero-ui">
        <div className={GRID}>
          <div>
            <p className="font-mono text-sm text-sky min-h-[1.6em]">
              Available for internships and collaborations
            </p>
            <h1 className={`${TITLE} text-text`}>
              Dinesh
              <br />
              Kadel
            </h1>
            <p className="font-mono text-sm text-muted min-h-[1.6em]">
              Fullstack developer, BCA student at TU
            </p>
            <p className="text-muted max-w-[30em] mt-3 leading-relaxed">{INTRO}</p>
            <div className="flex flex-wrap gap-3.5 mt-8">
              <Link to="/projects" className="hero-btn bg-sky text-white hover:opacity-90">
                View my work
              </Link>
              <a
                href="/dinesh_kadel_resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-btn text-text hover:bg-sky/10"
              >
                View CV
              </a>
              <Link to="/contact" className="hero-btn text-text hover:bg-sky/10">
                Get in touch
              </Link>
            </div>
          </div>

          <figure className="hero-photo">
            <img src="/dinesh.jpg" alt="Dinesh Kadel" className="shadow-xl" />
          </figure>
        </div>
      </div>

      {/* X-ray layer: revealed around the cursor */}
      <div className="hero-scene hero-xray" aria-hidden="true">
        <SkillSnow />
        <div className={GRID}>
          <div>
            <p className="font-mono text-sm text-white min-h-[1.6em]">
              GET /api/developer → 200
            </p>
            <h1 className={TITLE}>
              Dinesh
              <br />
              Kadel
            </h1>
            <p ref={stackRef} className="font-mono text-sm text-[#ffe4e6] min-h-[1.6em]">
              const stack = {JSON.stringify(STACKS[stack])}
            </p>
            <p className="text-[#ffe4e6] max-w-[30em] mt-3 leading-relaxed">{INTRO}</p>
            <div className="flex flex-wrap gap-3.5 mt-8">
              <span className="hero-btn bg-white text-[#6b141a]">View my work</span>
              <span className="hero-btn border-white text-white">View CV</span>
              <span className="hero-btn border-white text-white">Get in touch</span>
            </div>
          </div>

          <figure className="hero-photo">
            <img src="/dinesh.jpg" alt="" />
            <figcaption className="font-mono text-sm text-white absolute -bottom-10 left-0">
              &lt;Photo width=&#123;471&#125; priority /&gt;
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default Hero;