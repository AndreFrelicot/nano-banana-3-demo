// One program draws the clean plate and every registered layer.
// Each draw = one full-canvas quad; the vertex stage handles the cover fit
// and the exploded "diorama" view, the fragment stage does parallax + the 8 sights.

export const VERT = /* glsl */ `#version 300 es
in vec2 aPos;
out vec2 vUv;
uniform float uZ, uExplode, uImgAspect;
uniform vec2 uRot, uFit;
void main() {
  vUv = aPos * .5 + .5;
  vUv.y = 1. - vUv.y;
  vec3 P = vec3(aPos.x * uImgAspect, aPos.y, (uZ - .5) * 1.9 * uExplode);
  float cy = cos(uRot.x), sy = sin(uRot.x), cx = cos(uRot.y), sx = sin(uRot.y);
  P = vec3(cy * P.x + sy * P.z, P.y, -sy * P.x + cy * P.z);
  P = vec3(P.x, cx * P.y - sx * P.z, sx * P.y + cx * P.z);
  float cam = 3.4;
  float f = cam * mix(1., .62, uExplode);
  gl_Position = vec4(P.x / uImgAspect * f * uFit.x, P.y * f * uFit.y, 0., cam - P.z);
}`;

export const FRAG = /* glsl */ `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;

uniform sampler2D uColor, uDepth, uPlateDepth, uNormal, uSeg, uNight;
// depth maps that carry the depth secrets: only the sonar and relief sights read them,
// so the parallax and the fog of the other sights cannot give the secrets away
uniform sampler2D uDepthS, uPlateDepthS;
uniform bool uIsPlate;
uniform vec3 uStat;        // layer depth: median, p10, p90
uniform vec2 uOff;         // parallax offset
uniform int uMode;
uniform vec2 uMouse;       // image uv
uniform float uTime, uImgAspect, uExplode, uSpectre, uHasNight;
uniform vec4 uPing;        // origin uv.xy, origin depth, age (s), age < 0 = none
uniform vec3 uHover;       // hovered seg colour, x < 0 = none

const vec3 LAMP = vec3(1., .8, .55);

float plateD(vec2 q) { return texture(uPlateDepth, q).r; }
float secretD(vec2 q) { return uIsPlate ? texture(uPlateDepthS, q).r : texture(uDepthS, q).r; }

vec3 plateNormal(vec2 q) {
  vec2 px = 1. / vec2(textureSize(uPlateDepth, 0));
  float dx = plateD(q + vec2(px.x, 0.)) - plateD(q - vec2(px.x, 0.));
  float dy = plateD(q - vec2(0., px.y)) - plateD(q + vec2(0., px.y));
  return normalize(vec3(-dx * 45., -dy * 45., 1.));
}

vec3 toView(vec2 uv, float d) {
  return vec3((uv.x - .5) * uImgAspect, .5 - uv.y, d * .6);
}

void main() {
  // --- parallax: plate warps with its own depth, layers move almost rigidly
  vec2 q;
  float d;
  if (uIsPlate) {
    float d0 = plateD(vUv);
    vec2 q1 = vUv + uOff * (d0 - .5);
    q = clamp(vUv + uOff * (plateD(q1) - .5), 0., 1.);
    d = plateD(q);
  } else {
    vec2 q0 = vUv + uOff * (uStat.x - .5);
    float dd = clamp(texture(uDepth, q0).r, uStat.y, uStat.z);
    q = vUv + uOff * (mix(uStat.x, dd, .5) - .5);
    d = clamp(texture(uDepth, q).r, uStat.y, uStat.z);
  }
  vec4 texel = texture(uColor, q);           // premultiplied
  float a = texel.a;
  if (q.x < 0. || q.x > 1. || q.y < 0. || q.y > 1.) a = 0.;
  float edge = uIsPlate ? 0. : step(min(min(vUv.x, 1. - vUv.x), min(vUv.y, 1. - vUv.y)), .002) * uExplode;
  if (a < .004 && edge < .01) discard;
  vec3 base = texel.rgb / max(texel.a, 1e-4);

  vec3 n = uIsPlate ? plateNormal(q) : normalize(texture(uNormal, q).rgb * 2. - 1.);
  vec3 seg = uIsPlate ? vec3(0.) : texture(uSeg, q).rgb;
  vec2 asp = vec2(uImgAspect, 1.);
  vec3 P = toView(vUv, d);
  float mdist = length((vUv - uMouse) * asp);
  vec3 col = base;

  if (uMode == 0) {                                   // naked eye
    col = mix(base, vec3(.14, .17, .27), smoothstep(.45, .0, d) * .35);
  } else if (uMode == 1) {                            // lantern: normals
    vec3 L = toView(uMouse, .95);
    vec3 ld = L - P;
    float dist = length(ld);
    ld /= dist;
    float lam = max(dot(n, ld), 0.);
    float att = 1. / (1. + dist * dist * 6.);
    vec3 h = normalize(ld + vec3(0., 0., 1.));
    float spec = pow(max(dot(n, h), 0.), 28.) * .35;
    float graze = pow(1. - max(n.z, 0.), 2.) * lam;   // grazing light shows relief
    col = base * (.05 + 2.8 * LAMP * lam * att) + LAMP * (spec + graze * .6) * att;
  } else if (uMode == 2) {                            // sonar: depth
    float ds = secretD(q);
    vec3 Ps = toView(vUv, ds);
    float bands = .5 + .5 * sin(ds * 90. - uTime * 3.);
    col = mix(vec3(.01, .04, .035), vec3(.08, .55, .38), ds * ds) * (.6 + .4 * bands) + base * .05;
    if (uPing.w >= 0.) {
      vec3 O = toView(uPing.xy, uPing.z);
      float r = uPing.w * .9;
      float ring = smoothstep(.05, .0, abs(length(Ps - O) - r)) * exp(-uPing.w * .5);
      col += vec3(.6, 1., .8) * ring * 1.6;
    }
  } else if (uMode == 3) {                            // AI eye: segmentation
    vec2 px = 1. / vec2(textureSize(uSeg, 0));
    float scan = .5 + .5 * sin(vUv.y * 1100. + uTime * 5.);
    vec3 segc = uIsPlate ? vec3(.04, .05, .08) : seg;
    col = mix(base * .2, segc, uIsPlate ? .5 : .5 + .1 * scan);
    if (!uIsPlate) {
      float e = length(texture(uSeg, q + vec2(px.x, 0.)).rgb - seg) + length(texture(uSeg, q + vec2(0., px.y)).rgb - seg);
      col += step(.5, e) * .8;
      if (uHover.x >= 0. && length(seg - uHover) < .2) col += vec3(.35) * (.6 + .4 * sin(uTime * 8.));
    }
  } else if (uMode == 4) {                            // spectre: see behind (clean plate)
    float inside = 1. - smoothstep(uSpectre * .8, uSpectre, mdist);
    if (!uIsPlate) a *= 1. - inside;
    vec3 ghost = base * vec3(.75, 1., 1.15) + vec3(.02, .07, .1);
    col = mix(base * vec3(.5, .55, .7), ghost, inside);
    col += vec3(.5, .9, 1.) * smoothstep(.006, 0., abs(mdist - uSpectre)) * .8;
  } else if (uMode == 5) {                            // night
    if (uHasNight > .5) {
      col = texture(uNight, q).rgb;
    } else {
      vec3 moon = normalize(vec3(.65, .25, .7));
      col = base * (.05 + .55 * max(dot(n, moon), 0.)) * vec3(.45, .6, 1.);
    }
  } else {                                            // relief (6): bas-relief of the fine depth
    vec2 px = 1.5 / vec2(textureSize(uDepthS, 0));
    float ds = secretD(q);
    float gx = secretD(q + vec2(px.x, 0.)) - secretD(q - vec2(px.x, 0.));
    float gy = secretD(q - vec2(0., px.y)) - secretD(q + vec2(0., px.y));
    vec3 nr = normalize(vec3(-gx * 70., -gy * 70., 1.));
    vec3 L = normalize(vec3(-.55, .55, .62));
    float lit = max(dot(nr, L), 0.);
    col = vec3(.80, .74, .64) * (.18 + .95 * lit) * (.45 + .55 * ds);
  }

  if (edge > .01) {
    col = mix(col, vec3(.95, .81, .29), edge);
    a = max(a, edge * .6);
  }
  outColor = vec4(col * a, a);
}`;
