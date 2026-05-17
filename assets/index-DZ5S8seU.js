import { T as reactExports, K as jsxRuntimeExports } from "./server-B6s6otNz.js";
import { L as Link } from "./router-BmWqy3Vm.js";
import { A as AdBottom } from "./Ads-c0pcaNp-.js";
import { c as createLucideIcon, V as Video } from "./video-Bihpgr7V.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
const __iconNode = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]];
const ChevronDown = createLucideIcon("chevron-down", __iconNode);
const bg1 = "/assets/hero-bg1-CK5kC5fh.jpg";
const bg2 = "/assets/hero-bg2-DEA8lg1h.jpg";
const bg3 = "/assets/hero-bg3-NnUd-BN3.jpg";
const a1 = "/assets/avatar1-Bp79PZTq.jpg";
const a2 = "/assets/avatar2-Big2-jB4.jpg";
const a3 = "/assets/avatar3-P8hilH2G.jpg";
const a4 = "/assets/avatar4-BxtnSrNF.jpg";
const a5 = "/assets/avatar5-CVRfP_CO.jpg";
const backgrounds = [bg1, bg2, bg3];
const avatars = [a1, a2, a3, a4, a5];
function Index() {
  const [bgIndex, setBgIndex] = reactExports.useState(0);
  const [count, setCount] = reactExports.useState(5346);
  const [avatarOffset, setAvatarOffset] = reactExports.useState(0);
  reactExports.useEffect(() => {
    const t = setInterval(() => setBgIndex((i) => (i + 1) % backgrounds.length), 3500);
    return () => clearInterval(t);
  }, []);
  reactExports.useEffect(() => {
    const t = setInterval(() => setAvatarOffset((o) => (o + 1) % avatars.length), 1800);
    return () => clearInterval(t);
  }, []);
  reactExports.useEffect(() => {
    const t = setInterval(() => {
      setCount((c) => c + Math.floor(Math.random() * 7) - 3);
    }, 2e3);
    return () => clearInterval(t);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "relative min-h-screen overflow-hidden bg-[hsl(250,30%,96%)]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0", children: [
      backgrounds.map((src, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src, alt: "", "aria-hidden": "true", className: "absolute inset-0 h-full w-full object-cover transition-opacity duration-[1500ms]", style: {
        opacity: i === bgIndex ? 0.25 : 0
      } }, src)),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-white/60 via-white/40 to-white/80" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "absolute right-4 top-4 z-10 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium shadow-sm ring-1 ring-black/5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, children: "🇺🇸" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "English" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-4 w-4" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-[1] mx-auto flex min-h-screen max-w-md flex-col items-center justify-between px-6 pb-6 pt-20 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 flex-col items-center justify-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-[2.25rem] font-bold leading-tight tracking-tight text-[#0d1b2a]", children: "Instant video chat with girls" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mt-6 inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#22c55e] px-5 py-2 text-white shadow-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inset-0 bg-[repeating-linear-gradient(115deg,transparent_0_10px,rgba(255,255,255,0.18)_10px_20px)]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative h-2 w-2 rounded-full bg-white/95 shadow-[0_0_0_3px_rgba(255,255,255,0.35)]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative text-base font-semibold tabular-nums", children: [
            count,
            " girls online"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 flex items-center justify-center -space-x-3", children: [0, 1, 2, 3, 4].map((i) => {
          const sizes = ["h-14 w-14", "h-16 w-16", "h-20 w-20", "h-16 w-16", "h-14 w-14"];
          const src = avatars[(i + avatarOffset) % avatars.length];
          return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `${sizes[i]} relative overflow-hidden rounded-full ring-4 ring-white shadow-md`, style: {
            zIndex: i === 2 ? 5 : 4 - Math.abs(i - 2)
          }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src, alt: "", loading: "lazy", width: 512, height: 512, className: "h-full w-full animate-in fade-in object-cover duration-700" }, src) }, i);
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-base font-medium text-[#0d1b2a]", children: "Anonymous. Free. No sign-up required." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/gender", className: "group flex w-full items-center justify-center gap-3 rounded-2xl bg-[#1f5cff] px-6 py-4 text-lg font-semibold text-white shadow-[0_8px_24px_-6px_rgba(31,92,255,0.55)] transition active:scale-[0.99] hover:bg-[#1849d6]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "h-5 w-5", fill: "currentColor" }),
          "Start searching"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-4 text-xs leading-relaxed text-muted-foreground", children: [
          "By clicking the button, you confirm that you are over 18 years old and agree to the",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#", className: "underline", children: "Rules" }),
          "."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AdBottom, { className: "mt-6" })
      ] })
    ] })
  ] });
}
export {
  Index as component
};
