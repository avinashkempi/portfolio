import * as T from "three";

// All material maps are procedural. The same rounded profile is used for
// the front, bevel and illuminated edge, so the cutaway holds up at an angle.
type Finish =
  "glass" | "smoke" | "board" | "silicon" | "base" | "core" | "edge" | "light";
const size = 1024;
function paint(finish: Finish) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const p = canvas.getContext("2d")!;
  const glass = finish === "glass" || finish === "smoke";
  const gradient = p.createLinearGradient(0, 130, 985, 915);
  const colors = {
    glass: [
      "#dcdffe99",
      "#9195b943",
      "#dee4ff88",
      "#c8d0fd45",
      "#9fabe638",
      "#dedfff88",
    ],
    smoke: [
      "#747a9bbf",
      "#393a52ce",
      "#161929e0",
      "#424157b8",
      "#1e1d32dd",
      "#636585df",
    ],
    board: [
      "#444361da",
      "#272439ce",
      "#5d469bb0",
      "#593da9ac",
      "#252235ef",
      "#383652ed",
    ],
    silicon: ["#353545", "#1e1e2b", "#595278", "#3a3454", "#15141e", "#424351"],
    base: ["#555865", "#242532", "#161722", "#23242d", "#0f0f17", "#333340"],
    core: ["#cec3ff", "#8252ff", "#5c29ed", "#6221ee", "#915cff", "#d7caff"],
    edge: ["#eef1ff", "#56586e", "#fff", "#9e9aba", "#3a394d", "#dddfff"],
    light: ["#fcfaff", "#a68bff", "#fff", "#b98cff", "#996fff", "#f0eaff"],
  }[finish];
  colors.forEach((color, i) =>
    gradient.addColorStop([0, 0.21, 0.37, 0.39, 0.77, 1][i], color),
  );
  p.fillStyle = gradient;
  p.fillRect(0, 0, size, size);
  const line = (
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
    color: string,
    width: number,
  ) => {
    p.strokeStyle = color;
    p.lineWidth = width;
    p.beginPath();
    p.roundRect(x, y, w, h, r);
    p.stroke();
  };
  if (finish === "edge" || finish === "light") return canvas;
  let seed = 921;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  for (let i = 0; i < 43000; i++) {
    p.fillStyle = rand() > 0.45 ? "#ffffff15" : "#07071e24";
    p.fillRect(rand() * 1024, rand() * 1024, 1.3, 1.3);
  }
  line(11, 11, 1002, 1002, 44, "#ffffff80", 2);
  line(27, 27, 970, 970, 32, glass ? "#e5e6ff58" : "#c5baff45", 1.4);
  if (finish === "glass") {
    p.fillStyle = "#f0efff69";
    for (let x = 54; x < 996; x += 32)
      for (let y = 54; y < 996; y += 32) p.fillRect(x, y, 2, 2);
    for (let i = 0; i < 4; i++) {
      p.fillStyle = "#ffffffdf";
      p.fillRect(53, 65, 26, 2);
      p.fillRect(65, 53, 2, 26);
      p.translate(1024, 0);
      p.rotate(Math.PI / 2);
    }
    // Fine concentric etching at the center of the glass.
    for (const r of [132, 144, 198]) {
      p.strokeStyle = "#e2e5ff69";
      p.lineWidth = 1.4;
      p.beginPath();
      p.arc(512, 512, r, 0, Math.PI * 2);
      p.stroke();
    }
    p.translate(512, 512);
    p.rotate(-0.61);
    p.lineJoin = "round";
    p.strokeStyle = "#fff";
    p.lineWidth = 10;
    for (let i = 0; i < 3; i++) {
      p.beginPath();
      p.moveTo(-77, -40 + i * 35);
      p.lineTo(0, -1 + i * 35);
      p.lineTo(77, -40 + i * 35);
      if (!i) {
        p.lineTo(0, -79);
        p.closePath();
      }
      p.stroke();
    }
    return canvas;
  }
  const core = finish === "core";
  if (core) {
    for (let i = 0; i < 75; i++) {
      const d = 30 + i * 3;
      line(d, d, 1024 - 2 * d, 1024 - 2 * d, 30, "#d4bbff27", 1.5);
    }
    const g = p.createRadialGradient(512, 512, 15, 512, 512, 540);
    g.addColorStop(0, "#efeaff");
    g.addColorStop(0.36, "#af83ff");
    g.addColorStop(1, "#733afa00");
    p.fillStyle = g;
    p.fillRect(0, 0, 1024, 1024);
  }
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 58; j++) {
      const offset = 512 + (j - 28.5) * 8;
      const y = 40 + rand() * 155;
      const bend = (j - 28.5) * 5;
      const bright = rand() > 0.8;
      p.strokeStyle = bright
        ? glass
          ? "#e2e5ffbb"
          : "#dbcaffed"
        : "#b9acfc62";
      p.lineWidth = bright ? 2.8 : 1.4;
      p.beginPath();
      p.moveTo(offset, core ? 305 : 348);
      p.lineTo(offset, 242 + Math.abs(bend) * 0.6);
      p.lineTo(offset + bend, 242 - Math.abs(bend) * 0.4);
      p.lineTo(offset + bend, y);
      p.stroke();
      p.beginPath();
      p.arc(offset + bend, y, bright ? 4 : 2.2, 0, Math.PI * 2);
      p.fillStyle = p.strokeStyle;
      p.fill();
    }
    if (!core) {
      for (let j = 0; j < 28; j++) {
        const x = 55 + 32 * j;
        p.fillStyle = j % 7 === 0 ? "#eceaff" : "#aaa7c2";
        p.fillRect(x, 36, 15, 5);
        if (j % 3 === 0) {
          p.fillStyle = "#10101b";
          p.fillRect(x, 63, 42, 23);
          p.fillStyle = "#e2ddffab";
          p.fillRect(x, 63, 5, 23);
          p.fillRect(x + 37, 63, 5, 23);
        }
      }
      for (let n = 0; n < 3; n++)
        line(
          341 + n * 9,
          341 + n * 9,
          342 - n * 18,
          342 - n * 18,
          12,
          "#ddd1ff94",
          2,
        );
      line(59, 59, 116, 116, 15, "#a7a5cc", 2);
      for (let j = 0; j < 6; j++)
        for (let k = 0; k < 6; k++) {
          p.fillStyle = "#c1bbf5";
          p.fillRect(70 + j * 17, 70 + k * 17, 6, 6);
        }
    }
    p.translate(1024, 0);
    p.rotate(Math.PI / 2);
  }
  return canvas;
}

