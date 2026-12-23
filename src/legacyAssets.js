const styles = [
  "/boxicons/css/boxicons.min.css",
  "/glightbox/css/glightbox.min.css",
  "https://fonts.googleapis.com/css?family=Open+Sans:300,400,500,600,700,800%7CMuli:100,200,300,400,500,600,700,800",
  "https://fonts.googleapis.com/css2?family=Source+Sans+Pro&display=swap",
  "https://fonts.googleapis.com/icon?family=Material+Icons",
  "https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500;600;700&display=swap",
  "https://fonts.googleapis.com/css?family=Poppins:400,500,600,700&display=swap",
  "https://fonts.googleapis.com/css?family=Roboto:300,400,500,700",
];

const scripts = [
  "/assets/js/core.min.js",
  "/bootstrap/js/bootstrap.bundle.min.js",
  "/glightbox/js/glightbox.min.js",
  "/isotope-layout/isotope.pkgd.min.js",
  "/swiper/swiper-bundle.min.js",
  "/waypoints/noframework.waypoints.js",
];

function loadScript(src) {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = resolve;
    script.onerror = resolve;
    document.head.append(script);
  });
}

let assets;
let widgetsStarted = false;
let translation;

export function loadLegacyAssets() {
  assets ??= (async () => {
    for (const href of styles) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = href;
      document.head.append(link);
    }
    await loadScript(scripts[0]);
    await Promise.all(scripts.slice(1).map(loadScript));
  })();
  return assets;
}

export function startLegacyWidgets() {
  if (widgetsStarted) return;
  widgetsStarted = true;
  void loadScript("/assets/js/script.js");
}

export async function changeSiteLanguage(language) {
  const mount = document.getElementById("google_translate_element");
  if (!mount) return false;

  translation ??= new Promise((resolve) => {
    let timer;
    const observer = new MutationObserver(() => {
      const menu = mount.querySelector("select");
      if (menu) finish(menu);
    });
    const finish = (menu) => {
      observer.disconnect();
      clearTimeout(timer);
      if (!menu) translation = undefined;
      resolve(menu);
    };
    observer.observe(mount, { childList: true, subtree: true });
    timer = setTimeout(() => finish(null), 6000);
    const initialize = () => {
      new window.google.translate.TranslateElement(
        { pageLanguage: "en", includedLanguages: "en,hi,mr" },
        mount.id,
      );
    };
    if (window.google?.translate?.TranslateElement) initialize();
    else {
      window.googleTranslateElementInit = initialize;
      void loadScript("https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit");
    }
  });

  const menu = await translation;
  if (!menu) return false;
  menu.value = language === "en" ? "" : language;
  menu.dispatchEvent(new Event("change", { bubbles: true }));
  return true;
}
