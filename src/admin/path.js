/** 'a.b.0.c' yo'li bo'yicha o'qish / o'zgartirish (asl obyekt o'zgarmaydi) */
export function getAt(object, path) {
  return path.split('.').reduce((value, key) => (value == null ? undefined : value[key]), object);
}

export function setAt(object, path, value) {
  const [key, ...rest] = path.split('.');
  const container = Array.isArray(object) ? [...object] : { ...(object ?? {}) };
  container[key] = rest.length ? setAt(object?.[key] ?? (/^\d+$/.test(rest[0]) ? [] : {}), rest.join('.'), value) : value;
  return container;
}

export const newId = () => Math.random().toString(36).slice(2, 9);
