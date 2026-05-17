import { K as jsxRuntimeExports } from "./server-B6s6otNz.js";
import { L as Link } from "./router-BmWqy3Vm.js";
import { a as AdTop, A as AdBottom } from "./Ads-c0pcaNp-.js";
import "node:async_hooks";
import "node:stream/web";
import "node:stream";
function GenderCard({
  label,
  color
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/onboarding/2", preload: "intent", viewTransition: true, className: "flex touch-manipulation flex-col items-center gap-3 group", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-36 w-36 items-center justify-center rounded-full bg-white shadow-[0_10px_30px_-10px_rgba(15,30,80,0.18)] ring-1 ring-black/5 transition-transform duration-100 group-active:scale-[0.98]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { viewBox: "0 0 100 100", className: "h-20 w-20", fill: "none", stroke: color, strokeWidth: "3", strokeLinecap: "round", strokeLinejoin: "round", children: label === "Male" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "50", cy: "32", r: "14" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M22 86c2-18 14-28 28-28s26 10 28 28" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M40 30c4-6 16-6 20 0" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "50", cy: "34", r: "15" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M30 88c0-22 8-32 20-32s20 10 20 32" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M30 36c2-14 8-22 20-22s18 8 20 22c2 8-2 14-6 16" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M70 36c-2 6-2 14 4 22" })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl font-semibold text-[#0d1b2a]", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground max-w-[140px] leading-snug", children: "to personalise your experience" })
  ] });
}
function GenderPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "relative min-h-screen bg-gradient-to-b from-[hsl(220,40%,97%)] to-[hsl(250,40%,95%)] px-6 pt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex min-h-screen max-w-md flex-col items-center pb-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(AdTop, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 flex-col items-center justify-center gap-10 py-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-bold text-[#0d1b2a]", children: "Select your gender" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(GenderCard, { label: "Male", color: "#1f5cff" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(GenderCard, { label: "Female", color: "#e94f7a" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AdBottom, {})
  ] }) });
}
export {
  GenderPage as component
};
