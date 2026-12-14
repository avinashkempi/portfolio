import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

function screen() {
  const canvas = document.createElement("canvas");
  canvas.width = 720;
  canvas.height = 1440;
  const ctx = canvas.getContext("2d")!;
  const rect = (
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
    color: string,
  ) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fill();
  };
  const label = (
    str: string,
    x: number,
    y: number,
    px: number,
    color = "#eeeeff",
  ) => {
    ctx.fillStyle = color;
    ctx.font = "500 " + px + "px Arial";
    ctx.fillText(str, x, y);
  };
  rect(0, 0, 720, 1440, 77, "#121321");
  rect(251, 27, 218, 50, 25, "#050509");
  label("9:41", 62, 63, 31);
  rect(590, 38, 70, 25, 7, "#cccce3");
  label("SGV School", 45, 199, 61);
  label("CLASS 08   /   SECTION A", 48, 258, 24, "#c1bedf");
  rect(42, 319, 636, 303, 32, "#b9aafa");
  label("Attendance", 78, 395, 36, "#29213e");
  label("28 / 30", 72, 506, 92, "#18162f");
  for (let i = 0; i < 30; i++)
    rect(79 + i * 18.8, 553, 11, 28, 4, i < 28 ? "#43397f" : "#9187d9");
  label("Quick access", 45, 721, 40);
  ["Attendance", "Fees", "Exams", "Vibes"].forEach((name, i) => {
    const x = 42 + (i % 2) * 330,
      y = 776 + Math.floor(i / 2) * 221;
    rect(x, y, 305, 197, 30, "#26283d");
    rect(
      x + 27,
      y + 26,
      69,
      69,
      20,
      ["#a8a8fc", "#84d4cf", "#fdcfa4", "#eda3da"][i],
    );
    label(["✓", "₹", "A", "✦"][i], x + 46, y + 75, 39, "#20182c");
    label(name, x + 28, y + 155, 34);
  });
  rect(42, 1270, 636, 1, 0, "#585a7d");
  label("Home", 66, 1336, 33, "#beacff");
  label("Updates", 289, 1336, 33);
  label("Profile", 537, 1336, 33);
  rect(224, 1402, 272, 10, 5, "#cecde4");
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return new T.Mesh(
    new T.PlaneGeometry(2.45, 4.9),
    new T.MeshBasicMaterial({ map, transparent: true }),
  );
}

export function phoneModel(group: T.Group) {
  for (let i = 0; i < 4; i++) {
    const z = (i - 1.5) * 0.81;
    const slab = new T.Mesh(
      new RoundedBoxGeometry(2.6, 5.06, i === 3 ? 0.24 : 0.095, 6, 0.25),
      new T.MeshStandardMaterial({
        color: [0x645f86, 0x9d86cf, 0x646989, 0xaaaac3][i],
        roughness: 0.29,
        metalness: 0.46,
        transparent: i !== 3,
        opacity: i === 3 ? 1 : 0.7,
      }),
    );
    slab.position.z = z;
    group.add(slab);
    if (i !== 3) {
      const line = new T.LineSegments(
        new T.EdgesGeometry(slab.geometry, 3),
        new T.LineBasicMaterial({
          color: 0xccc3ff,
          transparent: true,
          opacity: 0.2,
        }),
      );
      line.position.z = z;
      group.add(line);
    } else {
      const face = screen();
      face.position.z = z + 0.125;
      group.add(face);
    }
  }
  group.rotation.set(-0.22, -0.66, -0.12);
}
