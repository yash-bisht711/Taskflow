const cache=new Map();
export const getCached=k=>{const v=cache.get(k);if(!v||v.until<Date.now()){cache.delete(k);return null;}return v.value;};
export const setCached=(k,value,ttl=15000)=>cache.set(k,{value,until:Date.now()+ttl});
export const clearCache=()=>cache.clear();
