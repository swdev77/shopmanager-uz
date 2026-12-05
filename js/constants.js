// Application Constants  
const APP_VERSION = "2.50";
const GITHUB_REPO = "https://github.com/swdev77/shopmanager-uz";
const GITHUB_RELEASES = "https://github.com/swdev77/shopmanager-uz/releases";

// Download Links Constants
const DOWNLOAD_LINKS = {
  FULL_SETUP: {
    url: "https://github.com/swdev77/shopmanager-uz/releases/download/v2.50/ShopManager-v2.50-full-setup.exe",
    name: "ShopManager Full Setup",
    // version: "v2.50",
    size: "91.7 MB",
    type: "Installer"
  },
  CLIENT_SETUP: {
    url: "https://github.com/swdev77/shopmanager-uz/releases/download/v2.50/ShopManager-v2.50-client-setup.exe",
    name: "ShopManager Client Setup",
    // version: "v2.50",
    size: "20.2 MB",
    type: "Installer"
  },
  UPDATE_SETUP: {
    url: "https://github.com/swdev77/shopmanager-uz/releases/download/v2.50/ShopManager-v2.50-update.exe",
    name: "ShopManager Update Setup",
    // version: "v2.50",
    size: "7.14 MB",
    type: "Updater"
  },
  CASHIER_SETUP: {
    url: "https://github.com/swdev77/shopmanager-uz/releases/download/v2.33.2025/Cashier-Setup-2.33.2025.exe",
    name: "Cashier Setup",
    version: "2.33.2025", // Cashier v2.50 relizida hali yo'q
    size: "48 MB",
    type: "Installer"
  },
  CASHIER_UPDATE: {
    url: "https://github.com/swdev77/shopmanager-uz/releases/download/v2.33.2025/Cashier-update-2.33.2025.exe",
    name: "Cashier Update",
    version: "2.33.2025", // Cashier v2.50 relizida hali yo'q
    size: "6 MB",
    type: "Updater"
  },
  // Drayver va utilitalar (XPrinter — xprinter.com.ua, qolganlari GitHub Release "others")
  XPRINTER_DRIVER: {
    url: "https://www.xprinter.com.ua/image/data/tovar/download/XPrinter%20Driver%20Setup%20V7.77.rar",
    name: "XPrinter drayveri",
    size: "3.6 MB",
    type: "RAR"
  },
  SHTRIH_PRINT: {
    url: "https://github.com/swdev77/shopmanager-uz/releases/download/others/ShtrihPrintSetupLiteRus.zip",
    name: "Штрих-Принт (Lite)",
    size: "15.3 MB",
    type: "ZIP"
  },
  FASTREPORT_DESIGNER: {
    url: "https://github.com/swdev77/shopmanager-uz/releases/download/others/designfr.7z",
    name: "FastReport dizayneri",
    size: "2.2 MB",
    type: "7z"
  }
};

// Initialize download links
document.addEventListener('includesLoaded', function() {
  document.querySelectorAll('[data-download]').forEach(btn => {
    const key = btn.dataset.download;
    const link = DOWNLOAD_LINKS[key];
    if (link) {
      btn.href = link.url;
      const versionEl = btn.closest('.download-card')?.querySelector('[data-version]');
      if (versionEl) {
        versionEl.textContent = `${link.version || APP_VERSION} • ${link.size} • ${link.type}`;
      }
    }
  });
});
