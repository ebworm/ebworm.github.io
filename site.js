'use strict';
const zh=document.documentElement.lang.startsWith('zh');
for(const button of document.querySelectorAll('button[aria-controls]')){
  const block=document.getElementById(button.getAttribute('aria-controls'));
  button.onclick=()=>{
    block.hidden=!block.hidden;
    button.setAttribute('aria-expanded',String(!block.hidden));
  };
}
for(const button of document.querySelectorAll('button.copy')){
  const code=button.previousElementSibling, message=button.nextElementSibling;
  button.onclick=async()=>{
    try{
      await navigator.clipboard.writeText(code.textContent);
      message.textContent=zh?'已复制':'Copied';
    }catch{
      const range=document.createRange(), selection=window.getSelection();
      range.selectNodeContents(code);
      selection.removeAllRanges();selection.addRange(range);
      message.textContent=zh?'已选中，请手动复制。':'Text selected. Use Copy to save it.';
    }
  };
}
const language=document.getElementById('language');
if(location.hash&&document.getElementById(location.hash.slice(1))) language.hash=location.hash;
