import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { CatmullRomCurve3, Vector3 } from "three";

// Camera path — control points the camera travels through
const cameraPath = new CatmullRomCurve3([
  new Vector3(0, 0, 8), // t=0.0 — hero, starting position
  new Vector3(3, 1, 5), // t=0.25 — drift right and forward
  new Vector3(-2, 0.5, 2), // t=0.5 — cross to left, deeper
  new Vector3(1, -1, 0), // t=0.75 — low and centered
  new Vector3(0, 2, 6), // t=1.0 — pull back high and wide
]);

// What the camera looks at along the path
const lookPath = new CatmullRomCurve3([
  new Vector3(0, 0, 0), // t=0.0 — look at center
  new Vector3(-1, 0, -1), // t=0.25 — look slightly left
  new Vector3(1, -0.5, -2), // t=0.5 — look right and down
  new Vector3(0, 0, 0), // t=0.75 — back to center
  new Vector3(0, 1, 0), // t=1.0 — look slightly upward
]);

const ScrollManager = ({ scrollProgress }) => {
  const { camera } = useThree();
  const smoothProgress = useRef(0);

  // Reusable Vector3 objects — created once, reused every frame
  // Creating new Vector3() every frame = garbage collection pressure
  const cameraPos = useRef(new Vector3());
  const lookPos = useRef(new Vector3());
  const currentLook = useRef(new Vector3(0, 0, 0));

  useFrame(() => {
    // Damp scroll progress — smooth and weighted
    smoothProgress.current +=
      (scrollProgress.current - smoothProgress.current) * 0.06;

    const p = smoothProgress.current;

    // Get camera position on the path at scroll progress p
    cameraPath.getPoint(p, cameraPos.current);

    // Get look target on the look path at scroll progress p
    lookPath.getPoint(p, lookPos.current);

    // Apply camera position directly — path already smoothed
    camera.position.copy(cameraPos.current);

    // Lerp the look target — avoids snapping between look points
    currentLook.current.lerp(lookPos.current, 0.08);
    camera.lookAt(currentLook.current);
  });

  return null;
};

export default ScrollManager;
