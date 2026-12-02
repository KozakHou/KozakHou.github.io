const plate = document.querySelector("[data-wave-figure]");
const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
const hover = window.matchMedia("(any-hover: hover)");

const fragmentShader = `
  uniform float phaseOffset;
  varying vec2 fieldUV;

  void main() {
    vec2 p = fieldUV * 2.0 - 1.0;
    float center = 0.47 * p.x + 0.18 * sin(2.7 * p.x);
    float crossBeam = p.y - center;
    float envelope = exp(-3.0 * p.x * p.x - 8.0 * crossBeam * crossBeam);
    envelope *= smoothstep(0.0, 0.18, fieldUV.x)
      * smoothstep(0.0, 0.18, 1.0 - fieldUV.x)
      * smoothstep(0.0, 0.2, fieldUV.y)
      * smoothstep(0.0, 0.2, 1.0 - fieldUV.y);

    float phase = 76.0 * (p.x + 0.29 * sin(2.8 * p.y) + 0.30 * p.y * p.y);
    phase += 4.0 * sin(3.0 * p.x - 2.0 * p.y) + phaseOffset;
    float wave = cos(phase);
    float ridge = pow(abs(wave), 6.0);
    vec3 steel = vec3(0.44, 0.72, 0.98);
    vec3 copper = vec3(0.89, 0.52, 0.32);
    vec3 color = mix(steel, copper, smoothstep(-0.4, 0.5, wave));
    vec3 background = vec3(0.043, 0.063, 0.090);

    gl_FragColor = vec4(background + color * envelope * (0.04 + 0.82 * ridge), 1.0);
  }
`;

async function renderPlate() {
  const card = plate.closest(".wave-feature");
  const canvas = plate.querySelector("canvas");
  const context = canvas.getContext("webgl2", { antialias: false, alpha: false });
  if (!context) return;

  const { Mesh, OrthographicCamera, PlaneGeometry, Scene, ShaderMaterial, WebGLRenderer } =
    await import("https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js");
  const renderer = new WebGLRenderer({ canvas, context });
  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 2);
  camera.position.z = 1;
  const phaseOffset = { value: 0 };
  const geometry = new PlaneGeometry(2, 2);
  const material = new ShaderMaterial({
    uniforms: { phaseOffset },
    vertexShader: `
      varying vec2 fieldUV;
      void main() {
        fieldUV = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,
    fragmentShader,
  });
  scene.add(new Mesh(geometry, material));

  let scrollPhase = 0;
  let onScreen = false;
  const draw = () => renderer.render(scene, camera);
  const stop = () => renderer.setAnimationLoop(null);
  const resize = () => {
    const { width, height } = canvas.getBoundingClientRect();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(width, height, false);
    draw();
  };
  const animate = () => {
    if (!canAnimate()) {
      stop();
      return;
    }
    phaseOffset.value += (scrollPhase - phaseOffset.value) * 0.13;
    draw();
    if (Math.abs(scrollPhase - phaseOffset.value) < 0.01) stop();
  };
  const resetMotion = () => {
    stop();
    scrollPhase = 0;
    phaseOffset.value = 0;
    draw();
  };
  const canAnimate = () => onScreen && hover.matches && !motion.matches && !document.hidden &&
    plate.classList.contains("wave-rendered") && !card.matches(":hover, :focus-within");
  const scroll = () => {
    if (!canAnimate()) return;
    const { top, height } = plate.getBoundingClientRect();
    const progress = (window.innerHeight / 2 - top - height / 2) / window.innerHeight;
    scrollPhase = Math.max(-0.5, Math.min(0.5, progress)) * 5;
    renderer.setAnimationLoop(animate);
  };
  const size = new ResizeObserver(resize);
  resize();
  size.observe(canvas);
  plate.classList.add("wave-rendered");
  const visibility = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    if (onScreen) scroll();
    else stop();
  });
  visibility.observe(plate);
  window.addEventListener("scroll", scroll, { passive: true });
  card.addEventListener("pointerleave", scroll);
  motion.addEventListener("change", resetMotion);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
  });
  canvas.addEventListener("webglcontextlost", (event) => {
    event.preventDefault();
    stop();
    plate.classList.remove("wave-rendered");
  });
  canvas.addEventListener("webglcontextrestored", () => {
    resize();
    plate.classList.add("wave-rendered");
  });
  window.addEventListener("pagehide", (event) => {
    stop();
    if (event.persisted) return;
    window.removeEventListener("scroll", scroll);
    visibility.disconnect();
    size.disconnect();
    geometry.dispose();
    material.dispose();
    renderer.dispose();
  });
}

if (plate && hover.matches && "IntersectionObserver" in window && "ResizeObserver" in window) {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    renderPlate().catch(() => plate.classList.remove("wave-rendered"));
  }, { rootMargin: "160px" });
  observer.observe(plate);
}
