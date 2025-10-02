// Highlight active sidebar menu item
const items = document.querySelectorAll('.sidebar ul li');
items.forEach(item => {
  item.addEventListener('click', () => {
    items.forEach(el => el.classList.remove('active'));
    item.classList.add('active');
  });
});
