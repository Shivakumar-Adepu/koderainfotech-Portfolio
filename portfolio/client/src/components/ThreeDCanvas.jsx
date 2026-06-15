import React, { useEffect, useRef } from "react";

const ThreeDCanvas = () => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, active: false, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = 340);
    let height = (canvas.height = 340);

    // Handle high DPI screens
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = canvas.width = rect.width * window.devicePixelRatio;
      height = canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      width = rect.width;
      height = rect.height;
    };
    resize();
    window.addEventListener("resize", resize);

    // ─── 3D Object Generation ───
    const PARTICLE_COUNT = 70;
    const SPHERE_RADIUS = 105;
    const particles = [];

    // Generate particles on a sphere surface (Fibonacci Sphere for uniform distribution)
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const k = i + 0.5;
      const phi = Math.acos(1 - (2 * k) / PARTICLE_COUNT);
      const theta = Math.PI * (1 + 5 ** 0.5) * k;

      const x = SPHERE_RADIUS * Math.sin(phi) * Math.cos(theta);
      const y = SPHERE_RADIUS * Math.sin(phi) * Math.sin(theta);
      const z = SPHERE_RADIUS * Math.cos(phi);

      particles.push({
        x, y, z,
        ox: x, oy: y, oz: z, // original positions
        vx: 0, vy: 0, vz: 0,
        size: Math.random() * 1.5 + 1.5,
      });
    }

    // Generate planetary/orbital rings
    const RINGS = [
      { radius: 140, tiltZ: 25, tiltX: 15, color: "rgba(13, 138, 128, 0.4)", segments: 60 },
      { radius: 165, tiltZ: -35, tiltX: -20, color: "rgba(8, 71, 66, 0.3)", segments: 80 }
    ];

    const ringPoints = RINGS.map(ring => {
      const points = [];
      for (let i = 0; i < ring.segments; i++) {
        const angle = (i / ring.segments) * Math.PI * 2;
        // Base flat ring in X-Z plane
        let x = ring.radius * Math.cos(angle);
        let y = 0;
        let z = ring.radius * Math.sin(angle);

        // Pre-apply custom tilts to make the rings distinct
        // Tilt Z
        const cosZ = Math.cos(ring.tiltZ * Math.PI / 180);
        const sinZ = Math.sin(ring.tiltZ * Math.PI / 180);
        const x1 = x * cosZ - y * sinZ;
        const y1 = x * sinZ + y * cosZ;

        // Tilt X
        const cosX = Math.cos(ring.tiltX * Math.PI / 180);
        const sinX = Math.sin(ring.tiltX * Math.PI / 180);
        const y2 = y1 * cosX - z * sinX;
        const z2 = y1 * sinX + z * cosX;

        points.push({ x: x1, y: y2, z: z2 });
      }
      return { points, color: ring.color };
    });

    // ─── Interaction Handlers ───
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.clientX - rect.left;
      const clientY = e.clientY - rect.top;
      mouseRef.current.targetX = clientX - rect.width / 2;
      mouseRef.current.targetY = clientY - rect.height / 2;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    // Rotation angles
    let rx = 0;
    let ry = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    // ─── Render Loop ───
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;
      const focalLength = 320;
      const cameraDistance = 250;

      // Smooth mouse interpolation
      if (mouseRef.current.active) {
        currentMouseX += (mouseRef.current.targetX - currentMouseX) * 0.08;
        currentMouseY += (mouseRef.current.targetY - currentMouseY) * 0.08;
      } else {
        currentMouseX += (0 - currentMouseX) * 0.05;
        currentMouseY += (0 - currentMouseY) * 0.05;
      }

      // Base auto-rotation speed plus mouse drag velocity
      ry += 0.0035 + currentMouseX * 0.00004;
      rx += 0.002 + currentMouseY * 0.00004;

      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);

      // We'll collect all objects to render for depth sorting (Painters Algorithm)
      const renderQueue = [];

      // 1. Project & transform particles
      const transformedParticles = particles.map((p, idx) => {
        // Apply interactive mouse force (repulsion)
        let dx = p.x;
        let dy = p.y;
        let dz = p.z;

        // Project temporarily to find 2D distance to mouse
        // Standard rotation for mouse relative calc
        const ty1 = dy * cosX - dz * sinX;
        const tz1 = dy * sinX + dz * cosX;
        const tx1 = dx * cosY - tz1 * sinY;
        const tz2 = dx * sinY + tz1 * cosY;

        const scale = focalLength / (cameraDistance + tz2);
        const projX = centerX + tx1 * scale;
        const projY = centerY + ty1 * scale;

        if (mouseRef.current.active) {
          const mouseX2D = currentMouseX + centerX;
          const mouseY2D = currentMouseY + centerY;
          const dist2D = Math.sqrt((projX - mouseX2D) ** 2 + (projY - mouseY2D) ** 2);

          if (dist2D < 80) {
            // Calculate direction vector to push
            const force = (80 - dist2D) * 0.15;
            const dirX = (projX - mouseX2D) / (dist2D || 1);
            const dirY = (projY - mouseY2D) / (dist2D || 1);

            p.vx += dirX * force * 0.05;
            p.vy += dirY * force * 0.05;
          }
        }

        // Apply friction & spring back to original shape
        p.vx += (p.ox - p.x) * 0.03;
        p.vy += (p.oy - p.y) * 0.03;
        p.vz += (p.oz - p.z) * 0.03;

        p.vx *= 0.9;
        p.vy *= 0.9;
        p.vz *= 0.9;

        p.x += p.vx;
        p.y += p.vy;
        p.z += p.vz;

        // Final 3D rotation
        // Y-axis
        const rx1 = p.x * cosY - p.z * sinY;
        const rz1 = p.x * sinY + p.z * cosY;
        // X-axis
        const ry2 = p.y * cosX - rz1 * sinX;
        const rz2 = p.y * sinX + rz1 * cosX;

        const finalScale = focalLength / (cameraDistance + rz2);
        const finalX = centerX + rx1 * finalScale;
        const finalY = centerY + ry2 * finalScale;

        return {
          id: idx,
          x: finalX,
          y: finalY,
          z: rz2,
          scale: finalScale,
          size: p.size,
          color: `rgba(13, 138, 128, ${Math.min(1, Math.max(0.15, (rz2 + SPHERE_RADIUS) / (SPHERE_RADIUS * 2)))})`
        };
      });

      // Add particles to render queue
      transformedParticles.forEach(p => {
        renderQueue.push({
          type: "particle",
          z: p.z,
          draw: () => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * p.scale * 0.7, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.fill();

            // Glow core for close particles
            if (p.z < 0) {
              ctx.beginPath();
              ctx.arc(p.x, p.y, p.size * p.scale * 1.5, 0, Math.PI * 2);
              ctx.fillStyle = "rgba(16, 168, 156, 0.08)";
              ctx.fill();
            }
          }
        });
      });

      // 2. Add connections (lines) between near particles
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        for (let j = i + 1; j < PARTICLE_COUNT; j++) {
          const p1 = particles[i];
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dz = p1.z - p2.z;
          const dist3D = Math.sqrt(dx * dx + dy * dy + dz * dz);

          // Connect if they are within sphere connectivity threshold
          if (dist3D < 68) {
            const tp1 = transformedParticles[i];
            const tp2 = transformedParticles[j];
            const avgZ = (tp1.z + tp2.z) / 2;

            // Opacity is higher for closer particles
            const baseAlpha = 1 - dist3D / 68;
            const depthAlpha = Math.min(1, Math.max(0.08, (avgZ + SPHERE_RADIUS) / (SPHERE_RADIUS * 2)));
            const alpha = baseAlpha * depthAlpha * 0.28;

            renderQueue.push({
              type: "line",
              z: avgZ,
              draw: () => {
                ctx.beginPath();
                ctx.moveTo(tp1.x, tp1.y);
                ctx.lineTo(tp2.x, tp2.y);
                ctx.strokeStyle = `rgba(13, 138, 128, ${alpha})`;
                ctx.lineWidth = 0.8 * ((tp1.scale + tp2.scale) / 2);
                ctx.stroke();
              }
            });
          }
        }
      }

      // 3. Project & transform orbital rings
      ringPoints.forEach(ring => {
        const transPoints = ring.points.map(pt => {
          // Y-axis rotation
          const rx1 = pt.x * cosY - pt.z * sinY;
          const rz1 = pt.x * sinY + pt.z * cosY;
          // X-axis rotation
          const ry2 = pt.y * cosX - rz1 * sinX;
          const rz2 = pt.y * sinX + rz1 * cosX;

          const scale = focalLength / (cameraDistance + rz2);
          return {
            x: centerX + rx1 * scale,
            y: centerY + ry2 * scale,
            z: rz2,
            scale
          };
        });

        // Add ring segments to the queue
        for (let i = 0; i < transPoints.length; i++) {
          const pt1 = transPoints[i];
          const pt2 = transPoints[(i + 1) % transPoints.length];
          const avgZ = (pt1.z + pt2.z) / 2;

          renderQueue.push({
            type: "ring-segment",
            z: avgZ,
            draw: () => {
              ctx.beginPath();
              ctx.moveTo(pt1.x, pt1.y);
              ctx.lineTo(pt2.x, pt2.y);
              // Fade ring segments on the backside
              const depthAlpha = Math.min(1, Math.max(0.08, (avgZ + 180) / 360));
              ctx.strokeStyle = ring.color.replace("rgba(", "").replace(")", "").split(",").slice(0, 3).join(",") + `, ${depthAlpha * 0.45}`;
              ctx.lineWidth = 1.2 * ((pt1.scale + pt2.scale) / 2);
              ctx.stroke();
            }
          });
        }
      });

      // 4. Sort queue by Z depth descending (deepest objects drawn first)
      // Note: in our camera coordinates, positive Z is further away, negative Z is closer.
      // Wait, let's verify: rz2 = p.y * sinX + rz1 * cosX. Let's look at scale: scale = focalLength / (cameraDistance + rz2).
      // If rz2 is positive, scale is smaller, so it's further away. If rz2 is negative, scale is larger, so it's closer.
      // Therefore, larger Z means further away. To draw back-to-front, we sort from largest Z to smallest Z (descending).
      renderQueue.sort((a, b) => b.z - a.z);

      // 5. Draw everything!
      renderQueue.forEach(item => item.draw());

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: "340px",
          height: "340px",
          maxWidth: "100%",
          maxHeight: "100%",
          cursor: "grab",
        }}
      />
    </div>
  );
};

export default ThreeDCanvas;
