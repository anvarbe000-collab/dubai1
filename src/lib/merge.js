const isObject = (value) => value && typeof value === 'object' && !Array.isArray(value);

/** Saqlangan qiymatlar sukut bo'yicha matn ustiga: obyektlar chuqur qo'shiladi, ro'yxatlar to'liq almashadi */
export function merge(base, over) {
  if (!isObject(base) || !isObject(over)) return over === undefined ? base : over;
  const out = { ...base };
  Object.keys(over).forEach((key) => {
    out[key] = merge(base[key], over[key]);
  });
  return out;
}
