// Mapea las imágenes estáticas dentro de src/img a sus URLs generadas por Vite.
// Esto usa import.meta.globEager (Vite) para resolver las rutas en tiempo de compilación.

// Compatibilidad con distintos entornos de Vite/rolldown-vite
let modules = {};
if (typeof import.meta.globEager === 'function') {
  modules = import.meta.globEager('../img/*.{jpg,jpeg,png,svg,webp}');
} else if (typeof import.meta.glob === 'function') {
  // Intentar glob con eager (si está soportado)
  try {
    modules = import.meta.glob('../img/*.{jpg,jpeg,png,svg,webp}', { eager: true });
  } catch (e) {
    // Si eager no está soportado, usar glob sin eager y leave modules as empty
    // No hacemos nada aquí — fallback más abajo intentará /img/<name>
    modules = {};
  }
}

const imageMap = {};
for (const path in modules) {
  const parts = path.split('/');
  const filename = parts[parts.length - 1];
  // modules[path] puede ser la URL directamente (as: 'url') o un módulo con default
  const mod = modules[path];
  const url = mod && (mod.default || mod);
  if (url) imageMap[filename] = url;
}

// Loguear en desarrollo qué imágenes fueron mapeadas por Vite
if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.DEV) {
  try {
    console.log('resolveLocalImage: mapped images from src/img ->', Object.keys(imageMap));
  } catch (e) {
    // ignore logging errors in some envs
  }
}

export function resolveLocalImage(name) {
  if (!name) return null;
  const basename = name.split('/').pop();
  // 1) exact match
  if (imageMap[basename]) return imageMap[basename];

  // 2) try removing/adding extensions
  const nameNoExt = basename.replace(/\.[^/.]+$/, "");
  const exts = ['jpg', 'jpeg', 'png', 'webp', 'svg'];
  for (const ext of exts) {
    const candidate = `${nameNoExt}.${ext}`;
    if (imageMap[candidate]) return imageMap[candidate];
  }

  // 3) try if provided value already includes path like 'img/xyz'
  const altBasename = (name.split('/').pop() || '');
  if (imageMap[altBasename]) return imageMap[altBasename];

  return null;
}

export default imageMap;
