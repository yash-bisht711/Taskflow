const cache=new Map();
export const getCached=k=>{const v=cache.get(k);if(!v||v.until<Date.now()){cache.delete(k);return null;}return v.value;};
export const setCached=(k,value,ttl=15000)=>{
 for(const [key,entry] of cache)if(entry.until<Date.now())cache.delete(key);
 cache.delete(k);
 while(cache.size>=100)cache.delete(cache.keys().next().value);
 cache.set(k,{value,until:Date.now()+ttl});
};
export const clearCache=()=>cache.clear();
