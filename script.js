document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.navbar__link, .navbar__cta');
  const sections = document.querySelectorAll('main section[id]');

  const updateNavbarState = () => {
    if (window.scrollY > 24) {
      navbar.classList.add('is-scrolled');
    } else {
      navbar.classList.remove('is-scrolled');
    }

    const scrollPosition = window.scrollY + 140;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      const link = document.querySelector(`.navbar__link[href="#${id}"]`);
      if (link) {
        if (scrollPosition >= top && scrollPosition < top + height) {
          link.classList.add('is-active');
        } else {
          link.classList.remove('is-active');
        }
      }
    });
  };

  window.addEventListener('scroll', updateNavbarState, { passive: true });
  updateNavbarState();

  const closeMobileMenu = () => {
    navMenu.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Abrir menu');
    const icon = navToggle.querySelector('i');
    icon.classList.remove('bx-x');
    icon.classList.add('bx-menu');
  };

  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    const icon = navToggle.querySelector('i');
    icon.classList.toggle('bx-menu', !isOpen);
    icon.classList.toggle('bx-x', isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('is-open')) {
        closeMobileMenu();
      }
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
      closeMobileMenu();
    }
  });

  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  const tabButtons = document.querySelectorAll('.tabs__btn');
  const tabPanels = document.querySelectorAll('.tabs__panel');

  tabButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const targetId = button.getAttribute('aria-controls');

      tabButtons.forEach((btn) => {
        const isCurrent = btn === button;
        btn.classList.toggle('is-active', isCurrent);
        btn.setAttribute('aria-selected', String(isCurrent));
      });

      tabPanels.forEach((panel) => {
        const isTarget = panel.id === targetId;
        panel.classList.toggle('is-active', isTarget);
        panel.hidden = !isTarget;
      });
    });
  });

  const copyDiscordBtn = document.getElementById('copyDiscordBtn');
  const discordUsername = document.getElementById('discordUsername');

  if (copyDiscordBtn && discordUsername) {
    copyDiscordBtn.addEventListener('click', async () => {
      const handle = discordUsername.textContent.trim();
      const labelSpan = copyDiscordBtn.querySelector('span');
      const icon = copyDiscordBtn.querySelector('i');

      try {
        await navigator.clipboard.writeText(handle);
      } catch {
        const tempInput = document.createElement('input');
        tempInput.value = handle;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }

      labelSpan.textContent = 'Copiado!';
      icon.classList.remove('bx-copy');
      icon.classList.add('bx-check');

      setTimeout(() => {
        labelSpan.textContent = 'Copiar';
        icon.classList.remove('bx-check');
        icon.classList.add('bx-copy');
      }, 2200);
    });
  }

  const contactForm = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const formFeedback = document.getElementById('formFeedback');
  const eloSelect = document.getElementById('elo');
  const eloPreview = document.getElementById('eloPreview');
  const eloPreviewImg = document.getElementById('eloPreviewImg');

  const ELO_EMBLEMS = {
    Ferro: 'assets/images/elos/emblem-iron.png',
    Bronze: 'assets/images/elos/emblem-bronze.png',
    Prata: 'assets/images/elos/emblem-silver.png',
    Ouro: 'assets/images/elos/emblem-gold.png',
    Platina: 'assets/images/elos/emblem-platinum.png',
    Esmeralda: 'assets/images/elos/emblem-emerald.png',
    Diamante: 'assets/images/elos/emblem-diamond.png',
    'Mestre+': 'assets/images/elos/emblem-master.png'
  };

  if (eloSelect && eloPreview && eloPreviewImg) {
    eloSelect.addEventListener('change', () => {
      const src = ELO_EMBLEMS[eloSelect.value];
      if (src) {
        eloPreviewImg.src = src;
        eloPreviewImg.alt = `Emblema ${eloSelect.value}`;
        eloPreview.hidden = false;
      } else {
        eloPreview.hidden = true;
      }
    });
  }

  // CONFIGURAÇÃO: Endpoint de envio de e-mail via FormSubmit (destino: contatocoach.nobre@gmail.com).
  // No primeiro envio, confirme o e-mail de ativação enviado pelo FormSubmit na caixa de entrada.
  // Caso queira trocar de provedor (ex.: Web3Forms ou EmailJS), substitua a URL abaixo e adicione sua chave de API/access_key no payload.
  const FORM_ENDPOINT = 'https://formsubmit.co/ajax/contatocoach.nobre@gmail.com';

  const showFeedback = (type, message) => {
    formFeedback.hidden = false;
    formFeedback.className = `form-feedback form-feedback--${type}`;
    const iconClass = type === 'success' ? 'bx-check-circle' : 'bx-error-circle';
    formFeedback.innerHTML = `<i class="bx ${iconClass}" aria-hidden="true"></i><span>${message}</span>`;
  };

  if (contactForm) {
    const requiredFields = contactForm.querySelectorAll('[required]');

    requiredFields.forEach((field) => {
      field.addEventListener('input', () => {
        field.classList.remove('is-invalid');
      });
      field.addEventListener('change', () => {
        field.classList.remove('is-invalid');
      });
    });

    contactForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      formFeedback.hidden = true;

      let isValid = true;
      requiredFields.forEach((field) => {
        const value = field.value.trim();
        const isEmailInvalid = field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        if (!value || isEmailInvalid) {
          field.classList.add('is-invalid');
          isValid = false;
        } else {
          field.classList.remove('is-invalid');
        }
      });

      if (!isValid) {
        showFeedback('error', 'Preencha corretamente todos os campos obrigatórios antes de enviar.');
        return;
      }

      if (window.location.protocol === 'file:') {
        showFeedback('error', 'O FormSubmit bloqueia envios via arquivo local (file://). Abra o site por um servidor local (ex.: Live Server / http://localhost) ou após publicar.');
        return;
      }

      const btnText = submitBtn.querySelector('.btn__text');
      const btnIcon = submitBtn.querySelector('i');
      submitBtn.disabled = true;
      btnText.textContent = 'Enviando...';
      btnIcon.className = 'bx bx-loader-alt bx-spin';

      const formData = new FormData(contactForm);
      const submitData = new FormData();
      submitData.append('_subject', 'Novo Contato — Landing Page Coach Nobre');
      submitData.append('_template', 'table');
      submitData.append('_captcha', 'false');
      submitData.append('Nome', formData.get('Nome'));
      submitData.append('Idade', formData.get('Idade'));
      submitData.append('RiotID + #', formData.get('RiotID'));
      submitData.append('Posição Jogada', formData.get('Posicao_Jogada'));
      submitData.append('Elo Atual', formData.get('Elo_Atual'));
      submitData.append('Telefone com DDD', formData.get('Telefone_DDD'));
      submitData.append('ID Discord', formData.get('ID_Discord'));
      submitData.append('Serviço Desejado', formData.get('Servico'));
      submitData.append('Preferência de Coach', formData.get('Preferencia_Coach'));
      submitData.append('Motivo da Contratação', formData.get('Motivo_Contratacao'));
      submitData.append('Como ficou sabendo', formData.get('Como_Ficou_Sabendo'));

      try {
        const response = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: {
            Accept: 'application/json'
          },
          body: submitData
        });

        const result = await response.json();

        if (response.ok && (result.success === 'true' || result.success === true)) {
          showFeedback('success', 'Solicitação enviada com sucesso! Nossa equipe retornará em breve pelo seu WhatsApp ou Discord.');
          contactForm.reset();
          if (eloPreview) {
            eloPreview.hidden = true;
          }
        } else if (result.message && /activation/i.test(result.message)) {
          showFeedback('error', 'Formulário aguardando ativação: confirme o link enviado pelo FormSubmit para contatocoach.nobre@gmail.com e tente novamente.');
        } else {
          showFeedback('error', result.message || 'Não foi possível enviar no momento. Tente novamente ou entre em contato direto pelo Discord: bnobre7.');
        }
      } catch {
        showFeedback('error', 'Não foi possível conectar ao servidor de envio. Verifique sua conexão ou entre em contato direto pelo Discord: bnobre7.');
      } finally {
        submitBtn.disabled = false;
        btnText.textContent = 'Enviar Solicitação';
        btnIcon.className = 'bx bx-send';
      }
    });
  }

  const initHero3DMorph = () => {
    const heroSection = document.getElementById('hero');
    const canvas = document.getElementById('hero-3d-bg');
    if (!heroSection || !canvas || typeof THREE === 'undefined') {
      return;
    }

    // CONFIGURAÇÃO DE CORES E PERFORMANCE DO 3D MORPH
    const MORPH_CONFIG = {
      colorBg: 0x0A0A0A,
      colorGold: 0xC5A059,
      colorCrimson: 0x990000,
      colorDiamond: 0x15477C,
      maxPixelRatio: 2,
      coreSubdivision: 18,
      wireSubdivision: 5,
      baseSpeed: 0.36,
      morphAmplitude: 0.34,
      coreOpacity: 0.36,
      wireOpacity: 0.28,
      pointsOpacity: 0.38
    };

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(MORPH_CONFIG.colorBg, 0.13);

    const getSize = () => ({
      width: heroSection.clientWidth || window.innerWidth,
      height: heroSection.clientHeight || window.innerHeight
    });

    const initialSize = getSize();
    const camera = new THREE.PerspectiveCamera(45, initialSize.width / initialSize.height, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MORPH_CONFIG.maxPixelRatio));
    renderer.setSize(initialSize.width, initialSize.height, false);

    const morphGroup = new THREE.Group();
    morphGroup.position.set(0.35, 0.05, 0);
    scene.add(morphGroup);

    const coreGeometry = new THREE.IcosahedronGeometry(2.35, MORPH_CONFIG.coreSubdivision);
    const coreBasePositions = new Float32Array(coreGeometry.attributes.position.array);
    const coreMaterial = new THREE.MeshPhysicalMaterial({
      color: MORPH_CONFIG.colorBg,
      emissive: 0x100b08,
      metalness: 0.78,
      roughness: 0.32,
      clearcoat: 0.55,
      clearcoatRoughness: 0.25,
      transparent: true,
      opacity: MORPH_CONFIG.coreOpacity
    });
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    morphGroup.add(coreMesh);

    const wireGeometry = new THREE.IcosahedronGeometry(2.48, MORPH_CONFIG.wireSubdivision);
    const wireBasePositions = new Float32Array(wireGeometry.attributes.position.array);
    const wireMaterial = new THREE.MeshStandardMaterial({
      color: MORPH_CONFIG.colorGold,
      emissive: MORPH_CONFIG.colorDiamond,
      emissiveIntensity: 0.32,
      wireframe: true,
      transparent: true,
      opacity: MORPH_CONFIG.wireOpacity
    });
    const wireMesh = new THREE.Mesh(wireGeometry, wireMaterial);
    morphGroup.add(wireMesh);

    const pointsGeometry = new THREE.IcosahedronGeometry(2.62, MORPH_CONFIG.wireSubdivision);
    const pointsBasePositions = new Float32Array(pointsGeometry.attributes.position.array);
    const pointCount = pointsGeometry.attributes.position.count;
    const pointColors = new Float32Array(pointCount * 3);
    const palette = [
      new THREE.Color(MORPH_CONFIG.colorGold),
      new THREE.Color(MORPH_CONFIG.colorDiamond),
      new THREE.Color(MORPH_CONFIG.colorCrimson)
    ];

    for (let i = 0; i < pointCount; i++) {
      const c = palette[i % palette.length];
      pointColors[i * 3] = c.r;
      pointColors[i * 3 + 1] = c.g;
      pointColors[i * 3 + 2] = c.b;
    }
    pointsGeometry.setAttribute('color', new THREE.BufferAttribute(pointColors, 3));

    const pointsMaterial = new THREE.PointsMaterial({
      size: 0.038,
      vertexColors: true,
      transparent: true,
      opacity: MORPH_CONFIG.pointsOpacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const pointsMesh = new THREE.Points(pointsGeometry, pointsMaterial);
    morphGroup.add(pointsMesh);

    const ambientLight = new THREE.AmbientLight(MORPH_CONFIG.colorGold, 0.35);
    scene.add(ambientLight);

    const goldLight = new THREE.PointLight(MORPH_CONFIG.colorGold, 2.4, 18);
    goldLight.position.set(4.5, 3.2, 4.2);
    scene.add(goldLight);

    const crimsonLight = new THREE.PointLight(MORPH_CONFIG.colorCrimson, 2.8, 18);
    crimsonLight.position.set(-4.8, -2.6, 3.6);
    scene.add(crimsonLight);

    const diamondLight = new THREE.PointLight(MORPH_CONFIG.colorDiamond, 2.6, 18);
    diamondLight.position.set(0.8, 4.4, -2.5);
    scene.add(diamondLight);

    const sampleNoise = (x, y, z, t) => {
      const n1 = Math.sin(x * 1.35 + t) * Math.cos(y * 1.25 - t * 0.8) * Math.sin(z * 1.15 + t * 0.6);
      const n2 = Math.sin((x + y) * 1.9 - t * 0.7) * Math.cos((z - x) * 1.6 + t * 0.5) * 0.5;
      const n3 = Math.cos(y * 2.4 + z * 2.1 - t * 0.9) * 0.25;
      return (n1 + n2 + n3) / 1.75;
    };

    const deformGeometry = (geometry, baseArray, time, amplitude, recomputeNormals) => {
      const positions = geometry.attributes.position.array;
      for (let i = 0; i < positions.length; i += 3) {
        const bx = baseArray[i];
        const by = baseArray[i + 1];
        const bz = baseArray[i + 2];
        const len = Math.sqrt(bx * bx + by * by + bz * bz) || 1;
        const nx = bx / len;
        const ny = by / len;
        const nz = bz / len;
        const displacement = sampleNoise(nx * 1.5, ny * 1.5, nz * 1.5, time) * amplitude;
        const radius = len + displacement;
        positions[i] = nx * radius;
        positions[i + 1] = ny * radius;
        positions[i + 2] = nz * radius;
      }
      geometry.attributes.position.needsUpdate = true;
      if (recomputeNormals) {
        geometry.computeVertexNormals();
      }
    };

    const mouse = { targetX: 0, targetY: 0, currentX: 0, currentY: 0 };

    window.addEventListener(
      'pointermove',
      (event) => {
        mouse.targetX = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.targetY = -((event.clientY / window.innerHeight) * 2 - 1);
      },
      { passive: true }
    );

    const handleResize = () => {
      const { width, height } = getSize();
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, MORPH_CONFIG.maxPixelRatio));
      renderer.setSize(width, height, false);
    };

    window.addEventListener('resize', handleResize);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isHeroVisible = true;
    let rafId = null;
    const clock = new THREE.Clock();

    if ('IntersectionObserver' in window) {
      const heroObserver = new IntersectionObserver(
        (entries) => {
          isHeroVisible = entries[0].isIntersecting;
        },
        { threshold: 0.02 }
      );
      heroObserver.observe(heroSection);
    }

    const renderFrame = (elapsed) => {
      const t = elapsed * MORPH_CONFIG.baseSpeed;

      mouse.currentX += (mouse.targetX - mouse.currentX) * 0.035;
      mouse.currentY += (mouse.targetY - mouse.currentY) * 0.035;

      const mouseInfluence = Math.min(Math.hypot(mouse.currentX, mouse.currentY), 1);
      const dynamicAmp = MORPH_CONFIG.morphAmplitude + mouseInfluence * 0.08;

      deformGeometry(coreGeometry, coreBasePositions, t, dynamicAmp, true);
      deformGeometry(wireGeometry, wireBasePositions, t * 0.92, dynamicAmp * 1.12, false);
      deformGeometry(pointsGeometry, pointsBasePositions, t * 0.85, dynamicAmp * 1.24, false);

      morphGroup.rotation.y = t * 0.22 + mouse.currentX * 0.26;
      morphGroup.rotation.x = Math.sin(t * 0.35) * 0.14 - mouse.currentY * 0.18;
      morphGroup.rotation.z = Math.cos(t * 0.25) * 0.08;

      goldLight.position.x = Math.cos(t * 0.7) * 5.2;
      goldLight.position.y = Math.sin(t * 0.5) * 3.4;

      crimsonLight.position.x = Math.sin(t * 0.6) * -5.0;
      crimsonLight.position.z = 3.2 + Math.cos(t * 0.5) * 1.8;

      diamondLight.position.y = Math.cos(t * 0.55) * 4.5;
      diamondLight.position.x = Math.sin(t * 0.45) * 3.5;

      renderer.render(scene, camera);
    };

    if (prefersReducedMotion) {
      renderFrame(1.2);
      return;
    }

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isHeroVisible || document.hidden) {
        return;
      }
      renderFrame(clock.getElapsedTime());
    };

    animate();
  };

  initHero3DMorph();
});
