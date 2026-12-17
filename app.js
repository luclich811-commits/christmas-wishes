// Christmas Wishes — editable greetings for nine recipients.
const wishes = [
  { name: 'Lịch', text: 'Chúc Lịch một mùa Giáng Sinh thật ấm áp và ngập tràn niềm vui. Mong mọi dự định của bạn đều thuận lợi, mỗi ngày đều có điều đáng mong chờ và luôn gặp được những người chân thành bên cạnh. Giữ mãi nụ cười nhé!' },
  { name: 'Diệp', text: 'Chúc Diệp Noel an lành, nhận thật nhiều yêu thương và những điều dễ thương bất ngờ. Mong năm mới mang đến cho bạn nhiều cơ hội tốt, đủ mạnh mẽ để theo đuổi điều mình thích và đủ bình yên để tận hưởng từng khoảnh khắc.' },
  { name: 'Linh', text: 'Merry Christmas, Linh! Chúc bạn luôn vui vẻ, tự tin và tỏa sáng theo cách riêng. Mong những ngày cuối năm thật dịu dàng, mọi áp lực dần nhẹ đi và phía trước sẽ có thật nhiều trải nghiệm đẹp đang chờ bạn.' },
  { name: 'Huyền Trang', text: 'Chúc Huyền Trang một mùa lễ hội lung linh như ánh đèn trên cây thông. Mong bạn luôn khỏe mạnh, học tập và làm điều mình yêu thích thật tốt, gặp nhiều may mắn và có thật nhiều kỷ niệm đáng nhớ bên mọi người.' },
  { name: 'Bế Trang', text: 'Chúc Bế Trang đón Giáng Sinh vui vẻ, ấm áp và nhận được thật nhiều tiếng cười. Mong những điều bạn đang ấp ủ sẽ dần thành hiện thực, mỗi ngày đều có một niềm vui nhỏ và luôn có người sẵn sàng sẻ chia.' },
  { name: 'Duy', text: 'Chúc Duy Noel thật chill, thật vui và tràn đầy năng lượng. Mong bạn luôn vững vàng trước thử thách, làm gì cũng gặp thuận lợi, có thêm nhiều thành công mới và không thiếu những buổi tụ họp vui hết mình cùng bạn bè.' },
  { name: 'Nhi', text: 'Chúc Nhi một mùa Giáng Sinh ngọt ngào và bình an. Mong bạn luôn được yêu thương, có thật nhiều lý do để mỉm cười, gặp những điều tử tế và biến những ước mơ đẹp thành từng bước tiến gần hơn.' },
  { name: 'Đệ', text: 'Chúc Đệ Giáng Sinh vui vẻ, năm mới nhiều sức khỏe và may mắn. Mong bạn luôn giữ được sự lạc quan, học hỏi được nhiều điều hay, làm được những việc mình tự hào và có một năm mới thật đáng nhớ.' },
  { name: 'Ngọc', text: 'Chúc Ngọc một mùa Noel rực rỡ, bình yên và đầy ắp yêu thương. Mong mọi điều tốt đẹp sẽ tìm đến, những nỗ lực đều được đền đáp và năm mới mở ra thật nhiều cánh cửa mới. Luôn hạnh phúc nhé!' }
];

const $ = (id) => document.getElementById(id);
let current = 0;
let flipping = false;
const overlay = $('letterOverlay');
const dots = $('pageDots');

function renderPage(index) {
  current = Math.max(0, Math.min(wishes.length - 1, index));
  const item = wishes[current];
  $('recipient').textContent = item.name;
  $('wishText').textContent = item.text;
  $('pageCount').textContent = `${String(current + 1).padStart(2,'0')} / 09`;
  $('printedPage').textContent = String(current + 1).padStart(2,'0');
  $('prevPage').disabled = current === 0;
  $('nextPage').disabled = current === wishes.length - 1;
  $('nextPage').innerHTML = current === wishes.length - 1 ? '<span>Đã hết thư</span> ✦' : '<span>Trang tiếp</span> ›';
  [...dots.children].forEach((dot, i) => dot.classList.toggle('active', i === current));
}
function turnTo(index) {
  if (flipping || index === current || index < 0 || index >= wishes.length) return;
  flipping = true;
  const flip = $('flipPage');
  $('flipName').textContent = wishes[index].name;
  flip.classList.remove('turning');
  void flip.offsetWidth;
  flip.classList.add('turning');
  setTimeout(() => {
    renderPage(index);
    flip.classList.remove('turning');
    flipping = false;
  }, 820);
}
wishes.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.type = 'button'; dot.setAttribute('aria-label', `Mở trang ${i + 1}`);
  dot.addEventListener('click', () => turnTo(i)); dots.appendChild(dot);
});
renderPage(0);
$('openLetter').addEventListener('click', () => { overlay.classList.add('show'); overlay.setAttribute('aria-hidden','false'); });
function closeLetter(){ overlay.classList.remove('show'); overlay.setAttribute('aria-hidden','true'); }
$('closeLetter').addEventListener('click', closeLetter);
overlay.addEventListener('click', e => { if (e.target === overlay) closeLetter(); });
$('prevPage').addEventListener('click', () => turnTo(current - 1));
$('nextPage').addEventListener('click', () => turnTo(current + 1));
document.addEventListener('keydown', e => { if (!overlay.classList.contains('show')) return; if(e.key==='Escape') closeLetter(); if(e.key==='ArrowRight') turnTo(current+1); if(e.key==='ArrowLeft') turnTo(current-1); });

