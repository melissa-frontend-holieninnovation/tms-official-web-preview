// The Home snapshot inlines this script. The standalone player also works with native controls alone.
(() => {
  const link = document.querySelector('[data-walkthrough-snapshot]');
  const standalone = document.getElementById('sg-native-walkthrough');
  if (!link && !standalone) return;
  const page = new URL(link?.dataset.walkthroughSnapshot || location.href, document.baseURI);
  const assets = new URL('/tms-official-web-preview/front-page/sam-loops/walkthrough-v6/', page);
  const iosDevice = /\b(?:iPhone|iPad|iPod)\b/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  function currentTheme() {
    let theme = page.searchParams.get('theme');
    if (theme !== 'dark' && theme !== 'light') {
      try { theme = localStorage.getItem('theme') || localStorage.getItem('senditgo-v29-theme'); } catch {}
      if (theme !== 'dark' && theme !== 'light') theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return theme;
  }
  function filmStem() {
    return 'fleet-road-review' + (currentTheme() === 'dark' ? '-dark' : '');
  }
  function start(video, dialog) {
    const size = page.searchParams.get('size');
    const compact = size === '720' || (size !== '1080' && (iosDevice || matchMedia('(max-width: 600px)').matches));
    const lightweight = size === 'lite' || (!size && compact);
    const media = filmStem();
    video.poster = new URL(media + (compact || lightweight ? '-720' : '') + '.webp', assets).href;
    const file = document.getElementById('sg-walkthrough-file');
    const direct = new URL(media + '-native-080.mp4', assets).href;
    if (file) file.href = direct;
    if (!dialog && iosDevice && lightweight) {
      // The direct file contains the approved pace and its own timed English captions.
      video.querySelector('track')?.remove();
      video.src = direct;
      return;
    }
    const fileUrl = new URL(media + (lightweight ? '-lite' : compact ? '-720' : '') + '.mp4', assets).href;
    video.src = fileUrl;
    video.defaultPlaybackRate = video.playbackRate = 0.8;
    if (!dialog) return;
    const intent = new AbortController();
    const cancel = () => intent.abort();
    const options = { signal: intent.signal, capture: true };
    dialog.addEventListener('pointerdown', cancel, options);
    dialog.addEventListener('keydown', cancel, options);
    dialog.addEventListener('close', cancel, options);
    video.play().catch(error => {
      if (error.name === 'AbortError' && !intent.signal.aborted && dialog.open &&
          !document.hidden && !video.error && video.paused && !video.currentTime) {
        return video.play().catch(() => {});
      }
    }).finally(cancel);
  }
  if (standalone) {
    start(standalone);
    return;
  }

  const picture = link.closest('.showcase-player')?.querySelector('.showcase-media');
  function preservePressedTarget(event) {
    if (event.button !== 0 || !event.isPrimary || window.senditgoSnapshotPress) return;
    window.senditgoSnapshotPress = new Promise(resolve => {
      const listeners = new AbortController();
      const options = { signal: listeners.signal };
      const finish = () => {
        clearTimeout(timer);
        listeners.abort();
        delete window.senditgoSnapshotPress;
        resolve();
      };
      // Long presses, drags and system cancellations must never strand the app shell.
      const timer = setTimeout(finish, 2000);
      window.addEventListener('click', finish, options);
      window.addEventListener('pointercancel', finish, options);
      window.addEventListener('blur', finish, options);
      window.addEventListener('pointerup', up => {
        if (up.pointerId === event.pointerId && !link.contains(up.target) && !picture?.contains(up.target)) finish();
      }, options);
    });
  }
  if (iosDevice) {
    const video = picture?.querySelector('video');
    if (!video) return;
    const direct = new URL(filmStem() + '-native-080.mp4', assets).href;
    link.href = direct;
    video.querySelector('track')?.remove();
    video.setAttribute('playsinline', '');
    const showPoster = () => { video.poster = new URL(filmStem() + '-720.webp', assets).href; };
    video.src = direct;
    window.senditgoSnapshotVideo = video;
    if ('IntersectionObserver' in window) {
      const nearby = new IntersectionObserver(entries => {
        if (entries[0]?.isIntersecting || !link.isConnected) {
          if (link.isConnected) {
            showPoster();
            video.preload = navigator.connection?.saveData ? 'metadata' : 'auto';
          }
          nearby.disconnect();
        }
      }, { rootMargin: '250px' });
      nearby.observe(picture);
    } else showPoster();
    picture.addEventListener('pointerdown', preservePressedTarget);
    link.addEventListener('pointerdown', preservePressedTarget);
    picture.addEventListener('click', () => { if (!video.controls) link.click(); });
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      video.dataset.snapshotStarted = 'true';
      video.controls = true;
      link.hidden = true;
      video.play().catch(() => { /* The native controls remain available. */ });
    });
    return;
  }
  picture?.addEventListener('pointerdown', preservePressedTarget);
  link.addEventListener('pointerdown', preservePressedTarget);
  picture?.addEventListener('click', () => link.click());
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0 ||
        typeof HTMLDialogElement === 'undefined' || !HTMLDialogElement.prototype.showModal) return;
    event.preventDefault();
    // Keep an already-playing native element outside the root that React will replace.
    const dialog = document.createElement('dialog');
    dialog.setAttribute('aria-label', 'Fleet walkthrough');
    dialog.style.cssText = 'box-sizing:border-box;width:min(96vw,72rem);padding:12px;border:0;background:#071120;color:white;color-scheme:dark';
    const close = document.createElement('button');
    close.type = 'button';
    close.textContent = 'Close walkthrough';
    close.style.cssText = 'min-height:44px;padding:0 12px;font:inherit';
    close.addEventListener('click', () => dialog.close());
    const video = document.createElement('video');
    video.setAttribute('aria-label', 'Narrated Fleet walkthrough');
    video.controls = video.playsInline = true;
    video.style.cssText = 'display:block;width:100%;max-height:75dvh;aspect-ratio:16/9;margin-top:8px;background:black';
    const captions = document.createElement('track');
    captions.kind = 'captions';
    captions.srclang = 'en';
    captions.label = 'English';
    captions.src = new URL('fleet-reassignment-en.vtt', assets).href;
    video.append(captions);
    dialog.append(close, video);
    document.body.append(dialog);
    dialog.addEventListener('close', () => {
      video.pause();
      video.removeAttribute('src');
      video.load();
      dialog.remove();
      const trigger = document.querySelector('.mac-walkthrough .sg-player-start') ??
        document.querySelector('#home-feature-screen[controls]') ?? link;
      trigger.focus({ preventScroll: true });
    }, { once: true });
    dialog.showModal();
    start(video, dialog);
  });
})();
