import {D as DurationSlider, R as RatingSlider, V as ViewsSlider, _ as __nuxt_component_0, a as __nuxt_component_1, b as __nuxt_component_2} from "./DRCfzq-g.js";
import {_ as __nuxt_component_3} from "./xkNxtF-V.js";
import {az as useNuxtApp, aF as useRouter, x as defineComponent, $ as onMounted, a1 as onUnmounted, r as createElementBlock, o as createBaseVNode, U as normalizeClass, p as createBlock, q as createCommentVNode, af as toDisplayString, v as createVNode, I as Icon, b0 as withModifiers, V as normalizeStyle, F as Fragment, a7 as renderList, T as Teleport, a6 as ref, n as computed, R as nextTick, a2 as openBlock, i as _export_sfc, u as createTextVNode, aH as useRuntimeConfig, av as useHead, aY as withAsyncContext, aq as useBetterAuth, aP as useWatchedVideos, aM as useUserPreferences, as as useContentFilters, aB as usePersonalization, aX as watch, Y as onBeforeUnmount, ae as stopAllVideoPreviews, Z as onDeactivated, X as onBeforeRouteLeave, aE as useRoute, aK as useState, aw as useIsAdFree, W as onActivated, ap as useAuth, aj as unref, aZ as withCtx, c as NuxtLink, C as ClientOnly, b as CustomSelect, a_ as withDirectives, aU as vModelText, aR as vModelCheckbox, t as createStaticVNode, a$ as withKeys, aV as vShow, N as NATIVE_AD_COUNT, ao as useAsyncData, aC as useRequestHeaders, S as SSR_FORWARD_HEADERS, ah as trackVideoElement, Q as navigateTo} from "./C9QtBF4C.js";
import {V as VideoCardSkeleton} from "./D0Pa33xr.js";
import {P as PlaylistCard} from "./DbexzNZn.js";
import {T as TagAutocompleteInput} from "./C4FAPKD-.js";
import {I as InfiniteScrollMemoryNotification, B as BackToTopButton} from "./D1bRQpS2.js";
import {F as FilteredContentBanner} from "./Li-fbdgQ.js";
import {V as VideoRatingBadge} from "./C-BWbHgg.js";
import {a as useInfiniteScrollMemory, u as useInfiniteScroll} from "./Bj_HM1r5.js";
import {A as AdsInlineScrollBanner} from "./CLBfSGN0.js";
import {u as useVideoUrl} from "./C8AcHSZZ.js";
import {t as toModelSlug} from "./D2n-f63N.js";
import "./DKnxNRGR.js";
async function callOnce(...args) {
    const autoKey = typeof args[args.length - 1] == "string" ? args.pop() : void 0;
    typeof args[0] != "string" && args.unshift(autoKey);
    const [_key,fn,options] = args;
    if (!_key || typeof _key != "string")
        throw new TypeError("[nuxt] [callOnce] key must be a string: " + _key);
    if (fn !== void 0 && typeof fn != "function")
        throw new Error("[nuxt] [callOnce] fn must be a function: " + fn);
    const nuxtApp = useNuxtApp();
    if (options?.mode === "navigation") {
        const removeGuard = useRouter().beforeResolve( () => {
            nuxtApp.payload.once.delete(_key),
            removeGuard()
        }
        )
    }
    if (!nuxtApp.payload.once.has(_key)) {
        nuxtApp._once ||= {},
        nuxtApp._once[_key] ||= fn() || !0;
        try {
            await nuxtApp._once[_key]
        } catch (e) {
            throw delete nuxtApp._once[_key],
            e
        }
        nuxtApp.payload.once.add(_key),
        delete nuxtApp._once[_key]
    }
}
const _hoisted_1$2 = {
    class: "select-content"
}
  , _hoisted_2$2 = ["onClick"]
  , _hoisted_3$2 = {
    class: "item-content"
}
  , _hoisted_4$2 = {
    class: "item-label"
}
  , _hoisted_5$2 = {
    key: 0,
    class: "item-description"
}
  , _sfc_main$2 = defineComponent({
    __name: "MultiSelect",
    props: {
        modelValue: {},
        options: {},
        placeholder: {
            default: "Select options..."
        },
        compact: {
            type: Boolean,
            default: !1
        },
        icon: {}
    },
    emits: ["update:modelValue"],
    setup(__props, {emit: __emit}) {
        const props = __props
          , emit = __emit
          , isOpen = ref(!1)
          , selectWrapper = ref(null)
          , dropdownPosition = ref({
            top: 0,
            right: 0,
            minWidth: 0
        })
          , displayText = computed( () => props.modelValue.length === 0 ? props.placeholder : props.modelValue.length === 1 ? props.options.find(opt => opt.value === props.modelValue[0])?.label || props.placeholder : `${props.modelValue.length} selected`)
          , dropdownStyle = computed( () => ({
            position: "fixed",
            top: `${dropdownPosition.value.top}px`,
            left: "auto",
            right: `${dropdownPosition.value.right}px`,
            minWidth: `${dropdownPosition.value.minWidth}px`
        }));
        function updateDropdownPosition() {
            if (selectWrapper.value) {
                const rect = selectWrapper.value.getBoundingClientRect();
                dropdownPosition.value = {
                    top: rect.bottom + 8,
                    right: window.innerWidth - rect.right,
                    minWidth: rect.width
                }
            }
        }
        function toggleDropdown() {
            isOpen.value = !isOpen.value,
            isOpen.value && nextTick(updateDropdownPosition)
        }
        function closeDropdown() {
            isOpen.value = !1
        }
        function toggleOption(value) {
            const currentValues = [...props.modelValue]
              , index2 = currentValues.indexOf(value);
            index2 > -1 ? currentValues.splice(index2, 1) : currentValues.push(value),
            emit("update:modelValue", currentValues)
        }
        function handleClickOutside(event) {
            const target = event.target
              , dropdownPortal = document.querySelector(".custom-dropdown-portal");
            selectWrapper.value && !selectWrapper.value.contains(target) && (!dropdownPortal || !dropdownPortal.contains(target)) && closeDropdown()
        }
        return onMounted( () => {
            document.addEventListener("click", handleClickOutside)
        }
        ),
        onUnmounted( () => {
            document.removeEventListener("click", handleClickOutside)
        }
        ),
        (_ctx, _cache) => {
            const _component_Icon = Icon;
            return openBlock(),
            createElementBlock("div", {
                class: "custom-select-wrapper",
                ref_key: "selectWrapper",
                ref: selectWrapper
            }, [createBaseVNode("button", {
                type: "button",
                onClick: toggleDropdown,
                class: normalizeClass(["custom-select", {
                    "has-value": __props.modelValue.length > 0,
                    open: isOpen.value,
                    compact: __props.compact
                }])
            }, [createBaseVNode("div", _hoisted_1$2, [__props.icon ? (openBlock(),
            createBlock(_component_Icon, {
                key: 0,
                name: __props.icon,
                size: __props.compact ? 16 : 18,
                class: "select-icon"
            }, null, 8, ["name", "size"])) : createCommentVNode("", !0), createBaseVNode("span", null, toDisplayString(displayText.value), 1)]), createVNode(_component_Icon, {
                name: "lucide:chevron-down",
                size: __props.compact ? 16 : 18,
                class: normalizeClass(["chevron", {
                    rotate: isOpen.value
                }])
            }, null, 8, ["size", "class"])], 2), (openBlock(),
            createBlock(Teleport, {
                to: "body"
            }, [isOpen.value ? (openBlock(),
            createElementBlock("div", {
                key: 0,
                class: normalizeClass(["custom-dropdown-portal", {
                    compact: __props.compact
                }]),
                style: normalizeStyle(dropdownStyle.value),
                onClick: _cache[0] || (_cache[0] = withModifiers( () => {}
                , ["stop"]))
            }, [(openBlock(!0),
            createElementBlock(Fragment, null, renderList(__props.options, option => (openBlock(),
            createElementBlock("button", {
                key: option.value,
                type: "button",
                onClick: $event => toggleOption(option.value),
                class: normalizeClass(["dropdown-item", {
                    active: __props.modelValue.includes(option.value),
                    compact: __props.compact
                }])
            }, [option.icon ? (openBlock(),
            createBlock(_component_Icon, {
                key: 0,
                name: option.icon,
                size: __props.compact ? 16 : 18,
                class: "item-icon",
                style: normalizeStyle(option.iconColor ? {
                    color: option.iconColor
                } : void 0)
            }, null, 8, ["name", "size", "style"])) : createCommentVNode("", !0), createBaseVNode("div", _hoisted_3$2, [createBaseVNode("span", _hoisted_4$2, toDisplayString(option.label), 1), option.description ? (openBlock(),
            createElementBlock("span", _hoisted_5$2, toDisplayString(option.description), 1)) : createCommentVNode("", !0)]), __props.modelValue.includes(option.value) ? (openBlock(),
            createBlock(_component_Icon, {
                key: 1,
                name: "lucide:check",
                size: __props.compact ? 16 : 18,
                class: "check-icon"
            }, null, 8, ["size"])) : createCommentVNode("", !0)], 10, _hoisted_2$2))), 128))], 6)) : createCommentVNode("", !0)]))], 512)
        }
    }
})
  , MultiSelect = Object.assign(_export_sfc(_sfc_main$2, [["__scopeId", "data-v-789c7439"]]), {
    __name: "MultiSelect"
})
  , _hoisted_1$1 = {
    key: 0,
    class: "announcements-wrapper"
}
  , _hoisted_2$1 = {
    class: "announcement-inner"
}
  , _hoisted_3$1 = {
    class: "announcement-icon"
}
  , _hoisted_4$1 = {
    class: "announcement-content"
}
  , _hoisted_5$1 = {
    class: "announcement-title"
}
  , _hoisted_6$1 = {
    class: "announcement-message"
}
  , _hoisted_7$1 = ["href"]
  , _hoisted_8$1 = ["onClick"]
  , _sfc_main$1 = defineComponent({
    __name: "AnnouncementBanner",
    setup(__props, {expose: __expose}) {
        const announcements = ref([])
          , dismissedIds = ref(new Set)
          , visibleAnnouncements = computed( () => announcements.value.filter(a => !dismissedIds.value.has(a._id)))
          , hasAnnouncements = computed( () => visibleAnnouncements.value.length > 0);
        function typeIcon(type) {
            return {
                info: "lucide:info",
                success: "lucide:check-circle",
                warning: "lucide:alert-triangle",
                error: "lucide:alert-circle",
                maintenance: "lucide:wrench"
            }[type] || "lucide:info"
        }
        function dismiss(id) {
            dismissedIds.value.add(id);
            try {
                const stored = JSON.parse(localStorage.getItem("dismissed_announcements") || "[]");
                stored.push(id),
                localStorage.setItem("dismissed_announcements", JSON.stringify(stored))
            } catch {}
        }
        function loadDismissed() {
            try {
                const stored = JSON.parse(localStorage.getItem("dismissed_announcements") || "[]");
                dismissedIds.value = new Set(stored)
            } catch {}
        }
        async function fetchAnnouncements() {
            try {
                const data = await $fetch("/api/announcements");
                if (announcements.value = data,
                dismissedIds.value.size > 0) {
                    const activeIds = new Set(data.map(a => a._id))
                      , cleaned = [...dismissedIds.value].filter(id => activeIds.has(id));
                    cleaned.length !== dismissedIds.value.size && (dismissedIds.value = new Set(cleaned),
                    localStorage.setItem("dismissed_announcements", JSON.stringify(cleaned)))
                }
            } catch {}
        }
        return __expose({
            hasAnnouncements
        }),
        onMounted( () => {
            loadDismissed(),
            fetchAnnouncements()
        }
        ),
        (_ctx, _cache) => {
            const _component_Icon = Icon;
            return visibleAnnouncements.value.length > 0 ? (openBlock(),
            createElementBlock("div", _hoisted_1$1, [(openBlock(!0),
            createElementBlock(Fragment, null, renderList(visibleAnnouncements.value, ann => (openBlock(),
            createElementBlock("div", {
                key: ann._id,
                class: normalizeClass(["announcement-banner", ann.type])
            }, [createBaseVNode("div", _hoisted_2$1, [createBaseVNode("div", _hoisted_3$1, [createVNode(_component_Icon, {
                name: typeIcon(ann.type),
                size: "22"
            }, null, 8, ["name"])]), createBaseVNode("div", _hoisted_4$1, [createBaseVNode("strong", _hoisted_5$1, toDisplayString(ann.title), 1), createBaseVNode("p", _hoisted_6$1, toDisplayString(ann.message), 1), ann.link ? (openBlock(),
            createElementBlock("a", {
                key: 0,
                href: ann.link,
                target: "_blank",
                class: "announcement-link"
            }, [createTextVNode(toDisplayString(ann.linkText || "Learn more") + " ", 1), createVNode(_component_Icon, {
                name: "lucide:external-link",
                size: "14"
            })], 8, _hoisted_7$1)) : createCommentVNode("", !0)]), ann.isDismissible ? (openBlock(),
            createElementBlock("button", {
                key: 0,
                class: "announcement-dismiss",
                onClick: $event => dismiss(ann._id),
                "aria-label": "Dismiss announcement"
            }, [createVNode(_component_Icon, {
                name: "lucide:x",
                size: "18"
            })], 8, _hoisted_8$1)) : createCommentVNode("", !0)])], 2))), 128))])) : createCommentVNode("", !0)
        }
    }
})
  , AnnouncementBanner = Object.assign(_export_sfc(_sfc_main$1, [["__scopeId", "data-v-4cad8f47"]]), {
    __name: "AnnouncementBanner"
})
  , _hoisted_1 = {
    class: "main-page-content space-y-8 relative"
}
  , _hoisted_2 = {
    class: "sr-only",
    "aria-hidden": "false"
}
  , _hoisted_3 = {
    key: 0,
    class: "ongoing-event-banner"
}
  , _hoisted_4 = {
    class: "ongoing-event-banner__inner"
}
  , _hoisted_5 = {
    class: "ongoing-event-banner__icon"
}
  , _hoisted_6 = {
    class: "ongoing-event-banner__body"
}
  , _hoisted_7 = {
    class: "ongoing-event-banner__title"
}
  , _hoisted_8 = {
    class: "ongoing-event-banner__cta"
}
  , _hoisted_9 = {
    class: "mb-12"
}
  , _hoisted_10 = {
    class: "flex flex-wrap gap-2 mb-6 items-center"
}
  , _hoisted_11 = ["onClick"]
  , _hoisted_12 = ["onClick"]
  , _hoisted_13 = {
    key: 0,
    class: "mb-4 flex items-center gap-2"
}
  , _hoisted_14 = {
    class: "font-medium"
}
  , _hoisted_15 = {
    key: 0,
    class: "inline-flex items-center justify-center text-xs bg-orange-600 text-white rounded-full w-5 h-5 font-semibold"
}
  , _hoisted_16 = {
    class: "filter-panel-content bg-[#111] border border-[#1F1F1F] rounded-xl p-4 sm:p-5"
}
  , _hoisted_17 = {
    class: "grid grid-cols-1 lg:grid-cols-12 gap-5"
}
  , _hoisted_18 = {
    class: "lg:col-span-4 space-y-4"
}
  , _hoisted_19 = {
    class: "text-white font-semibold text-sm flex items-center gap-2 pb-2 border-b border-[#1F1F1F]"
}
  , _hoisted_20 = {
    class: "grid grid-cols-2 gap-3"
}
  , _hoisted_21 = {
    class: "flex flex-col gap-1.5"
}
  , _hoisted_22 = {
    class: "flex flex-col gap-1.5"
}
  , _hoisted_23 = {
    class: "flex flex-col gap-1.5"
}
  , _hoisted_24 = {
    class: "flex flex-col gap-1.5"
}
  , _hoisted_25 = {
    key: 0,
    class: "space-y-3"
}
  , _hoisted_26 = {
    class: "flex flex-col gap-1.5"
}
  , _hoisted_27 = {
    class: "text-gray-400 text-xs font-medium flex items-center gap-1.5"
}
  , _hoisted_28 = {
    class: "grid grid-cols-2 gap-3"
}
  , _hoisted_29 = {
    class: "relative"
}
  , _hoisted_30 = {
    class: "relative"
}
  , _hoisted_31 = ["max"]
  , _hoisted_32 = {
    class: "relative"
}
  , _hoisted_33 = {
    class: "relative"
}
  , _hoisted_34 = ["min", "max"]
  , _hoisted_35 = {
    class: "lg:col-span-8 space-y-4"
}
  , _hoisted_36 = {
    class: "text-white font-semibold text-sm flex items-center gap-2 pb-2 border-b border-[#1F1F1F]"
}
  , _hoisted_37 = {
    class: "grid grid-cols-1 sm:grid-cols-2 gap-4"
}
  , _hoisted_38 = {
    class: "space-y-2"
}
  , _hoisted_39 = {
    class: "text-gray-300 text-xs font-medium flex items-center gap-1.5"
}
  , _hoisted_40 = {
    key: 0,
    class: "flex flex-wrap gap-1"
}
  , _hoisted_41 = ["onClick", "aria-label"]
  , _hoisted_42 = {
    class: "space-y-2"
}
  , _hoisted_43 = {
    class: "text-gray-300 text-xs font-medium flex items-center gap-1.5"
}
  , _hoisted_44 = {
    key: 0,
    class: "flex flex-wrap gap-1"
}
  , _hoisted_45 = ["onClick", "aria-label"]
  , _hoisted_46 = {
    key: 1
}
  , _hoisted_47 = {
    class: "grid grid-cols-1 lg:grid-cols-2 gap-4"
}
  , _hoisted_48 = {
    class: "space-y-2 min-w-0"
}
  , _hoisted_49 = {
    class: "text-gray-300 text-xs font-medium flex items-center gap-1.5"
}
  , _hoisted_50 = {
    key: 0,
    class: "flex flex-wrap gap-1"
}
  , _hoisted_51 = ["onClick", "aria-label"]
  , _hoisted_52 = {
    class: "space-y-2"
}
  , _hoisted_53 = {
    class: "text-gray-300 text-xs font-medium flex items-center gap-1.5"
}
  , _hoisted_54 = {
    key: 0,
    class: "flex flex-wrap gap-1"
}
  , _hoisted_55 = ["onClick", "aria-label"]
  , _hoisted_56 = {
    class: "pt-3 border-t border-[#1F1F1F]"
}
  , _hoisted_57 = {
    key: 0,
    class: "inline-flex items-center justify-center text-xs bg-red-600 text-white rounded-full w-5 h-5 font-semibold"
}
  , _hoisted_58 = {
    key: 0,
    class: "mt-3 space-y-3"
}
  , _hoisted_59 = {
    class: "grid grid-cols-1 sm:grid-cols-2 gap-4"
}
  , _hoisted_60 = {
    class: "space-y-2"
}
  , _hoisted_61 = {
    class: "text-red-400 text-xs font-medium flex items-center gap-1.5"
}
  , _hoisted_62 = {
    key: 0,
    class: "flex flex-wrap gap-1"
}
  , _hoisted_63 = ["onClick"]
  , _hoisted_64 = {
    class: "line-through"
}
  , _hoisted_65 = {
    class: "space-y-2"
}
  , _hoisted_66 = {
    class: "text-red-400 text-xs font-medium flex items-center gap-1.5"
}
  , _hoisted_67 = {
    key: 0,
    class: "flex flex-wrap gap-1"
}
  , _hoisted_68 = ["onClick"]
  , _hoisted_69 = {
    class: "line-through"
}
  , _hoisted_70 = {
    class: "grid grid-cols-1 lg:grid-cols-2 gap-4"
}
  , _hoisted_71 = {
    class: "space-y-2 min-w-0"
}
  , _hoisted_72 = {
    class: "text-red-400 text-xs font-medium flex items-center gap-1.5"
}
  , _hoisted_73 = {
    key: 0,
    class: "flex flex-wrap gap-1"
}
  , _hoisted_74 = ["onClick"]
  , _hoisted_75 = {
    class: "line-through"
}
  , _hoisted_76 = {
    class: "space-y-2"
}
  , _hoisted_77 = {
    class: "text-red-400 text-xs font-medium flex items-center gap-1.5"
}
  , _hoisted_78 = {
    key: 0,
    class: "flex flex-wrap gap-1"
}
  , _hoisted_79 = ["onClick"]
  , _hoisted_80 = {
    class: "line-through"
}
  , _hoisted_81 = {
    class: "mt-5 pt-4 border-t border-[#1F1F1F]"
}
  , _hoisted_82 = {
    class: "text-white font-semibold text-sm flex items-center gap-2 pb-3"
}
  , _hoisted_83 = {
    class: "grid grid-cols-1 md:grid-cols-3 gap-4"
}
  , _hoisted_84 = {
    class: "space-y-2"
}
  , _hoisted_85 = {
    class: "text-gray-300 text-xs font-medium flex items-center gap-1.5"
}
  , _hoisted_86 = {
    class: "space-y-2"
}
  , _hoisted_87 = {
    class: "text-gray-300 text-xs font-medium flex items-center gap-1.5"
}
  , _hoisted_88 = {
    class: "space-y-2"
}
  , _hoisted_89 = {
    class: "text-gray-300 text-xs font-medium flex items-center gap-1.5"
}
  , _hoisted_90 = {
    class: "mt-4 flex justify-end items-center gap-4"
}
  , _hoisted_91 = {
    class: "flex items-center gap-1.5"
}
  , _hoisted_92 = {
    class: "relative"
}
  , _hoisted_93 = ["disabled"]
  , _hoisted_94 = {
    class: "text-xs text-gray-500 flex items-center gap-1"
}
  , _hoisted_95 = {
    key: 0,
    class: "text-[10px] text-gray-600"
}
  , _hoisted_96 = {
    class: "relative"
}
  , _hoisted_97 = {
    class: "text-xs text-gray-300 space-y-2 pr-6"
}
  , _hoisted_98 = {
    class: "flex items-center gap-1.5"
}
  , _hoisted_99 = {
    class: "flex items-center gap-2"
}
  , _hoisted_100 = {
    class: "relative"
}
  , _hoisted_101 = {
    class: "mt-3 pt-4 border-t border-[#1A1A1A]"
}
  , _hoisted_102 = {
    class: "flex flex-wrap items-center gap-2"
}
  , _hoisted_103 = {
    class: "flex items-center gap-3 mt-3 pt-3 border-t border-[#1F1F1F]"
}
  , _hoisted_104 = {
    key: 0,
    class: "text-xs text-gray-500"
}
  , _hoisted_105 = {
    key: 2
}
  , _hoisted_106 = {
    key: 1,
    class: "bg-red-900/20 border border-red-500/30 rounded-lg p-4"
}
  , _hoisted_107 = {
    class: "text-red-400"
}
  , _hoisted_108 = {
    key: 3,
    class: "text-center py-12"
}
  , _hoisted_109 = {
    key: 4,
    class: "bg-red-900/20 border border-red-500/30 rounded-lg p-4"
}
  , _hoisted_110 = {
    class: "text-red-400"
}
  , _hoisted_111 = {
    key: 5,
    class: "personalization-required-notice"
}
  , _hoisted_112 = {
    class: "notice-card"
}
  , _hoisted_113 = {
    class: "notice-icon"
}
  , _hoisted_114 = {
    class: "notice-benefits"
}
  , _hoisted_115 = {
    class: "notice-actions"
}
  , _hoisted_116 = ["disabled"]
  , _hoisted_117 = ["onKeydown"]
  , _hoisted_118 = {
    class: "privacy-section"
}
  , _hoisted_119 = {
    class: "privacy-section"
}
  , _hoisted_120 = {
    class: "privacy-section"
}
  , _hoisted_121 = {
    class: "privacy-guarantees"
}
  , _hoisted_122 = {
    class: "privacy-dont"
}
  , _hoisted_123 = {
    key: 6
}
  , _hoisted_124 = {
    class: "aspect-video bg-[#0F0F0F] overflow-hidden relative"
}
  , _hoisted_125 = ["title"]
  , _hoisted_126 = {
    class: "flex items-center gap-1.5 text-xs font-bold"
}
  , _hoisted_127 = ["title"]
  , _hoisted_128 = {
    class: "flex items-center gap-1.5"
}
  , _hoisted_129 = ["title"]
  , _hoisted_130 = {
    key: 3,
    class: "absolute bottom-3 right-3 z-20 text-sm font-bold px-2.5 py-1 rounded-lg bg-black/90 text-white shadow-lg backdrop-blur-sm"
}
  , _hoisted_131 = ["onClick", "title"]
  , _hoisted_132 = {
    key: 0,
    class: "absolute bottom-2 left-2 z-20 flex items-center backdrop-blur-sm rounded font-semibold text-white shadow-lg bg-red-600/90 border border-red-400/50 px-1.5 py-0.5 text-[10px] gap-1",
    title: "Contains flashing/strobing visuals"
}
  , _hoisted_133 = {
    key: 0
}
  , _hoisted_134 = ["onClick", "title"]
  , _hoisted_135 = {
    key: 6,
    class: "absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-all duration-300 z-15"
}
  , _hoisted_136 = {
    class: "w-20 h-20 rounded-full bg-orange-600/80 hover:bg-orange-600 backdrop-blur-sm border border-orange-400/30 flex items-center justify-center transform group-hover:scale-110 transition-all duration-300 shadow-xl"
}
  , _hoisted_137 = {
    key: 0,
    class: "absolute bottom-0 left-0 right-0 h-1 bg-gray-800/80 z-20"
}
  , _hoisted_138 = ["title"]
  , _hoisted_139 = {
    class: "w-full h-full relative"
}
  , _hoisted_140 = ["src", "muted", "onLoadstart", "onWaiting", "onLoadedmetadata", "onLoadeddata", "onCanplay", "onCanplaythrough", "onPlay", "onPlaying", "onTimeupdate", "onError"]
  , _hoisted_141 = ["src", "alt"]
  , _hoisted_142 = {
    key: 2,
    class: "w-full h-full flex items-center justify-center"
}
  , _hoisted_143 = {
    key: 3,
    class: "absolute bottom-0 left-0 right-0 h-0.5 overflow-hidden bg-transparent z-30"
}
  , _hoisted_144 = {
    class: "p-4 space-y-3"
}
  , _hoisted_145 = {
    class: "flex items-start justify-between gap-2"
}
  , _hoisted_146 = {
    class: "text-base font-semibold text-white line-clamp-2 group-hover:text-orange-400 transition-colors leading-5 flex-1"
}
  , _hoisted_147 = {
    class: "flex items-center justify-between gap-2"
}
  , _hoisted_148 = ["onClick"]
  , _hoisted_149 = {
    key: 0,
    class: "w-6 h-6 rounded-full bg-[#1a1a1a] overflow-hidden flex-shrink-0"
}
  , _hoisted_150 = ["src", "alt", "onError"]
  , _hoisted_151 = {
    key: 1,
    class: "w-6 h-6 rounded-full bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
}
  , _hoisted_152 = ["title"]
  , _hoisted_153 = {
    class: "text-orange-200 font-semibold"
}
  , _hoisted_154 = {
    class: "flex items-center justify-between text-xs"
}
  , _hoisted_155 = {
    class: "flex items-center gap-3 text-gray-500"
}
  , _hoisted_156 = {
    class: "flex items-center gap-1"
}
  , _hoisted_157 = {
    class: "flex items-center gap-1"
}
  , _hoisted_158 = ["title"]
  , _hoisted_159 = {
    class: "text-orange-300"
}
  , _hoisted_160 = ["onClick", "title"]
  , _hoisted_161 = {
    class: "text-xs font-bold text-yellow-200"
}
  , _hoisted_162 = {
    key: 0,
    class: "flex items-center gap-1.5 flex-wrap"
}
  , _hoisted_163 = ["onClick", "title"]
  , _hoisted_164 = ["onClick", "title"]
  , _hoisted_165 = {
    key: 1,
    class: "flex items-center gap-1.5 flex-wrap"
}
  , _hoisted_166 = ["onClick", "title"]
  , _hoisted_167 = {
    key: 0,
    class: "truncate"
}
  , _hoisted_168 = {
    key: 1,
    class: "flex-shrink-0"
}
  , _hoisted_169 = {
    key: 1,
    class: "inline-flex items-center gap-1 px-2 py-0.5 bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-400/40 text-pink-300 rounded-md text-xs font-semibold shadow-sm",
    title: "Contains gay content"
}
  , _hoisted_170 = {
    key: 2,
    class: "inline-flex items-center gap-1 px-2 py-0.5 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/40 text-cyan-300 rounded-md text-xs font-semibold shadow-sm",
    title: "Contains trans content"
}
  , _hoisted_171 = {
    key: 3,
    class: "inline-flex items-center gap-1 px-2 py-0.5 bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-400/40 text-orange-300 rounded-md text-xs font-semibold shadow-sm",
    title: "Contains explicit content (nudity)"
}
  , _hoisted_172 = {
    key: 4,
    class: "inline-flex items-center gap-1 px-2 py-0.5 bg-gradient-to-r from-red-600/20 to-rose-600/20 border border-red-500/40 text-red-300 rounded-md text-xs font-semibold shadow-sm",
    title: "Contains extreme content"
}
  , _hoisted_173 = {
    key: 5,
    class: "inline-flex items-center gap-1 px-2 py-0.5 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-400/40 text-green-300 rounded-md text-xs font-semibold shadow-sm",
    title: "Has voice over"
}
  , _hoisted_174 = {
    key: 6,
    class: "inline-flex items-center gap-1 px-2 py-0.5 bg-gradient-to-r from-purple-500/20 to-violet-500/20 border border-purple-400/40 text-purple-300 rounded-md text-xs font-semibold shadow-sm",
    title: "Remix/Edit"
}
  , _hoisted_175 = {
    key: 7,
    class: "inline-flex items-center gap-1 px-2 py-0.5 bg-gradient-to-r from-yellow-500/20 to-amber-500/20 border border-yellow-400/40 text-yellow-300 rounded-md text-xs font-semibold shadow-sm",
    title: "Promotional content"
}
  , _hoisted_176 = {
    key: 0,
    class: "my-6"
}
  , _hoisted_177 = {
    key: 7,
    class: "text-center py-12"
}
  , _hoisted_178 = {
    key: 8,
    class: "mt-8"
}
  , _hoisted_179 = {
    key: 0,
    class: "flex justify-center items-center py-8"
}
  , _hoisted_180 = {
    key: 1,
    class: "text-center py-8"
}
  , _hoisted_181 = {
    key: 9,
    class: "flex flex-col items-center gap-4 mt-8"
}
  , _hoisted_182 = {
    class: "inline-flex items-center gap-1 select-none",
    "aria-label": "Pagination"
}
  , _hoisted_183 = ["disabled"]
  , _hoisted_184 = ["onClick", "aria-current"]
  , _hoisted_185 = ["disabled"]
  , _hoisted_186 = {
    class: "flex items-center gap-3"
}
  , _hoisted_187 = ["max"]
  , _hoisted_188 = ["disabled"]
  , scrollMemoryKey = "scroll:/"
  , _sfc_main = defineComponent({
    __name: "index",
    async setup(__props) {
        let __temp, __restore;
        const homeSite = useRuntimeConfig().public.siteConfig;
        useHead({
            title: homeSite.homeTitle,
            meta: [{
                name: "description",
                content: homeSite.description
            }, {
                property: "og:url",
                content: homeSite.url
            }, {
                property: "og:title",
                content: homeSite.homeTitle
            }, {
                property: "og:description",
                content: homeSite.description
            }, {
                property: "og:type",
                content: "website"
            }, {
                property: "og:image",
                content: homeSite.ogImage
            }, {
                property: "og:image:width",
                content: homeSite.ogImageWidth
            }, {
                property: "og:image:height",
                content: homeSite.ogImageHeight
            }, {
                property: "og:site_name",
                content: homeSite.name
            }, {
                name: "twitter:card",
                content: homeSite.twitterCardType
            }, {
                name: "twitter:title",
                content: homeSite.homeTitle
            }, {
                name: "twitter:description",
                content: homeSite.description
            }, {
                name: "twitter:image",
                content: homeSite.ogImage
            }],
            link: [{
                rel: "canonical",
                href: homeSite.url
            }],
            script: [{
                type: "application/ld+json",
                innerHTML: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "WebSite",
                    "@id": `${homeSite.url}/#website`,
                    name: homeSite.name,
                    url: homeSite.url,
                    description: homeSite.description,
                    potentialAction: {
                        "@type": "SearchAction",
                        target: {
                            "@type": "EntryPoint",
                            urlTemplate: `${homeSite.url}/search?q={search_term_string}`
                        },
                        "query-input": "required name=search_term_string"
                    }
                })
            }]
        });
        const announcementBannerRef = ref(null)
          , hasActiveAnnouncements = computed( () => announcementBannerRef.value?.hasAnnouncements.value ?? !1)
          , ssrForwardedHeaders = useRequestHeaders()
          , {data: ongoingEventData} = ([__temp,__restore] = withAsyncContext(async () => useAsyncData("ongoing-event", async () => {
            try {
                const res = await $fetch("/api/events?status=ongoing&limit=1", {
                    headers: ssrForwardedHeaders
                });
                return {
                    event: (res?.data || res?.events || [])[0] ?? null,
                    ok: !0
                }
            } catch {
                return {
                    event: null,
                    ok: !1
                }
            }
        }
        , {
            getCachedData: (key, nuxtApp) => {
                const v = nuxtApp.payload.data[key];
                if (!(!v || v.ok === !1))
                    return v
            }
        })),
        __temp = await __temp,
        __restore(),
        __temp)
          , ongoingEvent = computed( () => ongoingEventData.value?.event ?? null)
          , eventBannerDismissed = ref(!1);
        function dismissEventBanner() {
            eventBannerDismissed.value = !0
        }
        const {user, initialized: betterAuthInitialized} = useBetterAuth()
          , {fetchWatchedVideoIds} = useWatchedVideos()
          , {getVideoUrl} = useVideoUrl()
          , tagsExpandedMap = ref({})
          , {previewAudioEnabled, previewVolume, skipSeizureWarningPreviews, autoPlayPreviews, infiniteScrolling, videosPerPage, videoCardSize, showSeizureWarnings, extendedVideoCardData: composableExtendedData, extendedVideoCardDataOptions: composableExtendedOptions, setPreviewAudioEnabled} = useUserPreferences()
          , extendedVideoCardData = computed( () => composableExtendedData.value)
          , extendedVideoCardDataOptions = computed( () => composableExtendedOptions.value)
          , {shouldFilterVideo, filters: contentFilters, initialize: initializeContentFilters, initialized: contentFiltersInitialized} = useContentFilters()
          , {preferences: personalizationPrefs, initialize: initPersonalization, setPersonalization} = usePersonalization()
          , personalizationEnabled = computed( () => personalizationPrefs.value?.enablePersonalization ?? !1)
          , enablingPersonalization = ref(!1)
          , privacyDetails = ref(null)
          , privacyContent = ref(null)
          , privacyAnimating = ref(!1)
          , enablePersonalization = async () => {
            enablingPersonalization.value = !0;
            try {
                const result = await setPersonalization(!0);
                result.success ? await fetchVideos() : alert(result.message || "Failed to enable personalization")
            } catch (error2) {
                console.error("Error enabling personalization:", error2),
                alert("Failed to enable personalization")
            } finally {
                enablingPersonalization.value = !1
            }
        }
        ;
        function togglePrivacyDetails(event) {
            event.preventDefault();
            const details = privacyDetails.value
              , content = privacyContent.value;
            if (!details || !content || privacyAnimating.value)
                return;
            const isOpen = details.hasAttribute("open");
            privacyAnimating.value = !0;
            const duration = 300;
            if (content.style.overflow = "hidden",
            content.style.willChange = "height",
            content.style.transition = `height ${duration}ms cubic-bezier(0.16, 1, 0.3, 1)`,
            isOpen) {
                const currentHeight = content.scrollHeight;
                content.style.height = currentHeight + "px",
                content.style.overflow = "hidden",
                requestAnimationFrame( () => {
                    requestAnimationFrame( () => {
                        content.style.height = "0px"
                    }
                    )
                }
                );
                const onTransitionEnd = () => {
                    details.removeAttribute("open"),
                    content.style.height = "",
                    content.removeEventListener("transitionend", onTransitionEnd),
                    privacyAnimating.value = !1
                }
                ;
                content.addEventListener("transitionend", onTransitionEnd)
            } else {
                details.setAttribute("open", ""),
                content.style.height = "0px";
                const targetHeight = content.scrollHeight;
                requestAnimationFrame( () => {
                    content.style.height = targetHeight + "px"
                }
                );
                const onTransitionEnd = () => {
                    content.style.height = "auto",
                    content.style.overflow = "visible",
                    content.removeEventListener("transitionend", onTransitionEnd),
                    privacyAnimating.value = !1
                }
                ;
                content.addEventListener("transitionend", onTransitionEnd)
            }
        }
        const testResult = ref(null)
          , previewRefs = ref({})
          , previewingId = ref(null);
        let previewDebounceTimer = null;
        const globalMuted = ref(!previewAudioEnabled.value)
          , previewLoading = ref({});
        watch([previewAudioEnabled, previewVolume], ([audioEnabled,volume]) => {
            globalMuted.value = !audioEnabled;
            const refs = Object.values(previewRefs.value);
            refs.length !== 0 && refs.forEach(el => {
                el && (el.muted = !audioEnabled,
                audioEnabled && (el.volume = volume / 100))
            }
            )
        }
        , {
            flush: "post"
        });
        function setPreviewLoading(id, val) {
            previewLoading.value[id] = val
        }
        function isPreviewLoading(id) {
            return !!previewLoading.value[id]
        }
        function setPreviewRef(id, el) {
            if (el) {
                trackVideoElement(el),
                previewRefs.value[id] = el,
                el.muted = !previewAudioEnabled.value,
                el.volume = previewVolume.value / 100,
                el.readyState >= 3 ? setPreviewLoading(id, !1) : setPreviewLoading(id, !0);
                const p = el.play?.();
                p && typeof p.then == "function" && p.then( () => setPreviewLoading(id, !1)).catch( () => {}
                )
            }
        }
        function handleVideoCardClick(event, videoId) {
            if (event.button === 1 || event.ctrlKey || event.metaKey)
                return;
            if (event.target.closest("button")) {
                event.preventDefault();
                return
            }
            if (previewingId.value) {
                const previewEl = previewRefs.value[previewingId.value];
                previewEl && (previewEl.muted = !0,
                previewEl.volume = 0,
                previewEl.pause(),
                previewEl.src = "",
                previewEl.load()),
                previewingId.value = null
            }
        }
        function navigateToUser(video) {
            useRouter().push(`/users/${video.uploaderId || video.uploader}`)
        }
        function toggleTagsExpanded(videoId) {
            tagsExpandedMap.value[videoId] = !tagsExpandedMap.value[videoId]
        }
        function areTagsExpanded(videoId) {
            return !!tagsExpandedMap.value[videoId]
        }
        function searchByTag(tag) {
            Object.values(previewRefs.value).forEach(el => {
                el && (el.muted = !0,
                el.volume = 0,
                el.pause())
            }
            ),
            previewingId.value = null,
            navigateTo({
                path: "/search",
                query: {
                    tags: tag
                }
            })
        }
        function searchByMusic(music) {
            Object.values(previewRefs.value).forEach(el => {
                el && (el.muted = !0,
                el.volume = 0,
                el.pause())
            }
            ),
            previewingId.value = null,
            music.length === 1 ? navigateTo({
                path: "/search",
                query: {
                    musicArtist: music[0].artist,
                    musicSong: music[0].song
                }
            }) : navigateTo({
                path: "/search",
                query: {
                    musicArtist: music[0].artist
                }
            })
        }
        function searchByModel(model) {
            Object.values(previewRefs.value).forEach(el => {
                el && (el.muted = !0,
                el.volume = 0,
                el.pause())
            }
            ),
            previewingId.value = null,
            navigateTo(`/model/${toModelSlug(model)}`)
        }
        function playPreview(id, hasSeizureWarning) {
            if (autoPlayPreviews.value && !(hasSeizureWarning && skipSeizureWarningPreviews.value) && previewingId.value !== id) {
                if (previewDebounceTimer && clearTimeout(previewDebounceTimer),
                stopAllVideoPreviews(),
                previewingId.value) {
                    const currentEl = previewRefs.value[previewingId.value];
                    currentEl && (currentEl.muted = !0,
                    currentEl.volume = 0,
                    currentEl.pause(),
                    currentEl.removeAttribute("src"),
                    currentEl.load()),
                    delete previewRefs.value[previewingId.value],
                    delete previewLoading.value[previewingId.value],
                    previewingId.value = null
                }
                previewDebounceTimer = setTimeout( () => {
                    previewingId.value = id,
                    setPreviewLoading(id, !0),
                    previewDebounceTimer = null
                }
                , 200)
            }
        }
        function pausePreview(id) {
            previewDebounceTimer && (clearTimeout(previewDebounceTimer),
            previewDebounceTimer = null);
            const el = previewRefs.value[id];
            el && (el.muted = !0,
            el.volume = 0,
            el.pause(),
            el.removeAttribute("src"),
            el.load()),
            delete previewRefs.value[id],
            delete previewLoading.value[id],
            previewingId.value = null
        }
        function toggleMute(id) {
            globalMuted.value = !globalMuted.value,
            setPreviewAudioEnabled(!globalMuted.value),
            Object.values(previewRefs.value).forEach(el => {
                el && (el.muted = globalMuted.value,
                globalMuted.value || (el.volume = previewVolume.value / 100))
            }
            )
        }
        async function toggleFavorite(videoId, event) {
            event.stopPropagation();
            const isFavorited = favoritedVideos.value.has(videoId)
              , action = isFavorited ? "unfavorite" : "favorite";
            if (!user.value) {
                console.error("Not authenticated - please log in to favorite videos"),
                alert("Please log in to favorite videos");
                return
            }
            isFavorited ? favoritedVideos.value.delete(videoId) : favoritedVideos.value.add(videoId);
            try {
                const response = await $fetch(`/api/videos/${videoId}/favorite`, {
                    method: "PUT",
                    body: {
                        action
                    }
                });
                if (response.success && response.video && data.value?.videos) {
                    const video = data.value.videos.find(v => v._id === videoId);
                    video && (video.favorites = response.video.favorites)
                }
            } catch (error2) {
                console.error("Failed to toggle favorite:", error2),
                alert(`Failed to ${action} video: ${error2.data?.statusMessage || error2.message || "Unknown error"}`),
                isFavorited ? favoritedVideos.value.add(videoId) : favoritedVideos.value.delete(videoId)
            }
        }
        onBeforeUnmount( () => {
            previewDebounceTimer && (clearTimeout(previewDebounceTimer),
            previewDebounceTimer = null),
            stopAllVideoPreviews(!0),
            Object.values(previewRefs.value).forEach(el => {
                el && (el.muted = !0,
                el.volume = 0,
                el.pause())
            }
            ),
            previewingId.value = null,
            previewLoading.value = {},
            previewRefs.value = {}
        }
        ),
        onDeactivated( () => {
            stopAllVideoPreviews(!0),
            Object.values(previewRefs.value).forEach(el => {
                if (el) {
                    el.autoplay = !1,
                    el.loop = !1,
                    el.muted = !0,
                    el.volume = 0,
                    el.pause(),
                    el.removeAttribute("src");
                    try {
                        el.load()
                    } catch {}
                }
            }
            ),
            previewingId.value = null
        }
        ),
        onBeforeRouteLeave( () => {
            stopAllVideoPreviews(!0),
            Object.values(previewRefs.value).forEach(el => {
                if (el) {
                    el.autoplay = !1,
                    el.loop = !1,
                    el.muted = !0,
                    el.volume = 0,
                    el.pause(),
                    el.removeAttribute("src");
                    try {
                        el.load()
                    } catch {}
                }
            }
            ),
            previewingId.value = null
        }
        );
        {
            const route = useRoute();
            watch( () => route.fullPath, () => {
                nextTick( () => {
                    try {
                        stopAllVideoPreviews(!0)
                    } catch {}
                }
                )
            }
            )
        }
        const selectedSort = ref("-releaseDate")
          , selectedQuality = ref([])
          , selectedAspect = ref([])
          , selectedDate = ref("")
          , durationRange = ref({
            min: null,
            max: null
        })
          , customDateFrom = ref("")
          , customDateTo = ref("")
          , searchMatchMode = ref("OR")
          , includeSimilarTags = ref(!1)
          , showSimilarTagsHelp = ref(!1)
          , showMatchModeHelp = ref(!1)
          , featuredModel = ref("")
          , data = useState("homepage-data", () => ({
            success: !1,
            data: [],
            pagination: {
                hasNext: !1,
                hasPrev: !1
            }
        }))
          , homePlaylists = ref([])
          , pendingPlaylists = ref(!1)
          , playlistsError = ref(null)
          , currentPage = useState("homepage-current-page", () => 1)
          , totalPages = useState("homepage-total-pages", () => 1)
          , skipToPageInput = ref(null)
          , pending = useState("homepage-pending", () => !1)
          , isLoadingMore = ref(!1)
          , hasFetchedOnce = useState("homepage-has-fetched", () => !1)
          , hasNextPage = useState("homepage-has-next", () => !0)
          , error = ref(null)
          , favoritedVideos = ref(new Set)
          , accumulatedVideos = useState("homepage-accumulated-videos", () => [])
          , nextFeedIndex = useState("homepage-next-feed-index", () => 0);
        function assignFeedIndices(videos, reset=!1) {
            return reset && (nextFeedIndex.value = 0),
            videos.map(video => typeof video?.__feedIndex == "number" ? (video.__feedIndex >= nextFeedIndex.value && (nextFeedIndex.value = video.__feedIndex + 1),
            video) : {
                ...video,
                __feedIndex: nextFeedIndex.value++
            })
        }
        const {data: ssrData, pending: ssrPending, error: ssrError} = ([__temp,__restore] = withAsyncContext(async () => useAsyncData("homepage-videos-ssr", async () => {
            try {
                const response = await $fetch("/api/videos", {
                    query: {
                        limit: videosPerPage.value,
                        sort: "-releaseDate"
                    },
                    headers: useRequestHeaders(SSR_FORWARD_HEADERS)
                });
                return console.log("[SSR] Successfully fetched videos:", response?.data?.length || 0),
                response
            } catch (err) {
                throw console.error("[SSR] Failed to fetch videos:", err?.message || err),
                err
            }
        }
        , {
            server: !0,
            lazy: !1,
            transform: response => (response && Array.isArray(response.data) && (accumulatedVideos.value = assignFeedIndices(response.data, !0),
            hasFetchedOnce.value = !0,
            response.pagination && (hasNextPage.value = !!response.pagination.hasNext,
            response.pagination.totalPages && response.pagination.totalPages > 0 && (totalPages.value = response.pagination.totalPages),
            response.pagination.page && (currentPage.value = response.pagination.page)),
            typeof response.filteredCount == "number" && response.filteredCount > 0 && (useState("homepage-server-filtered-count", () => response.filteredCount),
            useState("homepage-filtered-count", () => response.filteredCount),
            useState("homepage-show-filtered-banner", () => !0))),
            response)
        })),
        __temp = await __temp,
        __restore(),
        __temp);
        ssrData.value && (data.value = ssrData.value);
        const hasMore = computed( () => infiniteScrolling.value ? hasNextPage.value : currentPage.value < totalPages.value)
          , createEmptyWatchData = () => ({
            watchedVideos: {},
            watchProgress: {}
        })
          , ssrWatchData = useState("homepage-watch-data", createEmptyWatchData)
          , watchDataReady = useState("homepage-watch-data-ready", () => {
            const current = ssrWatchData.value;
            return !!(current && (Object.keys(current.watchedVideos || {}).length > 0 || Object.keys(current.watchProgress || {}).length > 0))
        }
        );
        function applyWatchData(payload) {
            const nextPayload = payload ?? createEmptyWatchData();
            ssrWatchData.value = nextPayload;
            const hasData = Object.keys(nextPayload.watchedVideos || {}).length > 0 || Object.keys(nextPayload.watchProgress || {}).length > 0;
            return watchDataReady.value = hasData,
            hasData
        }
        const syncWatchDataFromSession = (sourceUser=user.value) => {
            const currentUser = sourceUser;
            if (!currentUser)
                return watchDataReady.value;
            const watchedVideos = {};
            currentUser.watchHistory?.forEach(entry => {
                entry?.videoId && (watchedVideos[entry.videoId] = entry.watchedAt)
            }
            );
            const watchProgress = {};
            return currentUser.watchProgress?.forEach(entry => {
                entry?.videoId && (watchProgress[entry.videoId] = {
                    progress: entry.progress ?? 0,
                    duration: entry.duration ?? 0,
                    lastWatchedAt: entry.lastWatchedAt ?? entry.updatedAt ?? new Date().toISOString()
                })
            }
            ),
            applyWatchData({
                watchedVideos,
                watchProgress
            })
        }
        ;
        async function fetchWatchDataFromApi() {}
        const filteredCount = useState("homepage-filtered-count", () => 0)
          , serverFilteredCount = useState("homepage-server-filtered-count", () => 0)
          , showFilteredBanner = useState("homepage-show-filtered-banner", () => !1)
          , memoryTrimGroupSize = computed( () => 10 * (columns.value || 3) - (_isAdFree.value ? 0 : NATIVE_AD_COUNT))
          , {showTrimNotification, trimmedCount, hasBeenTrimmed, trimAccumulatedItems, resetTrimState} = useInfiniteScrollMemory(accumulatedVideos, {
            maxItems: 100,
            trimToCount: 60,
            trimGroupSize: memoryTrimGroupSize,
            notificationTimeout: 4e3,
            enabled: infiniteScrolling,
            onCleanupItem: id => {
                const el = previewRefs.value[id];
                if (el) {
                    try {
                        el.pause()
                    } catch {}
                    try {
                        el.removeAttribute("src"),
                        el.load()
                    } catch {}
                }
                delete previewRefs.value[id],
                delete previewLoading.value[id],
                delete tagsExpandedMap.value[id]
            }
        })
          , isHydrated = ref(!1);
        onMounted( () => {
            isHydrated.value = !0
        }
        );
        function _seededRandom(seed) {
            const x = Math.sin(seed * 9301 + 49297) * 233280;
            return x - Math.floor(x)
        }
        const _adPosCache = new Map;
        function getAdPositions(chunkIndex, chunkSize) {
            const cacheKey = `${chunkIndex}:${chunkSize}`;
            if (_adPosCache.has(cacheKey))
                return _adPosCache.get(cacheKey);
            const positions = new Set
              , adCount = NATIVE_AD_COUNT
              , seed = chunkIndex * 1e3 + chunkSize;
            if (chunkSize >= adCount * 2) {
                const sectionSize = Math.floor(chunkSize / adCount);
                for (let q = 0; q < adCount; q++) {
                    const start = q * sectionSize + 1
                      , range = (q === adCount - 1 ? chunkSize - 1 : (q + 1) * sectionSize) - start;
                    range > 0 && positions.add(start + Math.floor(_seededRandom(seed + q) * range))
                }
            } else
                chunkSize >= 3 && positions.add(1 + Math.floor(_seededRandom(seed) * (chunkSize - 2)));
            return _adPosCache.set(cacheKey, positions),
            positions
        }
        const _isAdFree = useIsAdFree();
        function shouldShowNativeAd(chunk, video) {
            if (_isAdFree.value)
                return !1;
            const localIndex = (typeof video?.__feedIndex == "number" ? video.__feedIndex : 0) - chunk.chunkStartIndex;
            return chunk.adPositions.has(localIndex)
        }
        const pillOptions = computed( () => {
            const allOptions = [{
                label: "All Videos",
                value: "all"
            }, {
                label: "Subscribed",
                value: "subscribed"
            }, {
                label: "Trending",
                value: "trending"
            }, {
                label: "Popular",
                value: "popular"
            }, {
                label: "Favorites",
                value: "favorites"
            }, {
                label: "Watched",
                value: "watched"
            }, {
                label: "Recommended",
                value: "recommended"
            }, {
                label: "Playlists",
                value: "playlists"
            }]
              , publicOptions = allOptions.filter(option => !["favorites", "watched", "recommended", "subscribed"].includes(option.value));
            return !isHydrated.value || !user.value ? publicOptions : allOptions
        }
        )
          , pillFilter = ref("all")
          , sortOptions = [{
            value: "-releaseDate",
            label: "Newest",
            description: "Most recently released"
        }, {
            value: "releaseDate",
            label: "Oldest",
            description: "Oldest releases first"
        }, {
            value: "-bayesianRating",
            label: "Most Popular",
            description: "Highest rated content"
        }, {
            value: "-views",
            label: "Most Viewed",
            description: "Temporarily disabled",
            disabled: !0,
            disabledReason: "Temporarily disabled to prevent view manipulation"
        }, {
            value: "-likes",
            label: "Most Liked",
            description: "Highest like count"
        }, {
            value: "-dislikes",
            label: "Most Disliked",
            description: "Highest dislike count"
        }, {
            value: "-duration",
            label: "Longest",
            description: "Longest duration first"
        }, {
            value: "duration",
            label: "Shortest",
            description: "Shortest duration first"
        }]
          , qualityOptions = [{
            value: "",
            label: "All Qualities",
            description: "No quality filter"
        }, {
            value: "4K",
            label: "4K (2160p)",
            icon: "lucide:monitor-up",
            iconColor: "#10b981"
        }, {
            value: "QHD",
            label: "QHD (1440p)",
            icon: "lucide:monitor",
            iconColor: "#3b82f6"
        }, {
            value: "FHD",
            label: "FHD (1080p)",
            icon: "lucide:tv",
            iconColor: "#8b5cf6"
        }, {
            value: "HD",
            label: "HD (720p)",
            icon: "lucide:smartphone",
            iconColor: "#f59e0b"
        }, {
            value: "SD",
            label: "SD (480p)",
            icon: "lucide:circle",
            iconColor: "#6b7280"
        }]
          , aspectOptions = [{
            value: "",
            label: "All Ratios",
            description: "No aspect ratio filter"
        }, {
            value: "16:9",
            label: "16:9 (Widescreen)",
            description: "Standard widescreen"
        }, {
            value: "4:3",
            label: "4:3 (Classic)",
            description: "Classic TV format"
        }, {
            value: "1:1",
            label: "1:1 (Square)",
            description: "Square format"
        }, {
            value: "9:16",
            label: "9:16 (Vertical)",
            description: "Mobile/vertical"
        }, {
            value: "21:9",
            label: "21:9 (Ultrawide)",
            description: "Cinema ultrawide"
        }]
          , dateOptions = [{
            value: "",
            label: "Any Time",
            description: "No date filter"
        }, {
            value: "today",
            label: "Today",
            description: "Uploaded today",
            icon: "lucide:calendar-days",
            iconColor: "#10b981"
        }, {
            value: "7days",
            label: "Last 7 Days",
            description: "Past week",
            icon: "lucide:calendar-range",
            iconColor: "#3b82f6"
        }, {
            value: "30days",
            label: "Last Month",
            description: "Past 30 days",
            icon: "lucide:calendar",
            iconColor: "#8b5cf6"
        }, {
            value: "365days",
            label: "Last Year",
            description: "Past 365 days",
            icon: "lucide:calendar-clock",
            iconColor: "#f59e0b"
        }, {
            value: "custom",
            label: "Custom Range...",
            description: "Pick specific dates",
            icon: "lucide:calendar-search",
            iconColor: "#f97316"
        }]
          , searchMatchModeOptions = [{
            value: "OR",
            label: "Any (OR)",
            description: "Videos matching at least one filter"
        }, {
            value: "AND",
            label: "All (AND)",
            description: "Videos must match every filter"
        }]
          , featuredModelOptions = computed( () => [{
            value: "",
            label: "None",
            description: "Show all models"
        }, ...selectedStarsTags.value.map(model => ({
            value: model,
            label: model,
            description: "Featured model"
        }))]);
        function setPillFilter(val) {
            pillFilter.value !== val && (!user.value && ["favorites", "watched", "recommended", "subscribed"].includes(val) ? pillFilter.value = "all" : pillFilter.value = val,
            pending.value = !0,
            accumulatedVideos.value = [],
            nextFeedIndex.value = 0,
            data.value = {
                success: !1,
                data: [],
                pagination: {
                    hasNext: !1,
                    hasPrev: !1
                }
            },
            onFilterChange())
        }
        const quickTagFilters = [{
            tag: "HMV",
            label: "HMV",
            icon: "lucide:music"
        }, {
            tag: "TikTok",
            label: "TikTok",
            icon: "lucide:smartphone"
        }, {
            tag: "Hypno",
            label: "Hypno",
            icon: "lucide:sparkles"
        }, {
            tag: "Korean BJ",
            label: "Korean BJ",
            icon: "lucide:tv"
        }];
        function isQuickTagActive(tag) {
            return selectedTags.value.some(t => t.toLowerCase() === tag.toLowerCase())
        }
        function toggleQuickTag(tag) {
            const lowerTag = tag.toLowerCase()
              , isCurrentlyActive = selectedTags.value.some(t => t.toLowerCase() === lowerTag)
              , quickTagNames = quickTagFilters.map(q => q.tag.toLowerCase());
            selectedTags.value = selectedTags.value.filter(t => !quickTagNames.includes(t.toLowerCase())),
            isCurrentlyActive || selectedTags.value.push(tag),
            onFilterChange()
        }
        const showAdvanced = ref(!1)
          , tagInput = ref("")
          , starsInput = ref("")
          , selectedTags = ref([])
          , selectedStarsTags = ref([])
          , selectedMusicTags = ref([])
          , musicArtist = ref("")
          , musicSong = ref("")
          , creatorFilter = ref("")
          , selectedCreators = ref([])
          , excludedTags = ref([])
          , excludedStars = ref([])
          , excludedMusicTags = ref([])
          , excludedCreators = ref([])
          , excludeTagInput = ref("")
          , excludeStarsInput = ref("")
          , excludeCreatorFilter = ref("")
          , showExclusions = ref(!1)
          , ratingRange = ref({
            min: null,
            max: null
        })
          , viewsRange = ref({
            min: null,
            max: null
        })
          , contentTypeFilters = ref({
            includeGay: !1,
            includeTrans: !1,
            includeVoiceOver: !1,
            includeRemix: !1,
            includeExtreme: !1,
            includePromotional: !1,
            includeExplicit: !1,
            nonNudeOnly: !1,
            watchedOnly: !1,
            funscriptOnly: !1,
            subscribedOnly: !1,
            favoritesOnly: !1
        });
        function cycleContentFilter(key) {
            const current = contentTypeFilters.value[key];
            current === !1 ? contentTypeFilters.value[key] = "include" : current === "include" ? contentTypeFilters.value[key] = "exclude" : contentTypeFilters.value[key] = !1
        }
        function contentChipClass(key, includeColor) {
            const state = contentTypeFilters.value[key];
            return state === "include" ? includeColor : state === "exclude" ? "bg-red-500/10 border-red-500/40 text-red-400" : "bg-[#1A1A1A] border-[#2A2A2A] text-gray-400 hover:border-[#3A3A3A]"
        }
        function addTag() {
            const v = tagInput.value.trim();
            v && !selectedTags.value.some(t => t.toLowerCase() === v.toLowerCase()) && (selectedTags.value.push(v),
            tagInput.value = "")
        }
        function removeTag(t) {
            selectedTags.value = selectedTags.value.filter(x => x !== t),
            onFilterChange()
        }
        function addStarsTag() {
            const v = starsInput.value.trim();
            v && !selectedStarsTags.value.some(t => t.toLowerCase() === v.toLowerCase()) && (selectedStarsTags.value.push(v),
            starsInput.value = "")
        }
        function removeStarsTag(t) {
            selectedStarsTags.value = selectedStarsTags.value.filter(x => x !== t),
            featuredModel.value === t && (featuredModel.value = ""),
            onFilterChange()
        }
        function removeMusicTag(t) {
            selectedMusicTags.value = selectedMusicTags.value.filter(x => x !== t),
            onFilterChange()
        }
        function handleMusicChipAdd(tag) {
            tag && (selectedMusicTags.value.some(t => t.toLowerCase() === tag.toLowerCase()) || selectedMusicTags.value.push(tag),
            onFilterChange())
        }
        function addCreatorToList() {
            const creator = creatorFilter.value.trim();
            creator && (selectedCreators.value.some(c => c.toLowerCase() === creator.toLowerCase()) || selectedCreators.value.push(creator),
            creatorFilter.value = "")
        }
        function removeCreator(c) {
            selectedCreators.value = selectedCreators.value.filter(x => x !== c),
            onFilterChange()
        }
        function addExcludeTag() {
            const v = excludeTagInput.value.trim();
            v && !excludedTags.value.some(t => t.toLowerCase() === v.toLowerCase()) && (excludedTags.value.push(v),
            excludeTagInput.value = "",
            onFilterChange())
        }
        function removeExcludeTag(t) {
            excludedTags.value = excludedTags.value.filter(x => x !== t),
            onFilterChange()
        }
        function addExcludeStar() {
            const v = excludeStarsInput.value.trim();
            v && !excludedStars.value.some(t => t.toLowerCase() === v.toLowerCase()) && (excludedStars.value.push(v),
            excludeStarsInput.value = "",
            onFilterChange())
        }
        function removeExcludeStar(t) {
            excludedStars.value = excludedStars.value.filter(x => x !== t),
            onFilterChange()
        }
        function handleExcludeMusicChipAdd(tag) {
            tag && (excludedMusicTags.value.some(t => t.toLowerCase() === tag.toLowerCase()) || excludedMusicTags.value.push(tag),
            onFilterChange())
        }
        function removeExcludeMusic(t) {
            excludedMusicTags.value = excludedMusicTags.value.filter(x => x !== t),
            onFilterChange()
        }
        function addExcludeCreatorToList() {
            const creator = excludeCreatorFilter.value.trim();
            creator && (excludedCreators.value.some(c => c.toLowerCase() === creator.toLowerCase()) || excludedCreators.value.push(creator),
            excludeCreatorFilter.value = "",
            onFilterChange())
        }
        function removeExcludeCreator(c) {
            excludedCreators.value = excludedCreators.value.filter(x => x !== c),
            onFilterChange()
        }
        const hasExclusions = computed( () => excludedTags.value.length > 0 || excludedStars.value.length > 0 || excludedMusicTags.value.length > 0 || excludedCreators.value.length > 0)
          , totalExclusions = computed( () => excludedTags.value.length + excludedStars.value.length + excludedMusicTags.value.length + excludedCreators.value.length)
          , activeFilterCount = computed( () => {
            let c = 0;
            selectedTags.value.length && c++,
            selectedStarsTags.value.length && c++,
            selectedMusicTags.value.length && c++,
            selectedQuality.value.length && c++,
            selectedAspect.value.length && c++,
            selectedDate.value && c++,
            (durationRange.value?.min && durationRange.value.min > 0 || durationRange.value?.max && durationRange.value.max < 180) && c++,
            featuredModel.value && c++,
            selectedCreators.value.length && c++,
            (ratingRange.value?.min && ratingRange.value.min > 0 || ratingRange.value?.max && ratingRange.value.max < 100) && c++,
            (viewsRange.value?.min !== null || viewsRange.value?.max !== null) && c++,
            (excludedTags.value.length || excludedStars.value.length || excludedMusicTags.value.length || excludedCreators.value.length) && c++;
            const ctf = contentTypeFilters.value;
            return (ctf.includeGay !== !1 || ctf.includeTrans !== !1 || ctf.includeVoiceOver !== !1 || ctf.includeRemix !== !1 || ctf.includeExtreme !== !1 || ctf.includePromotional !== !1 || ctf.includeExplicit !== !1 || ctf.nonNudeOnly !== !1 || ctf.watchedOnly !== !1 || ctf.funscriptOnly !== !1 || ctf.subscribedOnly !== !1 || ctf.favoritesOnly !== !1) && c++,
            c
        }
        );
        function getBrowseFilters() {
            const filters = {};
            pillFilter.value !== "all" && (filters.pillFilter = pillFilter.value),
            selectedSort.value !== "-releaseDate" && (filters.sort = selectedSort.value),
            selectedTags.value.length && (filters.tags = [...selectedTags.value]),
            selectedStarsTags.value.length && (filters.stars = [...selectedStarsTags.value]),
            selectedMusicTags.value.length && (filters.musicTags = [...selectedMusicTags.value]),
            selectedCreators.value.length && (filters.creators = [...selectedCreators.value]),
            featuredModel.value && (filters.featuredModel = featuredModel.value),
            selectedQuality.value.length && (filters.quality = [...selectedQuality.value]),
            selectedAspect.value.length && (filters.aspect = [...selectedAspect.value]),
            selectedDate.value && (filters.date = selectedDate.value),
            customDateFrom.value && (filters.customDateFrom = customDateFrom.value),
            customDateTo.value && (filters.customDateTo = customDateTo.value),
            durationRange.value.min !== null && (filters.minDuration = durationRange.value.min),
            durationRange.value.max !== null && (filters.maxDuration = durationRange.value.max),
            ratingRange.value.min !== null && (filters.minRating = ratingRange.value.min),
            ratingRange.value.max !== null && (filters.maxRating = ratingRange.value.max),
            viewsRange.value.min !== null && (filters.minViews = viewsRange.value.min),
            viewsRange.value.max !== null && (filters.maxViews = viewsRange.value.max),
            searchMatchMode.value !== "OR" && (filters.tagMode = searchMatchMode.value),
            includeSimilarTags.value && (filters.expandTags = !0),
            excludedTags.value.length && (filters.excludeTags = [...excludedTags.value]),
            excludedStars.value.length && (filters.excludeStars = [...excludedStars.value]),
            excludedMusicTags.value.length && (filters.excludeMusicTags = [...excludedMusicTags.value]),
            excludedCreators.value.length && (filters.excludeCreators = [...excludedCreators.value]);
            const ctf = contentTypeFilters.value;
            for (const [key,val] of Object.entries(ctf))
                val !== !1 && (filters[key] = val);
            return filters
        }
        function loadSavedFilters(filters) {
            clearAllFilters_noApply(),
            filters.pillFilter && (pillFilter.value = filters.pillFilter),
            filters.sort && (selectedSort.value = filters.sort),
            filters.tags?.length && (selectedTags.value = [...filters.tags]),
            filters.stars?.length && (selectedStarsTags.value = [...filters.stars]),
            filters.musicTags?.length && (selectedMusicTags.value = [...filters.musicTags]),
            filters.creators?.length && (selectedCreators.value = [...filters.creators]),
            filters.featuredModel && (featuredModel.value = filters.featuredModel),
            filters.quality?.length && (selectedQuality.value = [...filters.quality]),
            filters.aspect?.length && (selectedAspect.value = [...filters.aspect]),
            filters.date && (selectedDate.value = filters.date),
            filters.customDateFrom && (customDateFrom.value = filters.customDateFrom),
            filters.customDateTo && (customDateTo.value = filters.customDateTo),
            filters.minDuration != null && (durationRange.value.min = filters.minDuration),
            filters.maxDuration != null && (durationRange.value.max = filters.maxDuration),
            filters.minRating != null && (ratingRange.value.min = filters.minRating),
            filters.maxRating != null && (ratingRange.value.max = filters.maxRating),
            filters.minViews != null && (viewsRange.value.min = filters.minViews),
            filters.maxViews != null && (viewsRange.value.max = filters.maxViews),
            filters.tagMode && (searchMatchMode.value = filters.tagMode),
            filters.expandTags && (includeSimilarTags.value = !0),
            filters.excludeTags?.length && (excludedTags.value = [...filters.excludeTags]),
            filters.excludeStars?.length && (excludedStars.value = [...filters.excludeStars]),
            filters.excludeMusicTags?.length && (excludedMusicTags.value = [...filters.excludeMusicTags]),
            filters.excludeCreators?.length && (excludedCreators.value = [...filters.excludeCreators]),
            (filters.excludeTags?.length || filters.excludeStars?.length || filters.excludeMusicTags?.length || filters.excludeCreators?.length) && (showExclusions.value = !0);
            const ctfKeys = Object.keys(contentTypeFilters.value);
            for (const key of ctfKeys)
                filters[key] && (contentTypeFilters.value[key] = filters[key]);
            showAdvanced.value = !0,
            onFilterChange()
        }
        function clearAllFilters_noApply() {
            selectedTags.value = [],
            selectedStarsTags.value = [],
            selectedMusicTags.value = [],
            musicArtist.value = "",
            musicSong.value = "",
            tagInput.value = "",
            starsInput.value = "",
            selectedQuality.value = [],
            selectedAspect.value = [],
            selectedDate.value = "",
            durationRange.value = {
                min: null,
                max: null
            },
            customDateFrom.value = "",
            customDateTo.value = "",
            searchMatchMode.value = "OR",
            includeSimilarTags.value = !1,
            featuredModel.value = "",
            creatorFilter.value = "",
            selectedCreators.value = [],
            excludedTags.value = [],
            excludedStars.value = [],
            excludedMusicTags.value = [],
            excludedCreators.value = [],
            excludeTagInput.value = "",
            excludeStarsInput.value = "",
            excludeCreatorFilter.value = "",
            ratingRange.value = {
                min: null,
                max: null
            },
            viewsRange.value = {
                min: null,
                max: null
            },
            contentTypeFilters.value = {
                includeGay: !1,
                includeTrans: !1,
                includeVoiceOver: !1,
                includeRemix: !1,
                includeExtreme: !1,
                includePromotional: !1,
                includeExplicit: !1,
                nonNudeOnly: !1,
                watchedOnly: !1,
                funscriptOnly: !1,
                subscribedOnly: !1,
                favoritesOnly: !1
            }
        }
        function clearAllFilters() {
            selectedTags.value = [],
            selectedStarsTags.value = [],
            selectedMusicTags.value = [],
            musicArtist.value = "",
            musicSong.value = "",
            tagInput.value = "",
            starsInput.value = "",
            selectedQuality.value = [],
            selectedAspect.value = [],
            selectedDate.value = "",
            durationRange.value = {
                min: null,
                max: null
            },
            customDateFrom.value = "",
            customDateTo.value = "",
            searchMatchMode.value = "OR",
            featuredModel.value = "",
            creatorFilter.value = "",
            selectedCreators.value = [],
            excludedTags.value = [],
            excludedStars.value = [],
            excludedMusicTags.value = [],
            excludedCreators.value = [],
            excludeTagInput.value = "",
            excludeStarsInput.value = "",
            excludeCreatorFilter.value = "",
            ratingRange.value = {
                min: null,
                max: null
            },
            viewsRange.value = {
                min: null,
                max: null
            },
            contentTypeFilters.value = {
                includeGay: !1,
                includeTrans: !1,
                includeVoiceOver: !1,
                includeRemix: !1,
                includeExtreme: !1,
                includePromotional: !1,
                includeExplicit: !1,
                nonNudeOnly: !1,
                watchedOnly: !1,
                funscriptOnly: !1,
                subscribedOnly: !1,
                favoritesOnly: !1
            },
            applyFilters()
        }
        function clearCustomDates() {
            customDateFrom.value = "",
            customDateTo.value = ""
        }
        function applyFilters() {
            onFilterChange()
        }
        let musicInputDebounce = null;
        watch([musicArtist, musicSong], ([newArtist,newSong], [oldArtist,oldSong]) => {
            newArtist === oldArtist && newSong === oldSong || (musicInputDebounce && clearTimeout(musicInputDebounce),
            musicInputDebounce = setTimeout( () => {
                onFilterChange(),
                musicInputDebounce = null
            }
            , 500))
        }
        , {
            deep: !1
        }),
        watch( () => contentTypeFilters.value.subscribedOnly, newVal => {
            newVal === "include" && contentTypeFilters.value.favoritesOnly === "include" && (contentTypeFilters.value.favoritesOnly = !1)
        }
        ),
        watch( () => contentTypeFilters.value.favoritesOnly, newVal => {
            newVal === "include" && contentTypeFilters.value.subscribedOnly === "include" && (contentTypeFilters.value.subscribedOnly = !1)
        }
        );
        function getQualityFilter(qualities) {
            if (!qualities || qualities.length === 0)
                return {};
            const ranges = [];
            if (qualities.forEach(quality => {
                switch (quality) {
                case "4K":
                    ranges.push({
                        minHeight: 2160
                    });
                    break;
                case "QHD":
                    ranges.push({
                        minHeight: 1440,
                        maxHeight: 2159
                    });
                    break;
                case "FHD":
                    ranges.push({
                        minHeight: 1080,
                        maxHeight: 1439
                    });
                    break;
                case "HD":
                    ranges.push({
                        minHeight: 720,
                        maxHeight: 1079
                    });
                    break;
                case "SD":
                    ranges.push({
                        maxHeight: 719
                    });
                    break
                }
            }
            ),
            ranges.length === 0)
                return {};
            const hasOpenMax = ranges.some(r => r.minHeight && !r.maxHeight)
              , hasOpenMin = ranges.some(r => r.maxHeight && !r.minHeight)
              , allMins = ranges.map(r => r.minHeight).filter(Boolean)
              , allMaxs = ranges.map(r => r.maxHeight).filter(Boolean)
              , result = {};
            return allMins.length > 0 && !hasOpenMin && (result.minHeight = Math.min(...allMins)),
            allMaxs.length > 0 && !hasOpenMax && (result.maxHeight = Math.max(...allMaxs)),
            result
        }
        function getAspectFilter(aspects) {
            if (!aspects || aspects.length === 0)
                return {};
            const validAspects = aspects.filter(a => a && a.trim());
            return validAspects.length === 0 ? {} : {
                aspect: validAspects.join(",")
            }
        }
        function getDateFilter(date) {
            if (!date)
                return {};
            if (date === "custom") {
                const filters = {};
                if (customDateFrom.value && (filters.uploadDateFrom = new Date(customDateFrom.value).toISOString()),
                customDateTo.value) {
                    const toDate = new Date(customDateTo.value);
                    toDate.setHours(23, 59, 59, 999),
                    filters.uploadDateTo = toDate.toISOString()
                }
                return filters
            }
            const now = new Date;
            let from = null;
            return date === "today" ? from = new Date(now.getFullYear(),now.getMonth(),now.getDate()) : date === "7days" ? from = new Date(now.getTime() - 10080 * 60 * 1e3) : date === "30days" ? from = new Date(now.getTime() - 720 * 60 * 60 * 1e3) : date === "365days" && (from = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1e3)),
            from ? {
                uploadDateFrom: from.toISOString()
            } : {}
        }
        function getDurationFilter() {
            const filters = {};
            let min, max;
            return Array.isArray(durationRange.value) ? [min,max] = durationRange.value : durationRange.value && typeof durationRange.value == "object" ? (min = durationRange.value.min ?? 0,
            max = durationRange.value.max ?? 180) : (min = 0,
            max = 180),
            min > 0 && (filters.durationMin = min * 60),
            max < 180 && (filters.durationMax = max * 60),
            filters
        }
        const videoGridClass = computed( () => {
            switch (videoCardSize.value) {
            case "compact":
                return "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 cols-3-1200 cols-4-1500 gap-3";
            case "dense":
                return "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 cols-3-1200 cols-4-1500 gap-2";
            default:
                return "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 cols-3-1200 cols-4-1500 gap-4"
            }
        }
        )
          , columns = ref(3);
        function evaluateColumns() {
            const w = window.innerWidth;
            w >= 1500 ? columns.value = 4 : w >= 1200 ? columns.value = 3 : w >= 640 ? columns.value = 2 : columns.value = 1
        }
        onMounted( () => {
            evaluateColumns(),
            window.addEventListener("resize", evaluateColumns)
        }
        ),
        onBeforeUnmount( () => window.removeEventListener("resize", evaluateColumns));
        const enrichedVideos = computed( () => {
            const videos = accumulatedVideos.value || [];
            if (!isHydrated.value || !watchDataReady.value)
                return videos;
            const watchProgress = ssrWatchData.value.watchProgress || {};
            return Object.keys(watchProgress).length === 0 ? videos : videos.map(video => {
                const progressData = watchProgress[video._id];
                return progressData ? {
                    ...video,
                    watchProgress: progressData.progress
                } : video
            }
            )
        }
        )
          , displayVideos = computed( () => {
            let list = enrichedVideos.value;
            if (list.length === 0 && accumulatedVideos.value.length > 0 && console.warn("⚠️ displayVideos: enrichedVideos is empty but accumulatedVideos has data:", {
                accumulatedLength: accumulatedVideos.value.length,
                isHydrated: isHydrated.value,
                watchDataReady: watchDataReady.value
            }),
            user.value && isHydrated.value && contentFiltersInitialized.value) {
                const originalLength = list.length
                  , filteredList = list.filter(video => !shouldFilterVideo(video))
                  , clientFilteredAmount = originalLength - filteredList.length
                  , totalFiltered = serverFilteredCount.value + clientFilteredAmount;
                totalFiltered > 0 ? (filteredCount.value = totalFiltered,
                showFilteredBanner.value = !0) : (filteredCount.value = 0,
                showFilteredBanner.value = !1),
                list = filteredList
            }
            return list
        }
        )
          , videoChunks = computed( () => {
            const vids = displayVideos.value;
            if (!vids.length)
                return [];
            const cols = columns.value || 3
              , isSupporter = _isAdFree.value
              , videosPerChunk = 10 * cols - (isSupporter ? 0 : NATIVE_AD_COUNT)
              , chunkMap = new Map;
            for (const video of vids) {
                const feedIndex = typeof video?.__feedIndex == "number" ? video.__feedIndex : 0
                  , absoluteChunkIndex = Math.floor(feedIndex / videosPerChunk)
                  , chunkStartIndex = absoluteChunkIndex * videosPerChunk;
                if (!chunkMap.has(absoluteChunkIndex)) {
                    const adPositions = isSupporter ? new Set : getAdPositions(absoluteChunkIndex, videosPerChunk);
                    chunkMap.set(absoluteChunkIndex, {
                        key: `chunk-${absoluteChunkIndex}`,
                        absoluteChunkIndex,
                        chunkStartIndex,
                        logicalChunkSize: videosPerChunk,
                        adPositions,
                        videos: []
                    })
                }
                chunkMap.get(absoluteChunkIndex).videos.push(video)
            }
            const chunks = Array.from(chunkMap.values()).sort( (a, b) => a.absoluteChunkIndex - b.absoluteChunkIndex)
              , lastChunk = chunks[chunks.length - 1];
            if (lastChunk) {
                const n = lastChunk.videos.length;
                if (n > 0) {
                    let trimmed = -1;
                    for (let size = n; size > 0; size--) {
                        const ads = isSupporter ? 0 : Array.from(lastChunk.adPositions).filter(pos => pos < size).length;
                        if ((size + ads) % cols === 0) {
                            trimmed = size;
                            break
                        }
                    }
                    trimmed > 0 && trimmed < n ? (lastChunk.videos = lastChunk.videos.slice(0, trimmed),
                    lastChunk.logicalChunkSize = trimmed) : trimmed <= 0 ? chunks.pop() : lastChunk.logicalChunkSize = n
                }
            }
            return chunks
        }
        )
          , displayPlaylists = computed( () => {
            const list = (homePlaylists.value || []).filter(pl => pl.videos && Array.isArray(pl.videos) && pl.videos.length > 0);
            if (!isHydrated.value)
                return list;
            const cols = columns.value || 1;
            if (list.length === 0)
                return [];
            if (list.length < cols * 2)
                return list;
            const fullCount = Math.floor(list.length / cols) * cols;
            return list.slice(0, fullCount || list.length)
        }
        );
        function cardClass(base) {
            return videoCardSize.value === "compact" ? base.replace("p-4", "p-3") : videoCardSize.value === "dense" ? base.replace("p-4", "p-2") : base
        }
        const skeletonCount = computed( () => Math.min(videosPerPage.value || 24, 12))
          , windowWidth = ref(0)
          , showSeizureText = computed( () => windowWidth.value >= 1800);
        function updateWindowWidth() {
            windowWidth.value = window.innerWidth
        }
        onMounted( () => {
            updateWindowWidth(),
            window.addEventListener("resize", updateWindowWidth),
            user.value && !watchDataReady.value && fetchWatchDataFromApi(),
            Array.isArray(data.value?.data) && data.value.data.length > 0 || Array.isArray(accumulatedVideos.value) && accumulatedVideos.value.length > 0 || (pending.value = !0,
            fetchVideos())
        }
        ),
        onBeforeUnmount( () => {
            window.removeEventListener("resize", updateWindowWidth)
        }
        ),
        onBeforeRouteLeave( () => {
            {
                try {
                    sessionStorage.setItem(scrollMemoryKey, String(window.scrollY || 0))
                } catch {}
                previewDebounceTimer && (clearTimeout(previewDebounceTimer),
                previewDebounceTimer = null),
                stopAllVideoPreviews(),
                Object.values(previewRefs.value).forEach(el => {
                    el && (el.muted = !0,
                    el.volume = 0,
                    el.pause(),
                    el.removeAttribute("src"),
                    el.load())
                }
                ),
                previewingId.value = null,
                previewRefs.value = {},
                previewLoading.value = {}
            }
        }
        ),
        onActivated( () => {
            accumulatedVideos.value.length > 0 && (accumulatedVideos.value = [],
            nextFeedIndex.value = 0,
            hasFetchedOnce.value = !1,
            hasNextPage.value = !0,
            currentPage.value = 1,
            pending.value = !0,
            fetchVideos());
            const stored = sessionStorage.getItem(scrollMemoryKey)
              , y = stored ? parseInt(stored, 10) : 0;
            Number.isFinite(y) && y > 0 && Math.abs((window.scrollY || 0) - y) > 2 && requestAnimationFrame( () => window.scrollTo({
                top: y,
                left: 0,
                behavior: "auto"
            }))
        }
        );
        async function fetchVideos(append=!1) {
            if (pillFilter.value === "playlists")
                return fetchHomePlaylists();
            append ? isLoadingMore.value = !0 : pending.value = !0,
            error.value = null;
            try {
                const qualityFilter = getQualityFilter(selectedQuality.value)
                  , aspectFilter = getAspectFilter(selectedAspect.value)
                  , dateFilter = getDateFilter(selectedDate.value)
                  , durationFilter = getDurationFilter()
                  , query = {
                    limit: videosPerPage.value,
                    sort: selectedSort.value,
                    page: currentPage.value,
                    ...append && infiniteScrolling.value ? {
                        skipCount: !0
                    } : {},
                    ...qualityFilter,
                    ...aspectFilter,
                    ...dateFilter,
                    ...durationFilter
                };
                query.tagMode = searchMatchMode.value,
                query.expandTags = searchMatchMode.value === "AND" ? "false" : includeSimilarTags.value ? "true" : "false",
                selectedTags.value.length && (query.tags = selectedTags.value.join(",")),
                selectedStarsTags.value.length && (query.stars = selectedStarsTags.value.join(",")),
                featuredModel.value && (query.featuredModel = featuredModel.value),
                selectedMusicTags.value.length && (query.musicTags = selectedMusicTags.value.join(",")),
                selectedCreators.value.length && (query.creators = selectedCreators.value.join(",")),
                excludedTags.value.length && (query.excludeTags = excludedTags.value.join(",")),
                excludedStars.value.length && (query.excludeStars = excludedStars.value.join(",")),
                excludedMusicTags.value.length && (query.excludeMusicTags = excludedMusicTags.value.join(",")),
                excludedCreators.value.length && (query.excludeCreators = excludedCreators.value.join(",")),
                ratingRange.value?.min && ratingRange.value.min > 0 && (query.minRating = ratingRange.value.min),
                ratingRange.value?.max && ratingRange.value.max < 100 && (query.maxRating = ratingRange.value.max),
                viewsRange.value?.min !== null && (query.minViews = viewsRange.value.min),
                viewsRange.value?.max !== null && (query.maxViews = viewsRange.value.max);
                const ctf = contentTypeFilters.value;
                switch (ctf.includeGay === "include" ? query.includeGay = !0 : ctf.includeGay === "exclude" && (query.excludeGay = !0),
                ctf.includeTrans === "include" ? query.includeTrans = !0 : ctf.includeTrans === "exclude" && (query.excludeTrans = !0),
                ctf.includeVoiceOver === "include" ? query.includeVoiceOver = !0 : ctf.includeVoiceOver === "exclude" && (query.excludeVoiceOver = !0),
                ctf.includeRemix === "include" ? query.includeRemix = !0 : ctf.includeRemix === "exclude" && (query.excludeRemix = !0),
                ctf.includeExtreme === "include" ? query.includeExtreme = !0 : ctf.includeExtreme === "exclude" && (query.excludeExtreme = !0),
                ctf.includePromotional === "include" ? query.includePromotional = !0 : ctf.includePromotional === "exclude" && (query.excludePromotional = !0),
                ctf.includeExplicit === "include" ? query.includeExplicit = !0 : ctf.includeExplicit === "exclude" && (query.excludeExplicit = !0),
                ctf.nonNudeOnly === "include" ? query.nonNudeOnly = !0 : ctf.nonNudeOnly === "exclude" && (query.excludeNonNude = !0),
                ctf.watchedOnly === "include" ? query.watchedOnly = !0 : ctf.watchedOnly === "exclude" && (query.excludeWatched = !0),
                ctf.funscriptOnly === "include" ? query.funscriptOnly = !0 : ctf.funscriptOnly === "exclude" && (query.excludeFunscript = !0),
                ctf.subscribedOnly === "include" ? query.subscribedOnly = !0 : ctf.subscribedOnly === "exclude" && (query.excludeSubscribed = !0),
                ctf.favoritesOnly === "include" ? query.favoritesOnly = !0 : ctf.favoritesOnly === "exclude" && (query.excludeFavorites = !0),
                pillFilter.value) {
                case "subscribed":
                    user.value ? query.subscribedOnly = !0 : pillFilter.value = "all";
                    break;
                case "most-viewed":
                    query.sort = "-views";
                    break;
                case "trending":
                    query.sort = "-views",
                    query.trending = !0;
                    break;
                case "popular":
                    query.sort = "-likes";
                    break;
                case "favorites":
                    query.favoritesOnly = !0;
                    break;
                case "watched":
                    query.watchedOnly = !0;
                    break;
                case "recommended":
                    query.personalizedOnly = !0;
                    break;
                case "playlists":
                    break;
                default:
                    break
                }
                const response = await $fetch("/api/videos", {
                    query
                });
                if (data.value = response,
                serverFilteredCount.value = response && typeof response.filteredCount == "number" ? response.filteredCount : 0,
                infiniteScrolling.value && append) {
                    const newVideos = response?.data || [];
                    if (!Array.isArray(newVideos)) {
                        console.error("❌ Response data is not an array:", newVideos),
                        error.value = "Invalid response format from server";
                        return
                    }
                    Array.isArray(accumulatedVideos.value) || (console.warn("⚠️ accumulatedVideos is not an array, resetting to empty array"),
                    accumulatedVideos.value = [],
                    nextFeedIndex.value = 0);
                    const existingIds = new Set(accumulatedVideos.value.map(v => v._id || v.id))
                      , uniqueNewVideos = newVideos.filter(v => !existingIds.has(v._id || v.id));
                    accumulatedVideos.value = [...accumulatedVideos.value, ...assignFeedIndices(uniqueNewVideos)]
                } else {
                    const newVideos = response?.data || [];
                    if (!Array.isArray(newVideos)) {
                        console.error("❌ Response data is not an array:", newVideos),
                        error.value = "Invalid response format from server";
                        return
                    }
                    accumulatedVideos.value = assignFeedIndices([...newVideos], !0),
                    data.value = response
                }
                if (response && response.pagination && typeof response.pagination == "object") {
                    const {page, totalPages: tp, hasNext} = response.pagination;
                    currentPage.value = page || currentPage.value,
                    tp && tp > 0 && (totalPages.value = tp),
                    typeof hasNext == "boolean" ? hasNextPage.value = hasNext : infiniteScrolling.value || (hasNextPage.value = currentPage.value < totalPages.value)
                } else
                    console.warn("⚠️ No pagination info in response, keeping existing values"),
                    (!totalPages.value || totalPages.value < 1) && (totalPages.value = 1),
                    infiniteScrolling.value || (hasNextPage.value = currentPage.value < totalPages.value);
                hasFetchedOnce.value = !0
            } catch (err) {
                console.error("❌ Error in fetchVideos:", err),
                console.error("Error details:", {
                    message: err?.message,
                    data: err?.data,
                    statusCode: err?.statusCode,
                    statusMessage: err?.statusMessage,
                    stack: err?.stack
                }),
                error.value = err
            } finally {
                pending.value = !1,
                append && (isLoadingMore.value = !1)
            }
        }
        function onFilterChange() {
            currentPage.value = 1,
            accumulatedVideos.value = [],
            nextFeedIndex.value = 0,
            hasNextPage.value = !0,
            hasFetchedOnce.value = !1,
            pending.value = !0,
            fetchVideos()
        }
        async function loadMore() {
            !infiniteScrolling.value || pending.value || isLoadingMore.value || !hasMore.value || (currentPage.value += 1,
            await fetchVideos(!0),
            trimAccumulatedItems())
        }
        function handleScrollToTop() {
            hasBeenTrimmed.value && infiniteScrolling.value && (currentPage.value = 1,
            accumulatedVideos.value = [],
            nextFeedIndex.value = 0,
            hasNextPage.value = !0,
            resetTrimState(),
            fetchVideos(!1))
        }
        const {sentinel} = useInfiniteScroll({
            enabled: infiniteScrolling,
            loading: pending,
            hasMore,
            onLoadMore: loadMore
        });
        let infiniteScrollingUserChanged = !1;
        watch(infiniteScrolling, (newValue, oldValue) => {
            if (!(newValue === oldValue || oldValue === void 0)) {
                if (hasFetchedOnce.value && !infiniteScrollingUserChanged) {
                    infiniteScrollingUserChanged = !0;
                    return
                }
                infiniteScrollingUserChanged = !0,
                currentPage.value = 1,
                newValue && (accumulatedVideos.value = [],
                nextFeedIndex.value = 0,
                hasNextPage.value = !0,
                hasFetchedOnce.value = !1),
                fetchVideos()
            }
        }
        , {
            flush: "post"
        });
        function goToPage(page) {
            if (!(page < 1 || page > totalPages.value || page === currentPage.value) && (currentPage.value = page,
            fetchVideos(),
            typeof window < "u")) {
                const mainSection = document.querySelector(".mb-12");
                mainSection ? mainSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                }) : window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                })
            }
        }
        function skipToPage() {
            skipToPageInput.value && skipToPageInput.value >= 1 && skipToPageInput.value <= totalPages.value && (goToPage(skipToPageInput.value),
            skipToPageInput.value = null)
        }
        const visiblePages = computed( () => {
            const pages = [];
            let start = Math.max(1, currentPage.value - 2)
              , end = Math.min(totalPages.value, currentPage.value + 2);
            end - start < 4 && (start === 1 && (end = Math.min(totalPages.value, start + 4)),
            end === totalPages.value && (start = Math.max(1, end - 4)));
            for (let i = start; i <= end; i++)
                pages.push(i);
            return pages
        }
        );
        [__temp,__restore] = withAsyncContext(async () => callOnce("fetchInitialVideos", async () => {
            Array.isArray(data.value?.data) && data.value.data.length > 0 || Array.isArray(accumulatedVideos.value) && accumulatedVideos.value.length > 0 || await fetchVideos()
        }
        , "$CVlYSUTFth")),
        await __temp,
        __restore(),
        syncWatchDataFromSession(),
        watch( () => user.value, currentUser => {
            syncWatchDataFromSession(currentUser)
        }
        );
        const authState = useAuth()
          , authInitialized = computed( () => authState?.initialized?.value ?? !1)
          , isLoggedIn = computed( () => authState?.isLoggedIn?.value ?? !1);
        let userFeaturesInitialized = !1;
        async function fetchUserFavorites() {
            if (!user.value) {
                favoritedVideos.value = new Set;
                return
            }
            try {
                const response = await $fetch("/api/users/favorite-ids");
                favoritedVideos.value = new Set(response.favorites || [])
            } catch (error2) {
                console.error("Failed to fetch favorite IDs:", error2),
                favoritedVideos.value = new Set
            }
        }
        watch([user, authInitialized, isLoggedIn], ([newUser,isAuthInit,loggedIn], [oldUser]) => {
            newUser && isAuthInit && loggedIn && !userFeaturesInitialized && (userFeaturesInitialized = !0,
            fetchUserFavorites(),
            initPersonalization(),
            initializeContentFilters(),
            fetchWatchedVideoIds()),
            !newUser && oldUser && (userFeaturesInitialized = !1,
            favoritedVideos.value = new Set)
        }
        , {
            immediate: !0
        });
        async function fetchHomePlaylists() {
            pendingPlaylists.value = !0,
            playlistsError.value = null;
            try {
                const response = await $fetch("/api/playlists", {
                    query: {
                        isPublic: !0,
                        limit: videosPerPage.value || 24,
                        sort: "-createdAt"
                    }
                });
                response?.success ? homePlaylists.value = response.data || [] : homePlaylists.value = []
            } catch (e) {
                playlistsError.value = e?.data?.statusMessage || e?.message || "Unknown error",
                homePlaylists.value = []
            } finally {
                pendingPlaylists.value = !1
            }
        }
        let videosPerPageUserChanged = !1;
        {
            watch(videosPerPage, (newValue, oldValue) => {
                if (newValue !== oldValue) {
                    if (hasFetchedOnce.value && !videosPerPageUserChanged) {
                        videosPerPageUserChanged = !0;
                        return
                    }
                    videosPerPageUserChanged = !0,
                    currentPage.value = 1,
                    accumulatedVideos.value = [],
                    nextFeedIndex.value = 0,
                    hasNextPage.value = !0,
                    hasFetchedOnce.value = !1,
                    fetchVideos()
                }
            }
            );
            const route = useRoute();
            watch( () => route.path, (newPath, oldPath) => {
                newPath === "/" && oldPath && oldPath !== "/" && hasFetchedOnce.value && (console.log("🔄 [index] Navigated back to home, refetching videos"),
                currentPage.value = 1,
                accumulatedVideos.value = [],
                nextFeedIndex.value = 0,
                hasNextPage.value = !0,
                pending.value = !0,
                fetchVideos())
            }
            )
        }
        function handleVideosPerPageChanged() {
            currentPage.value = 1,
            accumulatedVideos.value = [],
            nextFeedIndex.value = 0,
            hasNextPage.value = !0,
            hasFetchedOnce.value = !1,
            fetchVideos()
        }
        onMounted( () => window.addEventListener("videos-per-page-changed", handleVideosPerPageChanged)),
        onBeforeUnmount( () => window.removeEventListener("videos-per-page-changed", handleVideosPerPageChanged));
        function onPreviewLoadStart(id) {
            setPreviewLoading(id, !0)
        }
        function onPreviewWaiting(id) {
            setPreviewLoading(id, !0)
        }
        function onPreviewLoadedData(id) {
            setPreviewLoading(id, !1)
        }
        function onPreviewCanPlay(id) {
            setPreviewLoading(id, !1)
        }
        function onPreviewLoadedMeta(id) {}
        function onPreviewCanPlayThrough(id) {
            setPreviewLoading(id, !1)
        }
        function onPreviewPlay(id) {
            setPreviewLoading(id, !1)
        }
        function onPreviewPlaying(id) {
            setPreviewLoading(id, !1)
        }
        function onPreviewTimeUpdate(id, _e) {
            setPreviewLoading(id, !1)
        }
        const failedAvatars = ref(new Set);
        function onAvatarError(videoId) {
            failedAvatars.value.add(videoId)
        }
        function onPreviewError(id, e) {
            console.error("Preview video error for id", id, e),
            setPreviewLoading(id, !1),
            previewingId.value === id && (previewingId.value = null)
        }
        function isNewVideo(uploadDate) {
            const uploaded = new Date(uploadDate);
            return (new Date().getTime() - uploaded.getTime()) / (1e3 * 60 * 60) <= 24
        }
        function isTrendingVideo(views, uploadDate) {
            const uploaded = new Date(uploadDate)
              , daysOld = (new Date().getTime() - uploaded.getTime()) / (1e3 * 60 * 60 * 24);
            return daysOld <= 1 ? views >= 1e3 : daysOld <= 7 ? views >= 5e3 : daysOld <= 30 ? views >= 2e4 : !1
        }
        function getResolutionTag(width, height) {
            return height >= 4320 ? "8K" : height >= 2160 ? "4K" : height >= 1440 ? "QHD" : height >= 1080 ? "FHD" : height >= 720 ? "HD" : "SD"
        }
        function getResolutionClass(width, height) {
            switch (getResolutionTag(width, height)) {
            case "8K":
                return "bg-gradient-to-r from-orange-700/95 to-red-700/95 text-white border border-orange-500/50 shadow-lg";
            case "4K":
                return "bg-gradient-to-r from-orange-600/95 to-red-600/95 text-white border border-orange-400/50 shadow-lg";
            case "QHD":
                return "bg-gradient-to-r from-orange-600/95 to-amber-600/95 text-white border border-orange-400/50 shadow-lg";
            case "FHD":
                return "bg-gradient-to-r from-orange-600/95 to-amber-600/95 text-white border border-orange-400/50 shadow-lg";
            case "HD":
                return "bg-gradient-to-r from-amber-600/95 to-yellow-600/95 text-white border border-amber-400/50 shadow-lg";
            case "SD":
                return "bg-gradient-to-r from-amber-700/95 to-orange-800/95 text-gray-200 border border-amber-500/50 shadow-lg";
            default:
                return "bg-gradient-to-r from-gray-600/95 to-gray-700/95 text-gray-200 border border-gray-500/50 shadow-lg"
            }
        }
        function getAspectRatio(width, height) {
            if (!width || !height)
                return "N/A";
            const ratio = width / height
              , commonRatios = [{
                ratio: 16 / 9,
                label: "16:9"
            }, {
                ratio: 4 / 3,
                label: "4:3"
            }, {
                ratio: 1 / 1,
                label: "1:1"
            }, {
                ratio: 9 / 16,
                label: "9:16"
            }, {
                ratio: 21 / 9,
                label: "21:9"
            }, {
                ratio: 3 / 2,
                label: "3:2"
            }, {
                ratio: 5 / 4,
                label: "5:4"
            }, {
                ratio: 2 / 1,
                label: "2:1"
            }];
            for (const commonRatio of commonRatios)
                if (Math.abs(ratio - commonRatio.ratio) / commonRatio.ratio < .05)
                    return commonRatio.label;
            const gcd = (a, b) => b === 0 ? a : gcd(b, a % b)
              , divisor = gcd(width, height)
              , w = width / divisor
              , h = height / divisor;
            return w > 50 || h > 50 ? (width / height).toFixed(2) + ":1" : `${w}:${h}`
        }
        function formatDate(dateString) {
            const date = new Date(dateString)
              , diffTime = Math.abs(new Date().getTime() - date.getTime())
              , diffMinutes = Math.floor(diffTime / (1e3 * 60))
              , diffHours = Math.floor(diffTime / (1e3 * 60 * 60))
              , diffDays = Math.floor(diffTime / (1e3 * 60 * 60 * 24))
              , diffWeeks = Math.floor(diffDays / 7)
              , diffMonths = Math.floor(diffDays / 30)
              , diffYears = Math.floor(diffDays / 365);
            return diffMinutes < 1 ? "Just now" : diffMinutes < 60 ? `${diffMinutes}m ago` : diffHours < 24 ? `${diffHours}h ago` : diffDays < 7 ? `${diffDays}d ago` : diffWeeks < 5 ? `${diffWeeks}w ago` : diffMonths < 12 ? `${diffMonths}mo ago` : `${diffYears}y ago`
        }
        function formatViews(views) {
            return views >= 1e6 ? (views / 1e6).toFixed(1).replace(/\.0$/, "") + "M" : views >= 1e3 ? (views / 1e3).toFixed(1).replace(/\.0$/, "") + "K" : views.toString()
        }
        function getUploaderNameColor(video) {
            const ranks = video.uploaderRanks;
            return !ranks || ranks.length === 0 ? "text-gray-400" : ranks.includes("Admin") ? "text-red-400" : ranks.includes("Moderator") ? "text-purple-400" : ranks.includes("Supporter") ? "bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent font-semibold" : "text-gray-400"
        }
        function getUploaderLinkColor(video) {
            const ranks = video.uploaderRanks;
            return !ranks || ranks.length === 0 ? "text-gray-400 hover:text-orange-400" : ranks.includes("Admin") ? "text-red-400 hover:text-red-300" : ranks.includes("Moderator") ? "text-purple-400 hover:text-purple-300" : ranks.includes("Supporter") ? "" : "text-gray-400 hover:text-orange-400"
        }
        function getWatchedInfo(videoId) {
            if (!watchDataReady.value)
                return {
                    watched: !1
                };
            if (ssrWatchData.value.watchedVideos[videoId])
                return {
                    watched: !0,
                    watchedAt: ssrWatchData.value.watchedVideos[videoId]
                };
            if (!user.value?.watchHistory)
                return {
                    watched: !1
                };
            const watchEntry = user.value.watchHistory.find(entry => entry.videoId === videoId);
            return {
                watched: !!watchEntry,
                watchedAt: watchEntry?.watchedAt
            }
        }
        function formatWatchedTime(watchedAt) {
            const date = new Date(watchedAt)
              , diffTime = Math.abs(new Date().getTime() - date.getTime())
              , diffMinutes = Math.floor(diffTime / (1e3 * 60))
              , diffHours = Math.floor(diffTime / (1e3 * 60 * 60))
              , diffDays = Math.floor(diffTime / (1e3 * 60 * 60 * 24))
              , diffWeeks = Math.floor(diffDays / 7)
              , diffMonths = Math.floor(diffDays / 30);
            return diffMinutes < 60 ? `Seen ${diffMinutes}m ago` : diffHours < 24 ? `Seen ${diffHours}h ago` : diffDays < 7 ? `Seen ${diffDays}d ago` : diffWeeks < 5 ? `Seen ${diffWeeks}w ago` : diffMonths < 12 ? `Seen ${diffMonths}mo ago` : "Seen long ago"
        }
        function getTimeRemaining(duration, progress) {
            if (!duration || progress <= 0 || progress >= 95)
                return "";
            const parts = duration.split(":").map(p => parseInt(p, 10));
            let totalSeconds = 0;
            if (parts.length === 2 && parts[0] !== void 0 && parts[1] !== void 0 ? totalSeconds = parts[0] * 60 + parts[1] : parts.length === 3 && parts[0] !== void 0 && parts[1] !== void 0 && parts[2] !== void 0 && (totalSeconds = parts[0] * 3600 + parts[1] * 60 + parts[2]),
            totalSeconds === 0)
                return "";
            const remainingSeconds = Math.round(totalSeconds * (100 - progress) / 100);
            if (remainingSeconds < 60)
                return `${remainingSeconds}s left`;
            if (remainingSeconds < 3600)
                return `${Math.ceil(remainingSeconds / 60)}m left`;
            {
                const hours = Math.floor(remainingSeconds / 3600)
                  , mins = Math.ceil(remainingSeconds % 3600 / 60);
                return `${hours}h ${mins}m left`
            }
        }
        return (_ctx, _cache) => {
            const _component_MusicChipSelector = __nuxt_component_0
              , _component_CreatorAutocompleteInput = __nuxt_component_1
              , _component_SavedSearches = __nuxt_component_2
              , _component_NativeAdCard = __nuxt_component_3;
            return openBlock(),
            createElementBlock("div", _hoisted_1, [createBaseVNode("div", _hoisted_2, [createBaseVNode("h1", null, toDisplayString(unref(homeSite).homeTitle), 1), createBaseVNode("p", null, toDisplayString(unref(homeSite).description), 1)]), createVNode(AnnouncementBanner, {
                ref_key: "announcementBannerRef",
                ref: announcementBannerRef
            }, null, 512), hasActiveAnnouncements.value ? createCommentVNode("", !0) : (openBlock(),
            createElementBlock(Fragment, {
                key: 0
            }, [ongoingEvent.value && !eventBannerDismissed.value ? (openBlock(),
            createElementBlock("div", _hoisted_3, [createBaseVNode("button", {
                class: "ongoing-event-banner__dismiss",
                onClick: withModifiers(dismissEventBanner, ["stop"]),
                title: "Dismiss"
            }, [createVNode(unref(Icon), {
                name: "lucide:x",
                size: "16"
            })]), _cache[59] || (_cache[59] = createBaseVNode("div", {
                class: "ongoing-event-banner__pulse"
            }, null, -1)), createBaseVNode("div", _hoisted_4, [createVNode(unref(NuxtLink), {
                to: `/events/${ongoingEvent.value._id}`,
                class: "ongoing-event-banner__event-link"
            }, {
                default: withCtx( () => [createBaseVNode("div", _hoisted_5, [createVNode(unref(Icon), {
                    name: "lucide:zap",
                    size: "22"
                })]), createBaseVNode("div", _hoisted_6, [_cache[57] || (_cache[57] = createBaseVNode("p", {
                    class: "ongoing-event-banner__label"
                }, "Event live now", -1)), createBaseVNode("p", _hoisted_7, toDisplayString(ongoingEvent.value.title), 1), createBaseVNode("p", _hoisted_8, [_cache[55] || (_cache[55] = createTextVNode("Submit your entry on the ", -1)), createVNode(unref(NuxtLink), {
                    to: "/upload",
                    class: "underline",
                    onClick: _cache[0] || (_cache[0] = withModifiers( () => {}
                    , ["stop"]))
                }, {
                    default: withCtx( () => [..._cache[54] || (_cache[54] = [createTextVNode("Upload page", -1)])]),
                    _: 1
                }), _cache[56] || (_cache[56] = createTextVNode(" →", -1))])])]),
                _: 1
            }, 8, ["to"]), createVNode(unref(NuxtLink), {
                to: "/upload",
                class: "ongoing-event-banner__badge"
            }, {
                default: withCtx( () => [..._cache[58] || (_cache[58] = [createTextVNode("Upload page", -1)])]),
                _: 1
            })])])) : createCommentVNode("", !0)], 64)), createVNode(InfiniteScrollMemoryNotification, {
                show: unref(showTrimNotification),
                count: unref(trimmedCount),
                "item-type": "videos",
                onClose: _cache[1] || (_cache[1] = $event => showTrimNotification.value = !1)
            }, null, 8, ["show", "count"]), createVNode(FilteredContentBanner, {
                count: unref(filteredCount),
                show: unref(showFilteredBanner),
                onClose: _cache[2] || (_cache[2] = $event => showFilteredBanner.value = !1)
            }, null, 8, ["count", "show"]), createVNode(unref(ClientOnly), null, {
                default: withCtx( () => [createVNode(BackToTopButton, {
                    enabled: unref(infiniteScrolling),
                    "show-reset-indicator": unref(hasBeenTrimmed),
                    onScrollToTop: handleScrollToTop
                }, null, 8, ["enabled", "show-reset-indicator"])]),
                _: 1
            }), createBaseVNode("div", _hoisted_9, [createBaseVNode("div", _hoisted_10, [(openBlock(!0),
            createElementBlock(Fragment, null, renderList(pillOptions.value, option => (openBlock(),
            createElementBlock("button", {
                key: option.value,
                class: normalizeClass(["px-4 py-2 rounded-full font-semibold text-sm transition-colors flex items-center gap-2", pillFilter.value === option.value ? "bg-orange-600 text-white shadow" : "bg-[#232323] text-gray-300 border border-[#2A2A2A] hover:bg-orange-700 hover:text-white"]),
                onClick: $event => setPillFilter(option.value)
            }, [createBaseVNode("span", null, toDisplayString(option.label), 1), option.value === "recommended" && pillFilter.value === "recommended" ? (openBlock(),
            createBlock(unref(Icon), {
                key: 0,
                name: "lucide:sparkles",
                size: "14"
            })) : createCommentVNode("", !0)], 10, _hoisted_11))), 128)), testResult.value ? (openBlock(),
            createElementBlock("span", {
                key: 0,
                class: normalizeClass(["ml-2 text-sm font-medium", testResult.value.success ? "text-green-400" : "text-red-400"])
            }, toDisplayString(testResult.value.success ? `Inserted ${testResult.value.inserted} test videos!` : "Failed to insert test videos."), 3)) : createCommentVNode("", !0), _cache[60] || (_cache[60] = createBaseVNode("div", {
                class: "hidden sm:block w-px h-6 bg-[#333] mx-1"
            }, null, -1)), (openBlock(),
            createElementBlock(Fragment, null, renderList(quickTagFilters, quickTag => createBaseVNode("button", {
                key: quickTag.tag,
                class: normalizeClass(["px-3 py-1.5 rounded-full font-medium text-xs transition-colors flex items-center gap-1.5", isQuickTagActive(quickTag.tag) ? "bg-orange-600 text-white shadow" : "bg-[#1A1A1A] text-gray-400 border border-[#2A2A2A] hover:bg-orange-700 hover:text-white hover:border-orange-700"]),
                onClick: $event => toggleQuickTag(quickTag.tag)
            }, [createVNode(unref(Icon), {
                name: quickTag.icon,
                size: "12"
            }, null, 8, ["name"]), createBaseVNode("span", null, toDisplayString(quickTag.label), 1)], 10, _hoisted_12)), 64))]), pillFilter.value !== "playlists" ? (openBlock(),
            createElementBlock("div", _hoisted_13, [createBaseVNode("button", {
                type: "button",
                onClick: _cache[3] || (_cache[3] = $event => showAdvanced.value = !showAdvanced.value),
                class: "w-full sm:w-auto flex items-center justify-center gap-2 text-sm px-4 py-2.5 rounded-lg bg-[#1A1A1A] border border-[#2A2A2A] hover:bg-[#232323] text-gray-300 transition-colors"
            }, [createVNode(unref(Icon), {
                name: showAdvanced.value ? "lucide:chevron-up" : "lucide:chevron-down",
                size: "16"
            }, null, 8, ["name"]), createBaseVNode("span", _hoisted_14, toDisplayString(showAdvanced.value ? "Hide" : "More") + " Filters", 1), activeFilterCount.value > 0 ? (openBlock(),
            createElementBlock("span", _hoisted_15, toDisplayString(activeFilterCount.value), 1)) : createCommentVNode("", !0)])])) : createCommentVNode("", !0), pillFilter.value !== "playlists" ? (openBlock(),
            createElementBlock("div", {
                key: 1,
                class: normalizeClass(["filter-panel-wrapper", {
                    "is-open": showAdvanced.value
                }])
            }, [createBaseVNode("div", _hoisted_16, [createBaseVNode("div", _hoisted_17, [createBaseVNode("div", _hoisted_18, [createBaseVNode("h3", _hoisted_19, [createVNode(unref(Icon), {
                name: "lucide:sliders-horizontal",
                size: "14",
                class: "text-orange-400"
            }), _cache[61] || (_cache[61] = createTextVNode(" Basic Filters ", -1))]), createBaseVNode("div", _hoisted_20, [createBaseVNode("div", _hoisted_21, [_cache[62] || (_cache[62] = createBaseVNode("label", {
                for: "sort-select",
                class: "text-gray-400 text-xs font-medium"
            }, "Sort by", -1)), createVNode(CustomSelect, {
                id: "sort-select",
                modelValue: selectedSort.value,
                "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => selectedSort.value = $event),
                options: sortOptions,
                icon: "lucide:arrow-up-down",
                compact: ""
            }, null, 8, ["modelValue"])]), createBaseVNode("div", _hoisted_22, [_cache[63] || (_cache[63] = createBaseVNode("label", {
                for: "date-select",
                class: "text-gray-400 text-xs font-medium"
            }, "Uploaded", -1)), createVNode(CustomSelect, {
                id: "date-select",
                modelValue: selectedDate.value,
                "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => selectedDate.value = $event),
                options: dateOptions,
                icon: "lucide:calendar",
                compact: ""
            }, null, 8, ["modelValue"])]), createBaseVNode("div", _hoisted_23, [_cache[64] || (_cache[64] = createBaseVNode("label", {
                for: "quality-select",
                class: "text-gray-400 text-xs font-medium"
            }, "Quality", -1)), createVNode(MultiSelect, {
                id: "quality-select",
                modelValue: selectedQuality.value,
                "onUpdate:modelValue": [_cache[6] || (_cache[6] = $event => selectedQuality.value = $event), onFilterChange],
                options: qualityOptions,
                icon: "lucide:video",
                compact: ""
            }, null, 8, ["modelValue"])]), createBaseVNode("div", _hoisted_24, [_cache[65] || (_cache[65] = createBaseVNode("label", {
                for: "aspect-select",
                class: "text-gray-400 text-xs font-medium"
            }, "Aspect", -1)), createVNode(MultiSelect, {
                id: "aspect-select",
                modelValue: selectedAspect.value,
                "onUpdate:modelValue": [_cache[7] || (_cache[7] = $event => selectedAspect.value = $event), onFilterChange],
                options: aspectOptions,
                icon: "lucide:frame",
                compact: ""
            }, null, 8, ["modelValue"])])]), selectedDate.value === "custom" ? (openBlock(),
            createElementBlock("div", _hoisted_25, [createBaseVNode("div", _hoisted_26, [createBaseVNode("label", _hoisted_27, [createVNode(unref(Icon), {
                name: "lucide:calendar-range",
                size: "12",
                class: "text-orange-400"
            }), _cache[66] || (_cache[66] = createTextVNode(" Upload Date Range ", -1))]), createBaseVNode("div", _hoisted_28, [createBaseVNode("div", _hoisted_29, [_cache[67] || (_cache[67] = createBaseVNode("label", {
                for: "date-from",
                class: "text-gray-500 text-[10px] font-medium mb-1 block"
            }, "From Date", -1)), createBaseVNode("div", _hoisted_30, [createVNode(unref(Icon), {
                name: "lucide:calendar",
                size: "14",
                class: "absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none z-10"
            }), withDirectives(createBaseVNode("input", {
                id: "date-from",
                "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => customDateFrom.value = $event),
                type: "date",
                max: customDateTo.value || new Date().toISOString().split("T")[0],
                class: "bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg pl-9 pr-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 hover:border-orange-500/50 transition-colors w-full [color-scheme:dark]",
                onChange: onFilterChange
            }, null, 40, _hoisted_31), [[vModelText, customDateFrom.value]])])]), createBaseVNode("div", _hoisted_32, [_cache[68] || (_cache[68] = createBaseVNode("label", {
                for: "date-to",
                class: "text-gray-500 text-[10px] font-medium mb-1 block"
            }, "To Date", -1)), createBaseVNode("div", _hoisted_33, [createVNode(unref(Icon), {
                name: "lucide:calendar",
                size: "14",
                class: "absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none z-10"
            }), withDirectives(createBaseVNode("input", {
                id: "date-to",
                "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => customDateTo.value = $event),
                type: "date",
                min: customDateFrom.value,
                max: new Date().toISOString().split("T")[0],
                class: "bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg pl-9 pr-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 hover:border-orange-500/50 transition-colors w-full [color-scheme:dark]",
                onChange: onFilterChange
            }, null, 40, _hoisted_34), [[vModelText, customDateTo.value]])])])]), customDateFrom.value || customDateTo.value ? (openBlock(),
            createElementBlock("button", {
                key: 0,
                type: "button",
                onClick: _cache[10] || (_cache[10] = $event => {
                    clearCustomDates(),
                    onFilterChange()
                }
                ),
                class: "text-xs text-orange-400 hover:text-orange-300 transition-colors flex items-center gap-1 self-start mt-1"
            }, [createVNode(unref(Icon), {
                name: "lucide:x",
                size: "12"
            }), _cache[69] || (_cache[69] = createTextVNode(" Clear dates ", -1))])) : createCommentVNode("", !0)])])) : createCommentVNode("", !0)]), createBaseVNode("div", _hoisted_35, [createBaseVNode("h3", _hoisted_36, [createVNode(unref(Icon), {
                name: "lucide:search",
                size: "14",
                class: "text-orange-400"
            }), _cache[70] || (_cache[70] = createTextVNode(" Search Filters ", -1))]), createBaseVNode("div", _hoisted_37, [createBaseVNode("div", _hoisted_38, [createBaseVNode("span", _hoisted_39, [createVNode(unref(Icon), {
                name: "lucide:tag",
                size: "12",
                class: "text-orange-400"
            }), _cache[71] || (_cache[71] = createTextVNode(" Tags ", -1))]), createVNode(TagAutocompleteInput, {
                modelValue: tagInput.value,
                "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => tagInput.value = $event),
                "tag-type": "general",
                placeholder: "Add tag...",
                "focus-ring-class": "ring-orange-500/50",
                "button-class": "bg-orange-600 hover:bg-orange-700",
                "selected-tags": selectedTags.value,
                compact: "",
                onAdd: _cache[12] || (_cache[12] = $event => addTag())
            }, null, 8, ["modelValue", "selected-tags"]), selectedTags.value.length ? (openBlock(),
            createElementBlock("div", _hoisted_40, [(openBlock(!0),
            createElementBlock(Fragment, null, renderList(selectedTags.value, t => (openBlock(),
            createElementBlock("button", {
                key: t,
                onClick: $event => removeTag(t),
                "aria-label": "Remove tag " + t,
                class: "px-1.5 py-0.5 rounded bg-orange-500/20 text-orange-300 text-xs flex items-center gap-1 group transition-colors hover:bg-orange-500/30"
            }, [createBaseVNode("span", null, "#" + toDisplayString(t), 1), createVNode(unref(Icon), {
                name: "lucide:x",
                size: "10",
                class: "opacity-60 group-hover:opacity-100"
            })], 8, _hoisted_41))), 128))])) : createCommentVNode("", !0)]), createBaseVNode("div", _hoisted_42, [createBaseVNode("span", _hoisted_43, [createVNode(unref(Icon), {
                name: "lucide:user-check",
                size: "12",
                class: "text-yellow-400"
            }), _cache[72] || (_cache[72] = createTextVNode(" Models ", -1))]), createVNode(TagAutocompleteInput, {
                modelValue: starsInput.value,
                "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => starsInput.value = $event),
                "tag-type": "stars",
                placeholder: "Add model...",
                "focus-ring-class": "ring-yellow-500/50",
                "button-class": "bg-yellow-600 hover:bg-yellow-700",
                "selected-tags": selectedStarsTags.value,
                compact: "",
                onAdd: _cache[14] || (_cache[14] = $event => addStarsTag())
            }, null, 8, ["modelValue", "selected-tags"]), selectedStarsTags.value.length ? (openBlock(),
            createElementBlock("div", _hoisted_44, [(openBlock(!0),
            createElementBlock(Fragment, null, renderList(selectedStarsTags.value, t => (openBlock(),
            createElementBlock("button", {
                key: t,
                onClick: $event => removeStarsTag(t),
                "aria-label": "Remove model " + t,
                class: "px-1.5 py-0.5 rounded bg-yellow-500/20 text-yellow-300 text-xs flex items-center gap-1 group transition-colors hover:bg-yellow-500/30"
            }, [createBaseVNode("span", null, toDisplayString(t), 1), createVNode(unref(Icon), {
                name: "lucide:x",
                size: "10",
                class: "opacity-60 group-hover:opacity-100"
            })], 8, _hoisted_45))), 128))])) : createCommentVNode("", !0), selectedStarsTags.value.length ? (openBlock(),
            createElementBlock("div", _hoisted_46, [createVNode(CustomSelect, {
                modelValue: featuredModel.value,
                "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => featuredModel.value = $event),
                options: featuredModelOptions.value,
                icon: "lucide:star",
                compact: "",
                placeholder: "Featured..."
            }, null, 8, ["modelValue", "options"])])) : createCommentVNode("", !0)])]), createBaseVNode("div", _hoisted_47, [createBaseVNode("div", _hoisted_48, [createBaseVNode("span", _hoisted_49, [createVNode(unref(Icon), {
                name: "lucide:music-2",
                size: "12",
                class: "text-green-400"
            }), _cache[73] || (_cache[73] = createTextVNode(" Music ", -1))]), createVNode(_component_MusicChipSelector, {
                "selected-tags": selectedMusicTags.value,
                onAdd: handleMusicChipAdd
            }, null, 8, ["selected-tags"]), selectedMusicTags.value.length ? (openBlock(),
            createElementBlock("div", _hoisted_50, [(openBlock(!0),
            createElementBlock(Fragment, null, renderList(selectedMusicTags.value, t => (openBlock(),
            createElementBlock("button", {
                key: t,
                onClick: $event => removeMusicTag(t),
                "aria-label": "Remove " + t,
                class: normalizeClass(["px-1.5 py-0.5 rounded text-xs flex items-center gap-1 group transition-colors", t.startsWith("artist:") ? "bg-purple-500/20 text-purple-300 hover:bg-purple-500/30" : "bg-green-500/20 text-green-300 hover:bg-green-500/30"])
            }, [createVNode(unref(Icon), {
                name: t.startsWith("artist:") ? "lucide:mic-2" : "lucide:music",
                size: "10",
                class: "opacity-60"
            }, null, 8, ["name"]), createBaseVNode("span", null, toDisplayString(t.startsWith("artist:") ? t.slice(7) : t), 1), createVNode(unref(Icon), {
                name: "lucide:x",
                size: "10",
                class: "opacity-60 group-hover:opacity-100"
            })], 10, _hoisted_51))), 128))])) : createCommentVNode("", !0)]), createBaseVNode("div", _hoisted_52, [createBaseVNode("span", _hoisted_53, [createVNode(unref(Icon), {
                name: "lucide:sparkles",
                size: "12",
                class: "text-orange-400"
            }), _cache[74] || (_cache[74] = createTextVNode(" Creator ", -1))]), createVNode(_component_CreatorAutocompleteInput, {
                modelValue: creatorFilter.value,
                "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => creatorFilter.value = $event),
                placeholder: "Search creator...",
                "focus-ring-class": "focus:ring-orange-500/50",
                compact: "",
                onAdd: addCreatorToList
            }, null, 8, ["modelValue"]), selectedCreators.value.length ? (openBlock(),
            createElementBlock("div", _hoisted_54, [(openBlock(!0),
            createElementBlock(Fragment, null, renderList(selectedCreators.value, c => (openBlock(),
            createElementBlock("button", {
                key: c,
                onClick: $event => removeCreator(c),
                "aria-label": "Remove creator " + c,
                class: "px-1.5 py-0.5 rounded bg-orange-500/20 text-orange-300 text-xs flex items-center gap-1 group transition-colors hover:bg-orange-500/30"
            }, [createVNode(unref(Icon), {
                name: "lucide:user",
                size: "10",
                class: "opacity-60"
            }), createBaseVNode("span", null, toDisplayString(c), 1), createVNode(unref(Icon), {
                name: "lucide:x",
                size: "10",
                class: "opacity-60 group-hover:opacity-100"
            })], 8, _hoisted_55))), 128))])) : createCommentVNode("", !0)])]), createBaseVNode("div", _hoisted_56, [createBaseVNode("button", {
                type: "button",
                onClick: _cache[17] || (_cache[17] = $event => showExclusions.value = !showExclusions.value),
                class: normalizeClass(["flex items-center gap-2 text-xs font-medium transition-colors", hasExclusions.value ? "text-red-400" : "text-gray-500 hover:text-gray-300"])
            }, [createVNode(unref(Icon), {
                name: showExclusions.value ? "lucide:chevron-up" : "lucide:chevron-down",
                size: "12"
            }, null, 8, ["name"]), createVNode(unref(Icon), {
                name: "lucide:ban",
                size: "12"
            }), _cache[75] || (_cache[75] = createTextVNode(" Exclude from results ", -1)), totalExclusions.value > 0 ? (openBlock(),
            createElementBlock("span", _hoisted_57, toDisplayString(totalExclusions.value), 1)) : createCommentVNode("", !0)], 2), showExclusions.value ? (openBlock(),
            createElementBlock("div", _hoisted_58, [createBaseVNode("div", _hoisted_59, [createBaseVNode("div", _hoisted_60, [createBaseVNode("span", _hoisted_61, [createVNode(unref(Icon), {
                name: "lucide:tag",
                size: "12"
            }), _cache[76] || (_cache[76] = createTextVNode(" Exclude Tags ", -1))]), createVNode(TagAutocompleteInput, {
                modelValue: excludeTagInput.value,
                "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => excludeTagInput.value = $event),
                "tag-type": "general",
                placeholder: "Exclude tag...",
                "focus-ring-class": "ring-red-500/50",
                "button-class": "bg-red-600 hover:bg-red-700",
                "selected-tags": excludedTags.value,
                compact: "",
                onAdd: _cache[19] || (_cache[19] = $event => addExcludeTag())
            }, null, 8, ["modelValue", "selected-tags"]), excludedTags.value.length ? (openBlock(),
            createElementBlock("div", _hoisted_62, [(openBlock(!0),
            createElementBlock(Fragment, null, renderList(excludedTags.value, t => (openBlock(),
            createElementBlock("button", {
                key: t,
                onClick: $event => removeExcludeTag(t),
                class: "px-1.5 py-0.5 rounded bg-red-500/20 text-red-300 text-xs flex items-center gap-1 group transition-colors hover:bg-red-500/30"
            }, [createVNode(unref(Icon), {
                name: "lucide:ban",
                size: "10",
                class: "opacity-60"
            }), createBaseVNode("span", _hoisted_64, "#" + toDisplayString(t), 1), createVNode(unref(Icon), {
                name: "lucide:x",
                size: "10",
                class: "opacity-60 group-hover:opacity-100"
            })], 8, _hoisted_63))), 128))])) : createCommentVNode("", !0)]), createBaseVNode("div", _hoisted_65, [createBaseVNode("span", _hoisted_66, [createVNode(unref(Icon), {
                name: "lucide:user-check",
                size: "12"
            }), _cache[77] || (_cache[77] = createTextVNode(" Exclude Models ", -1))]), createVNode(TagAutocompleteInput, {
                modelValue: excludeStarsInput.value,
                "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => excludeStarsInput.value = $event),
                "tag-type": "stars",
                placeholder: "Exclude model...",
                "focus-ring-class": "ring-red-500/50",
                "button-class": "bg-red-600 hover:bg-red-700",
                "selected-tags": excludedStars.value,
                compact: "",
                onAdd: _cache[21] || (_cache[21] = $event => addExcludeStar())
            }, null, 8, ["modelValue", "selected-tags"]), excludedStars.value.length ? (openBlock(),
            createElementBlock("div", _hoisted_67, [(openBlock(!0),
            createElementBlock(Fragment, null, renderList(excludedStars.value, t => (openBlock(),
            createElementBlock("button", {
                key: t,
                onClick: $event => removeExcludeStar(t),
                class: "px-1.5 py-0.5 rounded bg-red-500/20 text-red-300 text-xs flex items-center gap-1 group transition-colors hover:bg-red-500/30"
            }, [createVNode(unref(Icon), {
                name: "lucide:ban",
                size: "10",
                class: "opacity-60"
            }), createBaseVNode("span", _hoisted_69, toDisplayString(t), 1), createVNode(unref(Icon), {
                name: "lucide:x",
                size: "10",
                class: "opacity-60 group-hover:opacity-100"
            })], 8, _hoisted_68))), 128))])) : createCommentVNode("", !0)])]), createBaseVNode("div", _hoisted_70, [createBaseVNode("div", _hoisted_71, [createBaseVNode("span", _hoisted_72, [createVNode(unref(Icon), {
                name: "lucide:music-2",
                size: "12"
            }), _cache[78] || (_cache[78] = createTextVNode(" Exclude Music ", -1))]), createVNode(_component_MusicChipSelector, {
                "selected-tags": excludedMusicTags.value,
                onAdd: handleExcludeMusicChipAdd
            }, null, 8, ["selected-tags"]), excludedMusicTags.value.length ? (openBlock(),
            createElementBlock("div", _hoisted_73, [(openBlock(!0),
            createElementBlock(Fragment, null, renderList(excludedMusicTags.value, t => (openBlock(),
            createElementBlock("button", {
                key: t,
                onClick: $event => removeExcludeMusic(t),
                class: "px-1.5 py-0.5 rounded bg-red-500/20 text-red-300 text-xs flex items-center gap-1 group transition-colors hover:bg-red-500/30"
            }, [createVNode(unref(Icon), {
                name: "lucide:ban",
                size: "10",
                class: "opacity-60"
            }), createBaseVNode("span", _hoisted_75, toDisplayString(t.startsWith("artist:") ? t.slice(7) : t), 1), createVNode(unref(Icon), {
                name: "lucide:x",
                size: "10",
                class: "opacity-60 group-hover:opacity-100"
            })], 8, _hoisted_74))), 128))])) : createCommentVNode("", !0)]), createBaseVNode("div", _hoisted_76, [createBaseVNode("span", _hoisted_77, [createVNode(unref(Icon), {
                name: "lucide:sparkles",
                size: "12"
            }), _cache[79] || (_cache[79] = createTextVNode(" Exclude Creators ", -1))]), createVNode(_component_CreatorAutocompleteInput, {
                modelValue: excludeCreatorFilter.value,
                "onUpdate:modelValue": _cache[22] || (_cache[22] = $event => excludeCreatorFilter.value = $event),
                placeholder: "Exclude creator...",
                "focus-ring-class": "focus:ring-red-500/50",
                compact: "",
                onAdd: addExcludeCreatorToList
            }, null, 8, ["modelValue"]), excludedCreators.value.length ? (openBlock(),
            createElementBlock("div", _hoisted_78, [(openBlock(!0),
            createElementBlock(Fragment, null, renderList(excludedCreators.value, c => (openBlock(),
            createElementBlock("button", {
                key: c,
                onClick: $event => removeExcludeCreator(c),
                class: "px-1.5 py-0.5 rounded bg-red-500/20 text-red-300 text-xs flex items-center gap-1 group transition-colors hover:bg-red-500/30"
            }, [createVNode(unref(Icon), {
                name: "lucide:ban",
                size: "10",
                class: "opacity-60"
            }), createBaseVNode("span", _hoisted_80, toDisplayString(c), 1), createVNode(unref(Icon), {
                name: "lucide:x",
                size: "10",
                class: "opacity-60 group-hover:opacity-100"
            })], 8, _hoisted_79))), 128))])) : createCommentVNode("", !0)])])])) : createCommentVNode("", !0)])])]), createBaseVNode("div", _hoisted_81, [createBaseVNode("h3", _hoisted_82, [createVNode(unref(Icon), {
                name: "lucide:sliders",
                size: "14",
                class: "text-orange-400"
            }), _cache[80] || (_cache[80] = createTextVNode(" Range Filters ", -1))]), createBaseVNode("div", _hoisted_83, [createBaseVNode("div", _hoisted_84, [createBaseVNode("span", _hoisted_85, [createVNode(unref(Icon), {
                name: "lucide:clock",
                size: "12",
                class: "text-purple-400"
            }), _cache[81] || (_cache[81] = createTextVNode(" Duration ", -1))]), createVNode(DurationSlider, {
                modelValue: durationRange.value,
                "onUpdate:modelValue": _cache[23] || (_cache[23] = $event => durationRange.value = $event)
            }, null, 8, ["modelValue"])]), createBaseVNode("div", _hoisted_86, [createBaseVNode("span", _hoisted_87, [createVNode(unref(Icon), {
                name: "lucide:star",
                size: "12",
                class: "text-yellow-400"
            }), _cache[82] || (_cache[82] = createTextVNode(" Rating ", -1))]), createVNode(RatingSlider, {
                modelValue: ratingRange.value,
                "onUpdate:modelValue": _cache[24] || (_cache[24] = $event => ratingRange.value = $event)
            }, null, 8, ["modelValue"])]), createBaseVNode("div", _hoisted_88, [createBaseVNode("span", _hoisted_89, [createVNode(unref(Icon), {
                name: "lucide:eye",
                size: "12",
                class: "text-orange-400"
            }), _cache[83] || (_cache[83] = createTextVNode(" Views ", -1))]), createVNode(ViewsSlider, {
                modelValue: viewsRange.value,
                "onUpdate:modelValue": _cache[25] || (_cache[25] = $event => viewsRange.value = $event)
            }, null, 8, ["modelValue"])])])]), createBaseVNode("div", _hoisted_90, [createBaseVNode("div", _hoisted_91, [createBaseVNode("label", {
                class: normalizeClass(["inline-flex items-center gap-2 cursor-pointer group", searchMatchMode.value === "AND" ? "opacity-50 pointer-events-none" : ""])
            }, [createBaseVNode("div", _hoisted_92, [withDirectives(createBaseVNode("input", {
                type: "checkbox",
                "onUpdate:modelValue": _cache[26] || (_cache[26] = $event => includeSimilarTags.value = $event),
                disabled: searchMatchMode.value === "AND",
                class: "sr-only peer"
            }, null, 8, _hoisted_93), [[vModelCheckbox, includeSimilarTags.value]]), _cache[84] || (_cache[84] = createBaseVNode("div", {
                class: "w-9 h-5 bg-[#1A1A1A] border border-[#2A2A2A] rounded-full peer peer-checked:bg-orange-600/20 peer-checked:border-orange-500/50 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-orange-500/20 transition-all duration-200"
            }, null, -1)), _cache[85] || (_cache[85] = createBaseVNode("div", {
                class: "absolute left-0.5 top-0.5 w-4 h-4 bg-gray-400 rounded-full peer-checked:translate-x-4 peer-checked:bg-orange-500 transition-all duration-200"
            }, null, -1))]), createBaseVNode("span", _hoisted_94, [_cache[86] || (_cache[86] = createBaseVNode("span", null, "Similar tags", -1)), searchMatchMode.value === "AND" ? (openBlock(),
            createElementBlock("span", _hoisted_95, "(OR only)")) : createCommentVNode("", !0)])], 2), createBaseVNode("div", _hoisted_96, [createBaseVNode("button", {
                type: "button",
                onClick: _cache[27] || (_cache[27] = $event => showSimilarTagsHelp.value = !showSimilarTagsHelp.value),
                class: "cursor-help inline-flex focus:outline-none",
                "aria-label": "Help for Similar Tags"
            }, [createVNode(unref(Icon), {
                name: "lucide:help-circle",
                size: "14",
                class: "text-gray-600 hover:text-gray-400 transition-colors"
            })]), showSimilarTagsHelp.value ? (openBlock(),
            createElementBlock("div", {
                key: 0,
                class: "absolute bottom-full right-0 mb-2 w-64 p-3 bg-[#0A0A0A] border border-[#2A2A2A] rounded-lg shadow-xl z-[999] text-left",
                onClick: _cache[30] || (_cache[30] = withModifiers( () => {}
                , ["stop"]))
            }, [createBaseVNode("button", {
                type: "button",
                onClick: _cache[28] || (_cache[28] = $event => showSimilarTagsHelp.value = !1),
                class: "absolute top-2 right-2 text-gray-500 hover:text-gray-300",
                "aria-label": "Close help"
            }, [createVNode(unref(Icon), {
                name: "lucide:x",
                size: "14"
            })]), createBaseVNode("div", _hoisted_97, [_cache[88] || (_cache[88] = createBaseVNode("p", {
                class: "font-medium text-orange-400"
            }, "Similar Tags", -1)), _cache[89] || (_cache[89] = createBaseVNode("p", null, "When enabled, searches also include related tags from the same category.", -1)), _cache[90] || (_cache[90] = createBaseVNode("p", {
                class: "text-gray-500"
            }, 'Example: "Feet" will also find "Foot Fetish", "Soles", and "Toes"', -1)), createVNode(unref(NuxtLink), {
                to: "/tag-groups",
                class: "inline-flex items-center gap-1 text-orange-400 hover:text-orange-300 font-medium transition-colors mt-2",
                onClick: _cache[29] || (_cache[29] = $event => showSimilarTagsHelp.value = !1)
            }, {
                default: withCtx( () => [createVNode(unref(Icon), {
                    name: "lucide:external-link",
                    size: "12"
                }), _cache[87] || (_cache[87] = createBaseVNode("span", null, "View all tag groups", -1))]),
                _: 1
            })]), _cache[91] || (_cache[91] = createBaseVNode("div", {
                class: "absolute top-full right-4 -mt-1 w-2 h-2 bg-[#0A0A0A] border-r border-b border-[#2A2A2A] transform rotate-45"
            }, null, -1))])) : createCommentVNode("", !0)])]), createBaseVNode("div", _hoisted_98, [createBaseVNode("div", _hoisted_99, [_cache[92] || (_cache[92] = createBaseVNode("span", {
                class: "text-xs text-gray-500"
            }, "Match:", -1)), createVNode(CustomSelect, {
                modelValue: searchMatchMode.value,
                "onUpdate:modelValue": _cache[31] || (_cache[31] = $event => searchMatchMode.value = $event),
                options: searchMatchModeOptions,
                compact: "",
                class: "w-24 z-50"
            }, null, 8, ["modelValue"])]), createBaseVNode("div", _hoisted_100, [createBaseVNode("button", {
                type: "button",
                onClick: _cache[32] || (_cache[32] = $event => showMatchModeHelp.value = !showMatchModeHelp.value),
                class: "cursor-help inline-flex focus:outline-none",
                "aria-label": "Help for Match Mode"
            }, [createVNode(unref(Icon), {
                name: "lucide:help-circle",
                size: "14",
                class: "text-gray-600 hover:text-gray-400 transition-colors"
            })]), showMatchModeHelp.value ? (openBlock(),
            createElementBlock("div", {
                key: 0,
                class: "absolute bottom-full right-0 mb-2 w-72 p-3 bg-[#0A0A0A] border border-[#2A2A2A] rounded-lg shadow-xl z-[999] text-left",
                onClick: _cache[34] || (_cache[34] = withModifiers( () => {}
                , ["stop"]))
            }, [createBaseVNode("button", {
                type: "button",
                onClick: _cache[33] || (_cache[33] = $event => showMatchModeHelp.value = !1),
                class: "absolute top-2 right-2 text-gray-500 hover:text-gray-300",
                "aria-label": "Close help"
            }, [createVNode(unref(Icon), {
                name: "lucide:x",
                size: "14"
            })]), _cache[93] || (_cache[93] = createStaticVNode('<div class="text-xs text-gray-300 space-y-2 pr-6" data-v-5bb01d14><p class="font-medium text-orange-400" data-v-5bb01d14>Match Mode</p><div class="space-y-1" data-v-5bb01d14><p data-v-5bb01d14><span class="text-green-400 font-medium" data-v-5bb01d14>Any (OR):</span> Videos matching <em data-v-5bb01d14>any</em> of your selected filters</p><p class="text-gray-500 text-[10px] ml-4" data-v-5bb01d14>Example: &quot;Asian&quot; OR &quot;Latina&quot; = all videos tagged with either</p></div><div class="space-y-1" data-v-5bb01d14><p data-v-5bb01d14><span class="text-blue-400 font-medium" data-v-5bb01d14>All (AND):</span> Videos matching <em data-v-5bb01d14>all</em> of your selected filters</p><p class="text-gray-500 text-[10px] ml-4" data-v-5bb01d14>Example: &quot;Asian&quot; AND &quot;Big Ass&quot; = only videos with both tags</p></div></div><div class="absolute top-full right-4 -mt-1 w-2 h-2 bg-[#0A0A0A] border-r border-b border-[#2A2A2A] transform rotate-45" data-v-5bb01d14></div>', 2))])) : createCommentVNode("", !0)])])]), createBaseVNode("div", _hoisted_101, [createBaseVNode("div", _hoisted_102, [_cache[96] || (_cache[96] = createBaseVNode("span", {
                class: "text-gray-400 text-xs font-medium mr-1"
            }, "Content:", -1)), createBaseVNode("button", {
                type: "button",
                onClick: _cache[35] || (_cache[35] = $event => cycleContentFilter("includeGay")),
                class: normalizeClass(["inline-flex items-center gap-1 px-2.5 py-1 rounded-full border cursor-pointer transition-all text-xs", contentChipClass("includeGay", "bg-pink-500/20 border-pink-500/50 text-pink-300")])
            }, [contentTypeFilters.value.includeGay === "exclude" ? (openBlock(),
            createBlock(unref(Icon), {
                key: 0,
                name: "lucide:ban",
                size: "12"
            })) : createCommentVNode("", !0), _cache[94] || (_cache[94] = createBaseVNode("span", null, "🏳️‍🌈", -1)), createBaseVNode("span", {
                class: normalizeClass({
                    "line-through": contentTypeFilters.value.includeGay === "exclude"
                })
            }, "Gay", 2)], 2), createBaseVNode("button", {
                type: "button",
                onClick: _cache[36] || (_cache[36] = $event => cycleContentFilter("includeTrans")),
                class: normalizeClass(["inline-flex items-center gap-1 px-2.5 py-1 rounded-full border cursor-pointer transition-all text-xs", contentChipClass("includeTrans", "bg-cyan-500/20 border-cyan-500/50 text-cyan-300")])
            }, [contentTypeFilters.value.includeTrans === "exclude" ? (openBlock(),
            createBlock(unref(Icon), {
                key: 0,
                name: "lucide:ban",
                size: "12"
            })) : createCommentVNode("", !0), _cache[95] || (_cache[95] = createBaseVNode("span", null, "🏳️‍⚧️", -1)), createBaseVNode("span", {
                class: normalizeClass({
                    "line-through": contentTypeFilters.value.includeTrans === "exclude"
                })
            }, "Trans", 2)], 2), createBaseVNode("button", {
                type: "button",
                onClick: _cache[37] || (_cache[37] = $event => cycleContentFilter("includeVoiceOver")),
                class: normalizeClass(["inline-flex items-center gap-1 px-2.5 py-1 rounded-full border cursor-pointer transition-all text-xs", contentChipClass("includeVoiceOver", "bg-green-500/20 border-green-500/50 text-green-300")])
            }, [contentTypeFilters.value.includeVoiceOver === "exclude" ? (openBlock(),
            createBlock(unref(Icon), {
                key: 0,
                name: "lucide:ban",
                size: "12"
            })) : (openBlock(),
            createBlock(unref(Icon), {
                key: 1,
                name: "lucide:mic",
                size: "12"
            })), createBaseVNode("span", {
                class: normalizeClass({
                    "line-through": contentTypeFilters.value.includeVoiceOver === "exclude"
                })
            }, "Voice", 2)], 2), createBaseVNode("button", {
                type: "button",
                onClick: _cache[38] || (_cache[38] = $event => cycleContentFilter("includeRemix")),
                class: normalizeClass(["inline-flex items-center gap-1 px-2.5 py-1 rounded-full border cursor-pointer transition-all text-xs", contentChipClass("includeRemix", "bg-purple-500/20 border-purple-500/50 text-purple-300")])
            }, [contentTypeFilters.value.includeRemix === "exclude" ? (openBlock(),
            createBlock(unref(Icon), {
                key: 0,
                name: "lucide:ban",
                size: "12"
            })) : (openBlock(),
            createBlock(unref(Icon), {
                key: 1,
                name: "lucide:repeat",
                size: "12"
            })), createBaseVNode("span", {
                class: normalizeClass({
                    "line-through": contentTypeFilters.value.includeRemix === "exclude"
                })
            }, "Remix", 2)], 2), createBaseVNode("button", {
                type: "button",
                onClick: _cache[39] || (_cache[39] = $event => cycleContentFilter("includeExtreme")),
                class: normalizeClass(["inline-flex items-center gap-1 px-2.5 py-1 rounded-full border cursor-pointer transition-all text-xs", contentChipClass("includeExtreme", "bg-orange-500/20 border-orange-500/50 text-orange-300")])
            }, [contentTypeFilters.value.includeExtreme === "exclude" ? (openBlock(),
            createBlock(unref(Icon), {
                key: 0,
                name: "lucide:ban",
                size: "12"
            })) : (openBlock(),
            createBlock(unref(Icon), {
                key: 1,
                name: "lucide:alert-octagon",
                size: "12"
            })), createBaseVNode("span", {
                class: normalizeClass({
                    "line-through": contentTypeFilters.value.includeExtreme === "exclude"
                })
            }, "Extreme", 2)], 2), createBaseVNode("button", {
                type: "button",
                onClick: _cache[40] || (_cache[40] = $event => cycleContentFilter("includePromotional")),
                class: normalizeClass(["inline-flex items-center gap-1 px-2.5 py-1 rounded-full border cursor-pointer transition-all text-xs", contentChipClass("includePromotional", "bg-yellow-500/20 border-yellow-500/50 text-yellow-300")])
            }, [contentTypeFilters.value.includePromotional === "exclude" ? (openBlock(),
            createBlock(unref(Icon), {
                key: 0,
                name: "lucide:ban",
                size: "12"
            })) : (openBlock(),
            createBlock(unref(Icon), {
                key: 1,
                name: "lucide:megaphone",
                size: "12"
            })), createBaseVNode("span", {
                class: normalizeClass({
                    "line-through": contentTypeFilters.value.includePromotional === "exclude"
                })
            }, "Promo", 2)], 2), _cache[97] || (_cache[97] = createBaseVNode("div", {
                class: "w-px h-5 bg-[#2A2A2A] mx-1"
            }, null, -1)), createBaseVNode("button", {
                type: "button",
                onClick: _cache[41] || (_cache[41] = $event => cycleContentFilter("nonNudeOnly")),
                class: normalizeClass(["inline-flex items-center gap-1 px-2.5 py-1 rounded-full border cursor-pointer transition-all text-xs", contentChipClass("nonNudeOnly", "bg-orange-500/20 border-orange-500/50 text-orange-300")])
            }, [contentTypeFilters.value.nonNudeOnly === "exclude" ? (openBlock(),
            createBlock(unref(Icon), {
                key: 0,
                name: "lucide:ban",
                size: "12"
            })) : (openBlock(),
            createBlock(unref(Icon), {
                key: 1,
                name: "lucide:eye",
                size: "12"
            })), createBaseVNode("span", {
                class: normalizeClass({
                    "line-through": contentTypeFilters.value.nonNudeOnly === "exclude"
                })
            }, "SFW", 2)], 2), createBaseVNode("button", {
                type: "button",
                onClick: _cache[42] || (_cache[42] = $event => cycleContentFilter("watchedOnly")),
                class: normalizeClass(["inline-flex items-center gap-1 px-2.5 py-1 rounded-full border cursor-pointer transition-all text-xs", contentChipClass("watchedOnly", "bg-blue-500/20 border-blue-500/50 text-blue-300")])
            }, [contentTypeFilters.value.watchedOnly === "exclude" ? (openBlock(),
            createBlock(unref(Icon), {
                key: 0,
                name: "lucide:ban",
                size: "12"
            })) : (openBlock(),
            createBlock(unref(Icon), {
                key: 1,
                name: "lucide:history",
                size: "12"
            })), createBaseVNode("span", {
                class: normalizeClass({
                    "line-through": contentTypeFilters.value.watchedOnly === "exclude"
                })
            }, "Watched", 2)], 2), createBaseVNode("button", {
                type: "button",
                onClick: _cache[43] || (_cache[43] = $event => cycleContentFilter("funscriptOnly")),
                class: normalizeClass(["inline-flex items-center gap-1 px-2.5 py-1 rounded-full border cursor-pointer transition-all text-xs", contentChipClass("funscriptOnly", "bg-pink-500/20 border-pink-500/50 text-pink-300")])
            }, [contentTypeFilters.value.funscriptOnly === "exclude" ? (openBlock(),
            createBlock(unref(Icon), {
                key: 0,
                name: "lucide:ban",
                size: "12"
            })) : (openBlock(),
            createBlock(unref(Icon), {
                key: 1,
                name: "lucide:gamepad-2",
                size: "12"
            })), createBaseVNode("span", {
                class: normalizeClass({
                    "line-through": contentTypeFilters.value.funscriptOnly === "exclude"
                })
            }, "Funscript", 2)], 2), isLoggedIn.value ? (openBlock(),
            createElementBlock("button", {
                key: 0,
                type: "button",
                onClick: _cache[44] || (_cache[44] = $event => cycleContentFilter("subscribedOnly")),
                class: normalizeClass(["inline-flex items-center gap-1 px-2.5 py-1 rounded-full border cursor-pointer transition-all text-xs", contentChipClass("subscribedOnly", "bg-orange-500/20 border-orange-500/50 text-orange-300")])
            }, [contentTypeFilters.value.subscribedOnly === "exclude" ? (openBlock(),
            createBlock(unref(Icon), {
                key: 0,
                name: "lucide:ban",
                size: "12"
            })) : (openBlock(),
            createBlock(unref(Icon), {
                key: 1,
                name: "lucide:user-check",
                size: "12"
            })), createBaseVNode("span", {
                class: normalizeClass({
                    "line-through": contentTypeFilters.value.subscribedOnly === "exclude"
                })
            }, "Subscriptions", 2)], 2)) : createCommentVNode("", !0), isLoggedIn.value ? (openBlock(),
            createElementBlock("button", {
                key: 1,
                type: "button",
                onClick: _cache[45] || (_cache[45] = $event => cycleContentFilter("favoritesOnly")),
                class: normalizeClass(["inline-flex items-center gap-1 px-2.5 py-1 rounded-full border cursor-pointer transition-all text-xs", contentChipClass("favoritesOnly", "bg-orange-500/20 border-orange-500/50 text-orange-300")])
            }, [contentTypeFilters.value.favoritesOnly === "exclude" ? (openBlock(),
            createBlock(unref(Icon), {
                key: 0,
                name: "lucide:ban",
                size: "12"
            })) : (openBlock(),
            createBlock(unref(Icon), {
                key: 1,
                name: "lucide:heart",
                size: "12"
            })), createBaseVNode("span", {
                class: normalizeClass({
                    "line-through": contentTypeFilters.value.favoritesOnly === "exclude"
                })
            }, "Favorites", 2)], 2)) : createCommentVNode("", !0)]), createBaseVNode("div", _hoisted_103, [createVNode(unref(ClientOnly), null, {
                default: withCtx( () => [isLoggedIn.value ? (openBlock(),
                createBlock(_component_SavedSearches, {
                    key: 0,
                    getCurrentFilters: getBrowseFilters,
                    onLoad: loadSavedFilters
                })) : createCommentVNode("", !0)]),
                _: 1
            }), _cache[100] || (_cache[100] = createBaseVNode("div", {
                class: "flex-1"
            }, null, -1)), activeFilterCount.value > 0 ? (openBlock(),
            createElementBlock("span", _hoisted_104, toDisplayString(activeFilterCount.value) + " filter" + toDisplayString(activeFilterCount.value === 1 ? "" : "s"), 1)) : createCommentVNode("", !0), createBaseVNode("button", {
                type: "button",
                onClick: clearAllFilters,
                class: "px-3 py-1.5 rounded-lg border border-[#2A2A2A] hover:border-red-500/50 hover:bg-red-500/10 text-gray-400 hover:text-red-400 text-xs font-medium transition-colors flex items-center gap-1.5"
            }, [createVNode(unref(Icon), {
                name: "lucide:x",
                size: "12"
            }), _cache[98] || (_cache[98] = createTextVNode(" Clear ", -1))]), createBaseVNode("button", {
                type: "button",
                onClick: applyFilters,
                class: "px-4 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-medium transition-colors flex items-center gap-1.5 shadow-lg shadow-orange-500/20"
            }, [createVNode(unref(Icon), {
                name: "lucide:check",
                size: "12"
            }), _cache[99] || (_cache[99] = createTextVNode(" Apply ", -1))])])])])], 2)) : createCommentVNode("", !0), pillFilter.value === "playlists" ? (openBlock(),
            createElementBlock("div", _hoisted_105, [pendingPlaylists.value ? (openBlock(),
            createElementBlock("div", {
                key: 0,
                class: normalizeClass(videoGridClass.value)
            }, [(openBlock(),
            createElementBlock(Fragment, null, renderList(12, i => createBaseVNode("div", {
                key: i,
                class: normalizeClass(cardClass("bg-[#1A1A1A] rounded-lg p-4 border border-[#2A2A2A] animate-pulse"))
            }, [..._cache[101] || (_cache[101] = [createBaseVNode("div", {
                class: "aspect-video bg-[#181818] rounded-lg mb-3"
            }, null, -1), createBaseVNode("div", {
                class: "space-y-2"
            }, [createBaseVNode("div", {
                class: "h-4 bg-gray-700/80 rounded w-5/6"
            }), createBaseVNode("div", {
                class: "h-3 bg-gray-600/70 rounded w-1/2"
            })], -1)])], 2)), 64))], 2)) : playlistsError.value ? (openBlock(),
            createElementBlock("div", _hoisted_106, [createBaseVNode("p", _hoisted_107, "Failed to load playlists: " + toDisplayString(playlistsError.value), 1)])) : displayPlaylists.value.length > 0 ? (openBlock(),
            createElementBlock("div", {
                key: 2,
                class: normalizeClass(videoGridClass.value)
            }, [(openBlock(!0),
            createElementBlock(Fragment, null, renderList(displayPlaylists.value, pl => (openBlock(),
            createBlock(PlaylistCard, {
                key: pl._id,
                playlist: pl
            }, null, 8, ["playlist"]))), 128))], 2)) : (openBlock(),
            createElementBlock("div", _hoisted_108, [createVNode(unref(Icon), {
                name: "lucide:folder-open",
                size: "64",
                class: "text-gray-600 mx-auto mb-4"
            }), _cache[102] || (_cache[102] = createBaseVNode("p", {
                class: "text-gray-400 text-lg"
            }, "No playlists available yet", -1)), _cache[103] || (_cache[103] = createBaseVNode("p", {
                class: "text-gray-500 text-sm"
            }, "Check back later for curated collections!", -1))]))])) : pillFilter.value !== "playlists" && unref(pending) && (!unref(hasFetchedOnce) || !unref(infiniteScrolling)) ? (openBlock(),
            createElementBlock("div", {
                key: 3,
                class: normalizeClass(videoGridClass.value)
            }, [(openBlock(!0),
            createElementBlock(Fragment, null, renderList(skeletonCount.value, i => (openBlock(),
            createBlock(VideoCardSkeleton, {
                key: `main-skel-${i}`
            }))), 128))], 2)) : isHydrated.value && error.value ? (openBlock(),
            createElementBlock("div", _hoisted_109, [createBaseVNode("p", _hoisted_110, "Failed to load videos: " + toDisplayString(error.value.message), 1)])) : isHydrated.value && pillFilter.value === "recommended" && !personalizationEnabled.value && unref(user) ? (openBlock(),
            createElementBlock("div", _hoisted_111, [createBaseVNode("div", _hoisted_112, [createBaseVNode("div", _hoisted_113, [createVNode(unref(Icon), {
                name: "lucide:lock",
                size: "64"
            })]), _cache[127] || (_cache[127] = createBaseVNode("h2", {
                class: "notice-title"
            }, "Personalization Required", -1)), _cache[128] || (_cache[128] = createBaseVNode("p", {
                class: "notice-description"
            }, " The Recommended tab requires personalized recommendations to be enabled. This allows us to curate content based on your viewing habits and preferences. ", -1)), createBaseVNode("div", _hoisted_114, [_cache[108] || (_cache[108] = createBaseVNode("h3", null, "What you'll get:", -1)), createBaseVNode("ul", null, [createBaseVNode("li", null, [createVNode(unref(Icon), {
                name: "lucide:sparkles",
                size: "18"
            }), _cache[104] || (_cache[104] = createBaseVNode("span", null, "Recommendations tailored to your taste", -1))]), createBaseVNode("li", null, [createVNode(unref(Icon), {
                name: "lucide:heart",
                size: "18"
            }), _cache[105] || (_cache[105] = createBaseVNode("span", null, "Content from creators you follow", -1))]), createBaseVNode("li", null, [createVNode(unref(Icon), {
                name: "lucide:trending-up",
                size: "18"
            }), _cache[106] || (_cache[106] = createBaseVNode("span", null, "Videos matching your interests", -1))]), createBaseVNode("li", null, [createVNode(unref(Icon), {
                name: "lucide:clock",
                size: "18"
            }), _cache[107] || (_cache[107] = createBaseVNode("span", null, "Resume watching unfinished videos", -1))])])]), createBaseVNode("div", _hoisted_115, [createBaseVNode("button", {
                onClick: enablePersonalization,
                class: "enable-btn",
                disabled: enablingPersonalization.value
            }, [enablingPersonalization.value ? (openBlock(),
            createBlock(unref(Icon), {
                key: 1,
                name: "lucide:loader-2",
                size: "20",
                class: "spinning"
            })) : (openBlock(),
            createBlock(unref(Icon), {
                key: 0,
                name: "lucide:unlock",
                size: "20"
            })), createBaseVNode("span", null, toDisplayString(enablingPersonalization.value ? "Enabling..." : "Enable Personalization"), 1)], 8, _hoisted_116), createBaseVNode("button", {
                onClick: _cache[46] || (_cache[46] = $event => setPillFilter("all")),
                class: "back-btn"
            }, [createVNode(unref(Icon), {
                name: "lucide:arrow-left",
                size: "18"
            }), _cache[109] || (_cache[109] = createBaseVNode("span", null, "Back to All Videos", -1))])]), createBaseVNode("details", {
                ref_key: "privacyDetails",
                ref: privacyDetails,
                class: "notice-privacy"
            }, [createBaseVNode("summary", {
                onClick: withModifiers(togglePrivacyDetails, ["prevent"]),
                onKeydown: [withKeys(withModifiers(togglePrivacyDetails, ["prevent"]), ["enter"]), withKeys(withModifiers(togglePrivacyDetails, ["prevent"]), ["space"])]
            }, "What data will be tracked?", 40, _hoisted_117), createBaseVNode("div", {
                ref_key: "privacyContent",
                ref: privacyContent,
                class: "privacy-content"
            }, [createBaseVNode("div", null, [createBaseVNode("div", _hoisted_118, [createBaseVNode("h4", null, [createVNode(unref(Icon), {
                name: "lucide:eye",
                size: "16"
            }), _cache[110] || (_cache[110] = createTextVNode(" Viewing Activity ", -1))]), _cache[111] || (_cache[111] = createBaseVNode("ul", null, [createBaseVNode("li", null, [createBaseVNode("strong", null, "Watch History:"), createTextVNode(" Videos you've watched and when you watched them")]), createBaseVNode("li", null, [createBaseVNode("strong", null, "Watch Progress:"), createTextVNode(" Videos you've partially watched or completed")]), createBaseVNode("li", null, [createBaseVNode("strong", null, "Watch Patterns:"), createTextVNode(" Times of day and days of week you typically watch")])], -1))]), createBaseVNode("div", _hoisted_119, [createBaseVNode("h4", null, [createVNode(unref(Icon), {
                name: "lucide:heart",
                size: "16"
            }), _cache[112] || (_cache[112] = createTextVNode(" Preferences & Interactions ", -1))]), _cache[113] || (_cache[113] = createBaseVNode("ul", null, [createBaseVNode("li", null, [createBaseVNode("strong", null, "Favorites & Likes:"), createTextVNode(" Videos you've favorited or liked")]), createBaseVNode("li", null, [createBaseVNode("strong", null, "Subscriptions:"), createTextVNode(" Content creators you follow")]), createBaseVNode("li", null, [createBaseVNode("strong", null, "Engagement:"), createTextVNode(" Seeks, pauses, and quality changes during playback")])], -1))]), createBaseVNode("div", _hoisted_120, [createBaseVNode("h4", null, [createVNode(unref(Icon), {
                name: "lucide:tags",
                size: "16"
            }), _cache[114] || (_cache[114] = createTextVNode(" Content Preferences ", -1))]), _cache[115] || (_cache[115] = createBaseVNode("ul", null, [createBaseVNode("li", null, [createBaseVNode("strong", null, "Tags & Categories:"), createTextVNode(" Types of content you frequently watch")]), createBaseVNode("li", null, [createBaseVNode("strong", null, "Performers/Stars:"), createTextVNode(" Specific performers you prefer in videos")]), createBaseVNode("li", null, [createBaseVNode("strong", null, "Music:"), createTextVNode(" Artists and songs from videos you enjoy")]), createBaseVNode("li", null, [createBaseVNode("strong", null, "Uploaders:"), createTextVNode(" Content creators whose videos you watch most")])], -1))]), createBaseVNode("div", _hoisted_121, [createBaseVNode("h4", null, [createVNode(unref(Icon), {
                name: "lucide:shield-check",
                size: "18"
            }), _cache[116] || (_cache[116] = createTextVNode(" Privacy Guarantees ", -1))]), createBaseVNode("ul", null, [createBaseVNode("li", null, [createVNode(unref(Icon), {
                name: "lucide:lock",
                size: "14"
            }), _cache[117] || (_cache[117] = createBaseVNode("span", null, [createBaseVNode("strong", null, "Private:"), createTextVNode(" Your data is never shared with other users or third parties")], -1))]), createBaseVNode("li", null, [createVNode(unref(Icon), {
                name: "lucide:target",
                size: "14"
            }), _cache[118] || (_cache[118] = createBaseVNode("span", null, [createBaseVNode("strong", null, "Purpose-Limited:"), createTextVNode(" Used only to improve your recommendations")], -1))]), createBaseVNode("li", null, [createVNode(unref(Icon), {
                name: "lucide:trash-2",
                size: "14"
            }), _cache[119] || (_cache[119] = createBaseVNode("span", null, [createBaseVNode("strong", null, "Preserved:"), createTextVNode(" Data is kept when disabled so re-enabling is seamless")], -1))]), createBaseVNode("li", null, [createVNode(unref(Icon), {
                name: "lucide:shield-off",
                size: "14"
            }), _cache[120] || (_cache[120] = createBaseVNode("span", null, [createBaseVNode("strong", null, "Controllable:"), createTextVNode(" Disable anytime in settings to stop data collection")], -1))]), createBaseVNode("li", null, [createVNode(unref(Icon), {
                name: "lucide:file-text",
                size: "14"
            }), _cache[121] || (_cache[121] = createBaseVNode("span", null, [createBaseVNode("strong", null, "Transparent:"), createTextVNode(" You always know what's being tracked and why")], -1))])])]), createBaseVNode("div", _hoisted_122, [createBaseVNode("h4", null, [createVNode(unref(Icon), {
                name: "lucide:shield-check",
                size: "16"
            }), _cache[122] || (_cache[122] = createTextVNode(" What We DON'T Do ", -1))]), createBaseVNode("ul", null, [createBaseVNode("li", null, [createVNode(unref(Icon), {
                name: "lucide:x",
                size: "12"
            }), _cache[123] || (_cache[123] = createBaseVNode("span", null, "We don't share your viewing habits with other users", -1))]), createBaseVNode("li", null, [createVNode(unref(Icon), {
                name: "lucide:x",
                size: "12"
            }), _cache[124] || (_cache[124] = createBaseVNode("span", null, "We don't sell or share your data with third parties", -1))]), createBaseVNode("li", null, [createVNode(unref(Icon), {
                name: "lucide:x",
                size: "12"
            }), _cache[125] || (_cache[125] = createBaseVNode("span", null, "We don't track activity when personalization is disabled", -1))]), createBaseVNode("li", null, [createVNode(unref(Icon), {
                name: "lucide:x",
                size: "12"
            }), _cache[126] || (_cache[126] = createBaseVNode("span", null, "We don't use your data for advertising or marketing", -1))])])])])], 512)], 512)])])) : createCommentVNode("", !0), displayVideos.value.length > 0 ? (openBlock(),
            createElementBlock("div", _hoisted_123, [(openBlock(!0),
            createElementBlock(Fragment, null, renderList(videoChunks.value, (chunk, chunkIndex) => (openBlock(),
            createElementBlock(Fragment, {
                key: chunk.key
            }, [createBaseVNode("div", {
                class: normalizeClass(videoGridClass.value)
            }, [(openBlock(!0),
            createElementBlock(Fragment, null, renderList(chunk.videos, video => (openBlock(),
            createElementBlock(Fragment, {
                key: video._id
            }, [shouldShowNativeAd(chunk, video) ? (openBlock(),
            createBlock(_component_NativeAdCard, {
                key: 0
            })) : createCommentVNode("", !0), createVNode(unref(NuxtLink), {
                "data-video-id": video._id,
                to: unref(getVideoUrl)(video, {
                    from: "home"
                }),
                onClick: $event => handleVideoCardClick($event, video._id),
                class: normalizeClass(cardClass("bg-gradient-to-br from-[#1A1A1A] to-[#151515] rounded-xl overflow-hidden border border-[#2A2A2A] hover:border-orange-500/40 transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/5 cursor-pointer group hover:-translate-y-1")),
                onMouseenter: $event => playPreview(video._id, video.seizureWarning),
                onMouseleave: $event => pausePreview(video._id),
                onFocus: $event => playPreview(video._id, video.seizureWarning),
                onBlur: $event => pausePreview(video._id)
            }, {
                default: withCtx( () => [createBaseVNode("div", _hoisted_124, [previewingId.value !== video._id && (isNewVideo(video.uploadDate) || isTrendingVideo(video.views, video.uploadDate)) ? (openBlock(),
                createElementBlock("div", {
                    key: 0,
                    class: normalizeClass(["absolute top-3 left-3 z-20 px-2.5 py-1 rounded-lg shadow-lg backdrop-blur-sm border", isNewVideo(video.uploadDate) ? "bg-orange-600/90 text-white border-orange-500/50" : "bg-orange-500/90 text-white border-orange-400/50"]),
                    title: isNewVideo(video.uploadDate) ? "Recently uploaded" : "Trending video"
                }, [createBaseVNode("div", _hoisted_126, [createVNode(unref(Icon), {
                    name: isNewVideo(video.uploadDate) ? "lucide:sparkles" : "lucide:trending-up",
                    size: "12"
                }, null, 8, ["name"]), createBaseVNode("span", null, toDisplayString(isNewVideo(video.uploadDate) ? "NEW" : "HOT"), 1)])], 10, _hoisted_125)) : createCommentVNode("", !0), video.width && video.height && previewingId.value !== video._id ? (openBlock(),
                createElementBlock("div", {
                    key: 1,
                    class: normalizeClass([getResolutionClass(video.width, video.height), "absolute top-3 right-3 z-20 text-xs font-bold px-2.5 py-1 rounded-lg shadow-lg backdrop-blur-sm"])
                }, toDisplayString(getResolutionTag(video.width, video.height)), 3)) : createCommentVNode("", !0), createVNode(unref(ClientOnly), null, {
                    default: withCtx( () => [unref(watchDataReady) && previewingId.value !== video._id && getWatchedInfo(video._id).watched ? (openBlock(),
                    createElementBlock("div", {
                        key: 0,
                        class: normalizeClass(["absolute left-3 z-20 px-2.5 py-1 rounded-lg bg-gradient-to-r from-orange-600/95 to-amber-600/95 text-white shadow-lg backdrop-blur-sm border border-orange-400/50 text-xs font-bold", isNewVideo(video.uploadDate) || isTrendingVideo(video.views, video.uploadDate) ? "top-12" : "top-3"]),
                        title: `Last seen: ${formatWatchedTime(getWatchedInfo(video._id).watchedAt)}`
                    }, [createBaseVNode("div", _hoisted_128, [createVNode(unref(Icon), {
                        name: "lucide:eye",
                        size: "12"
                    }), createBaseVNode("span", null, toDisplayString(formatWatchedTime(getWatchedInfo(video._id).watchedAt)), 1)])], 10, _hoisted_127)) : createCommentVNode("", !0)]),
                    _: 2
                }, 1024), video.width && video.height && previewingId.value !== video._id ? (openBlock(),
                createElementBlock("div", {
                    key: 2,
                    class: "absolute top-12 right-3 z-20 text-xs font-bold px-2.5 py-1 rounded-lg bg-gradient-to-r from-slate-700/95 to-slate-800/95 text-slate-100 shadow-lg backdrop-blur-sm border border-slate-500/50",
                    title: `Aspect ratio: ${getAspectRatio(video.width, video.height)}`
                }, toDisplayString(getAspectRatio(video.width, video.height)), 9, _hoisted_129)) : createCommentVNode("", !0), video.duration && previewingId.value !== video._id ? (openBlock(),
                createElementBlock("div", _hoisted_130, toDisplayString(video.duration), 1)) : createCommentVNode("", !0), previewingId.value === video._id && unref(user) ? (openBlock(),
                createElementBlock("button", {
                    key: 4,
                    onClick: withModifiers($event => toggleFavorite(video._id, $event), ["prevent", "stop"]),
                    class: normalizeClass(["absolute bottom-3 left-3 z-30 p-3 bg-black/80 hover:bg-black/95 backdrop-blur-sm rounded-full transition-all shadow-lg border border-white/10 hover:border-white/20", favoritedVideos.value.has(video._id) ? "text-yellow-400" : "text-white hover:text-yellow-400"]),
                    title: favoritedVideos.value.has(video._id) ? "Remove from favorites" : "Add to favorites"
                }, [createVNode(unref(Icon), {
                    name: (favoritedVideos.value.has(video._id),
                    "lucide:star"),
                    size: "18",
                    class: normalizeClass(favoritedVideos.value.has(video._id) ? "fill-current" : "")
                }, null, 8, ["name", "class"])], 10, _hoisted_131)) : createCommentVNode("", !0), createVNode(unref(ClientOnly), null, {
                    default: withCtx( () => [unref(showSeizureWarnings) && video.seizureWarning && previewingId.value !== video._id ? (openBlock(),
                    createElementBlock("div", _hoisted_132, [createVNode(unref(Icon), {
                        name: "lucide:alert-triangle",
                        size: "10"
                    }), showSeizureText.value ? (openBlock(),
                    createElementBlock("span", _hoisted_133, "WARN")) : createCommentVNode("", !0)])) : createCommentVNode("", !0)]),
                    _: 2
                }, 1024), previewingId.value === video._id && video.previewUrl ? (openBlock(),
                createElementBlock("button", {
                    key: 5,
                    onClick: withModifiers($event => toggleMute(video._id), ["prevent", "stop"]),
                    class: "absolute bottom-3 right-3 z-30 p-3 bg-black/80 hover:bg-black/95 backdrop-blur-sm rounded-full text-white transition-all shadow-lg border border-white/10 hover:border-white/20",
                    title: globalMuted.value ? "Unmute Preview" : "Mute Preview"
                }, [createVNode(unref(Icon), {
                    name: globalMuted.value ? "lucide:volume-x" : "lucide:volume-2",
                    size: "18"
                }, null, 8, ["name"])], 8, _hoisted_134)) : createCommentVNode("", !0), previewingId.value !== video._id ? (openBlock(),
                createElementBlock("div", _hoisted_135, [createBaseVNode("div", _hoisted_136, [createVNode(unref(Icon), {
                    name: "lucide:play",
                    size: "28",
                    class: "text-white ml-1"
                })])])) : createCommentVNode("", !0), createVNode(unref(ClientOnly), null, {
                    default: withCtx( () => [unref(watchDataReady) && video.watchProgress > 0 && video.watchProgress < 95 ? (openBlock(),
                    createElementBlock("div", _hoisted_137, [createBaseVNode("div", {
                        class: "h-full bg-orange-600 transition-all duration-300",
                        style: normalizeStyle(`width: ${video.watchProgress}%`),
                        title: `${Math.round(video.watchProgress)}% watched`
                    }, null, 12, _hoisted_138)])) : createCommentVNode("", !0)]),
                    _: 2
                }, 1024), createBaseVNode("div", _hoisted_139, [previewingId.value === video._id && video.previewUrl ? (openBlock(),
                createElementBlock("video", {
                    key: 0,
                    ref_for: !0,
                    ref: el => setPreviewRef(video._id, el),
                    src: video.previewUrl,
                    class: "w-full h-full object-cover",
                    autoplay: "",
                    loop: "",
                    muted: globalMuted.value,
                    playsinline: "",
                    onLoadstart: $event => onPreviewLoadStart(video._id),
                    onWaiting: $event => onPreviewWaiting(video._id),
                    onLoadedmetadata: $event => (video._id,
                    void 0),
                    onLoadeddata: $event => onPreviewLoadedData(video._id),
                    onCanplay: $event => onPreviewCanPlay(video._id),
                    onCanplaythrough: $event => onPreviewCanPlayThrough(video._id),
                    onPlay: $event => onPreviewPlay(video._id),
                    onPlaying: $event => onPreviewPlaying(video._id),
                    onTimeupdate: $event => onPreviewTimeUpdate(video._id, $event),
                    onError: $event => onPreviewError(video._id, $event)
                }, null, 40, _hoisted_140)) : video.thumbnailUrl ? (openBlock(),
                createElementBlock("img", {
                    key: 1,
                    src: video.thumbnailUrl,
                    alt: video.title,
                    class: "w-full h-full object-contain group-hover:scale-105 transition-transform duration-300",
                    loading: "lazy"
                }, null, 8, _hoisted_141)) : (openBlock(),
                createElementBlock("div", _hoisted_142, [createVNode(unref(Icon), {
                    name: "lucide:play-circle",
                    size: "48",
                    class: "text-gray-600"
                })])), previewingId.value === video._id && video.previewUrl && isPreviewLoading(video._id) ? (openBlock(),
                createElementBlock("div", _hoisted_143, [..._cache[129] || (_cache[129] = [createBaseVNode("div", {
                    class: "loading-bar"
                }, null, -1)])])) : createCommentVNode("", !0)])]), createBaseVNode("div", _hoisted_144, [createBaseVNode("div", _hoisted_145, [createBaseVNode("h3", _hoisted_146, toDisplayString(video.title), 1), video.bayesianRating !== void 0 || video.likes !== void 0 ? (openBlock(),
                createBlock(VideoRatingBadge, {
                    key: 0,
                    "bayesian-rating": video.bayesianRating,
                    likes: video.likes,
                    dislikes: video.dislikes,
                    variant: "chip",
                    size: 36,
                    "show-tooltip": !0,
                    subtle: !1,
                    class: "flex-shrink-0"
                }, null, 8, ["bayesian-rating", "likes", "dislikes"])) : createCommentVNode("", !0)]), createBaseVNode("div", _hoisted_147, [createBaseVNode("div", {
                    onClick: withModifiers($event => navigateToUser(video), ["stop"]),
                    class: normalizeClass(["flex items-center gap-2.5 text-sm transition-colors group/uploader flex-shrink min-w-0 cursor-pointer", getUploaderLinkColor(video)])
                }, [video.uploaderAvatarUrl && !failedAvatars.value.has(video._id) ? (openBlock(),
                createElementBlock("div", _hoisted_149, [createBaseVNode("img", {
                    src: video.uploaderAvatarUrl,
                    alt: video.uploader,
                    class: "w-full h-full object-cover",
                    onError: $event => onAvatarError(video._id)
                }, null, 40, _hoisted_150)])) : (openBlock(),
                createElementBlock("div", _hoisted_151, toDisplayString(video.uploader?.charAt(0).toUpperCase()), 1)), createBaseVNode("span", {
                    class: normalizeClass(["truncate transition-colors", getUploaderNameColor(video)])
                }, toDisplayString(video.uploader), 3)], 10, _hoisted_148), video.originalCreator && video.originalCreator !== video.uploader && video.originalCreator !== video.uploaderUsername ? (openBlock(),
                createElementBlock("div", {
                    key: 0,
                    class: "flex items-center gap-1.5 px-2 py-1 bg-gradient-to-r from-orange-500/15 to-pink-500/15 border border-orange-400/30 rounded-lg text-xs flex-shrink-0 shadow-sm",
                    title: "Original creator: " + video.originalCreator
                }, [createVNode(unref(Icon), {
                    name: "lucide:pen-tool",
                    size: "11",
                    class: "text-orange-300"
                }), createBaseVNode("span", _hoisted_153, toDisplayString(video.originalCreator), 1)], 8, _hoisted_152)) : createCommentVNode("", !0)]), createBaseVNode("div", _hoisted_154, [createBaseVNode("div", _hoisted_155, [createBaseVNode("div", _hoisted_156, [createVNode(unref(Icon), {
                    name: "lucide:eye",
                    size: "12",
                    class: "text-gray-400"
                }), createBaseVNode("span", null, toDisplayString(formatViews(video.views)), 1)]), createBaseVNode("div", _hoisted_157, [createVNode(unref(Icon), {
                    name: "lucide:calendar",
                    size: "12",
                    class: "text-gray-400"
                }), createBaseVNode("span", null, toDisplayString(formatDate(video.uploadDate)), 1)]), createVNode(unref(ClientOnly), null, {
                    default: withCtx( () => [unref(watchDataReady) && video.watchProgress > 0 && video.watchProgress < 95 ? (openBlock(),
                    createElementBlock("div", {
                        key: 0,
                        class: "flex items-center gap-1.5 px-2 py-1 bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-400/40 rounded-lg font-bold shadow-sm",
                        title: `${Math.round(video.watchProgress)}% watched`
                    }, [createVNode(unref(Icon), {
                        name: "lucide:clock",
                        size: "12",
                        class: "text-orange-300"
                    }), createBaseVNode("span", _hoisted_159, toDisplayString(getTimeRemaining(video.duration, video.watchProgress)), 1)], 8, _hoisted_158)) : createCommentVNode("", !0)]),
                    _: 2
                }, 1024)]), video.featuredStar ? withDirectives((openBlock(),
                createElementBlock("button", {
                    key: 0,
                    onClick: withModifiers($event => searchByModel(video.featuredStar), ["prevent", "stop"]),
                    onMousedown: _cache[47] || (_cache[47] = withModifiers( () => {}
                    , ["prevent", "stop"])),
                    class: "flex items-center gap-1.5 px-2.5 py-1 bg-gradient-to-r from-yellow-500/25 to-amber-500/25 border border-yellow-400/40 rounded-lg flex-shrink-0 shadow-sm hover:from-yellow-500/35 hover:to-amber-500/35 hover:border-yellow-400/60 transition-all cursor-pointer",
                    title: "View " + video.featuredStar + "'s profile"
                }, [createVNode(unref(Icon), {
                    name: "lucide:award",
                    size: "12",
                    class: "text-yellow-300"
                }), createBaseVNode("span", _hoisted_161, toDisplayString(video.featuredStar), 1)], 40, _hoisted_160)), [[vShow, !extendedVideoCardData.value || extendedVideoCardDataOptions.value.showFeaturedStar]]) : createCommentVNode("", !0)]), video.tags && video.tags.length > 0 ? withDirectives((openBlock(),
                createElementBlock("div", _hoisted_162, [(openBlock(!0),
                createElementBlock(Fragment, null, renderList(areTagsExpanded(video._id) ? video.tags.filter(t => !["pmv", "compilation"].includes(t.toLowerCase())) : video.tags.filter(t => !["pmv", "compilation"].includes(t.toLowerCase())).slice(0, 2), tag => (openBlock(),
                createElementBlock("button", {
                    key: tag,
                    onClick: withModifiers($event => searchByTag(tag), ["prevent", "stop"]),
                    onMousedown: _cache[48] || (_cache[48] = withModifiers( () => {}
                    , ["prevent", "stop"])),
                    class: "px-2.5 py-1 bg-gradient-to-r from-orange-500/15 to-red-500/15 text-orange-300 rounded-lg text-xs font-semibold border border-orange-500/30 hover:from-orange-500/25 hover:to-red-500/25 hover:border-orange-500/50 transition-all shadow-sm truncate max-w-[120px] flex-shrink-0 cursor-pointer",
                    title: "Search for: #" + tag
                }, " #" + toDisplayString(tag), 41, _hoisted_163))), 128)), video.tags.filter(t => !["pmv", "compilation"].includes(t.toLowerCase())).length > 2 ? (openBlock(),
                createElementBlock("button", {
                    key: 0,
                    onClick: withModifiers($event => toggleTagsExpanded(video._id), ["prevent", "stop"]),
                    onMousedown: _cache[49] || (_cache[49] = withModifiers( () => {}
                    , ["prevent", "stop"])),
                    class: "text-xs text-gray-400 hover:text-orange-300 font-semibold px-2 py-1 bg-gray-800/30 hover:bg-orange-500/20 rounded-lg border border-gray-700/30 hover:border-orange-500/40 flex-shrink-0 transition-all cursor-pointer",
                    title: areTagsExpanded(video._id) ? "Show less" : `Show all ${video.tags.filter(t => !["pmv", "compilation"].includes(t.toLowerCase())).length} tags`
                }, toDisplayString(areTagsExpanded(video._id) ? "−" : `+${video.tags.filter(t => !["pmv", "compilation"].includes(t.toLowerCase())).length - 2}`), 41, _hoisted_164)) : createCommentVNode("", !0)], 512)), [[vShow, !extendedVideoCardData.value || extendedVideoCardDataOptions.value.showTags]]) : createCommentVNode("", !0), video.music?.length > 0 || video.hasGayContent || video.hasTransContent || video.hasExplicitContent || video.hasExtremeContent || video.hasVoiceOver || video.isRemix || video.isPromotional ? withDirectives((openBlock(),
                createElementBlock("div", _hoisted_165, [extendedVideoCardDataOptions.value.showMusic && video.music && video.music.length > 0 ? (openBlock(),
                createElementBlock("button", {
                    key: 0,
                    onClick: withModifiers($event => searchByMusic(video.music), ["prevent", "stop"]),
                    onMousedown: _cache[50] || (_cache[50] = withModifiers( () => {}
                    , ["prevent", "stop"])),
                    class: "inline-flex items-center gap-1 px-2 py-0.5 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-400/40 text-green-300 rounded-md text-xs font-semibold shadow-sm max-w-[300px] truncate hover:from-green-500/30 hover:to-emerald-500/30 hover:border-green-400/60 transition-all cursor-pointer",
                    title: "Search for: " + video.music.map(m => `${m.artist} - ${m.song}`).join(", ")
                }, [createVNode(unref(Icon), {
                    name: "lucide:music",
                    size: "11",
                    class: "flex-shrink-0"
                }), video.music.length === 1 ? (openBlock(),
                createElementBlock("span", _hoisted_167, toDisplayString(video.music[0].artist) + " - " + toDisplayString(video.music[0].song), 1)) : (openBlock(),
                createElementBlock("span", _hoisted_168, toDisplayString(video.music.length) + " songs", 1))], 40, _hoisted_166)) : createCommentVNode("", !0), extendedVideoCardDataOptions.value.showGayFlag && video.hasGayContent ? (openBlock(),
                createElementBlock("span", _hoisted_169, " 🏳️‍🌈 ")) : createCommentVNode("", !0), extendedVideoCardDataOptions.value.showTransFlag && video.hasTransContent ? (openBlock(),
                createElementBlock("span", _hoisted_170, " 🏳️‍⚧️ ")) : createCommentVNode("", !0), extendedVideoCardDataOptions.value.showNudityFlag && video.hasExplicitContent ? (openBlock(),
                createElementBlock("span", _hoisted_171, [createVNode(unref(Icon), {
                    name: "lucide:eye-off",
                    size: "11"
                }), _cache[130] || (_cache[130] = createBaseVNode("span", null, "Nudity", -1))])) : createCommentVNode("", !0), extendedVideoCardDataOptions.value.showExtremeFlag && video.hasExtremeContent ? (openBlock(),
                createElementBlock("span", _hoisted_172, [createVNode(unref(Icon), {
                    name: "lucide:alert-octagon",
                    size: "11"
                }), _cache[131] || (_cache[131] = createBaseVNode("span", null, "Extreme", -1))])) : createCommentVNode("", !0), extendedVideoCardDataOptions.value.showVoiceOverFlag && video.hasVoiceOver ? (openBlock(),
                createElementBlock("span", _hoisted_173, [createVNode(unref(Icon), {
                    name: "lucide:mic",
                    size: "11"
                }), _cache[132] || (_cache[132] = createBaseVNode("span", null, "VO", -1))])) : createCommentVNode("", !0), extendedVideoCardDataOptions.value.showRemixFlag && video.isRemix ? (openBlock(),
                createElementBlock("span", _hoisted_174, [createVNode(unref(Icon), {
                    name: "lucide:shuffle",
                    size: "11"
                }), _cache[133] || (_cache[133] = createBaseVNode("span", null, "Remix", -1))])) : createCommentVNode("", !0), extendedVideoCardDataOptions.value.showPromoFlag && video.isPromotional ? (openBlock(),
                createElementBlock("span", _hoisted_175, [createVNode(unref(Icon), {
                    name: "lucide:megaphone",
                    size: "11"
                }), _cache[134] || (_cache[134] = createBaseVNode("span", null, "Promo", -1))])) : createCommentVNode("", !0)], 512)), [[vShow, extendedVideoCardData.value && (extendedVideoCardDataOptions.value.showMusic && video.music && video.music.length > 0 || extendedVideoCardDataOptions.value.showGayFlag && video.hasGayContent || extendedVideoCardDataOptions.value.showTransFlag && video.hasTransContent || extendedVideoCardDataOptions.value.showNudityFlag && video.hasExplicitContent || extendedVideoCardDataOptions.value.showExtremeFlag && video.hasExtremeContent || extendedVideoCardDataOptions.value.showVoiceOverFlag && video.hasVoiceOver || extendedVideoCardDataOptions.value.showRemixFlag && video.isRemix || extendedVideoCardDataOptions.value.showPromoFlag && video.isPromotional)]]) : createCommentVNode("", !0)])]),
                _: 2
            }, 1032, ["data-video-id", "to", "onClick", "class", "onMouseenter", "onMouseleave", "onFocus", "onBlur"])], 64))), 128))], 2), chunkIndex < videoChunks.value.length - 1 ? (openBlock(),
            createElementBlock("div", _hoisted_176, [createVNode(unref(ClientOnly), null, {
                default: withCtx( () => [createVNode(AdsInlineScrollBanner)]),
                _: 1
            })])) : createCommentVNode("", !0)], 64))), 128))])) : !unref(pending) && !isLoadingMore.value && unref(hasFetchedOnce) ? (openBlock(),
            createElementBlock("div", _hoisted_177, [createVNode(unref(Icon), {
                name: "lucide:video-off",
                size: "64",
                class: "text-gray-600 mx-auto mb-4"
            }), _cache[135] || (_cache[135] = createBaseVNode("p", {
                class: "text-gray-400 text-lg"
            }, "No videos available yet", -1)), _cache[136] || (_cache[136] = createBaseVNode("p", {
                class: "text-gray-500 text-sm"
            }, "Check back later for new content!", -1))])) : createCommentVNode("", !0), isHydrated.value ? withDirectives((openBlock(),
            createElementBlock("div", _hoisted_178, [(unref(pending) || isLoadingMore.value) && displayVideos.value.length > 0 ? (openBlock(),
            createElementBlock("div", _hoisted_179, [..._cache[137] || (_cache[137] = [createBaseVNode("div", {
                class: "flex flex-col items-center gap-3"
            }, [createBaseVNode("div", {
                class: "w-12 h-12 border-4 border-orange-600 border-t-transparent rounded-full animate-spin"
            }), createBaseVNode("p", {
                class: "text-gray-400 text-sm font-medium"
            }, "Loading more videos...")], -1)])])) : !hasMore.value && displayVideos.value.length > 0 ? (openBlock(),
            createElementBlock("div", _hoisted_180, [createVNode(unref(Icon), {
                name: "lucide:check-circle",
                size: "48",
                class: "text-green-500 mx-auto mb-2"
            }), _cache[138] || (_cache[138] = createBaseVNode("p", {
                class: "text-gray-400"
            }, "You've reached the end!", -1))])) : createCommentVNode("", !0), createBaseVNode("div", {
                ref_key: "sentinel",
                ref: sentinel,
                class: "h-4"
            }, null, 512)], 512)), [[vShow, unref(infiniteScrolling) && pillFilter.value !== "playlists"]]) : createCommentVNode("", !0), isHydrated.value ? withDirectives((openBlock(),
            createElementBlock("div", _hoisted_181, [createBaseVNode("nav", _hoisted_182, [createBaseVNode("button", {
                class: "px-3 py-2 rounded-l-lg bg-[#232323] border border-[#2A2A2A] text-gray-300 hover:bg-orange-600 hover:text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed",
                disabled: unref(currentPage) === 1,
                onClick: _cache[51] || (_cache[51] = $event => goToPage(unref(currentPage) - 1)),
                "aria-label": "Previous page"
            }, " « ", 8, _hoisted_183), (openBlock(!0),
            createElementBlock(Fragment, null, renderList(visiblePages.value, page => (openBlock(),
            createElementBlock("button", {
                key: page,
                class: normalizeClass(["px-3 py-2 border-t border-b border-[#2A2A2A] text-gray-300 font-medium hover:bg-orange-600 hover:text-white", page === unref(currentPage) ? "bg-orange-600 text-white" : "bg-[#232323]"]),
                onClick: $event => goToPage(page),
                "aria-current": page === unref(currentPage) ? "page" : void 0
            }, toDisplayString(page), 11, _hoisted_184))), 128)), createBaseVNode("button", {
                class: "px-3 py-2 rounded-r-lg bg-[#232323] border border-[#2A2A2A] text-gray-300 hover:bg-orange-600 hover:text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed",
                disabled: unref(currentPage) === unref(totalPages),
                onClick: _cache[52] || (_cache[52] = $event => goToPage(unref(currentPage) + 1)),
                "aria-label": "Next page"
            }, " » ", 8, _hoisted_185)]), createBaseVNode("div", _hoisted_186, [_cache[140] || (_cache[140] = createBaseVNode("label", {
                for: "skip-to-page",
                class: "text-sm text-gray-400 font-medium"
            }, "Skip to page:", -1)), withDirectives(createBaseVNode("input", {
                id: "skip-to-page",
                "onUpdate:modelValue": _cache[53] || (_cache[53] = $event => skipToPageInput.value = $event),
                type: "number",
                min: "1",
                max: unref(totalPages),
                placeholder: "Page #",
                class: "w-20 px-3 py-1.5 bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg text-white text-sm text-center focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent",
                onKeyup: withKeys(skipToPage, ["enter"])
            }, null, 40, _hoisted_187), [[vModelText, skipToPageInput.value, void 0, {
                number: !0
            }]]), createBaseVNode("button", {
                onClick: skipToPage,
                class: "px-4 py-1.5 bg-orange-600 hover:bg-orange-700 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2",
                disabled: !skipToPageInput.value || skipToPageInput.value < 1 || skipToPageInput.value > unref(totalPages)
            }, [createVNode(unref(Icon), {
                name: "lucide:corner-down-right",
                size: "14"
            }), _cache[139] || (_cache[139] = createTextVNode(" Go ", -1))], 8, _hoisted_188)])], 512)), [[vShow, !unref(infiniteScrolling) && pillFilter.value !== "playlists" && unref(totalPages) > 1]]) : createCommentVNode("", !0)])])
        }
    }
})
  , index = _export_sfc(_sfc_main, [["__scopeId", "data-v-5bb01d14"]]);
export {index as default};
