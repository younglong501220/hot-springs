import * as THREE from 'three';
import { SumikkoType } from './types';

function addCommonFaceAndLimbs(
  group: THREE.Group,
  bodyColor: number,
  eyeY = 0.1,
  armColor: number | null = null,
  footColor: number | null = null,
): void {
  const aMat = new THREE.MeshStandardMaterial({ color: armColor ?? bodyColor, roughness: 0.72 });
  const fMat = new THREE.MeshStandardMaterial({ color: footColor ?? bodyColor, roughness: 0.72 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x2b211b, roughness: 0.28 });
  const blushMat = new THREE.MeshStandardMaterial({ color: 0xffaec4, roughness: 0.85 });

  [-0.16, 0.16].forEach((ex) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.043, 10, 10), eyeMat);
    eye.position.set(ex, eyeY, 0.5);
    group.add(eye);
  });

  [-0.27, 0.27].forEach((bx) => {
    const blush = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 8), blushMat);
    blush.scale.set(1.2, 0.75, 0.4);
    blush.position.set(bx, eyeY - 0.08, 0.46);
    group.add(blush);
  });

  const leftArm = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), aMat);
  leftArm.scale.set(0.8, 1.2, 0.8);
  leftArm.position.set(-0.52, -0.05, 0.1);
  leftArm.rotation.z = 0.4;
  group.add(leftArm);

  const rightArm = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), aMat);
  rightArm.scale.set(0.8, 1.2, 0.8);
  rightArm.position.set(0.52, -0.05, 0.1);
  rightArm.rotation.z = -0.4;
  group.add(rightArm);

  [-0.22, 0.22].forEach((fx) => {
    const foot = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), fMat);
    foot.scale.set(1.0, 0.65, 1.25);
    foot.position.set(fx, -0.46, 0.12);
    group.add(foot);
  });
}

function createShirokuma(): THREE.Group {
  const g = new THREE.Group();
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xfffcf8, roughness: 0.74 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.56, 22, 18), whiteMat);
  body.scale.set(1.04, 0.96, 0.96);
  body.castShadow = true;
  g.add(body);

  [-0.36, 0.36].forEach((ex) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 12), whiteMat);
    ear.position.set(ex, 0.44, 0.0);
    ear.castShadow = true;
    g.add(ear);
  });

  const nose = new THREE.Mesh(
    new THREE.SphereGeometry(0.048, 10, 10),
    new THREE.MeshStandardMaterial({ color: 0xffb0c4, roughness: 0.45 }),
  );
  nose.scale.set(1.25, 0.85, 0.8);
  nose.position.set(0, 0.04, 0.53);
  g.add(nose);

  const scarfMat = new THREE.MeshStandardMaterial({ color: 0xff94b2, roughness: 0.8 });
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.085, 10, 24), scarfMat);
  scarf.rotation.x = Math.PI / 2 + 0.08;
  scarf.position.set(0, -0.13, 0.04);
  g.add(scarf);

  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 10), scarfMat);
  knot.scale.set(1.3, 0.8, 0.8);
  knot.position.set(0.22, -0.17, 0.45);
  g.add(knot);

  addCommonFaceAndLimbs(g, 0xfffcf8, 0.12);
  return g;
}

function createPenguin(): THREE.Group {
  const g = new THREE.Group();
  const greenMat = new THREE.MeshStandardMaterial({ color: 0x9cd46c, roughness: 0.74 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.56, 22, 18), greenMat);
  body.scale.set(1.04, 0.96, 0.96);
  body.castShadow = true;
  g.add(body);

  const belly = new THREE.Mesh(
    new THREE.SphereGeometry(0.42, 18, 16),
    new THREE.MeshStandardMaterial({ color: 0xfffdf0, roughness: 0.78 }),
  );
  belly.scale.set(0.95, 0.88, 0.55);
  belly.position.set(0, -0.12, 0.31);
  g.add(belly);

  const beak = new THREE.Mesh(
    new THREE.ConeGeometry(0.08, 0.15, 10),
    new THREE.MeshStandardMaterial({ color: 0xffb830, roughness: 0.45 }),
  );
  beak.rotation.x = Math.PI / 2;
  beak.position.set(0, 0.04, 0.56);
  g.add(beak);

  const plateRim = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.18, 0.055, 16),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25 }),
  );
  plateRim.position.set(0, 0.53, 0);
  g.add(plateRim);

  const plateCenter = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.14, 0.06, 16),
    new THREE.MeshStandardMaterial({ color: 0xd2f2f7, roughness: 0.2 }),
  );
  plateCenter.position.set(0, 0.535, 0);
  g.add(plateCenter);

  addCommonFaceAndLimbs(g, 0x9cd46c, 0.13, 0x9cd46c, 0xffb830);
  return g;
}

