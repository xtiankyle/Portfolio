import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const vertexShader = `
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uScroll;

  void main(){
    vUv = uv;
    vec3 pos = position;
    float wave = sin(pos.x * 3.0 + uTime * 0.4) * 0.015;
    wave += cos(pos.y * 2.0 + uTime * 0.3) * 0.015;
    pos.z += wave * (1.0 - length(uMouse - vUv) * 0.5);
    pos.x += uMouse.x * 0.02;
    pos.y += uMouse.y * 0.02;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const fragmentShader = `
  varying vec2 vUv;
  uniform sampler2D uTexture;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uScroll;
  uniform vec2 uResolution;
  uniform vec2 uImageResolution;

  void main(){
    vec2 uv = vUv;

    // cover-fit
    float screenRatio = uResolution.x / uResolution.y;
    float imageRatio = uImageResolution.x / uImageResolution.y;
    vec2 ratio = vec2(
      min(screenRatio / imageRatio, 1.0),
      min(imageRatio / screenRatio, 1.0)
    );
    vec2 fitUv = vec2(
      uv.x * ratio.x + (1.0 - ratio.x) * 0.5,
      uv.y * ratio.y + (1.0 - ratio.y) * 0.5
    );

    // subtle distortion driven by mouse + scroll
    float dist = distance(uv, uMouse);
    float ripple = sin(dist * 18.0 - uTime * 1.2) * 0.0035 * smoothstep(0.5,0.0,dist);
    fitUv += ripple;
    fitUv.y += uScroll * 0.03;

    vec4 tex = texture2D(uTexture, fitUv);

    // duotone grade: violet shadows -> electric cyan highlights, magenta bleed
    float lum = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
    vec3 shadow = vec3(0.02, 0.02, 0.07);
    vec3 highlight = vec3(0.15, 0.85, 0.95);
    vec3 duo = mix(shadow, highlight, smoothstep(0.15, 0.85, lum));
    vec3 bleed = vec3(0.85, 0.1, 0.75) * smoothstep(0.55, 0.95, lum) * 0.35;
    vec3 col = mix(tex.rgb, duo, 0.86) + bleed;

    // vignette
    float vig = smoothstep(1.05, 0.25, distance(uv, vec2(0.5)));
    col *= mix(0.55, 1.0, vig);

    // scanline grain
    float grain = fract(sin(dot(uv * uResolution.xy, vec2(12.9898,78.233))) * 43758.5453);
    col += (grain - 0.5) * 0.025;

    gl_FragColor = vec4(col, 1.0);
  }
`;

interface Props {
  imageUrl: string;
}

export default function PhotoBackground({ imageUrl }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    camera.position.z = 1;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    mount.appendChild(renderer.domElement);

    const mouse = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 };
    let scrollTarget = 0;
    let scrollCurrent = 0;

    const loader = new THREE.TextureLoader();
    const geometry = new THREE.PlaneGeometry(2, 2, 64, 64);

    const uniforms = {
      uTexture: { value: null as THREE.Texture | null },
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uScroll: { value: 0 },
      uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      uImageResolution: { value: new THREE.Vector2(1, 1) },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      transparent: true,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    loader.load(imageUrl, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      uniforms.uTexture.value = tex;
      uniforms.uImageResolution.value.set(tex.image.width, tex.image.height);
    });

    const onMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX / window.innerWidth;
      mouse.targetY = 1 - e.clientY / window.innerHeight;
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollTarget = max > 0 ? window.scrollY / max : 0;
    };
    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('scroll', onScroll);
    window.addEventListener('resize', onResize);

    let raf = 0;
    const clock = new THREE.Clock();
    function animate() {
      raf = requestAnimationFrame(animate);
      uniforms.uTime.value = clock.getElapsedTime();
      mouse.x += (mouse.targetX - mouse.x) * 0.04;
      mouse.y += (mouse.targetY - mouse.y) * 0.04;
      uniforms.uMouse.value.set(mouse.x, mouse.y);
      scrollCurrent += (scrollTarget - scrollCurrent) * 0.06;
      uniforms.uScroll.value = scrollCurrent;
      renderer.render(scene, camera);
    }
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, [imageUrl]);

  return (
    <div
      ref={mountRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        opacity: 0.85,
      }}
    />
  );
}
