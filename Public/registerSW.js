const APP_SW_PATH = "/sw.js";

function isPreviewOrDevHost(hostname) {
  return (
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname.startsWith("id-preview--") ||
    hostname.startsWith("preview--")
  );
}

async function unregisterAppShellWorkers() {
  if (!("serviceWorker" in navigator)) return;
  const registrations = await navigator.serviceWorker.getRegistrations();
  await Promise.allSettled(
    registrations
      .filter((registration) => new URL(registration.active?.scriptURL || registration.installing?.scriptURL || registration.waiting?.scriptURL || "", location.href).pathname === APP_SW_PATH)
      .map((registration) => registration.unregister()),
  );
}

async function registerOfflineSupport() {
  if (!("serviceWorker" in navigator)) return;

  const shouldRefuse =
    window.self !== window.top ||
    isPreviewOrDevHost(location.hostname) ||
    location.search.includes("sw=off");

  if (shouldRefuse) {
    await unregisterAppShellWorkers();
    return;
  }

  try {
    await navigator.serviceWorker.register(APP_SW_PATH, { scope: "/" });
    navigator.serviceWorker.ready.then(() => {
      window.dispatchEvent(new CustomEvent("alyaseen-offline-ready"));
    });
  } catch (error) {
    console.warn("Offline support registration failed", error);
  }
}

window.addEventListener("load", registerOfflineSupport);