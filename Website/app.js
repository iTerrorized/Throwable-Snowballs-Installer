const LISTING_URL = "{{ listingInfo.Url }}";

(() => {
  document.getElementById('vccAddRepoButton').addEventListener('click', () => {
    window.location.assign(`vcc://vpm/addRepo?url=${encodeURIComponent(LISTING_URL)}`);
  });

  const copyBtn = document.getElementById('vccUrlFieldCopy');
  const field = document.getElementById('vccUrlField');
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(field.value);
    } catch {
      field.select();
      document.execCommand('copy');
    }
    copyBtn.textContent = 'Copied';
    setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1500);
  });
})();
