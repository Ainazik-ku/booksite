// ...existing code...
const booksData = [
  {id:1,title:"451° по Фаренгейту",author:"Рэй Брэдбери",genre:"Фантастика",img:"https://covers.openlibrary.org/b/id/10523360-L.jpg"},
  {id:2,title:"Мастер и Маргарита",author:"Михаил Булгаков",genre:"Классика",img:"https://covers.openlibrary.org/b/id/11153271-L.jpg"},
  {id:3,title:"Шерлок Холмс",author:"Артур Конан Дойл",genre:"Детектив",img:"https://covers.openlibrary.org/b/id/10237358-L.jpg"},
  {id:4,title:"1984",author:"Джордж Оруэлл",genre:"Фантастика",img:"https://covers.openlibrary.org/b/id/7222246-L.jpg"},
  {id:5,title:"Преступление и наказание",author:"Фёдор Достоевский",genre:"Классика",img:"https://covers.openlibrary.org/b/id/10809140-L.jpg"}
];

const booksEl = document.getElementById('books');
const searchEl = document.getElementById('search');
const genreEl = document.getElementById('genreFilter');

let favorites = JSON.parse(localStorage.getItem('bs-fav')||'[]');
let ratings = JSON.parse(localStorage.getItem('bs-ratings')||'{}');

function render(list){
  booksEl.innerHTML = '';
  if(!list.length){ booksEl.innerHTML = '<p class="card">Книги не найдены</p>'; return; }
  list.forEach(b=>{
    const div = document.createElement('div'); div.className='book';
    div.innerHTML = `
      <button class="fav ${favorites.includes(b.id)?'active':''}" data-id="${b.id}">❤</button>
      <img src="${b.img}" alt="${b.title}">
      <h3>${b.title}</h3>
      <div class="muted">${b.author} · ${b.genre}</div>
      <div class="stars" data-id="${b.id}">
        ${[1,2,3,4,5].map(n=>`<span data-star="${n}" class="${(ratings[b.id]||0)>=n?'active':''}">★</span>`).join('')}
      </div>
    `;
    booksEl.appendChild(div);
  });
  attachListeners();
}

function attachListeners(){
  document.querySelectorAll('.fav').forEach(btn=>{
    btn.onclick = () => {
      const id = Number(btn.dataset.id);
      if(favorites.includes(id)) favorites = favorites.filter(x=>x!==id);
      else favorites.push(id);
      localStorage.setItem('bs-fav', JSON.stringify(favorites));
      btn.classList.toggle('active');
    };
  });
  document.querySelectorAll('.stars span').forEach(s=>{
    s.onclick = () => {
      const parent = s.parentElement;
      const id = Number(parent.dataset.id);
      const value = Number(s.dataset.star);
      ratings[id] = value;
      localStorage.setItem('bs-ratings', JSON.stringify(ratings));
      // обновить отображение
      parent.querySelectorAll('span').forEach(sp=> sp.classList.toggle('active', Number(sp.dataset.star) <= value));
    };
  });
}

searchEl && searchEl.addEventListener('input', ()=> applyFilters());
genreEl && genreEl.addEventListener('change', ()=> applyFilters());

function applyFilters(){
  const q = (searchEl.value||'').toLowerCase().trim();
  const g = (genreEl.value||'').trim();
  const filtered = booksData.filter(b=>{
    return (b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q))
      && (g? b.genre === g : true);
  });
  render(filtered);
}

// contact form handling (on contact.html)
const contactForm = document.getElementById('contactForm');
if(contactForm){
  const feedback = document.getElementById('c-feedback');
  contactForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = document.getElementById('c-name').value.trim();
    const email = document.getElementById('c-email').value.trim();
    const message = document.getElementById('c-message').value.trim();
    if(!name||!email||!message){ feedback.textContent = 'Заполните все поля.'; return; }
    const entries = JSON.parse(localStorage.getItem('bs-messages')||'[]');
    entries.push({name,email,message,date:new Date().toISOString()});
    localStorage.setItem('bs-messages', JSON.stringify(entries));
    contactForm.reset();
    feedback.textContent = 'Спасибо! Сообщение сохранено (демо).';
    setTimeout(()=> feedback.textContent='',4000);
  });
}

// initial render on index
if(booksEl) render(booksData);