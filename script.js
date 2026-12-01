<script>
const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/1IBxxCD_BxBnyXsqi5e3UyOvICU6bD3vLOSTT2VgqzfE-L1BOeI9nRqzV/exec";

function tumaKwenyeSheet(data) {
  return fetch(GOOGLE_SHEET_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
}

// Fomu ya Kuomba Msaada
const supportForm = document.querySelector('form');
if (supportForm) {
  supportForm.addEventListener('submit', function(e) {
    const nameInput = document.querySelector('input[name="name"], #name');
    if (nameInput) {
      const data = {
        type: 'support',
        name: document.querySelector('input[name="name"], #name')?.value || '',
        phone: document.querySelector('input[name="phone"], #phone')?.value || '',
        region: document.querySelector('select[name="region"], #region')?.value || '',
        service: document.querySelector('select[name="service"], #service')?.value || '',
        contactMethod: document.querySelector('select[name="contactMethod"], #contactMethod')?.value || '',
        message: document.querySelector('textarea[name="message"], #message')?.value || ''
      };
      tumaKwenyeSheet(data);
    }
  });
}

// Kupakia Updates kutoka Sheet
fetch(GOOGLE_SHEET_URL)
  .then(r => r.json())
  .then(updates => {
    const container = document.getElementById('updatesList');
    if (container && updates && updates.length > 0) {
      container.innerHTML = updates.map(u => `
        <div class="update-card">
          <span>${u.day} ${u.month}</span>
          <h3>${u.title}</h3>
          <p>${u.text}</p>
        </div>
      `).join('');
    }
  })
  .catch(() => {});
</script>