function createTonkatsu(): THREE.Group {
  const g = new THREE.Group();
  const batterMat = new THREE.MeshStandardMaterial({ color: 0xdc9842, roughness: 0.95 });
  const crumbLightMat = new THREE.MeshStandardMaterial({ color: 0xecb562, roughness: 0.95 });
  const crumbDarkMat = new THREE.MeshStandardMaterial({ color: 0xba7224, roughness: 0.95 });

  const body = new THREE.Mesh(new THREE.SphereGeometry(0.56, 22, 18), batterMat);
  body.scale.set(1.05, 0.96, 0.96);
  body.castShadow = true;
  g.add(body);

  for (let i = 0; i < 24; i++) {
    const theta = (i * 2.39996) % (Math.PI * 2);
    const yOff = ((i / 24) * 1.4 - 0.7) * 0.65;
    const r = Math.sqrt(Math.max(0.05, 1 - yOff * yOff)) * 0.54;
    const cx = Math.cos(theta) * r;
    const cz = Math.sin(theta) * r;
    if (cz > 0.38 && Math.abs(cx) < 0.25 && Math.abs(yOff) < 0.22) continue;
    const crumb = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.068, 0),
      i % 2 === 0 ? crumbLightMat : crumbDarkMat,
    );
    crumb.position.set(cx, yOff, cz);
    crumb.rotation.set(i, i * 0.5, 0);
    g.add(crumb);
  }

  const nose = new THREE.Mesh(
    new THREE.SphereGeometry(0.072, 12, 12),
    new THREE.MeshStandardMaterial({ color: 0xff9db6, roughness: 0.48 }),
  );
  nose.scale.set(1.25, 0.95, 0.85);
  nose.position.set(0, 0.04, 0.53);
  g.add(nose);

  addCommonFaceAndLimbs(g, 0xdc9842, 0.13);
  return g;
}

function createTokage(): THREE.Group {
  const g = new THREE.Group();
  const aquaMat = new THREE.MeshStandardMaterial({ color: 0x7bcbe6, roughness: 0.72 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.56, 22, 18), aquaMat);
  body.scale.set(1.04, 0.96, 0.96);
  body.castShadow = true;
  g.add(body);

  const belly = new THREE.Mesh(
    new THREE.SphereGeometry(0.42, 18, 16),
    new THREE.MeshStandardMaterial({ color: 0xfffdf5, roughness: 0.76 }),
  );
  belly.scale.set(0.92, 0.85, 0.55);
  belly.position.set(0, -0.14, 0.31);
  g.add(belly);

  const finMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.52 });
  [
    [0.34, -0.36, -0.4],
    [0.14, -0.49, -0.8],
    [-0.08, -0.52, -1.2],
  ].forEach((fp) => {
    const fin = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.16, 8), finMat);
    fin.position.set(0, fp[0], fp[1]);
    fin.rotation.x = fp[2];
    g.add(fin);
  });

  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.34, 10), aquaMat);
  tail.position.set(0, -0.32, -0.52);
  tail.rotation.x = -Math.PI / 2.2;
  g.add(tail);

  const mouth = new THREE.Mesh(
    new THREE.TorusGeometry(0.055, 0.015, 8, 12, Math.PI),
    new THREE.MeshStandardMaterial({ color: 0x3c4b54 }),
  );
  mouth.position.set(0, 0.04, 0.53);
  mouth.rotation.z = Math.PI;
  g.add(mouth);

  addCommonFaceAndLimbs(g, 0x7bcbe6, 0.13);
  return g;
}

export function createSumikkoMesh(type: SumikkoType): THREE.Group {
  switch (type) {
    case 'shirokuma':
      return createShirokuma();
    case 'penguin':
      return createPenguin();
    case 'tonkatsu':
      return createTonkatsu();
    case 'tokage':
      return createTokage();
  }
}

export interface CaretakerRig {
  group: THREE.Group;
  broomPivot: THREE.Group;
  bucketPivot: THREE.Group;
}

