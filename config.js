const profiles = new Set(['mso', 'neris-mi', 'nasfm-mi-v4']);
const storageKey = 'arcgis-ai-explorer.oauth-profile';
let active = 'mso';
export function rememberProfile(){
  sessionStorage.setItem(storageKey, active);
}
export async function loadConfig(){
  const url = new URL(location.href);
  const explicit = url.searchParams.get('app');
  // Restore the selected profile after an OAuth redirect to the registered root.
  const callback = url.searchParams.has('code') || url.searchParams.has('state') || url.searchParams.has('error') || /(?:access_token|error)=/.test(url.hash);
  const pending = sessionStorage.getItem(storageKey);
  active = explicit || (callback ? pending : null) || 'mso';
  if(!profiles.has(active)) throw new Error('Unknown viewer profile: '+active);
  if(callback && !explicit && active !== 'mso'){
    url.searchParams.set('app',active);
    history.replaceState(history.state,'',url);
  }
  sessionStorage.removeItem(storageKey);
  const response = await fetch(new URL(`./configs/${active}.json`,import.meta.url),{cache:'no-store'});
  if(!response.ok) throw new Error('Cannot load viewer configuration: '+active);
  const config = await response.json();
  if(!/^[a-f0-9]{32}$/i.test(config.webMapId || '')) throw new Error('Set a valid Web Map item ID in configs/'+active+'.json');
  return config;
}
