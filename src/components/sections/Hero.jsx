import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const h = heroRef.current;
    if (!h) return;

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let r = 0;
    let tr = 0;
    let raf = 0;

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

      if (Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(tr - r) > 0.3) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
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

      h.querySelectorAll('.hero-btn').forEach((n) => {
        const q = n.getBoundingClientRect();
        const dx = e.clientX - q.left - q.width / 2;
        const dy = e.clientY - q.top - q.height / 2;
        const near = !calm && Math.hypot(dx, dy) < 110;
        n.style.setProperty('--tx', `${near ? dx * 0.18 : 0}px`);
        n.style.setProperty('--ty', `${near ? dy * 0.18 : 0}px`);
      });

      if (!raf) raf = requestAnimationFrame(tick);
    };

    const leave = () => {
      tr = 0;
      h.querySelectorAll('.hero-btn').forEach((n) => {
        n.style.setProperty('--tx', '0px');
        n.style.setProperty('--ty', '0px');
      });
      if (!raf) raf = requestAnimationFrame(tick);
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
      ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach((t) =>
        window.addEventListener(t, done, { once: true, passive: true })
      );
    }

    return () => {
      if (raf) cancelAnimationFrame(raf);
      if (introTimer) clearTimeout(introTimer);
      events.forEach((t) => h.removeEventListener(t, move));
      h.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <section id="hero" ref={heroRef} className="hero-root">
      {/* Normal UI Layer */}
      <div className="hero-scene hero-ui">
        <div className="w-[min(1200px,100%)] mx-auto grid md:grid-cols-[1.15fr_1fr] gap-12 md:gap-14 items-center">
          <div>
            <p className="font-mono text-sm text-sky min-h-[1.6em]">
              Available for internships and collaborations
            </p>
            <h1 className="text-[clamp(60px,10vw,136px)] leading-[0.88] tracking-[-0.045em] font-extrabold my-5 text-text">
              Dinesh
              <br />
              Kadel
            </h1>
            <p className="font-mono text-sm text-muted min-h-[1.6em]">
              Fullstack developer, BCA student at TU
            </p>
            <p className="text-muted max-w-[30em] mt-3 leading-relaxed">
              I build end-to-end web applications from clean REST APIs to polished UIs.
              Crafting projects with the MERN stack, Next.js and TypeScript.
            </p>
            <div className="flex flex-wrap gap-3.5 mt-8">
              <Link
                to="/projects"
                className="hero-btn bg-sky text-white hover:opacity-90"
              >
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
              <Link
                to="/contact"
                className="hero-btn text-text hover:bg-sky/10"
              >
                Get in touch
              </Link>
            </div>
          </div>

          <figure className="hero-photo">
            <img
              src="/dinesh.jpg"
              alt="Dinesh Kadel"
              className="shadow-xl"
            />
          </figure>
        </div>
      </div>

      {/* X-Ray Blueprint Layer */}
      <div className="hero-scene hero-xray" aria-hidden="true">
        <div className="w-[min(1200px,100%)] mx-auto grid md:grid-cols-[1.15fr_1fr] gap-12 md:gap-14 items-center">
          <div>
            <p className="font-mono text-sm text-white min-h-[1.6em]">
              GET /api/developer → 200
            </p>
            <h1 className="text-[clamp(60px,10vw,136px)] leading-[0.88] tracking-[-0.045em] font-extrabold my-5">
              Dinesh
              <br />
              Kadel
            </h1>
            <p className="font-mono text-sm text-[#ffe4e6] min-h-[1.6em]">
              const stack = ["MongoDB","Express","React","Node"]
            </p>
            <p className="text-[#ffe4e6] max-w-[30em] mt-3 leading-relaxed">
              I build end-to-end web applications from clean REST APIs to polished UIs.
              Crafting projects with the MERN stack, Next.js and TypeScript.
            </p>
            <div className="flex flex-wrap gap-3.5 mt-8">
              <span className="hero-btn bg-white text-[#6b141a]">
                View my work
              </span>
              <span className="hero-btn border-white text-white">
                View CV
              </span>
              <span className="hero-btn border-white text-white">
                Get in touch
              </span>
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
