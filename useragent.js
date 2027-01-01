// MOVED: jscroot/lib is now CrootJS (https://croot.js.org) and is no longer maintained.
// New version: https://cdn.jsdelivr.net/gh/crootjs/lib@<version>/min/useragent.js
// Import changes: https://croot.js.org/docs/en/migrasi
export function isMobile(){
    let mobile;
    if(/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)){
    mobile = true;
    }else{
    mobile = false;
    }
    return mobile;
}