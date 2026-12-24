'use strict';
if ('serviceWorker' in navigator && window.isSecureContext) {
  navigator.serviceWorker.register('./worker.js', {scope:'./',updateViaCache:'none'}).catch(()=>{});
}
