// Add your photos to public/images/gallery/ and list them here.
const PHOTOS = [
  // { src: '/images/gallery/bridal-blouse-1.jpg', alt: 'Bridal Aari work blouse' },
  { src: 'https://vibe.filesafe.space/1789381630340310554/assets/5e7dbcc8-03af-41e3-83c6-81884e122104.webp', alt: 'Sri Bharathi Tailors bridal blouse and Aari embroidery' },
];
const el = document.getElementById('gallery');
el.innerHTML = PHOTOS.length
  ? PHOTOS.map(p => `<img src="${p.src}" alt="${p.alt}" loading="lazy">`).join('')
  : '<p class="empty">No photos yet. Add images to public/images/gallery and list them in public/js/gallery.js.</p>';
