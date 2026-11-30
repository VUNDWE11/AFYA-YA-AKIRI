
<script>
  // 1. Mwaka wa sasa kwenye footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // 2. Menyu ya simu (Mobile Menu Toggle)
  const menuToggle = document.getElementById('menuToggle');
  const navigation = document.getElementById('navigation');

  if (menuToggle && navigation) {
    menuToggle.addEventListener('click', () => {
      navigation.classList.toggle('open');
    });

    // Funga menyu mteja akibonyeza link
    navigation.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navigation.classList.remove('open');
      });
    });
  }

  // 3. Scroll Reveal Animation (Vitu vinatokea taratibu mteja akishuka chini)
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach(el => revealObserver.observe(el));
</script>