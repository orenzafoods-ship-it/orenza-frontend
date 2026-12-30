(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/frontend/src/components/Slider.tsx [app-client] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Slider",
    ()=>Slider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
function Slider({ auto, seconds, children }) {
    _s();
    const slides = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Children"].toArray(children);
    const count = slides.length;
    const [index, setIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [playing, setPlaying] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(auto);
    const [held, setHeld] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const swipeX = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const choose = (i)=>{
        setPlaying(false);
        setIndex((i + count) % count);
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Slider.useEffect": ()=>{
            if (matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false);
        }
    }["Slider.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Slider.useEffect": ()=>{
            if (!playing || held || count < 2) return;
            const timer = setInterval({
                "Slider.useEffect.timer": ()=>setIndex({
                        "Slider.useEffect.timer": (i)=>(i + 1) % count
                    }["Slider.useEffect.timer"])
            }["Slider.useEffect.timer"], seconds * 1000);
            return ({
                "Slider.useEffect": ()=>clearInterval(timer)
            })["Slider.useEffect"];
        }
    }["Slider.useEffect"], [
        playing,
        held,
        count,
        seconds
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "slider",
        "aria-roledescription": "carousel",
        "aria-label": "Highlights",
        onFocus: (e)=>e.target.matches(':focus-visible') && setHeld(true),
        onBlur: ()=>setHeld(false),
        onTouchStart: (e)=>{
            swipeX.current = e.touches[0].clientX;
        },
        onTouchEnd: (e)=>{
            const moved = e.changedTouches[0].clientX - swipeX.current;
            if (count > 1 && Math.abs(moved) > 50) choose(index + (moved < 0 ? 1 : -1));
        },
        children: [
            slides.map((slide, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: i === index ? 'slide on' : 'slide',
                    role: "group",
                    "aria-roledescription": "slide",
                    "aria-label": `${i + 1} of ${count}`,
                    inert: i !== index,
                    children: slide
                }, i, false, {
                    fileName: "[project]/frontend/src/components/Slider.tsx",
                    lineNumber: 33,
                    columnNumber: 9
                }, this)),
            count > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "wrap",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "dots",
                    children: slides.map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "dot",
                            "aria-label": `Slide ${i + 1}`,
                            "aria-current": i === index || undefined,
                            onClick: ()=>choose(i)
                        }, i, false, {
                            fileName: "[project]/frontend/src/components/Slider.tsx",
                            lineNumber: 37,
                            columnNumber: 33
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/frontend/src/components/Slider.tsx",
                    lineNumber: 36,
                    columnNumber: 31
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontend/src/components/Slider.tsx",
                lineNumber: 36,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/src/components/Slider.tsx",
        lineNumber: 25,
        columnNumber: 5
    }, this);
}
_s(Slider, "a5n8cxthsRFhBJnF/2sl/7aYaj8=");
_c = Slider;
var _c;
__turbopack_context__.k.register(_c, "Slider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);

//# sourceMappingURL=frontend_src_components_Slider_tsx_0ovqne4v213m1._.js.map