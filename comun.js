const API='https://script.google.com/macros/s/AKfycbzeu6_FVIAc3xUYHp2yITOXEZJoOdzENyxE6mZ4YslYjarq6nyQashQzZRa4HV95mTaNw/exec';
async function api(d){const r=await fetch(API,{method:'POST',body:JSON.stringify(d)}),j=await r.json();if(!j.ok)throw Error(j.error);return j.data;}
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const soles=n=>'S/ '+Number(n).toFixed(2);
