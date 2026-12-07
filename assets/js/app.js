const scriptFiles = [
  '00-translations.js',
  '01-seed-cards.js',
  '02-state.js',
  '03-core.js',
  '04-filters.js',
  '05-render.js',
  '06-speech.js',
  '07-editor.js',
  '08-import-export.js',
  '09-events.js'
];

try {
  for (const file of scriptFiles) {
    await new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = new URL(file, import.meta.url).href;
      script.async = false;
      script.onload = resolve;
      script.onerror = () => reject(new Error(`Unable to load application module: ${file}`));
      document.head.append(script);
    });
  }
} catch (error) {
  console.error('Ta5min could not start.', error);
  const notice = document.createElement('p');
  notice.setAttribute('role', 'alert');
  notice.textContent = 'Ta5min could not load. Please refresh the page or try again later.';
  Object.assign(notice.style, { margin: '2rem', padding: '1rem', border: '1px solid #fb7185', borderRadius: '12px', color: '#fb7185' });
  document.body.prepend(notice);
}