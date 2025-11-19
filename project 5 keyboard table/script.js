const heading= document.querySelector('h1')
window.addEventListener('keydown',(e)=>{
    // keydown matlab sab key ke work karega
    // keypress matlab sirf normal keys except ctrl,tab,function 
    heading.innerHTML=` <table>
  <thead>
    <th>key</th>
    <th>code</th>
  </thead>
  <tr>
    <td>${e.key === ' ' ? 'space' : e.key}</td>
    <td>${e.code}</td>
  </tr>
</table>`
})