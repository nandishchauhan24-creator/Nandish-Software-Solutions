document.getElementById('year').textContent = new Date().getFullYear();
function sendEnquiry(event){
  event.preventDefault();
  const name=document.getElementById('name').value.trim();
  const phone=document.getElementById('phone').value.trim();
  const need=document.getElementById('need').value;
  const message=document.getElementById('message').value.trim();
  const text=`Hello Nandish Softwares Solutions,%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0ARequirement: ${encodeURIComponent(need)}%0ADetails: ${encodeURIComponent(message)}`;
  window.open(`https://wa.me/919896469453?text=${text}`,'_blank','noopener');
}