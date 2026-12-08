(() => {
  function script(src,onload){const element=document.createElement('script');element.src=src;element.onload=onload;element.onerror=()=>{document.querySelector('#status').textContent='Não foi possível carregar os arquivos. Mantenha toda a pasta dist junto do index.html.'};document.body.append(element)}
  const start=()=>script('app-classic.js?v=local-1');
  if(location.protocol==='file:')script('assets-local.js',start);
  else start();
})();
