const u=t=>'https://wa.me/522214342448?text='+encodeURIComponent(t);
document.querySelectorAll('.wa').forEach(a=>{a.href=u('Hola, quiero ver el menú de Ensaladas Gourmet.');a.target='_blank';a.rel='noopener'});
f.onsubmit=e=>{e.preventDefault();window.open(u(`Hola, soy ${n.value}. Pedido: ${p.value}. Zona: ${z.value}. ${d.value}`),'_blank','noopener')};
const x=new Date(new Date().toLocaleString('en-US',{timeZone:'America/Mexico_City'})),m=x.getHours()*60+x.getMinutes(),day=x.getDay();
st.textContent=day&&m>=540&&m<(day==6?990:1140)?'Abierto ahora según nuestro horario':'Cerrado por ahora. Puedes dejarnos tu mensaje.';
