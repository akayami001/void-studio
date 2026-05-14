import { useEffect, useRef } from "react";

function useMousePosition() {
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    function handleMouseMove(e) {
      // Normalize to -1 to 1 range
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * -2 + 1;
      //                                                    ^ flip Y axis
    }
    window.addEventListener("mousemove", handleMouseMove);

    // Cleanup — remove listener when component unmounts
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);
return mouse
}

export default useMousePosition
