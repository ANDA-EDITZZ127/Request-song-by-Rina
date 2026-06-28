emailjs.init("mhNeDAUHh_CPF75rt");

const canvas=document.getElementById('sky');
const ctx=canvas.getContext('2d');

function resize(){canvas.width=innerWidth;canvas.height=innerHeight;}
resize();addEventListener('resize',resize);

const stars=[...Array(220)].map(()=>({x:Math.random()*canvas.width,y:Math.random()*canvas.height,r:Math.random()*2}));
const meteors=[];

setInterval(()=>meteors.push({x:Math.random()*canvas.width,y:0,dx:-10,dy:10,life:70}),3500);

(function draw(){
ctx.fillStyle='#020617';
ctx.fillRect(0,0,canvas.width,canvas.height);

ctx.fillStyle='white';
stars.forEach(s=>{ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fill();});

meteors.forEach((m,i)=>{
ctx.strokeStyle='white';
ctx.lineWidth=2;
ctx.beginPath();
ctx.moveTo(m.x,m.y);
ctx.lineTo(m.x-90,m.y-90);
ctx.stroke();
m.x+=m.dx;m.y+=m.dy;
if(--m.life<0) meteors.splice(i,1);
});

requestAnimationFrame(draw);
})();

document.getElementById('requestForm').addEventListener('submit',function(e){
e.preventDefault();

const params={
from_name:document.getElementById('from_name').value,
from_email:document.getElementById('from_email').value,
song_name:document.getElementById('song_name').value,
message:document.getElementById('message').value,
to_email:'sakayoririna@gmail.com'
};

emailjs.send('service_0s19fjk','template_7a6i0wx',params)
.then(()=>{
alert('✅ Terima kasih!\nRequest Anda berhasil dikirim.\nSaya akan membacanya sesegera mungkin.');
document.getElementById('requestForm').reset();
})
.catch(err=>{
alert('❌ Gagal mengirim request.');
console.log(err);
});
});
