(() => {
  const header = document.querySelector('.parkway-header');
  if (!header) return;
  const update = () => header.classList.toggle('is-condensed', window.scrollY > 90);
  update();
  window.addEventListener('scroll', update, { passive: true });
  const destinations = [
    ['trang chủ', 'index.html'], ['giới thiệu', 'about.html'], ['bác sĩ', 'doctors.html'],
    ['ưu đãi', 'promotions.html'], ['tin tức', 'tin-tuc.html'], ['kiến thức', 'kien-thuc-nha-khoa.html'],
    ['trải nghiệm', 'trai-nghiem-khach-hang.html'], ['tổng quát', 'nha-khoa-tong-quat.html'],
    ['bệnh lý', 'dieu-tri-benh-ly.html'], ['niềng răng', 'chinh-nha-nieng-rang.html'],
    ['invisalign', 'invisalign.html'], ['implant', 'implant.html'], ['răng sứ', 'rang-su-tham-my.html']
  ];
  header.querySelector('.header-search')?.addEventListener('submit', event => {
    event.preventDefault();
    const term = new FormData(event.currentTarget).get('q')?.toString().trim().toLocaleLowerCase('vi') || '';
    if (!term) return;
    const match = destinations.find(([label]) => label.includes(term) || term.includes(label));
    if (match) window.location.href = match[1];
    else {
      const toast = document.getElementById('toast');
      if (toast) { toast.textContent = 'Chưa tìm thấy nội dung phù hợp trong bản demo.'; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 3200); }
    }
  });
})();
