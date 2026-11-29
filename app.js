(() => {
  const MENU = [
    ['Starters', 'Burrata & roasted tomatoes', 'Creamy burrata, slow roasted tomatoes, basil oil', 185, 'V'],
    ['Starters', 'Charred halloumi', 'Honey, thyme, lemon', 150, 'V'],
    ['Starters', 'Lentil soup', 'Cumin, lemon, warm bread', 95, 'V'],
    ['Pasta', 'Tagliatelle al ragu', 'Fresh pasta, 6-hour beef ragu, parmesan', 230, ''],
    ['Pasta', 'Lemon & ricotta ravioli', 'Brown butter, sage, pistachio', 215, 'V'],
    ['Pasta', 'Spicy arrabbiata', 'Penne, chili, garlic, tomato', 160, 'V'],
    ['Wood oven', 'Margherita', 'Tomato, mozzarella, basil', 170, 'V'],
    ['Wood oven', 'Smoked chicken pizza', 'Mozzarella, peppers, red onion', 210, ''],
    ['Wood oven', 'Whole sea bream', 'Lemon, herbs, roasted potatoes', 340, 'GF'],
    ['Desserts', 'Olive oil cake', 'Orange zest, whipped cream', 110, 'V'],
    ['Desserts', 'Chocolate ember cake', 'Warm center, vanilla ice cream', 125, 'V'],
    ['Desserts', 'Pistachio panna cotta', 'Berry compote', 105, 'V,GF']
  ];
  const cats = ['All', ...new Set(MENU.map((m) => m[0]))]; let cur = 'All';
  const $ = (id) => document.getElementById(id);
  function render() {
    $('tabs').innerHTML = ''; cats.forEach((c) => { const b = document.createElement('button'); b.textContent = c; if (c === cur) b.className = 'on'; b.onclick = () => { cur = c; render(); }; $('tabs').append(b); });
    $('items').innerHTML = MENU.filter((m) => cur === 'All' || m[0] === cur).map((m) => `<div class="item"><div><h3>${m[1]}${m[4].split(',').filter(Boolean).map((t) => `<span class="tag">${t}</span>`).join('')}</h3><p>${m[2]}</p></div><b>${m[3]} EGP</b></div>`).join('');
  }
  render();
  const times = []; for (let h = 13; h <= 22; h++) { times.push(h + ':00'); if (h < 22) times.push(h + ':30'); }
  $('time').innerHTML = times.map((t) => `<option>${t}</option>`).join('');
  const d = new Date(); d.setDate(d.getDate() + 1); $('date').min = new Date().toISOString().slice(0, 10); $('date').value = d.toISOString().slice(0, 10);
  $('rf').onsubmit = (e) => {
    e.preventDefault(); $('ok').hidden = true; const err = (t) => { $('err').textContent = t; };
    const g = +$('guests').value, n = $('name').value.trim(), p = $('phone').value.replace(/\s/g, '');
    if (!$('date').value || $('date').value < $('date').min) return err('Pick a date from today on.');
    if (!(g >= 1 && g <= 12)) return err('Guests must be between 1 and 12.');
    if (n.length < 2) return err('Please enter your name.');
    if (!/^01[0125]\d{8}$/.test(p)) return err('Enter an Egyptian mobile number (11 digits).');
    err(''); $('ok').hidden = false; $('ok').textContent = `Table for ${g} on ${$('date').value} at ${$('time').value} is booked for ${n}. (Demo: nothing was sent.)`;
  };
})();
