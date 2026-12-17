import { createHash, randomBytes } from 'crypto';
export const hashKey = (k: string) => createHash('sha256').update(k).digest('hex');
export function newKey() {
  const secret = randomBytes(24).toString('base64url');
  const key = `mh_live_${secret}`;
  return { key, prefix: key.slice(0, 12), hash: hashKey(key) };
}
