const fragment = `#version 300 es
precision highp float;
uniform vec2 size;
uniform sampler2D earth;
uniform float turns;
out vec4 color;
void main() {
  float radius = size.y * 1.335;
  vec2 p = (gl_FragCoord.xy - vec2(size.x * .5, size.y * .46 - radius)) / radius;
  float d = length(p) - 1.;
  float edge = sqrt(d*d + .000002);
  vec3 light = vec3(.015,.16,.96) * exp(-edge * 39.)
             + vec3(.36,.8,1.) * exp(-edge * 255.);
  float halo = exp(-max(d, 0.) * 10.);
  float fade = smoothstep(0., .14, gl_FragCoord.x / size.x);
  // Front hemisphere tilted to show mid-latitudes along the horizon.
  float z = sqrt(max(0., 1. - dot(p,p)));
  vec3 n = vec3(p.x, .8*p.y - .6*z, .6*p.y + .8*z);
  vec2 uv = vec2(.55 + atan(n.x,n.z)/6.2831853 - turns,
                 .5 - asin(n.y)/3.14159265);
  float detail = dot(texture(earth, uv).rgb, vec3(.32,.55,.13));
  float sun = exp(-z * 4.2) * (1. - .45*p.x*p.x);
  vec3 surface = vec3(.008,.025,.085) + sun *
    (vec3(.012,.10,.46) + vec3(.65,1.04,1.55) * detail);
  vec3 sky = vec3(.01,.06,.24) * halo;
  color = fade * vec4(mix(surface, sky, smoothstep(-.005, .005, d)) + light, halo);
}`;

const vertex = `#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0., 1.);
}`;

export function mountEarth(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const gl = canvas.getContext("webgl2", { antialias: false, depth: false });
  if (!gl) return;
  const program = gl.createProgram();
  if (!program) return;
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) {
      gl.deleteProgram(program);
      return;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  const size = gl.getUniformLocation(program, "size");
  const turns = gl.getUniformLocation(program, "turns");
  let phase = 0;
  let frame = 0;
  let previous = 0;
  const draw = () => {
    gl.uniform1f(turns, phase);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  function tick(now: number) {
    if (previous) phase = (phase + Math.min(now - previous, 100) / 180000) % 1;
    previous = now;
    draw();
    frame = requestAnimationFrame(tick);
  }
  const resize = new ResizeObserver(() => {
    const scale = Math.min(devicePixelRatio, 2, 2560 / canvas.clientWidth);
    canvas.width = Math.round(canvas.clientWidth * scale);
    canvas.height = Math.round(canvas.clientHeight * scale);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(size, canvas.width, canvas.height);
    draw();
    if (gl.getError() === gl.NO_ERROR && !gl.isContextLost()) canvas.dataset.ready = "";
  });
  resize.observe(canvas);
  return {
    play(active: boolean) {
      cancelAnimationFrame(frame);
      previous = 0;
      canvas.toggleAttribute("data-running", active);
      if (active) frame = requestAnimationFrame(tick);
    },
    dispose() {
      cancelAnimationFrame(frame);
      resize.disconnect();
      gl.deleteTexture(texture);
      gl.deleteProgram(program);
      delete canvas.dataset.ready;
      delete canvas.dataset.running;
    },
  };
}
