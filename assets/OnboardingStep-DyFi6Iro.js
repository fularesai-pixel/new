import { K as jsxRuntimeExports } from "./server-B6s6otNz.js";
import { L as Link } from "./router-BmWqy3Vm.js";
import { a as AdTop, A as AdBottom } from "./Ads-c0pcaNp-.js";
function OnboardingStep({ stepNum, total, question, options, nextTo }) {
  const progress = stepNum / total * 100;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "relative min-h-screen bg-gradient-to-b from-[hsl(210,80%,96%)] to-[hsl(220,60%,94%)] px-6 pt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-md pb-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(AdTop, { className: "mb-6" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mb-12 h-1.5 rounded-full bg-[hsl(220,30%,90%)]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute left-0 top-0 h-full rounded-full bg-[#1f5cff] transition-[width] duration-150",
          style: { width: `${progress}%` }
        }
      ),
      Array.from({ length: total }).map((_, i) => {
        const left = (i + 1) / total * 100;
        const done = i < stepNum;
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full ${done ? "bg-[#1f5cff]" : "bg-[hsl(220,30%,86%)]"}`,
            style: { left: `${left}%` }
          },
          i
        );
      })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mb-8 text-center text-[2rem] font-bold leading-tight text-[#0d1b2a]", children: question }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3", children: options.map((opt, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Link,
      {
        to: nextTo,
        preload: "intent",
        viewTransition: true,
        className: "flex w-full touch-manipulation items-center gap-4 rounded-2xl bg-white px-5 py-4 text-left text-base font-medium text-[#0d1b2a] shadow-sm ring-1 ring-black/5 transition-transform duration-100 active:scale-[0.99]",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground tabular-nums", children: [
            i + 1,
            "."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: opt.emoji }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: opt.label })
        ]
      },
      opt.label
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AdBottom, { className: "mt-8" })
  ] }, stepNum) });
}
export {
  OnboardingStep as O
};
