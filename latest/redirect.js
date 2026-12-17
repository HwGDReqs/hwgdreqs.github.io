(function () {
  const downloads = {
    'windows-installer': { asset: 'HwGDReqs-setup.exe' },
    'windows-portable': { asset: ['HwGDReqs-windows-portable.zip', 'hwgdreqs-windows-portable.zip'] },
    'windows-online-installer': { asset: 'HwGDReqs-setup-online.exe' },
    'windows-online': { asset: 'HwGDReqs-setup-online.exe' },
    archlinux: { asset: 'hwgdreqs-arch.pkg.tar.zst' },
    fedora: { asset: 'hwgdreqs-fedora.rpm' },
    debian: { asset: 'hwgdreqs-debian.deb' },
    macintel: { asset: 'HwGDReqs-MacOS-intel.dmg' },
    mac: { asset: 'HwGDReqs-MacOS-silicon.dmg' },
    source: { source: true }
  };

  const endpoint = window.location.pathname.replace(/\/+$/, '').split('/').pop();
  const download = downloads[endpoint];
  const status = document.getElementById('status');
  const releasesUrl = 'https://github.com/HwGDReqs/HwGDReqs/releases/latest';

  function showError(message) {
    status.textContent = message + ' ';
    const link = document.createElement('a');
    link.href = releasesUrl;
    link.textContent = 'Open the latest release';
    status.appendChild(link);
  }

  if (!download) {
    showError('Unknown download endpoint.');
    return;
  }

  fetch('https://api.github.com/repos/HwGDReqs/HwGDReqs/releases/latest', {
    headers: { Accept: 'application/vnd.github+json' }
  })
    .then(function (response) {
      if (!response.ok) throw new Error('Release lookup failed.');
      return response.json();
    })
    .then(function (release) {
      let url;
      if (download.source) {
        url = release.zipball_url;
      } else {
        const assetNames = Array.isArray(download.asset) ? download.asset : [download.asset];
        const asset = Array.isArray(release.assets)
          ? release.assets.find(function (item) { return assetNames.includes(item.name); })
          : null;
        url = asset && asset.browser_download_url;
      }

      if (!url) throw new Error('This file is not available in the latest release.');
      window.location.replace(url);
    })
    .catch(function (error) {
      showError(error.message || 'Could not find the latest release.');
    });
})();