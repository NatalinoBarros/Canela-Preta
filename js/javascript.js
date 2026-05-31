const menuToggle = document.getElementById('menuToggle');
    const menu = document.getElementById('menu');

    menuToggle.addEventListener('click', () => {
      menu.classList.toggle('active');
      menuToggle.textContent = menu.classList.contains('active') ? '×' : '☰';
    });

    document.querySelectorAll('.menu a').forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.remove('active');
        menuToggle.textContent = '☰';
      });
    });

    const numeroWhatsApp = '5511941706685';
    const form = document.getElementById('contactForm');

    form.addEventListener('submit', event => {
      event.preventDefault();

      const nome = document.getElementById('nome').value.trim();
      const telefone = document.getElementById('telefone').value.trim();
      const mensagem = document.getElementById('mensagem').value.trim();

      const texto = `Olá, meu nome é ${nome}. Meu telefone é ${telefone}. ${mensagem}`;
      const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(texto)}`;

      window.open(url, '_blank');
      form.reset();
    });

    const galleryImages = document.querySelectorAll('.gallery-grid img');
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const closeModal = document.getElementById('closeModal');

    galleryImages.forEach(image => {
      image.addEventListener('click', () => {
        modalImage.src = image.src;
        modal.classList.add('active');
      });
    });

    closeModal.addEventListener('click', () => {
      modal.classList.remove('active');
      modalImage.src = '';
    });

    modal.addEventListener('click', event => {
      if (event.target === modal) {
        modal.classList.remove('active');
        modalImage.src = '';
      }
    });

    const revealElements = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, {
      threshold: 0.12
    });

    revealElements.forEach(element => observer.observe(element));