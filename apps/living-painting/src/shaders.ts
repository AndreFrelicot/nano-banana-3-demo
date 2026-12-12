// Layer pass: plate then registered layers, each relit for the current time of day.
// Overlay pass: lighthouse beam and sun glare, added on top in screen space.

export const VERT = /* glsl */ `#version 300 es
in vec2 aPos;
out vec2 vUv;
uniform vec2 uFit;
void main() {
  vUv = aPos * .5 + .5;
  vUv.y = 1. - vUv.y;
  gl_Position = vec4(aPos * uFit, 0., 1.);
}`;

export const FRAG = /* glsl */ `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;

uniform sampler2D uColor, uNightTex, uNormal, uDepth, uPlateDepth, uSeg, uEmissive;
uniform bool uIsPlate;
uniform vec3 uStat;
uniform vec2 uOff;
uniform float uTime, uImgAspect, uHorizon;
uniform float uDay, uLamps, uFog, uSunVis;
uniform vec3 uSunDir, uSunColor, uAmbient, uSkyTint;
uniform vec2 uSunScreen;
uniform int uView;            // 0 = painting, 1 = G-buffer grid

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

// 0 sky, 1 sea, 2 light, 3 vegetation, 4 solid
int segClass(vec3 c) {
  if (c.b > .5 && c.g < .5) return 0;
  if (c.g > .5 && c.b > .5 && c.r < .5) return 1;
  if (c.r > .5 && c.g > .5 && c.b > .5) return 2;
  if (c.g > .5) return 3;
  return 4;
}

void main() {
  vec2 q;
  float d;
  if (uIsPlate) {
    float d0 = texture(uPlateDepth, vUv).r;
    vec2 q1 = vUv + uOff * (d0 - .5);
    q = clamp(vUv + uOff * (texture(uPlateDepth, q1).r - .5), 0., 1.);
    d = texture(uPlateDepth, q).r;
  } else {
    vec2 q0 = vUv + uOff * (uStat.x - .5);
    float dd = clamp(texture(uDepth, q0).r, uStat.y, uStat.z);
    q = vUv + uOff * (mix(uStat.x, dd, .5) - .5);
    d = clamp(texture(uDepth, q).r, uStat.y, uStat.z);
  }
  vec4 texel = texture(uColor, q);
  float a = texel.a;
  if (q.x < 0. || q.x > 1. || q.y < 0. || q.y > 1.) a = 0.;
  if (a < .004) discard;
  vec3 base = texel.rgb / max(texel.a, 1e-4);
  vec4 nt = texture(uNightTex, q);
  vec3 night = nt.rgb / max(nt.a, 1e-4);

  if (uView == 1) {                                    // G-buffer grid, for the article
    vec2 cell = floor(vUv * 2.);
    vec2 g = fract(vUv * 2.);
    vec3 c = cell.x < 1. && cell.y < 1. ? texture(uColor, g).rgb
           : cell.y < 1. ? texture(uDepth, g).rgb
           : cell.x < 1. ? texture(uNormal, g).rgb
           : texture(uSeg, g).rgb + texture(uEmissive, g).rgb;
    if (!uIsPlate) discard;
    outColor = vec4(c, 1.);
    return;
  }

  int cls = uIsPlate ? (q.y < uHorizon ? 0 : 1) : segClass(texture(uSeg, q).rgb);
  vec3 n = uIsPlate ? vec3(0., 1., 0.) : normalize(texture(uNormal, q).rgb * 2. - 1.);
  vec3 col;

  if (cls == 0) {                                      // sky: tinted day sky, painted night sky
    float sd = length((vUv - uSunScreen) * vec2(uImgAspect, 1.));
    vec3 sky = base * uSkyTint + uSunColor * (exp(-sd * 9.) * 1.2 + exp(-sd * 2.5) * .25) * uSunVis;
    sky += uSunColor * smoothstep(.03, .02, sd) * uSunVis * 2.;  // the disc
    col = mix(night, sky, uDay);
  } else {
    if (cls == 1) {                                    // animated swell on the sea
      vec2 w = q * vec2(60., 220.) + vec2(uTime * .6, uTime * .9);
      n = normalize(n + vec3(noise(w) - .5, 0., noise(w + 17.) - .5) * .35);
    }
    float lam = max(dot(n, uSunDir), 0.);
    float rim = pow(1. - max(n.z, 0.), 3.) * max(-uSunDir.z, 0.) * .6;   // backlight at dusk
    vec3 lit = base * (uAmbient + uSunColor * (lam * 1.25 + rim));
    if (cls == 1) {                                    // sun glitter path on the water
      float across = (vUv.x - uSunScreen.x) * uImgAspect;
      float spread = .02 + (vUv.y - uHorizon) * .6;
      float path = exp(-across * across / (spread * spread));
      float sparkle = smoothstep(.62, .95, noise(q * vec2(300., 900.) + vec2(uTime * 2., 0.)));
      lit += uSunColor * path * (sparkle * 1.6 + .15) * uSunVis;
    }
    col = mix(night, lit, uDay);
    if (!uIsPlate) {
      float e = texture(uEmissive, q).r;
      float flicker = .88 + .12 * noise(vec2(uTime * 5., q.x * 40.));
      col += vec3(1., .62, .28) * e * uLamps * flicker * 1.3;
    }
  }
  col = mix(col, vec3(.82, .86, .9) * (.4 + .6 * uDay), uFog * (1. - d) * (cls == 0 ? .5 : 1.));
  outColor = vec4(col * a, a);
}`;

export const OVERLAY_FRAG = /* glsl */ `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform float uTime, uImgAspect, uLamps, uSunVis;
uniform vec2 uLighthouse, uSunScreen;
uniform vec3 uSunColor;
void main() {
  vec2 asp = vec2(uImgAspect, 1.);
  vec2 rel = (vUv - uLighthouse) * asp;
  float len = length(rel);
  float ang = uTime * 1.1;
  vec2 axis = normalize(vec2(cos(ang), -.04));
  float dev = acos(clamp(dot(rel / max(len, 1e-4), axis), -1., 1.));
  float toward = .35 + .65 * max(sin(ang), 0.);
  float beam = exp(-pow(dev / .07, 2.)) * exp(-len * 1.3) * toward * smoothstep(.0, .02, len);
  float halo = exp(-len * 28.) * (1.2 + 1.5 * pow(max(sin(ang), 0.), 8.));
  vec3 c = vec3(1., .95, .78) * (beam * .55 + halo * .5) * uLamps;
  float sd = length((vUv - uSunScreen) * asp);
  c += uSunColor * exp(-sd * 4.) * .18 * uSunVis;
  outColor = vec4(c, 0.);   // additive (blend ONE, ONE_MINUS_SRC_ALPHA with alpha 0)
}`;
