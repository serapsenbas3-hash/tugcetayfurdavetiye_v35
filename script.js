document.addEventListener('DOMContentLoaded', function(){
  const countEl = document.getElementById('countdown');
  if(countEl){
    const target = new Date('2025-10-04T19:00:00');
    function update(){
      const now = new Date();
      let diff = Math.max(0, target - now);
      const days = Math.floor(diff / (1000*60*60*24));
      diff -= days*(1000*60*60*24);
      const hours = Math.floor(diff/(1000*60*60));
      diff -= hours*(1000*60*60);
      const mins = Math.floor(diff/(1000*60));
      diff -= mins*(1000*60);
      const secs = Math.floor(diff/1000);
      countEl.textContent = `${days}g ${hours}s ${mins}dk ${secs}sn`;
    }
    update();
    setInterval(update,1000);
  }
  const form = document.getElementById('katilimForm');
  const thank = document.getElementById('tesekkurMesaji');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const submitBtn = form.querySelector('button[type=\"submit\"]');
      if(submitBtn) submitBtn.disabled = true;
      fetch(form.action, { method: "POST", body: new FormData(form), headers: { 'Accept': 'application/json' } })
        .then(response => {
          if (response.ok) {
            form.style.display = 'none';
            if(thank){ thank.style.display = 'block'; }
          } else {
            alert("Bir hata oluştu, lütfen tekrar deneyin.");
          }
        })
        .catch(err => { alert("Gönderilemedi, lütfen tekrar deneyin."); console.error(err); })
        .finally(()=>{ if(submitBtn) submitBtn.disabled = false; });
    });
  }
});