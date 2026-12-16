import * as THREE from 'three';

/**
 * A small woodland clearing in metres. The soil itself is supplied by the scene.
 * A deterministic seed keeps all plants fixed when the viewport changes.
 */
export function undergrowth() {
  let seed = 0x327118ef;
  function rand() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const between = (lo, hi) => lo + (hi - lo) * rand();
  const pick = arr => arr[Math.floor(rand() * arr.length)];
  const { cos, sin, PI } = Math, TAU = 2 * PI;
  const vec = (x, y, z) => new THREE.Vector3(x, y, z);
  const dir = a => vec(cos(a), 0, sin(a));
  const up = vec(0, 1, 0);
  const offset = (p, d, r, h = 0) => vec(p.x + r * d.x, p.y + r * d.y + h, p.z + r * d.z);
  const swatches = (...colors) => colors.map(hex => new THREE.Color(hex));
  const baseGrass = swatches(0x9dab48, 0x7e9436, 0x788b33, 0x819735, 0x637b28, 0x9c9b42);
  const dryGrass = swatches(0xc8aa66, 0xb3a047, 0xd5bb70, 0xa39a4e);
  const fernGreen = swatches(0x799533, 0x6a8c2f, 0x61892b, 0x70922f, 0x8caa39);
  const sorrelGreen = swatches(0x669631, 0x779f2f, 0x537a25, 0x82a83e);
  const leafBrown = swatches(0x9c6534, 0x9b742f, 0xbb843b, 0x815022, 0x744226, 0x9b6b34, 0x675133);
  const stemGreen = new THREE.Color(0x9d9c47), vein = new THREE.Color(0xb79a54);
  const positions = [], colors = [], indices = [];
  function vertex(p, color, light) {
    positions.push(p.x, p.y, p.z);
    colors.push(color.r * light, color.g * light, color.b * light);
    return positions.length / 3 - 1;
  }
  function quad(a, b, c, d) { indices.push(a, b, c, c, b, d); }

  // A thin, tapering stem or vein. Each strip has its own orientation.
  function stalk(a, b, width, endWidth, side, color, l0, l1) {
    const left = vertex(offset(a, side, -width), color, l0);
    vertex(offset(a, side, width), color, l0);
    vertex(offset(b, side, -endWidth), color, l1);
    vertex(offset(b, side, endWidth), color, l1);
    quad(left, left + 1, left + 2, left + 3);
  }

  // Dense at the sunny edge, broken islands in the shade. Each blade has
  // a different curve, twist and width. Far blades use a single triangle.
  function tuft(x, z, height, count, detail, pale) {
    // Transition from the short blades in the foreground to the open meadow.
    const edge = Math.abs(x+1.52+.31*z);
    const patch = THREE.MathUtils.smoothstep(z,3.35,4.55)*(1-THREE.MathUtils.smoothstep(z,7.8,9.1))
      *(1-THREE.MathUtils.smoothstep(edge,.85,2.35));
    height *= 1-.70*patch;
    const color = pick(pale ? dryGrass : baseGrass);
    const wave = x * 0.62 - z * 0.83;
    const wind = 0.06 + 0.08 * sin(wave);
    const base = between(0.62, 1.15);
    const rootSpread = detail === 2 ? 0.055 : detail === 1 ? 0.105 : 0.17;
    const start = rand() * TAU;
    for (let n = 0; n < count; n++) {
      const a = start + n * 2.4 + rand() * 0.7;
      const out = dir(a), side = dir(a + between(0.65, 2.5));
      const spread = rootSpread * rand(), r = rand();
      const p = vec(x + out.x * spread, -0.009, z + out.z * spread);
      const h = height * between(0.62, 1.11) * (1 - 0.32 * r);
      const bend = height * (0.06 + r * 0.83);
      const w = (1-.7*patch)*between(0.013, 0.035) * Math.max(height, 0.11) * (detail === 2 ? 0.88 : detail === 1 ? 1.45 : 2);
      const tone = rand() < 0.092 ? pick(dryGrass) : color;
      const lum = between(0.72, 1.18) * base;
      let prev = -1;
      for (let k = 0; k <= detail; k++) {
        const t = k / (detail + 1);
        const mid = offset(p, out, t * t * bend, h * (1.53 * t - 0.53 * t * t));
        mid.x += wind * height * t * t;
        const width = w * (1 - t * t * 0.84);
        const l = lum * (0.16 + 0.89 * t);
        const left = vertex(offset(mid, side, -width), tone, l);
        vertex(offset(mid, side, width), tone, l * 1.2);
        if (prev >= 0) quad(prev, prev + 1, left, left + 1);
        prev = left;
      }
      const tip = offset(p, out, bend, h * (1 - 0.22 * r * r));
      tip.x += wind * height;
      indices.push(prev, prev + 1, vertex(tip, tone, lum * 1.43));
    }
  }
  for (let i = 0; i < 3600; i++) {
    const a = TAU * rand();
    const r = Math.sqrt(between(5.2 * 5.2, 14 * 14));
    const x = cos(a) * r, z = sin(a) * r;
    const patch = sin(1.63 * x + sin(z)) * sin(1.13 * z - cos(x)) + 0.36 * cos(4 * z + 2 * x);
    if (patch < -0.53 && rand() < 0.55) continue;
    const height = between(0.12, 0.33) * (1 + 0.28 * patch);
    tuft(x, z, height, 11, 0, rand() < 0.13 + patch * 0.1);
  }
  for (let i = 0; i < 590; i++) {
    const a = rand() * TAU;
    const r = between(2.84, 6.35);
    const x = r * cos(a), z = r * sin(a);
    const foreground = z > 1 && Math.abs(x + z * 0.28) < 1.62;
    if (foreground && rand() < 0.73) continue;
    tuft(x, z, between(0.063, foreground ? 0.115 : 0.231), 11, 1, rand() < 0.12);
  }
  for (let i = 0; i < 315; i++) {
    const a = between(-0.2, PI + 0.3);
    const r = between(1.47, 4.5);
    const x = r * cos(a), z = r * sin(a);
    const open = Math.abs(x + 0.28 * z) < 0.8;
    if (open && rand() < 0.48) continue;
    tuft(x, z, between(0.046, open ? 0.112 : 0.205), 10, 2, rand() < 0.17);
  }

  // The tapered fronds arch out from one crown. The pinnae are folded
  // along their midribs and curl towards the tips of the fronds.
  function fern(x, z, size, count) {
    const start = TAU * rand();
    const root = vec(x, -0.016, z);
    for (let i = 0; i < count; i++) {
      const a = i * 2.4 + start + rand() * 0.32;
      const d = dir(a), s = dir(a + PI / 2);
      const length = size * between(0.78, 1.1);
      const tipHeight = length * between(0.2, 0.72);
      const crown = offset(root, d, length * 0.086);
      const lean = between(-0.065, 0.065);
      function at(t) {
        const p = offset(crown, d, length * (0.22 * t + 0.68 * t * t), t * tipHeight + length * 0.48 * sin(PI * t * 0.94));
        return offset(p, s, lean * length * sin(t * PI));
      }
      const leaf = pick(fernGreen), pairs = Math.round(between(11, 16));
      const light = between(0.73, 1.03);
      let prev = crown;
      for (let k = 0; k <= pairs; k++) {
        const t = 0.17 + 0.83 * k / pairs;
        const base = at(t);
        const thickness = size * (0.0013 + (1 - t) * 0.005);
        stalk(prev, base, thickness * 1.1, thickness, s, stemGreen, 0.14 + t * 0.44, 0.15 + t * 0.5);
        prev = base;
        if (k >= pairs) continue;
        const span = length * 0.172 * Math.pow(sin(PI * (k + 2) / (pairs + 2.45)), 0.65) * (1.1 - t * 0.32);
        for (const sign of [-1, 1]) {
          const t0 = t + (sign > 0 ? 0.016 : 0);
          const origin = at(t0);
          const long = at(t0 + 0.009).sub(origin).normalize();
          const run = span * sign * between(0.84, 1.05);
          const sweep = span * (0.34 + 0.5 * t);
          const width = Math.min(span * 0.225, length * 0.035);
          const lum = light * (0.38 + 0.85 * t) * between(0.84, 1.1);
          const twist = between(-0.13, 0.12);
          const mid = f => offset(offset(origin, s, f * run, span * (0.17 * sin(PI * f) + twist * f)), long, f * sweep);
          const p1 = mid(0.28), p2 = mid(0.69);
          const idx = vertex(origin, leaf, lum * 0.56);
          vertex(offset(p1, long, -width, -width * 0.46), leaf, lum * 0.77);
          vertex(p1, leaf, lum * 0.89);
          vertex(offset(p1, long, width, -width * 0.25), leaf, lum);
          vertex(offset(p2, long, -0.65 * width, -width * 0.17), leaf, lum);
          vertex(p2, leaf, lum * 1.13);
          vertex(offset(p2, long, width * 0.65, -width * 0.35), leaf, lum * 1.19);
          vertex(mid(1), leaf, lum * 1.35);
          indices.push(idx,idx+1,idx+2,idx,idx+2,idx+3);
          quad(idx+1,idx+2,idx+4,idx+5);
          quad(idx+2,idx+3,idx+5,idx+6);
          indices.push(idx+4,idx+7,idx+5,idx+5,idx+7,idx+6);
        }
      }
    }
  }
  for (const plant of [[0.98,3.06,0.38,9], [1.32,2.77,0.245,6], [-1.96,2.45,0.435,9], [-2.31,2.62,0.22,5], [2.77,0.42,0.49,8], [-3.45,-0.28,0.52,8], [2.13,-2.14,0.42,6], [3.69,2.29,0.35,7]]) fern(...plant);

  // Oxalis: groups of three folded, notched leaflets on slender stems.
  function sorrel(x, z, scale) {
    const a = TAU * rand(), h = scale * between(0.047, 0.114);
    const bottom = vec(x, -0.003, z), root = offset(bottom, dir(a), 0.34*h, h);
    const leaf = pick(sorrelGreen), lum = between(0.66, 1.08);
    stalk(bottom, root, 0.00072, 0.0005, dir(a + 1.2), stemGreen, 0.09, 0.38);
    stalk(bottom, root, 0.00072, 0.0005, dir(a + 1.2 + PI/2), stemGreen, 0.09, 0.38);
    for (let i = 0; i < 3; i++) {
      const theta = a + i * TAU / 3 + between(-0.1,0.1);
      const d = dir(theta), s = dir(theta + PI / 2);
      const length = scale * between(0.013,0.024);
      const tips = between(-0.31, 0.26);
      const at = (u, v, y) => offset(offset(root, d, u * length), s, length * v, length * (u * tips + y));
      const first = vertex(root, leaf, 0.43 * lum);
      for (const sign of [-1,1]) {
        const j = vertex(at(0.45, 0, 0.03), leaf, 0.69*lum);
        vertex(at(0.45, sign*0.49, 0.11), leaf, 0.95*lum);
        vertex(at(0.81, sign*0.55, 0.15), leaf, 1.06*lum);
        vertex(at(0.99, sign*0.32, 0.15), leaf, 1.35*lum);
        vertex(at(0.96, sign*0.11, 0.067), leaf, 1.25*lum);
        vertex(at(0.81, 0, 0.01), leaf, 0.87*lum);
        indices.push(first,j,j+1,j,j+1,j+2,j,j+2,j+3,j,j+3,j+4,j,j+4,j+5);
      }
    }
  }
  for (const [x,z,count] of [[-0.18,3.28,21], [0.28,2.3,25], [-1.35,2.89,21], [-1.66,2.15,12], [-0.88,3.67,15], [1.55,1.92,16], [1.81,2.51,13], [1.12,3.44,14], [-2.35,1.51,16]]) {
    for(let i=0;i<count;i++){
      const radius = between(0,0.23), a = rand() * TAU;
      sorrel(x + cos(a)*radius, z + sin(a)*radius, between(0.73,1.23));
    }
  }

  // Folded, dry oak leaves. The alternating lobes and curled tips catch light.
  const contour = [0.045,0.13,0.135,0.063,0.16,0.198,0.17,0.104,0.218,0.24,0.194,0.113,0.207,0.221,0.181,0.103,0.158,0.141,0.069,0.09,0.075,0.016];
  function litter(x, z, length) {
    const a = TAU * rand(), d = dir(a), s = dir(a+PI/2);
    const root = vec(x,0.002,z), color = pick(leafBrown);
    const curl = between(0.06,0.19), bias=between(-0.17,0.17);
    const brightness = between(0.45,1.11);
    const bent = between(-0.09,0.09);
    let prev, previousRib;
    for(let i=0;i<contour.length;i++){
      const t = i/(contour.length-1);
      const rib = offset(offset(root,d,t*length,length*curl*t*t*t),s,length*bent*sin(t*PI));
      const j = vertex(rib,color,brightness*(0.6+0.29*t));
      for (const sign of [-1,1]) {
        const span = length * contour[i] * between(0.88,1.11);
        const slip = sign * sin(PI*t) * length * 0.044;
        const p = offset(offset(rib,s,span*sign,span*(0.3+sign*bias+sin(t*12)*0.1)),d,span*0.11+slip);
        vertex(p, color, brightness*(0.75+0.45*t+sign*0.14)*between(0.7,1.15));
      }
      if (i > 0) {
        quad(prev,prev+1,j,j+1);
        quad(prev+2,prev,j+2,j);
        stalk(offset(previousRib,up,0.0005),offset(rib,up,0.0005),0.0006*(1-0.7*t),0.00054*(1-0.7*t),s,vein,0.54,0.5);
      }
      prev = j;
      previousRib = rib;
    }
    stalk(offset(root,d,-length*0.15),root,0.0007,0.0008,s,vein,0.39,0.5);
  }
  for(let i=0;i<119;i++){
    const a=between(-0.05,PI+0.15), r=between(1.52,4.27);
    litter(r*cos(a),r*sin(a),between(0.073,0.161));
  }

  // Acorns resting on the ground, with separate ribbed cups and satin nuts.
  const nuts=swatches(0xac7330,0x96602a,0xb28437), cap=new THREE.Color(0x886538);
  function acorn(x,z) {
    const a=TAU*rand(), scale=between(0.8,1.25);
    const d=dir(a),s=dir(a+PI/2);
    const p=vec(x,0.0105*scale,z);
    const nut=pick(nuts);
    let prev;
    for(const [u,r,c] of [[-11,0.45,1],[-9,1,1],[-6,7,1],[-3,9.3,1],[0,10.3,1],[2,10.4,1],[2,9,0],[6,9,0],[14,8,0],[20,5,0],[23,1,0],[24,0.15,0]]){
      const base=offset(p,d,u*0.001*scale,-u*0.00012*scale);
      const start=positions.length/3, sides=12;
      for(let j=0;j<sides;j++){
        const theta=TAU*j/sides, radius=r*0.001*scale;
        const l=(0.62+0.39*sin(theta))*(c?between(0.54,1.3):between(0.94,1.06));
        vertex(offset(base,s,cos(theta)*radius,sin(theta)*radius),c?cap:nut,l);
        if(prev!==undefined){
          const k=(j+1)%sides;
          quad(prev+j,prev+k,start+j,start+k);
        }
      }
      prev=start;
    }
  }
  for(let i=0;i<17;i++) acorn(between(-1.9,1.44),between(1.98,3.91));
  const g = new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  g.setIndex(indices);
  g.computeVertexNormals();
  g.computeBoundingSphere();
  const mat = new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});
  mat.name = 'Waldboden · Kräuter und Laub';
  const mesh = new THREE.Mesh(g,mat);
  mesh.name = 'Gräser, Farne, Sauerklee und Eicheln';
  mesh.receiveShadow = true;
  const group = new THREE.Group();
  group.name = 'Lichtung';
  group.add(mesh);
  return group;
}
