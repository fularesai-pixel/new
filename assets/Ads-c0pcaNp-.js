import { a5 as useRouter, K as jsxRuntimeExports, T as reactExports } from "./server-B6s6otNz.js";
function useLocation(opts) {
  const router = useRouter();
  {
    const location = router.stores.location.get();
    return location;
  }
}
const loadGPT = () => {
  if (!window.googletag) {
    window.googletag = { cmd: [] };
  }
  if (!document.getElementById("gpt-script")) {
    const script = document.createElement("script");
    script.src = "https://securepubads.g.doubleclick.net/tag/js/gpt.js";
    script.async = true;
    script.defer = true;
    script.id = "gpt-script";
    document.body.appendChild(script);
  }
};
const initAds = () => {
  window.googletag.cmd.push(() => {
    if (!window.adsInitialized) {
      window.googletag.pubads().enableSingleRequest();
      window.googletag.pubads().enableLazyLoad({
        fetchMarginPercent: 100,
        renderMarginPercent: 50,
        mobileScaling: 2
      });
      window.googletag.enableServices();
      window.adsInitialized = true;
    }
  });
};
const deferredLoadGPT = () => {
  const load = () => {
    loadGPT();
    initAds();
  };
  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(load, { timeout: 3e3 });
  } else {
    setTimeout(load, 2e3);
  }
};
const BannerAd = () => {
  const location = useLocation();
  reactExports.useEffect(() => {
    deferredLoadGPT();
    const timer = setTimeout(() => {
      window.googletag?.cmd.push(() => {
        if (!window.bannerSlot) {
          window.bannerSlot = window.googletag.defineSlot("/23304297073/320x100", [320, 100], "div-gpt-ad-320x100")?.addService(window.googletag.pubads());
          window.googletag.display("div-gpt-ad-320x100");
        } else {
          window.googletag.pubads().refresh([window.bannerSlot]);
        }
      });
    }, 2500);
    return () => clearTimeout(timer);
  }, [location.pathname]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", justifyContent: "center", minHeight: "100px" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { id: "div-gpt-ad-320x100", style: { width: "320px", height: "100px" } }) });
};
const RectangleAd = () => {
  const location = useLocation();
  reactExports.useEffect(() => {
    deferredLoadGPT();
    const timer = setTimeout(() => {
      window.googletag?.cmd.push(() => {
        if (!window.rectangleSlot) {
          window.rectangleSlot = window.googletag.defineSlot("/23304297073/300x250", [300, 250], "div-gpt-ad-300x250")?.addService(window.googletag.pubads());
          window.googletag.display("div-gpt-ad-300x250");
        } else {
          window.googletag.pubads().refresh([window.rectangleSlot]);
        }
      });
    }, 2500);
    return () => clearTimeout(timer);
  }, [location.pathname]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", justifyContent: "center", minHeight: "250px" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { id: "div-gpt-ad-300x250", style: { width: "300px", height: "250px" } }) });
};
const AdTop = ({ className }) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className, children: /* @__PURE__ */ jsxRuntimeExports.jsx(BannerAd, {}) });
const AdBottom = ({ className }) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className, children: /* @__PURE__ */ jsxRuntimeExports.jsx(RectangleAd, {}) });
export {
  AdBottom as A,
  AdTop as a
};
