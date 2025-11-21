const apiRoot = '/api';

async function fetchAll(resource) {
  const res = await fetch(`${apiRoot}/${resource}`);
  return res.ok ? res.json() : [];
}

async function renderStats() {
  const [users, courses, rooms, schedules] = await Promise.all([
    fetchAll('users'), fetchAll('courses'), fetchAll('rooms'), fetchAll('schedules')
  ]);

  const stats = [
    {title: 'Total Users', count: users.length, color: 'success'},
    {title: 'Total Courses', count: courses.length, color: 'primary'},
    {title: 'Total Rooms', count: rooms.length, color: 'warning'},
    {title: 'Total Schedules', count: schedules.length, color: 'purple'}
  ];

  const row = document.getElementById('statsRow');
  row.innerHTML = '';
  stats.forEach(s => {
    const col = document.createElement('div');
    col.className = 'col-md-3 mb-3';
    col.innerHTML = `
      <div class="card p-3 h-100">
        <div class="d-flex align-items-center">
          <div class="me-3 stat-card-icon bg-${s.color === 'purple' ? 'secondary' : s.color} text-white">${s.title[0]}</div>
          <div>
            <h4 class="mb-0">${s.count}</h4>
            <small class="text-muted">${s.title}</small>
          </div>
        </div>
      </div>
    `;
    row.appendChild(col);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderStats();

  document.getElementById('formAddUser').addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const body = { name: fd.get('name'), role: fd.get('role') };
    await fetch('/api/users', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(body) });
    e.target.reset();
    const modal = bootstrap.Modal.getInstance(document.getElementById('modalAddUser'));
    modal.hide();
    await renderStats();
  });

  document.getElementById('formAddCourse').addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const body = { title: fd.get('title'), code: fd.get('code') };
    await fetch('/api/courses', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(body) });
    e.target.reset();
    const modal = bootstrap.Modal.getInstance(document.getElementById('modalAddCourse'));
    modal.hide();
    await renderStats();
  });
});