function plate(
  width: number,
  height: number,
  y: number,
  finish: Finish,
  order: number,
  r = 0.16,
) {
  const a = width / 2;
  const shape = new T.Shape();
  shape.moveTo(-a + r, -a);
  shape.lineTo(a - r, -a);
  shape.quadraticCurveTo(a, -a, a, -a + r);
  shape.lineTo(a, a - r);
  shape.quadraticCurveTo(a, a, a - r, a);
  shape.lineTo(-a + r, a);
  shape.quadraticCurveTo(-a, a, -a, a - r);
  shape.lineTo(-a, -a + r);
  shape.quadraticCurveTo(-a, -a, -a + r, -a);
  const geo = new T.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: false,
    curveSegments: 12,
  });
  const uv = geo.getAttribute("uv");
  for (let i = 0; i < uv.count; i++)
    uv.setXY(i, uv.getX(i) / width + 0.5, uv.getY(i) / width + 0.5);
  const tx = new T.CanvasTexture(paint(finish));
  tx.colorSpace = T.SRGBColorSpace;
  tx.anisotropy = 4;
  const face = new T.MeshBasicMaterial({
    map: tx,
    transparent: true,
    depthWrite: false,
    toneMapped: false,
  });
  const glass = finish === "glass" || finish === "smoke";
  const edge = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      finish: {
        value: finish === "light" ? 3 : finish === "edge" ? 2 : glass ? 1 : 0,
      },
      radius: { value: a },
      height: { value: height },
    },
    vertexShader: `
    varying vec3 pos;
    varying vec3 norm;
    void main(){pos=position;norm=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,
    fragmentShader: `
    varying vec3 pos;
    varying vec3 norm;
    uniform int finish;
    uniform float radius;
    uniform float height;
    void main(){
      float z=pos.z/height;
      float t=(pos.x+pos.y)/radius;
      float s=pow(abs(sin(t*4.3+.32)),18.)*.43+pow(abs(sin(t*1.82+.5)),6.)*.31;
      float edge=smoothstep(.79,1.,z)+.85*(1.-smoothstep(.0,.13,z));
      float glint=pow(max(0.,norm.z),18.);
      vec3 c=vec3(.055,.053,.083)+vec3(.07,.072,.1)*(norm.x+1.)+.14*s+.43*edge+.46*glint;
      if(finish==1)c=vec3(.14,.16,.24)+.63*s+.64*edge+.5*glint+vec3(.14,.12,.25)*z;
      if(finish==2)c=vec3(.32,.32,.38)+.81*s+.48*edge+.65*glint;
      if(finish==3)c=vec3(.48,.2,1.)+vec3(.5,.63,.2)*(.3+edge+.69*s+glint);
      gl_FragColor=vec4(c,finish==1?.87:1.);
    }`,
  });
  const mesh = new T.Mesh(geo, [face, edge]);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = y;
  mesh.renderOrder = order;
  return mesh;
}
function bloom(
  w: number,
  h: number,
  y: number,
  order: number,
  opacity: number,
) {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const p = c.getContext("2d")!,
    g = p.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "#e7dbff");
  g.addColorStop(0.21, "#ac79ff");
  g.addColorStop(0.49, "#7128fa85");
  g.addColorStop(1, "#5127ff00");
  p.fillStyle = g;
  p.fillRect(0, 0, 128, 128);
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  const sprite = new T.Sprite(
    new T.SpriteMaterial({
      map,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      opacity,
    }),
  );
  sprite.position.y = y;
  sprite.scale.set(w, h, 1);
  sprite.renderOrder = order;
  return sprite;
}
export const offsets = [2.12, 1.16, 0, -1.03, -1.99];
export function buildLayer(index: number) {
  const layer = new T.Group();
  const n = 100 - index * 20;
  const add = (
    w: number,
    h: number,
    y: number,
    f: Finish,
    i: number,
    r?: number,
  ) => layer.add(plate(w, h, y, f, n + i, r));
  if (index === 0) {
    add(4.38, 0.145, 0, "glass", 1, 0.23);
  } else if (index === 1) {
    add(4.24, 0.11, 0, "smoke", 1);
    layer.add(bloom(3.7, 1.5, -0.23, n + 3, 0.43));
  } else if (index === 2) {
    add(4.25, 0.12, -0.19, "board", 0);
    add(2.03, 0.15, -0.07, "base", 2, 0.12);
    add(1.92, 0.055, 0.08, "light", 3, 0.11);
    add(1.87, 0.18, 0.135, "core", 4, 0.1);
    add(1.7, 0.025, 0.315, "core", 5, 0.085);
    layer.add(
      bloom(5.9, 3.3, 0.12, n + 7, 0.73),
      bloom(3.8, 1.5, 0.15, n + 8, 0.5),
    );
  } else if (index === 3) {
    add(4.29, 0.24, -0.12, "silicon", 1);
    add(4.19, 0.06, 0.12, "board", 2);
    layer.add(bloom(4.7, 1.9, 0.16, n + 3, 0.52));
  } else {
    add(4.27, 0.27, -0.29, "base", 0, 0.22);
    add(4.21, 0.038, -0.02, "light", 1, 0.2);
    add(4.37, 0.16, 0.018, "base", 2, 0.22);
    add(4.2, 0.04, 0.178, "silicon", 3, 0.17);
  }
  if (index >= 2) {
    const dots = new T.InstancedMesh(
      new T.BoxGeometry(0.041, 0.041, 0.041),
      new T.MeshBasicMaterial({
        color: index === 2 ? 0xd9caff : 0xa29dbf,
        transparent: true,
        depthWrite: false,
      }),
      88,
    );
    for (let j = 0; j < 44; j++) {
      const pos = (j - 21.5) * 0.082;
      const d = [0, 0, 2.128, 2.15, 2.19][index],
        y = index === 2 ? -0.125 : index === 4 ? 0.096 : 0;
      dots.setMatrixAt(j, new T.Matrix4().makeTranslation(pos, y, d));
      dots.setMatrixAt(j + 44, new T.Matrix4().makeTranslation(d, y, pos));
    }
    dots.renderOrder = n + 10;
    layer.add(dots);
  }
  layer.position.y = offsets[index];
  return layer;
}
export function release(root: T.Object3D) {
  root.traverse((obj) => {
    if (
      obj instanceof T.Mesh ||
      obj instanceof T.Sprite ||
      obj instanceof T.Line
    ) {
      if (!(obj instanceof T.Sprite)) obj.geometry.dispose();
      if (obj instanceof T.InstancedMesh) obj.dispose();
      for (const material of [obj.material].flat()) {
        material.map?.dispose();
        material.dispose();
      }
    }
  });
}
