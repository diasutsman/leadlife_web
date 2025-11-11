const ready = () => {
  document.querySelectorAll('[data-toggle-group]').forEach(group => {
    group.addEventListener('click', event => {
      const btn = event.target.closest('[data-toggle]');
      if (!btn) return;
      const value = btn.dataset.toggle;
      group.querySelectorAll('[data-toggle]').forEach(el => el.classList.remove('active'));
      btn.classList.add('active');
      const targetId = btn.dataset.target;
      if (targetId) {
        document.querySelectorAll(`[data-panel="${group.dataset.toggleGroup}"]`).forEach(panel => {
          panel.hidden = panel.id !== targetId;
        });
      }
    });
  });

  document.querySelectorAll('[data-list-filter]').forEach(input => {
    const targetSelector = input.dataset.listFilter;
    const container = document.querySelector(targetSelector);
    if (!container) return;
    const items = Array.from(container.children);
    input.addEventListener('input', () => {
      const query = input.value.trim().toLowerCase();
      items.forEach(item => {
        item.hidden = !item.textContent.toLowerCase().includes(query);
      });
    });
  });
};

document.addEventListener('DOMContentLoaded', ready);
