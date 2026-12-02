(function () {
  'use strict';

  var canvas = document.getElementById('hero-bg');
  if (!canvas) return;

  var hero = canvas.closest('.hero') || canvas.parentElement;
  var gl = canvas.getContext('webgl', {
    alpha: true,
    antialias: false,
    premultipliedAlpha: false,
    powerPreference: 'low-power'
  });

  if (!gl) {
    hero.classList.add('no-webgl');
    return;
  }

  var VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.0,1.0);}';

  var FS = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec2 u_res;
uniform float u_time;
uniform float u_dark;
uniform vec2 u_mouse;
uniform float u_active;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.0;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res.xy;
  vec2 p = uv;
  p.x *= u_res.x / u_res.y;

  float t = u_time * 0.035;

  p += (u_mouse - 0.5) * 0.12 * u_active;

  vec2 q = vec2(
    fbm(p * 1.6 + vec2(t, -t * 0.6)),
    fbm(p * 1.6 + vec2(5.2, 1.3) - t * 0.8)
  );
  vec2 r = vec2(
    fbm(p * 1.6 + 4.0 * q + vec2(t * 1.1, 0.0)),
    fbm(p * 1.6 + 4.0 * q + vec2(2.0, 3.7))
  );
  float f = fbm(p + 3.0 * r);

  vec3 light1 = vec3(0.910, 0.800, 1.0);
  vec3 light2 = vec3(1.0, 0.788, 0.859);
  vec3 light3 = vec3(0.851, 0.800, 1.0);
  vec3 dark1 = vec3(0.106, 0.086, 0.271);
  vec3 dark2 = vec3(0.231, 0.105, 0.310);
  vec3 dark3 = vec3(0.078, 0.063, 0.161);

  vec3 c1 = mix(light1, dark1, u_dark);
  vec3 c2 = mix(light2, dark2, u_dark);
  vec3 c3 = mix(light3, dark3, u_dark);

  vec3 col = mix(c1, c2, smoothstep(0.15, 0.85, f));
  col = mix(col, c3, smoothstep(0.0, 0.65, q.x));

  float acc = 0.0;
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    vec2 scale = vec2(5.0 + fi * 3.5);
    vec2 sp = p * scale + vec2(0.0, -u_time * 0.02 * (1.0 + fi * 0.5));
    vec2 id = floor(sp);
    vec2 gv = fract(sp) - 0.5;
    float h = hash(id + fi * 13.0);
    vec2 off = (vec2(hash(id + 1.7), hash(id + 3.1)) - 0.5) * 0.55;
    float d = length(gv - off);
    float size = 0.008 + 0.012 * h;
    acc += smoothstep(size, 0.0, d) * (0.35 + 0.65 * hash(id + 9.3));
  }

  vec3 pc = mix(vec3(0.761, 0.094, 0.290), vec3(1.0, 0.561, 0.655), u_dark);

  float glowDistance = distance(vec2(uv.x, 1.0 - uv.y), u_mouse);
  float glow = smoothstep(0.45, 0.0, glowDistance) * u_active;

  acc *= 1.0 + glow * 0.9;
  col = mix(col, pc, clamp(acc, 0.0, 1.0) * (0.24 + 0.22 * u_dark));
  col = mix(col, pc, glow * 0.10);

  col += (hash(gl_FragCoord.xy + fract(u_time)) - 0.5) * 0.012;

  float alpha = 1.0;

  gl_FragColor = vec4(col, alpha);
}
`;

  function compile(type, source) {
    var shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      return null;
    }
    return shader;
  }

  var vs = compile(gl.VERTEX_SHADER, VS);
  var fs = compile(gl.FRAGMENT_SHADER, FS);
  if (!vs || !fs) {
    hero.classList.add('no-webgl');
    return;
  }

  var program = gl.createProgram();
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    hero.classList.add('no-webgl');
    return;
  }
  gl.useProgram(program);

  var buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  var location = gl.getAttribLocation(program, 'a');
  gl.enableVertexAttribArray(location);
  gl.vertexAttribPointer(location, 2, gl.FLOAT, false, 0, 0);

  var uRes = gl.getUniformLocation(program, 'u_res');
  var uTime = gl.getUniformLocation(program, 'u_time');
  var uDark = gl.getUniformLocation(program, 'u_dark');
  var uMouse = gl.getUniformLocation(program, 'u_mouse');
  var uActive = gl.getUniformLocation(program, 'u_active');

  var darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
  var motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var scale = 0.6;
  var running = false;
  var visible = true;
  var frameId = 0;
  var start = performance.now();

  var pointer = { x: 0.5, y: 0.5 };
  var pointerTarget = { x: 0.5, y: 0.5 };
  var hover = 0;
  var hoverTarget = 0;

  function resize() {
    var rect = canvas.getBoundingClientRect();
    var w = Math.max(1, Math.round(rect.width * scale));
    var h = Math.max(1, Math.round(rect.height * scale));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  }

  function draw(seconds) {
    resize();
    gl.useProgram(program);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, seconds);
    gl.uniform1f(uDark, darkQuery.matches ? 1 : 0);
    gl.uniform2f(uMouse, pointer.x, pointer.y);
    gl.uniform1f(uActive, hover);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function frame(now) {
    if (!running) return;
    pointer.x += (pointerTarget.x - pointer.x) * 0.07;
    pointer.y += (pointerTarget.y - pointer.y) * 0.07;
    hover += (hoverTarget - hover) * 0.06;
    draw((now - start) / 1000);
    frameId = window.requestAnimationFrame(frame);
  }

  function startLoop() {
    if (running) return;
    running = true;
    frameId = window.requestAnimationFrame(frame);
  }

  function stopLoop() {
    running = false;
    window.cancelAnimationFrame(frameId);
  }

  function update() {
    if (motionQuery.matches || document.documentElement.classList.contains('a11y-motion')) {
      stopLoop();
      hoverTarget = 0;
      hover = 0;
      draw(0);
      return;
    }
    if (visible && !document.hidden) {
      startLoop();
    } else {
      stopLoop();
      draw(0);
    }
  }

  if (window.ResizeObserver) {
    new ResizeObserver(function () {
      if (running) return;
      draw(0);
    }).observe(canvas);
  } else {
    window.addEventListener('resize', function () {
      if (running) return;
      draw(0);
    });
  }

  if (window.IntersectionObserver) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      update();
    }, { threshold: 0.01 }).observe(hero);
  }

  document.addEventListener('a11y-motion', update);

  document.addEventListener('visibilitychange', update);

  if (darkQuery.addEventListener) {
    darkQuery.addEventListener('change', update);
  } else if (darkQuery.addListener) {
    darkQuery.addListener(update);
  }

  if (motionQuery.addEventListener) {
    motionQuery.addEventListener('change', update);
  } else if (motionQuery.addListener) {
    motionQuery.addListener(update);
  }

  if (!motionQuery.matches) {
    window.addEventListener('pointermove', function (event) {
      if (event.pointerType === 'touch') return;

      var rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      var x = (event.clientX - rect.left) / rect.width;
      var y = 1 - (event.clientY - rect.top) / rect.height;

      pointerTarget.x = Math.min(1, Math.max(0, x));
      pointerTarget.y = Math.min(1, Math.max(0, y));
      hoverTarget = (x > -0.2 && x < 1.2 && y > -0.2 && y < 1.2) ? 1 : 0;
    }, { passive: true });

    window.addEventListener('blur', function () {
      hoverTarget = 0;
    });

    document.addEventListener('mouseleave', function () {
      hoverTarget = 0;
    });
  }

  draw(0);
  update();
})();