export function createCaretakerMesh(): CaretakerRig {
  const g = new THREE.Group();

  // Soft warm cream helper body wearing traditional navy happi coat
  const headMat = new THREE.MeshStandardMaterial({ color: 0xfff8eb, roughness: 0.72 });
  const coatMat = new THREE.MeshStandardMaterial({ color: 0x355070, roughness: 0.78 });
  const beltMat = new THREE.MeshStandardMaterial({ color: 0xe56b6f, roughness: 0.75 });
  const towelMat = new THREE.MeshStandardMaterial({ color: 0xfffdf8, roughness: 0.7 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x2b211b, roughness: 0.3 });
  const blushMat = new THREE.MeshStandardMaterial({ color: 0xffaec4, roughness: 0.85 });

  // Lower body / happi coat
  const coat = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.54, 0.62, 18), coatMat);
  coat.position.y = -0.14;
  coat.castShadow = true;
  g.add(coat);

  // Obi sash belt
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.49, 0.50, 0.12, 18), beltMat);
  belt.position.y = -0.18;
  g.add(belt);

  // Cute round head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.46, 20, 16), headMat);
  head.scale.set(1.06, 0.94, 0.98);
  head.position.y = 0.24;
  head.castShadow = true;
  g.add(head);

  // Small round ears
  [-0.3, 0.3].forEach((ex) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 10), headMat);
    ear.position.set(ex, 0.58, 0);
    g.add(ear);
  });

  // White hachimaki headband
  const headband = new THREE.Mesh(new THREE.TorusGeometry(0.41, 0.055, 8, 22), towelMat);
  headband.rotation.x = Math.PI / 2 + 0.1;
  headband.position.set(0, 0.42, 0.02);
  g.add(headband);

  // Headband front knot
  const hKnot = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 8), towelMat);
  hKnot.position.set(0.18, 0.43, 0.39);
  g.add(hKnot);

  // Eyes & blush
  [-0.14, 0.14].forEach((ex) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 10), eyeMat);
    eye.position.set(ex, 0.26, 0.42);
    g.add(eye);
  });
  [-0.23, 0.23].forEach((bx) => {
    const blush = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), blushMat);
    blush.scale.set(1.2, 0.75, 0.4);
    blush.position.set(bx, 0.19, 0.39);
    g.add(blush);
  });

  // Feet
  [-0.19, 0.19].forEach((fx) => {
    const foot = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), headMat);
    foot.scale.set(1.0, 0.65, 1.25);
    foot.position.set(fx, -0.47, 0.1);
    g.add(foot);
  });

  // Right Arm + Bamboo Broom (pivot at shoulder for sweeping animation)
  const broomPivot = new THREE.Group();
  broomPivot.position.set(0.48, 0.04, 0.08);
  const rArm = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 10), coatMat);
  rArm.scale.set(0.85, 1.15, 0.85);
  broomPivot.add(rArm);

  const stickMat = new THREE.MeshStandardMaterial({ color: 0xb98b4e, roughness: 0.8 });
  const bristleMat = new THREE.MeshStandardMaterial({ color: 0xd9b86c, roughness: 0.92 });
  const broomStick = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.032, 1.15, 8), stickMat);
  broomStick.position.set(0.06, -0.1, 0.22);
  broomStick.rotation.x = 0.55;
  broomStick.castShadow = true;
  broomPivot.add(broomStick);

  const broomHead = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.36, 10), bristleMat);
  broomHead.position.set(0.06, -0.58, 0.52);
  broomHead.rotation.x = 0.55;
  broomHead.castShadow = true;
  broomPivot.add(broomHead);
  g.add(broomPivot);

  // Left Arm + Wooden Water Bucket (pivot at shoulder for pouring animation)
  const bucketPivot = new THREE.Group();
  bucketPivot.position.set(-0.48, 0.04, 0.08);
  const lArm = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 10), coatMat);
  lArm.scale.set(0.85, 1.15, 0.85);
  bucketPivot.add(lArm);

  const bucketMat = new THREE.MeshStandardMaterial({ color: 0xd29b5c, roughness: 0.65 });
  const bucketWaterMat = new THREE.MeshStandardMaterial({
    color: 0x7ed4f0,
    roughness: 0.2,
    transparent: true,
    opacity: 0.85,
  });
  const bucket = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.14, 0.24, 12), bucketMat);
  bucket.position.set(-0.04, -0.26, 0.14);
  bucket.castShadow = true;
  bucketPivot.add(bucket);

  const bucketWater = new THREE.Mesh(
    new THREE.CylinderGeometry(0.15, 0.15, 0.04, 12),
    bucketWaterMat,
  );
  bucketWater.position.set(-0.04, -0.16, 0.14);
  bucketPivot.add(bucketWater);
  g.add(bucketPivot);

  return { group: g, broomPivot, bucketPivot };
}

