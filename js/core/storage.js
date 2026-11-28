const PREFIX='statiegeld-buddy:';
export const storage = {
  read(key,fallback) { try { const raw=localStorage.getItem(PREFIX+key); return raw ? JSON.parse(raw) : fallback; } catch { return fallback; } },
  write(key,value) { try { localStorage.setItem(PREFIX+key,JSON.stringify(value)); return true; } catch { return false; } },
  remove(key) { try { localStorage.removeItem(PREFIX+key); } catch {} }
};
