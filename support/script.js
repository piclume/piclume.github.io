const menuButton = document.querySelector('[data-menu-button]');
const siteNav = document.querySelector('[data-site-nav]');

menuButton?.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

siteNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    siteNav.classList.remove('is-open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));


document.querySelectorAll('.upscale canvas').forEach(canvas => {
  const photo = canvas.previousElementSibling;
  const draw = () => canvas.getContext('2d').drawImage(photo, 0, 0, canvas.width, canvas.height);
  if (photo.complete && photo.naturalWidth) draw();
  else photo.addEventListener('load', draw, { once: true });
});
const tabs = document.querySelectorAll('.showcase-tab');
const examples = document.querySelectorAll('.examples > .demo');
function selectExample(index) {
  tabs.forEach((button, i) => {
    button.classList.toggle('is-active', i === index);
    button.setAttribute('aria-selected', String(i === index));
    examples[i].hidden = i !== index;
  });
  document.querySelector('.canvas-caption').textContent = 'PICLUME / ' + tabs[index].textContent.toUpperCase();
}
tabs.forEach((tab, i) => tab.addEventListener('click', () => selectExample(i)));
selectExample(0);

document.querySelectorAll('[data-year]').forEach((node) => {
  node.textContent = new Date().getFullYear();
});
const picks = document.querySelectorAll('.cover-picks button');
const cover = document.getElementById('cover-photo');
picks.forEach(button => button.addEventListener('click', () => {
  const thumb = button.querySelector('img');
  const name = thumb.dataset.cover;
  cover.srcset = `p-${name}.webp 896w, l-${name}.webp 1280w`;
  cover.src = `p-${name}.webp`;
  cover.alt = thumb.alt;
  document.querySelector('.cover-label').textContent = button.dataset.label;
  picks.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
}));
const zoom = document.createElement('dialog');
zoom.className = 'photo-viewer';
zoom.innerHTML = '<button aria-label="Close portrait">×</button><img alt="">';
document.body.append(zoom);
zoom.addEventListener('click', event => {
  if (event.target.tagName !== 'IMG') zoom.close();
});
document.querySelectorAll('.triptych figure, .toon figure').forEach(figure => {
  const photo = figure.querySelector('img');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'zoom-button';
  button.setAttribute('aria-label', 'Enlarge ' + photo.alt);
  button.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 4h6v6m0-6-7 7M4 14v6h6m-6 0 7-7"/></svg>';
  figure.append(button);
  button.onclick = () => {
    const detail = zoom.querySelector('img');
    detail.src = photo.currentSrc || photo.src;
    const original = new Image();
    original.onload = () => {
      if (zoom.open && detail.dataset.full === photo.dataset.full) detail.src = original.src;
    };
    detail.dataset.full = photo.dataset.full;
    original.src = photo.dataset.full;
    detail.alt = photo.alt;
    zoom.setAttribute('aria-label', photo.alt);
    zoom.showModal();
  };
});
document.querySelectorAll('.demo input').forEach(input => {
  if (input.closest('.enhance')) {
    const [before, after] = input.parentNode.querySelectorAll('.tag');
    const updateLabels = () => {
      before.hidden = input.valueAsNumber < 28;
      after.hidden = input.valueAsNumber > 72;
      input.parentNode.style.setProperty('--split', input.value + '%');
    };
    input.addEventListener('input', updateLabels);
    updateLabels();
    return;
  }
  const label = input.parentNode.querySelector('.tag');
  input.addEventListener('input', () => {
    input.parentNode.style.setProperty('--split', input.value + '%');
    label.textContent = input.value > 50 ? 'Before' : 'After';
    label.classList.toggle('end', input.value <= 50);
  });
});

