import { useEffect, useRef } from 'react';
import { FRAG, VERT } from './shader';
import { eg, horizont, palya } from './sky';

interface Props { t: number; all: boolean }

/** A háttérkép. Csak akkor rajzol, ha látszik; álló hullámoknál csak változáskor. */
export function Scene({ t, all }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const ido = useRef(t); ido.current = t;
  const allo = useRef(all); allo.current = all;
  const rajzold = useRef<() => void>(() => {});

  useEffect(() => {
    const cv = ref.current!;
    const gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
    if (!gl) { cv.style.display = 'none'; return; } // marad a CSS-színátmenet
    const mk = (tip: number, src: string) => {
      const s = gl.createShader(tip)!; gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'shader');
      return s;
    };
    const pr = gl.createProgram()!;
    try {
      gl.attachShader(pr, mk(gl.VERTEX_SHADER, VERT)); gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, FRAG));
    } catch (e) { console.error('A háttérkép nem fordult le:', e); cv.style.display = 'none'; return; }
    gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(pr, n);
    const L = { res: u('uRes'), t: u('uT'), h: u('uH'), n: u('uNight'), x0: u('uX0'), sc: u('uScale'), top: u('uTop'), mid: u('uMid'), hor: u('uHor'), wa: u('uWater'), sc2: u('uSunCol'), sun: u('uSun'), moon: u('uMoon') };
    let latszik = true, raf = 0, hullam = 12, elozo = performance.now(), skala = Math.min(devicePixelRatio, 1.5), lassu = 0;

    const meret = () => { const r = cv.getBoundingClientRect(); cv.width = Math.max(1, r.width * skala | 0); cv.height = Math.max(1, r.height * skala | 0); };
    const kep = () => {
      const a = cv.width / cv.height, H = horizont(a), s = eg(ido.current, palya(a));
      const hely = (p: { x: number; y: number }) => [p.x * a, H + p.y * (1 - H)] as const;
      gl.viewport(0, 0, cv.width, cv.height);
      gl.uniform2f(L.res, cv.width, cv.height); gl.uniform1f(L.t, hullam); gl.uniform1f(L.h, H); gl.uniform1f(L.n, s.ej);
      gl.uniform1f(L.x0, a > 1 ? a * .405 : a * .3); gl.uniform1f(L.sc, a > 1 ? 1.15 : .62);
      gl.uniform3fv(L.top, s.top); gl.uniform3fv(L.mid, s.mid); gl.uniform3fv(L.hor, s.hor); gl.uniform3fv(L.wa, s.water); gl.uniform3fv(L.sc2, s.sun);
      gl.uniform2f(L.sun, ...hely(s.nap)); gl.uniform2f(L.moon, ...hely(s.hold));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const kor = (now: number) => {
      raf = 0;
      const dt = now - elozo; elozo = now;
      if (!allo.current) {
        hullam += Math.min(dt, 50) / 1000;
        if (dt > 30 && dt < 200 && ++lassu > 40 && skala > .6) { skala *= .75; lassu = 0; meret(); } // gyenge gépen kisebb felbontás
      }
      kep();
      if (latszik && !allo.current) raf = requestAnimationFrame(kor);
    };
    rajzold.current = () => { if (!raf) { elozo = performance.now(); raf = requestAnimationFrame(kor); } };
    const ro = new ResizeObserver(() => { meret(); rajzold.current(); }); ro.observe(cv);
    const io = new IntersectionObserver(e => { latszik = e[0]!.isIntersecting; if (latszik) rajzold.current(); }); io.observe(cv);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); rajzold.current = () => {}; };
  }, []);

  useEffect(() => { rajzold.current(); }, [t, all]);
  return <canvas ref={ref} className="scene" role="img" aria-label="Rajzolt háttérkép: a tihanyi apátság a Balaton fölött, Balatonfüred felől" />;
}
