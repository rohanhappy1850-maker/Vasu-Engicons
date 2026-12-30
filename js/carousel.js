/* ==========================================================================
   Curved Lens carousel behaviour
   Vanilla port of the WebGL "Curved Lens" carousel: cards sit on one canvas,
   the middle reads flat and the further a card travels from the centre the
   taller and more bent it grows, with a fringe of chromatic split at the rim.

   ── Edit the content here ────────────────────────────────────────────────
   SLIDES : title / kicker / caption / image for each card
   ========================================================================== */
(function () {
  'use strict';

  var SLIDES = [
    { title: 'Hospital', kicker: 'Vasu Greater Township', caption: 'Healthcare zone within the layout · 400′ × 300′', image: 'assets/carousel/01-hospital.jpg' },
    { title: 'School', kicker: 'Vasu Greater Township', caption: 'School education zone · 300′ × 200′', image: 'assets/carousel/02-school.jpg' },
    { title: 'College', kicker: 'Vasu Greater Township', caption: 'Higher education campus · 400′ × 300′', image: 'assets/carousel/03-college.jpg' },
    { title: 'Park', kicker: 'Vasu Greater Township', caption: 'Green open space · 120′ × 120′', image: 'assets/carousel/04-park.jpg' },
    { title: 'Temple', kicker: 'Vasu Greater Township', caption: 'Community temple · 150′ × 300′', image: 'assets/carousel/05-temple.jpg' },
    { title: 'Helipad', kicker: 'Vasu Greater Township', caption: 'Emergency helipad zone · 270′ × 300′', image: 'assets/carousel/06-helipad.jpg' },
    { title: 'Community Hall', kicker: 'Vasu Greater Township', caption: 'Events and functions venue · 200′ × 300′', image: 'assets/carousel/07-community-hall.jpg' },
    { title: "Children's Play Area", kicker: 'Vasu Greater Township', caption: 'Safe play space · 400′ × 300′', image: 'assets/carousel/08-childrens-play-area.jpg' },
    { title: 'Old Age Home', kicker: 'Vasu Greater Township', caption: 'Care and residence for seniors · 165′ × 300′', image: 'assets/carousel/09-old-age-home.jpg' },
    { title: 'Shopping Complex', kicker: 'Vasu Greater Township', caption: 'Retail and daily-needs zone', image: 'assets/carousel/10-shopping-complex.jpg' },
    { title: 'Wide Roads', kicker: 'Vasu Greater Township', caption: 'Wide internal roads across the township', image: 'assets/carousel/11-wide-roads.jpg' },
    { title: 'A Complete Township', kicker: 'Vasu Greater Township', caption: 'The full Vasu Greater Township vision', image: 'assets/carousel/12-complete-township.jpg' }
  ];

  SLIDES.forEach(function (s, i) {
    s.alt = s.title + ' at Vasu Greater Township, slide ' + (i + 1);
  });

  /* ---- shaders (same as the original component) ---- */
  var VERT =
    'attribute vec2 aPos;' +
    'uniform vec2 uRes;uniform vec2 uSize;uniform float uX;uniform float uBend;uniform float uVel;uniform float uIntro;uniform float uLift;' +
    'varying vec2 vUv;varying float vX;' +
    'void main(){' +
    'vec2 p=vec2(uX+(aPos.x-.5)*uSize.x,(aPos.y-.5)*uSize.y);' +
    'p.y-=(1.-uIntro)*uSize.y*.9;' +
    'vec2 n=p/(uRes*.5);' +
    'float x=clamp(n.x,-1.4,1.4);' +
    'n.y*=1.+uBend*x*x;' +
    'n.y+=uVel*.05*sin(aPos.x*3.14159)*(aPos.y-.5);' +
    'n.x*=1.-.06*uBend*x*x;n.y+=uLift;' +
    'vUv=aPos;vX=x;' +
    'gl_Position=vec4(n,0.,1.);}';

  var FRAG =
    'precision highp float;' +
    'uniform sampler2D uTex;uniform vec2 uSize;uniform float uAspect;uniform float uVel;uniform float uIntro;uniform float uShift;uniform float uReady;' +
    'varying vec2 vUv;varying float vX;' +
    'float box(vec2 q,vec2 b,float r){vec2 d=abs(q)-b+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}' +
    'void main(){' +
    'float a=uSize.x/uSize.y;vec2 uv=vUv-.5;' +
    'if(uAspect>a)uv.x*=a/uAspect;else uv.y*=uAspect/a;' +
    'uv=uv/1.12+.5;uv.x+=uShift;' +
    'float ca=(.0012+.0045*vX*vX)*(1.+abs(uVel)*1.2);' +
    'vec3 c=vec3(texture2D(uTex,uv+vec2(ca,0.)).r,texture2D(uTex,uv).g,texture2D(uTex,uv-vec2(ca,0.)).b);' +
    'c=mix(vec3(.11,.11,.12),c,uReady);' +
    'c*=1.-.42*min(1.,vX*vX);' +
    'float d=box((vUv-.5)*uSize,uSize*.5,14.);' +
    'float rim=smoothstep(-5.,0.,d);' +
    'c+=rim*.10;' +
    'c+=.07*smoothstep(.55,1.,vUv.y)*(1.-abs(vX));' +
    'float al=smoothstep(.75,-.75,d)*uIntro;' +
    'gl_FragColor=vec4(c*al,al);}';

  /* ---- math helpers (same as the original component) ---- */
  function wrap(i, n) {
    return n > 0 ? ((i % n) + n) % n : 0;
  }
  function offsetOf(i, pos, n) {
    if (n <= 0) return 0;
    return wrap(i - pos + n / 2, n) - n / 2;
  }
  function restFor(pos, velocity, max) {
    max = max || 3;
    var throwTo = pos + Math.max(-max, Math.min(max, velocity * 0.18));
    return Math.round(throwTo);
  }
  function springStep(pos, vel, target, dt, omega) {
    omega = omega || 11;
    var a = (target - pos) * omega * omega - vel * 2 * omega;
    var v = vel + a * dt;
    return [pos + v * dt, v];
  }
  function cardSize(w, h) {
    var cw = Math.min(w < 640 ? w * 0.56 : w * 0.24, h * 0.42);
    return [Math.round(cw), Math.round(cw * 0.75)];
  }
  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  /* ---- WebGL helpers ---- */
  function makeShader(gl, type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  }

  function grid(segX, segY) {
    var out = [];
    for (var y = 0; y < segY; y++) {
      for (var x = 0; x < segX; x++) {
        var x0 = x / segX, x1 = (x + 1) / segX, y0 = y / segY, y1 = (y + 1) / segY;
        out.push(x0, y0, x1, y0, x0, y1, x0, y1, x1, y0, x1, y1);
      }
    }
    return new Float32Array(out);
  }

  /* ---- one carousel ---- */
  function initLens(root) {
    if (root.dataset.lensReady === 'true') return;
    root.dataset.lensReady = 'true';

    var n = SLIDES.length;
    var canvas = root.querySelector('[data-lens-canvas]');
    var fallback = root.querySelector('[data-lens-fallback]');
    var copyEl = root.querySelector('[data-lens-copy]');
    var kickerEl = root.querySelector('[data-lens-kicker]');
    var titleEl = root.querySelector('[data-lens-title]');
    var capEl = root.querySelector('[data-lens-cap]');
    var indexEl = root.querySelector('[data-lens-index]');
    var totalEl = root.querySelector('[data-lens-total]');
    var barEl = root.querySelector('[data-lens-bar]');
    var liveEl = root.querySelector('[data-lens-live]');
    var prevBtn = root.querySelector('[data-lens-prev]');
    var nextBtn = root.querySelector('[data-lens-next]');

    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var index = 0;

    if (totalEl) totalEl.textContent = pad2(n);

    /* ---- copy block ---- */
    function renderCopy() {
      var s = SLIDES[index];
      if (kickerEl) kickerEl.textContent = s.kicker || '';
      if (capEl) capEl.textContent = s.caption || '';
      if (indexEl) indexEl.textContent = pad2(index + 1);
      if (barEl) barEl.style.transform = 'scaleX(' + ((index + 1) / n) + ')';
      if (liveEl) liveEl.textContent = s.title + ', slide ' + (index + 1) + ' of ' + n;
      if (fallback) {
        fallback.src = s.image;
        fallback.alt = s.alt;
      }
      if (!titleEl) return;

      titleEl.textContent = '';
      var line = document.createElement('span');
      line.className = 'lens-line';
      var charIndex = 0;
      var words = s.title.split(' ');
      words.forEach(function (word, wi) {
        var wordEl = document.createElement('span');
        wordEl.style.display = 'inline-block';
        wordEl.style.whiteSpace = 'nowrap';
        word.split('').forEach(function (ch) {
          var c = document.createElement('span');
          c.className = 'lens-ch';
          c.textContent = ch;
          c.style.transitionDelay = (60 + charIndex * 24) + 'ms';
          wordEl.appendChild(c);
          charIndex++;
        });
        line.appendChild(wordEl);
        if (wi < words.length - 1) line.appendChild(document.createTextNode(' '));
      });
      titleEl.appendChild(line);

      if (copyEl) {
        copyEl.classList.remove('lens-in');
        void copyEl.offsetWidth; /* restart the rise animation */
        requestAnimationFrame(function () {
          requestAnimationFrame(function () { copyEl.classList.add('lens-in'); });
        });
      }
    }

    function setIndex(i) {
      if (i === index) return;
      index = i;
      renderCopy();
    }

    /* fallback navigation until (or unless) WebGL takes over */
    var go = function (dir) { setIndex(wrap(index + dir, n)); };

    if (prevBtn) prevBtn.addEventListener('click', function () { go(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { go(1); });
    root.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    });

    /* ---- autoplay ---- */
    var autoplayBtn = root.querySelector('[data-lens-autoplay]');
    var paused = false;
    var hovered = false;
    var autoTimer = 0;
    var AUTO_HOLD = 2000;

    function scheduleAuto() {
      window.clearTimeout(autoTimer);
      if (reduce || paused) return;
      autoTimer = window.setTimeout(function () {
        if (hovered || dragging || document.hidden) {
          scheduleAuto();
          return;
        }
        go(1);
        scheduleAuto();
      }, AUTO_HOLD);
    }

    if (autoplayBtn) {
      if (reduce) {
        autoplayBtn.style.display = 'none';
      } else {
        autoplayBtn.addEventListener('click', function () {
          paused = !paused;
          autoplayBtn.classList.toggle('is-paused', paused);
          autoplayBtn.setAttribute('aria-pressed', String(paused));
          autoplayBtn.setAttribute('aria-label', paused ? 'Play autoplay' : 'Pause autoplay');
          if (paused) window.clearTimeout(autoTimer);
          else scheduleAuto();
        });
      }
    }

    root.addEventListener('pointerenter', function () { hovered = true; });
    root.addEventListener('pointerleave', function () { hovered = false; });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) window.clearTimeout(autoTimer);
      else scheduleAuto();
    });

    scheduleAuto();

    renderCopy();

    /* ---- WebGL ---- */
    var gl = canvas ? canvas.getContext('webgl', { premultipliedAlpha: true, antialias: true, alpha: true }) : null;
    if (!gl) {
      if (fallback) fallback.hidden = false;
      return;
    }

    var prog = gl.createProgram();
    gl.attachShader(prog, makeShader(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, makeShader(gl, gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.warn('curved-lens-carousel: ' + gl.getProgramInfoLog(prog));
      if (fallback) fallback.hidden = false;
      return;
    }
    gl.useProgram(prog);

    var mesh = grid(36, 12);
    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, mesh, gl.STATIC_DRAW);
    var aPos = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    var u = {};
    ['uRes', 'uSize', 'uX', 'uBend', 'uVel', 'uIntro', 'uTex', 'uAspect', 'uShift', 'uReady', 'uLift'].forEach(function (k) {
      u[k] = gl.getUniformLocation(prog, k);
    });

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);

    var tex = SLIDES.map(function (s) {
      var t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([28, 28, 30, 255]));
      [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(function (pair) {
        gl.texParameteri(gl.TEXTURE_2D, pair[0], pair[1]);
      });
      var entry = { t: t, aspect: 0.8, ready: false };
      var img = new Image();
      img.decoding = 'async';
      img.onload = function () {
        gl.bindTexture(gl.TEXTURE_2D, t);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        entry.aspect = img.naturalWidth / img.naturalHeight;
        entry.ready = true;
        kick();
      };
      img.src = s.image;
      return entry;
    });

    /* ---- stage state ---- */
    var W = 1, H = 1, dpr = 1, cw = 1, ch = 1, gap = 1;
    var pos = 0, vel = 0, target = 0;
    var intro = reduce ? 1 : 0;
    var introStart = -1;
    var dragging = false, dragX = 0, dragPos = 0, lastX = 0, lastT = 0, flick = 0;
    var raf = 0, last = 0, visible = true;

    function resize(w, h) {
      W = Math.max(1, w);
      H = Math.max(1, h);
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      var cs = cardSize(W, H);
      cw = cs[0];
      ch = cs[1];
      gap = cw * 0.14;
      gl.viewport(0, 0, canvas.width, canvas.height);
      kick();
    }

    function draw() {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(u.uRes, W, H);
      gl.uniform2f(u.uSize, cw, ch);
      gl.uniform1f(u.uBend, 0.55);
      gl.uniform1f(u.uVel, reduce ? 0 : Math.max(-1, Math.min(1, vel * 0.12)));
      gl.uniform1f(u.uLift, W < 640 ? 0.3 : 0.15);

      var step = cw + gap;
      for (var i = 0; i < n; i++) {
        var d = offsetOf(i, pos, n);
        var x = d * step;
        if (Math.abs(x) > W * 0.5 + step * 1.5) continue;
        var order = Math.abs(d);
        var t = Math.max(0, Math.min(1, (intro - order * 0.12) / 0.6));
        var e = 1 - Math.pow(1 - t, 3);
        gl.bindTexture(gl.TEXTURE_2D, tex[i].t);
        gl.uniform1f(u.uX, x);
        gl.uniform1f(u.uIntro, e);
        gl.uniform1f(u.uAspect, tex[i].aspect);
        gl.uniform1f(u.uReady, tex[i].ready ? 1 : 0);
        gl.uniform1f(u.uShift, Math.max(-0.05, Math.min(0.05, -d * 0.035)));
        gl.drawArrays(gl.TRIANGLES, 0, mesh.length / 2);
      }
    }

    function frame(now) {
      raf = 0;
      var dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;

      if (intro < 1) {
        if (introStart < 0) introStart = now;
        intro = Math.min(1.5, (now - introStart) / 1100);
        if (intro >= 1.5) intro = 1;
      }

      if (!dragging) {
        if (reduce) {
          pos = target;
          vel = 0;
        } else {
          var st = springStep(pos, vel, target, dt);
          pos = st[0];
          vel = st[1];
        }
      }

      var idx = wrap(Math.round(pos), n);
      if (idx !== index) setIndex(idx);

      draw();

      var settled = !dragging && Math.abs(target - pos) < 0.0005 && Math.abs(vel) < 0.001 && (intro >= 1 || reduce);
      if (settled) {
        pos = target;
        draw();
        last = 0;
      } else if (visible) {
        raf = requestAnimationFrame(frame);
      }
    }

    function kick() {
      if (!raf && visible) raf = requestAnimationFrame(frame);
    }

    /* arrows drive the lens once WebGL is live */
    go = function (dir) {
      target = Math.round(target) + dir;
      kick();
    };

    /* ---- drag / flick ---- */
    function onDown(e) {
      if (e.button !== 0) return;
      dragging = true;
      dragX = lastX = e.clientX;
      lastT = e.timeStamp;
      dragPos = pos;
      flick = 0;
      try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      kick();
    }
    function onMove(e) {
      if (!dragging) return;
      var step = cw + gap;
      var p = dragPos - (e.clientX - dragX) / step;
      var dts = Math.max(1, e.timeStamp - lastT) / 1000;
      flick = flick * 0.6 + (-(e.clientX - lastX) / step / dts) * 0.4;
      vel = flick;
      lastX = e.clientX;
      lastT = e.timeStamp;
      pos = p;
      kick();
    }
    function onUp(e) {
      if (!dragging) return;
      dragging = false;
      target = restFor(pos, flick);
      vel = flick;
      try {
        if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
      } catch (err) { /* ignore */ }
      kick();
    }

    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onUp);

    /* ---- size + visibility ---- */
    if ('ResizeObserver' in window) {
      new ResizeObserver(function (entries) {
        var r = entries[0].contentRect;
        resize(r.width, r.height);
      }).observe(root);
    } else {
      resize(root.clientWidth, root.clientHeight);
      window.addEventListener('resize', function () { resize(root.clientWidth, root.clientHeight); });
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) kick();
      }).observe(root);
    } else {
      visible = true;
    }

    window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', function (e) {
      reduce = e.matches;
      kick();
    });
  }

  function initAll() {
    document.querySelectorAll('[data-lens]').forEach(initLens);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }

  window.VasuLens = { init: initAll };
})();