// QR is generated from the real public URL when hosted. It is not a fake/local QR.
$('shareButton').addEventListener('click', () => {
  $('qrPanel').classList.add('show');
  const holder = $('qrcode'); holder.innerHTML = '';
  const isLocal = ['localhost','127.0.0.1',''].includes(location.hostname);
  if (isLocal) {
    $('qrStatus').textContent = 'Trang chưa được đưa lên Internet. Sau khi có link công khai, mã QR sẽ tự tạo tại đây.';
    holder.innerHTML = '<div class="qr-placeholder">✦<br>QR SẼ HIỆN Ở ĐÂY<br>SAU KHI XUẤT BẢN</div>';
    holder.firstChild.style.cssText = 'width:190px;height:190px;display:grid;place-content:center;text-align:center;border:2px dashed #c8a66f;color:#956d48;font-size:11px;line-height:2';
  } else {
    new QRCode(holder, { text: location.href, width: 190, height: 190, colorDark: '#65332f', colorLight: '#ffffff', correctLevel: QRCode.CorrectLevel.H });
    $('qrStatus').textContent = 'Mã QR đang trỏ đến trang web công khai này.';
  }
});
$('closeQr').addEventListener('click', () => $('qrPanel').classList.remove('show'));
$('qrPanel').addEventListener('click', e => { if(e.target === $('qrPanel')) $('qrPanel').classList.remove('show'); });
$('copyLink').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(location.href); $('qrStatus').textContent = 'Đã sao chép đường dẫn!'; }
  catch { $('qrStatus').textContent = location.href; }
});

// Three.js snow, softly glowing winter particles, and subtle floating stars.
(() => {
  const canvas = $('world');
  if (!window.THREE) return;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, innerWidth/innerHeight, .1, 100);
  camera.position.z = 24;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(innerWidth, innerHeight);
  const count = 650;
  const positions = new Float32Array(count*3);
  const speeds = new Float32Array(count);
  for(let i=0;i<count;i++){
    positions[i*3]=(Math.random()-.5)*38;
    positions[i*3+1]=(Math.random()-.5)*32;
    positions[i*3+2]=(Math.random()-.5)*18;
    speeds[i]=.012+Math.random()*.035;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions,3));
  const mat = new THREE.PointsMaterial({color:0xfff0d5,size:.105,transparent:true,opacity:.78,depthWrite:false});
  const snow = new THREE.Points(geo,mat); scene.add(snow);
  const glowGeo = new THREE.BufferGeometry();
  const glowPos = new Float32Array(90*3);
  for(let i=0;i<90;i++){glowPos[i*3]=(Math.random()-.5)*34;glowPos[i*3+1]=(Math.random()-.5)*28;glowPos[i*3+2]=-2-Math.random()*8;}
  glowGeo.setAttribute('position',new THREE.BufferAttribute(glowPos,3));
  const glows = new THREE.Points(glowGeo,new THREE.PointsMaterial({color:0xffce76,size:.19,transparent:true,opacity:.6}));scene.add(glows);
  let frame=0;
  function animate(){
    requestAnimationFrame(animate); frame++;
    const p=geo.attributes.position.array;
    for(let i=0;i<count;i++){
      p[i*3+1]-=speeds[i]; p[i*3]+=.004*Math.sin(frame*.012+i);
      if(p[i*3+1]<-17){p[i*3+1]=17;p[i*3]=(Math.random()-.5)*38;}
    }
    geo.attributes.position.needsUpdate=true;
    snow.rotation.y=Math.sin(frame*.0015)*.025;
    renderer.render(scene,camera);
  }
  animate();
  addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
})();
