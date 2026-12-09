const viewer = document.getElementById('image-viewer');
    const enlargedImage = viewer.querySelector('img');
    document.querySelectorAll('.slides img').forEach(image => {
      if (image.closest('a[href]')) return;
      image.tabIndex = 0;
      image.setAttribute('role', 'button');
      image.setAttribute('aria-haspopup', 'dialog');
      image.setAttribute('aria-label', 'Expand image: ' + image.alt);
    });
    document.querySelector('.slides').addEventListener('click', event => {
      const link = event.target.closest('a[href]');
      const image = event.target.closest('img') || link?.querySelector('img');
      if (!image ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      event.stopPropagation();
      enlargedImage.src = link && /\.(png|jpe?g|gif|webp|svg)$/i.test(new URL(link.href).pathname)
        ? link.href : image.currentSrc || image.src;
      enlargedImage.alt = image.alt;
      viewer.showModal();
    }, true);
    viewer.querySelector('button').addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', event => {
      if (event.target === viewer) viewer.close();
    });
    document.addEventListener('keydown', event => {
      if (viewer.open) {
        event.stopImmediatePropagation();
      } else if (event.target.matches('.slides img[role="button"]') &&
        (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault();
        event.stopImmediatePropagation();
        event.target.click();
      }
    }, true);
