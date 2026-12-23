import {_ as __nuxt_component_3} from "./xkNxtF-V.js";
import {x as defineComponent, aO as useVideoPreviewManager, aX as watch, Z as onDeactivated, X as onBeforeRouteLeave, an as useAppSiteConfig, av as useHead, ap as useAuth, as as useContentFilters, aM as useUserPreferences, aw as useIsAdFree, aY as withAsyncContext, $ as onMounted, Y as onBeforeUnmount, r as createElementBlock, v as createVNode, o as createBaseVNode, aZ as withCtx, e as Transition, U as normalizeClass, aj as unref, I as Icon, q as createCommentVNode, F as Fragment, a7 as renderList, af as toDisplayString, aD as useRoute, n as computed, a6 as ref, ao as useAsyncData, aC as useRequestHeaders, aG as useRouter, a2 as openBlock, p as createBlock, C as ClientOnly, K as injectNativeAds, ae as stopAllVideoPreviews, i as _export_sfc} from "./C9QtBF4C.js";
import {V as VideoCardSkeleton} from "./D0Pa33xr.js";
import {F as FilteredContentBanner} from "./Li-fbdgQ.js";
import {A as AdsInlineScrollBanner} from "./CLBfSGN0.js";
import {_ as __nuxt_component_4} from "./CU_3AZNG.js";
import "./C-BWbHgg.js";
import "./C8AcHSZZ.js";
import "./D2n-f63N.js";
const _hoisted_1 = {
    class: "min-h-screen text-white"
}
  , _hoisted_2 = {
    class: "bg-transparent"
}
  , _hoisted_3 = {
    class: "max-w-[2000px] mx-auto py-4"
}
  , _hoisted_4 = {
    class: "flex items-center justify-between mb-4"
}
  , _hoisted_5 = {
    class: "flex items-center gap-3"
}
  , _hoisted_6 = {
    class: "text-2xl sm:text-[2.5rem] font-extrabold bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent"
}
  , _hoisted_7 = {
    class: "text-sm text-gray-400"
}
  , _hoisted_8 = ["disabled"]
  , _hoisted_9 = {
    class: "flex gap-4 border-b border-[#2A2A2A] -mb-[1px]"
}
  , _hoisted_10 = ["aria-selected"]
  , _hoisted_11 = {
    class: "flex items-center gap-2"
}
  , _hoisted_12 = {
    key: 0,
    class: "absolute bottom-0 left-0 right-0 h-0.5 bg-red-500"
}
  , _hoisted_13 = ["aria-selected"]
  , _hoisted_14 = {
    class: "flex items-center gap-2"
}
  , _hoisted_15 = {
    key: 0,
    class: "absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500"
}
  , _hoisted_16 = {
    class: "flex gap-2 mt-4 flex-wrap",
    role: "tablist",
    "aria-label": "Trending view tabs"
}
  , _hoisted_17 = {
    class: "contents",
    key: "hot-filters"
}
  , _hoisted_18 = ["onClick", "disabled"]
  , _hoisted_19 = {
    class: "contents",
    key: "live-filters"
}
  , _hoisted_20 = ["onClick", "disabled"]
  , _hoisted_21 = {
    class: "bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg p-3"
}
  , _hoisted_22 = {
    class: "text-xl font-bold"
}
  , _hoisted_23 = {
    class: "bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg p-3"
}
  , _hoisted_24 = {
    class: "text-xl font-bold text-red-400"
}
  , _hoisted_25 = {
    class: "bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg p-3"
}
  , _hoisted_26 = {
    class: "text-xl font-bold text-orange-400"
}
  , _hoisted_27 = {
    class: "bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg p-3"
}
  , _hoisted_28 = {
    class: "text-xl font-bold text-blue-400"
}
  , _hoisted_29 = {
    class: "bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg p-3"
}
  , _hoisted_30 = {
    class: "text-xl font-bold"
}
  , _hoisted_31 = {
    class: "bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg p-3"
}
  , _hoisted_32 = {
    class: "text-xl font-bold text-orange-400"
}
  , _hoisted_33 = {
    class: "bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg p-3"
}
  , _hoisted_34 = {
    class: "text-xl font-bold text-blue-400"
}
  , _hoisted_35 = {
    class: "bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg p-3"
}
  , _hoisted_36 = {
    class: "text-xl font-bold text-green-400"
}
  , _hoisted_37 = {
    class: "max-w-[2000px] mx-auto pb-6"
}
  , _hoisted_38 = {
    key: 0,
    class: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 cols-3-1200 cols-4-1500 gap-4 mt-2"
}
  , _hoisted_39 = {
    key: 1,
    class: "text-center py-16"
}
  , _hoisted_40 = {
    class: "text-gray-400 mb-4"
}
  , _hoisted_41 = {
    key: 2,
    class: "text-center py-16"
}
  , _hoisted_42 = {
    class: "text-xl font-semibold mb-2"
}
  , _hoisted_43 = {
    class: "text-gray-400"
}
  , _hoisted_44 = {
    key: 3,
    class: "relative mt-2"
}
  , _hoisted_45 = {
    class: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 cols-3-1200 cols-4-1500 gap-4"
}
  , _hoisted_46 = {
    key: 0,
    class: "absolute top-3 left-3 z-20"
}
  , _hoisted_47 = {
    key: 1,
    class: "absolute right-3 top-20 px-2 py-1 rounded-lg bg-red-600/90 text-white text-xs font-bold shadow-lg flex items-center gap-1 z-20"
}
  , _hoisted_48 = {
    key: 0,
    class: "absolute top-3 left-3 z-20"
}
  , _hoisted_49 = {
    class: "px-2.5 py-1 rounded-full bg-orange-600/90 text-white text-xs font-semibold shadow-lg flex items-center gap-1.5 border border-orange-400/40"
}
  , _hoisted_50 = {
    key: 0,
    class: "my-6"
}
  , NATIVE_AD_COUNT = 5
  , _sfc_main = defineComponent({
    __name: "trending",
    async setup(__props) {
        let __temp, __restore;
        const {stopAllGlobalPreviews} = useVideoPreviewManager()
          , route = useRoute()
          , lastRouteChangeTs = ref(Date.now());
        watch( () => route.fullPath, () => {
            lastRouteChangeTs.value = Date.now();
            const observer = new MutationObserver(mutations => {
                for (const m of mutations)
                    for (const node of Array.from(m.addedNodes))
                        if (node instanceof HTMLElement && (node.querySelector("video, audio") || node.matches("video, audio"))) {
                            stopAllVideoPreviews(!0);
                            break
                        }
            }
            );
            observer.observe(document.body, {
                childList: !0,
                subtree: !0
            }),
            setTimeout( () => observer.disconnect(), 1e3)
        }
        ),
        onDeactivated( () => {
            stopAllVideoPreviews(!0)
        }
        ),
        onBeforeRouteLeave( () => {
            stopAllGlobalPreviews(void 0, !0)
        }
        );
        const site = useAppSiteConfig();
        useHead({
            title: `Trending ${site.seoNoun} - What's Hot Right Now - ${site.name}`,
            link: [{
                rel: "canonical",
                href: `${site.url}/trending`
            }],
            meta: [{
                name: "description",
                content: `See what's trending on ${site.name} right now. Discover hot ${site.seoNoun} being watched live, rising videos, and the latest content.`
            }, {
                property: "og:title",
                content: `Trending ${site.seoNoun} - What's Hot Right Now`
            }, {
                property: "og:description",
                content: `See what's trending on ${site.name} right now. Discover hot ${site.seoNoun} being watched live.`
            }, {
                property: "og:type",
                content: "website"
            }, {
                property: "og:image",
                content: site.ogImage
            }, {
                property: "og:url",
                content: `${site.url}/trending`
            }, {
                property: "og:site_name",
                content: site.name
            }, {
                name: "twitter:card",
                content: "summary_large_image"
            }, {
                name: "twitter:title",
                content: `Trending ${site.seoNoun} - What's Hot Right Now`
            }, {
                name: "twitter:description",
                content: `See what's trending on ${site.name} right now.`
            }, {
                name: "twitter:image",
                content: site.ogImage
            }]
        });
        const router = useRouter()
          , {user} = useAuth()
          , {shouldFilterVideo, initialize: initializeContentFilters} = useContentFilters()
          , {videosPerPage} = useUserPreferences()
          , skeletonCount = computed( () => Math.min(videosPerPage?.value || 24, 20))
          , timeWindowMap = {
            "5min": 5,
            "15min": 15,
            "30min": 30,
            "1hour": 60
        }
          , currentTab = ref("hot")
          , isLoading = ref(!1)
          , isInitialLoading = ref(!0)
          , error = ref(null)
          , hotPeriod = ref("1h")
          , hotVideos = ref([])
          , hotPeriods = [{
            label: "Last Hour",
            value: "1h",
            icon: "lucide:clock-3"
        }, {
            label: "Last 6 Hours",
            value: "6h",
            icon: "lucide:clock-6"
        }, {
            label: "Today",
            value: "24h",
            icon: "lucide:calendar-days"
        }]
          , liveFilter = ref("5min")
          , liveVideos = ref([])
          , liveStats = ref({
            totalActiveVideos: 0,
            totalUniqueViewers: 0,
            loggedInViewers: 0,
            guestViewers: 0
        })
          , liveFilters = [{
            label: "Last 5 Minutes",
            value: "5min"
        }, {
            label: "Last 15 Minutes",
            value: "15min"
        }, {
            label: "Last 30 Minutes",
            value: "30min"
        }, {
            label: "Last Hour",
            value: "1hour"
        }]
          , filteredCount = ref(0)
          , showFilteredBanner = ref(!1)
          , hydrated = ref(!1)
          , displayVideos = computed( () => {
            const videos = currentTab.value === "hot" ? hotVideos.value : liveVideos.value;
            if (user.value && hydrated.value) {
                const originalLength = videos.length
                  , filteredList = videos.filter(video => !shouldFilterVideo(video))
                  , clientFilteredAmount = originalLength - filteredList.length;
                return clientFilteredAmount > 0 ? (filteredCount.value = clientFilteredAmount,
                showFilteredBanner.value = !0) : (filteredCount.value = 0,
                showFilteredBanner.value = !1),
                filteredList
            }
            return videos
        }
        )
          , columns = ref(3);
        function evaluateColumns() {
            const w = window.innerWidth;
            w >= 1500 ? columns.value = 4 : w >= 1200 ? columns.value = 3 : w >= 640 ? columns.value = 2 : columns.value = 1
        }
        const videoChunkSize = computed( () => 10 * (columns.value || 1) - NATIVE_AD_COUNT)
          , videoChunks = computed( () => {
            const vids = displayVideos.value;
            if (!vids.length)
                return [];
            const cols = columns.value || 3
              , chunkSize = videoChunkSize.value
              , chunks = [];
            for (let i = 0; i < vids.length; i += chunkSize)
                chunks.push(vids.slice(i, i + chunkSize));
            if (chunks.length > 0) {
                const last = chunks[chunks.length - 1]
                  , n = last.length
                  , ads = n >= NATIVE_AD_COUNT * 2 ? NATIVE_AD_COUNT : n >= 3 ? 1 : 0
                  , remainder = (n + ads) % cols;
                remainder > 0 && (chunks[chunks.length - 1] = last.slice(0, n - remainder))
            }
            return chunks
        }
        )
          , _isAdFree = useIsAdFree()
          , chunkGridItems = computed( () => videoChunks.value.map( (chunk, chunkIndex) => {
            if (_isAdFree.value)
                return chunk.map( (video, i) => ({
                    type: "video",
                    key: video._id || `video-${i}`,
                    data: video,
                    originalIndex: chunkIndex * videoChunkSize.value + i
                }));
            const globalOffset = chunkIndex * videoChunkSize.value;
            return injectNativeAds(chunk, globalOffset, "random")
        }
        ))
          , hasDisplayData = computed( () => displayVideos.value.length > 0)
          , stats = computed( () => {
            if (currentTab.value === "hot") {
                const videos = displayVideos.value
                  , count = videos.length
                  , totalViews = videos.reduce( (sum, v) => sum + (v.trendingViewCount || 0), 0)
                  , topViews = count > 0 && videos[0]?.trendingViewCount || 0
                  , avgViews = count > 0 ? Math.round(totalViews / count) : 0;
                return {
                    count,
                    totalViews,
                    topViews,
                    avgViews
                }
            } else
                return {
                    count: displayVideos.value.length,
                    totalViewers: liveStats.value.totalUniqueViewers,
                    loggedIn: liveStats.value.loggedInViewers,
                    guests: liveStats.value.guestViewers
                }
        }
        );
        function formatNumber(num) {
            return num >= 1e6 ? `${(num / 1e6).toFixed(1)}M` : num >= 1e3 ? `${(num / 1e3).toFixed(1)}K` : num.toString()
        }
        function normalizeVideo(v) {
            return {
                ...v,
                width: v.width || v.metadata?.width || 1920,
                height: v.height || v.metadata?.height || 1080,
                aspectRatio: v.aspectRatio || v.metadata?.aspectRatio
            }
        }
        async function fetchHotVideos() {
            try {
                const response = await $fetch("/api/videos/trending", {
                    query: {
                        period: hotPeriod.value,
                        limit: 50,
                        page: 1
                    }
                });
                response.success && response.videos && (hotVideos.value = response.videos.map(normalizeVideo))
            } catch (err) {
                throw console.error("Error fetching hot videos:", err),
                new Error(err.data?.message || "Failed to load trending videos")
            }
        }
        async function fetchLiveVideos() {
            try {
                const timeWindowMap2 = {
                    "5min": 5,
                    "15min": 15,
                    "30min": 30,
                    "1hour": 60
                }
                  , response = await $fetch("/api/videos/currently-watching", {
                    query: {
                        timeWindow: timeWindowMap2[liveFilter.value] || 15,
                        limit: 50,
                        page: 1
                    }
                });
                response.success && response.data && (liveVideos.value = (response.data.videos || []).map(normalizeVideo),
                response.data.stats && (liveStats.value = {
                    totalActiveVideos: response.data.stats.totalActiveVideos || 0,
                    totalUniqueViewers: response.data.stats.totalUniqueViewers || 0,
                    loggedInViewers: response.data.stats.loggedInViewers || 0,
                    guestViewers: response.data.stats.guestViewers || 0
                }))
            } catch (err) {
                throw console.error("Error fetching live videos:", err),
                new Error(err.data?.message || "Failed to load live activity")
            }
        }
        async function loadData() {
            error.value = null;
            try {
                currentTab.value === "hot" ? await fetchHotVideos() : await fetchLiveVideos()
            } catch (err) {
                error.value = err.message
            }
        }
        async function handleRefresh() {
            isLoading.value = !0,
            await loadData(),
            isLoading.value = !1
        }
        async function switchTab(tab) {
            currentTab.value !== tab && (currentTab.value = tab,
            isLoading.value = !0,
            hotVideos.value = [],
            liveVideos.value = [],
            await loadData(),
            isLoading.value = !1)
        }
        async function changeHotPeriod(period) {
            hotPeriod.value !== period && (hotPeriod.value = period,
            isLoading.value = !0,
            hotVideos.value = [],
            typeof window < "u" && router.replace({
                query: {
                    ...route.query,
                    period,
                    tab: "hot"
                }
            }),
            await fetchHotVideos(),
            isLoading.value = !1)
        }
        async function changeLiveFilter(filter) {
            liveFilter.value !== filter && (liveFilter.value = filter,
            isLoading.value = !0,
            liveVideos.value = [],
            await fetchLiveVideos(),
            isLoading.value = !1)
        }
        const requestHeaders = useRequestHeaders()
          , initialTab = route.query.tab === "live" ? "live" : "hot"
          , initialPeriod = route.query.period && typeof route.query.period == "string" ? route.query.period : hotPeriod.value
          , {data: initialData} = ([__temp,__restore] = withAsyncContext(async () => useAsyncData("trending-initial", async () => {
            try {
                if (initialTab === "hot") {
                    const res = await $fetch("/api/videos/trending", {
                        headers: requestHeaders,
                        query: {
                            period: initialPeriod,
                            limit: 50,
                            page: 1
                        }
                    });
                    return {
                        tab: initialTab,
                        period: initialPeriod,
                        hotVideos: (res.videos || []).map(normalizeVideo),
                        liveVideos: [],
                        liveStats: null
                    }
                } else {
                    const res = await $fetch("/api/videos/currently-watching", {
                        headers: requestHeaders,
                        query: {
                            timeWindow: timeWindowMap[liveFilter.value] || 15,
                            limit: 50,
                            page: 1
                        }
                    })
                      , statsPayload = res.data?.stats || {};
                    return {
                        tab: initialTab,
                        period: initialPeriod,
                        hotVideos: [],
                        liveVideos: (res.data?.videos || []).map(normalizeVideo),
                        liveStats: {
                            totalActiveVideos: statsPayload.totalActiveVideos || 0,
                            totalUniqueViewers: statsPayload.totalUniqueViewers || 0,
                            loggedInViewers: statsPayload.loggedInViewers || 0,
                            guestViewers: statsPayload.guestViewers || 0
                        }
                    }
                }
            } catch (e) {
                return {
                    tab: initialTab,
                    period: initialPeriod,
                    hotVideos: [],
                    liveVideos: [],
                    liveStats: null,
                    error: e?.data?.message || "Failed to load trending data"
                }
            }
        }
        )),
        __temp = await __temp,
        __restore(),
        __temp);
        return initialData.value && (currentTab.value = initialData.value.tab,
        hotPeriod.value = initialData.value.period,
        initialData.value.hotVideos?.length && (hotVideos.value = initialData.value.hotVideos),
        initialData.value.liveVideos?.length && (liveVideos.value = initialData.value.liveVideos),
        initialData.value.liveStats && (liveStats.value = initialData.value.liveStats),
        initialData.value.error && (error.value = initialData.value.error),
        (hotVideos.value.length > 0 || liveVideos.value.length > 0 || error.value) && (isInitialLoading.value = !1)),
        onMounted(async () => {
            hydrated.value = !0,
            evaluateColumns(),
            window.addEventListener("resize", evaluateColumns),
            initializeContentFilters(),
            !(hotVideos.value.length > 0 || liveVideos.value.length > 0 || error.value) && (route.query.tab === "live" && (currentTab.value = "live"),
            route.query.period && typeof route.query.period == "string" && (hotPeriod.value = route.query.period),
            await loadData(),
            isInitialLoading.value = !1)
        }
        ),
        onBeforeUnmount( () => {
            window.removeEventListener("resize", evaluateColumns)
        }
        ),
        watch(user, () => {}
        ),
        (_ctx, _cache) => {
            const _component_NativeAdCard = __nuxt_component_3;
            return openBlock(),
            createElementBlock("div", _hoisted_1, [createVNode(FilteredContentBanner, {
                count: filteredCount.value,
                show: showFilteredBanner.value,
                onClose: _cache[0] || (_cache[0] = $event => showFilteredBanner.value = !1)
            }, null, 8, ["count", "show"]), createBaseVNode("div", _hoisted_2, [createBaseVNode("div", _hoisted_3, [createBaseVNode("div", _hoisted_4, [createBaseVNode("div", _hoisted_5, [_cache[3] || (_cache[3] = createBaseVNode("div", {
                class: "icon-badge"
            }, [createBaseVNode("div", {
                class: "badge-emoji"
            }, "🔥")], -1)), createVNode(Transition, {
                name: "tab-fade",
                mode: "out-in"
            }, {
                default: withCtx( () => [(openBlock(),
                createElementBlock("div", {
                    key: currentTab.value
                }, [createBaseVNode("h1", _hoisted_6, toDisplayString(currentTab.value === "hot" ? "Hot Right Now" : "Live Activity"), 1), createBaseVNode("p", _hoisted_7, toDisplayString(currentTab.value === "hot" ? "Most viewed videos right now" : "What people are watching"), 1)]))]),
                _: 1
            })]), createBaseVNode("button", {
                onClick: handleRefresh,
                disabled: isLoading.value,
                class: "px-4 py-2 bg-[#2A2A2A] hover:bg-[#3A3A3A] rounded-lg transition-colors flex items-center gap-2 disabled:opacity-50"
            }, [createVNode(unref(Icon), {
                name: "lucide:refresh-cw",
                size: "18",
                class: normalizeClass({
                    "animate-spin": isLoading.value
                })
            }, null, 8, ["class"]), _cache[4] || (_cache[4] = createBaseVNode("span", null, "Refresh", -1))], 8, _hoisted_8)]), createBaseVNode("div", _hoisted_9, [createBaseVNode("button", {
                onClick: _cache[1] || (_cache[1] = $event => switchTab("hot")),
                class: normalizeClass(["pb-3 px-4 font-medium transition-colors relative", currentTab.value === "hot" ? "text-red-400" : "text-gray-400 hover:text-white"]),
                role: "tab",
                "aria-selected": currentTab.value === "hot"
            }, [createBaseVNode("div", _hoisted_11, [createVNode(unref(Icon), {
                name: "lucide:trending-up",
                size: "18"
            }), _cache[5] || (_cache[5] = createBaseVNode("span", null, "Hot Now", -1))]), currentTab.value === "hot" ? (openBlock(),
            createElementBlock("div", _hoisted_12)) : createCommentVNode("", !0)], 10, _hoisted_10), createBaseVNode("button", {
                onClick: _cache[2] || (_cache[2] = $event => switchTab("live")),
                class: normalizeClass(["pb-3 px-4 font-medium transition-colors relative", currentTab.value === "live" ? "text-orange-400" : "text-gray-400 hover:text-white"]),
                role: "tab",
                "aria-selected": currentTab.value === "live"
            }, [createBaseVNode("div", _hoisted_14, [createVNode(unref(Icon), {
                name: "lucide:tv",
                size: "18"
            }), _cache[6] || (_cache[6] = createBaseVNode("span", null, "Live Activity", -1)), _cache[7] || (_cache[7] = createBaseVNode("div", {
                class: "w-2 h-2 bg-green-400 rounded-full animate-pulse"
            }, null, -1))]), currentTab.value === "live" ? (openBlock(),
            createElementBlock("div", _hoisted_15)) : createCommentVNode("", !0)], 10, _hoisted_13)]), createBaseVNode("div", _hoisted_16, [createVNode(Transition, {
                name: "tab-fade",
                mode: "out-in"
            }, {
                default: withCtx( () => [currentTab.value === "hot" ? (openBlock(),
                createElementBlock("div", _hoisted_17, [(openBlock(),
                createElementBlock(Fragment, null, renderList(hotPeriods, period => createBaseVNode("button", {
                    key: period.value,
                    onClick: $event => changeHotPeriod(period.value),
                    disabled: isLoading.value,
                    class: normalizeClass(["px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2", hotPeriod.value === period.value ? "bg-red-600 text-white" : "bg-[#1A1A1A] text-gray-400 hover:bg-[#2A2A2A] border border-[#2A2A2A]", isLoading.value && "opacity-50 cursor-not-allowed"])
                }, [createVNode(unref(Icon), {
                    name: period.icon,
                    size: "14"
                }, null, 8, ["name"]), createBaseVNode("span", null, toDisplayString(period.label), 1)], 10, _hoisted_18)), 64))])) : (openBlock(),
                createElementBlock("div", _hoisted_19, [(openBlock(),
                createElementBlock(Fragment, null, renderList(liveFilters, filter => createBaseVNode("button", {
                    key: filter.value,
                    onClick: $event => changeLiveFilter(filter.value),
                    disabled: isLoading.value,
                    class: normalizeClass(["px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2", liveFilter.value === filter.value ? "bg-orange-600 text-white" : "bg-[#1A1A1A] text-gray-400 hover:bg-[#2A2A2A] border border-[#2A2A2A]", isLoading.value && "opacity-50 cursor-not-allowed"])
                }, [createVNode(unref(Icon), {
                    name: "lucide:clock",
                    size: "14"
                }), createBaseVNode("span", null, toDisplayString(filter.label), 1)], 10, _hoisted_20)), 64))]))]),
                _: 1
            })]), createVNode(Transition, {
                name: "tab-fade",
                mode: "out-in"
            }, {
                default: withCtx( () => [(openBlock(),
                createElementBlock("div", {
                    class: "mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 relative",
                    key: currentTab.value + "-stats"
                }, [currentTab.value === "hot" ? (openBlock(),
                createElementBlock(Fragment, {
                    key: 0
                }, [createBaseVNode("div", _hoisted_21, [createBaseVNode("div", _hoisted_22, toDisplayString(stats.value.count), 1), _cache[8] || (_cache[8] = createBaseVNode("div", {
                    class: "text-xs text-gray-400"
                }, "Videos", -1))]), createBaseVNode("div", _hoisted_23, [createBaseVNode("div", _hoisted_24, toDisplayString(formatNumber(stats.value.totalViews)), 1), _cache[9] || (_cache[9] = createBaseVNode("div", {
                    class: "text-xs text-gray-400"
                }, "Total Views", -1))]), createBaseVNode("div", _hoisted_25, [createBaseVNode("div", _hoisted_26, toDisplayString(formatNumber(stats.value.topViews)), 1), _cache[10] || (_cache[10] = createBaseVNode("div", {
                    class: "text-xs text-gray-400"
                }, "Top Video", -1))]), createBaseVNode("div", _hoisted_27, [createBaseVNode("div", _hoisted_28, toDisplayString(formatNumber(stats.value.avgViews || 0)), 1), _cache[11] || (_cache[11] = createBaseVNode("div", {
                    class: "text-xs text-gray-400"
                }, "Avg Views", -1))])], 64)) : (openBlock(),
                createElementBlock(Fragment, {
                    key: 1
                }, [createBaseVNode("div", _hoisted_29, [createBaseVNode("div", _hoisted_30, toDisplayString(stats.value.count), 1), _cache[12] || (_cache[12] = createBaseVNode("div", {
                    class: "text-xs text-gray-400"
                }, "Being Watched", -1))]), createBaseVNode("div", _hoisted_31, [createBaseVNode("div", _hoisted_32, toDisplayString(stats.value.totalViewers), 1), _cache[13] || (_cache[13] = createBaseVNode("div", {
                    class: "text-xs text-gray-400"
                }, "Active Viewers", -1))]), createBaseVNode("div", _hoisted_33, [createBaseVNode("div", _hoisted_34, toDisplayString(stats.value.loggedIn), 1), _cache[14] || (_cache[14] = createBaseVNode("div", {
                    class: "text-xs text-gray-400"
                }, "Logged In", -1))]), createBaseVNode("div", _hoisted_35, [createBaseVNode("div", _hoisted_36, toDisplayString(stats.value.guests), 1), _cache[15] || (_cache[15] = createBaseVNode("div", {
                    class: "text-xs text-gray-400"
                }, "Guests", -1))])], 64))]))]),
                _: 1
            })])]), createBaseVNode("div", _hoisted_37, [isInitialLoading.value || isLoading.value && !hasDisplayData.value ? (openBlock(),
            createElementBlock("div", _hoisted_38, [(openBlock(!0),
            createElementBlock(Fragment, null, renderList(skeletonCount.value, i => (openBlock(),
            createBlock(VideoCardSkeleton, {
                key: `trending-skel-${i}`
            }))), 128))])) : error.value ? (openBlock(),
            createElementBlock("div", _hoisted_39, [createVNode(unref(Icon), {
                name: "lucide:alert-circle",
                size: "64",
                class: "text-red-500 mx-auto mb-4"
            }), _cache[16] || (_cache[16] = createBaseVNode("h3", {
                class: "text-xl font-semibold mb-2"
            }, "Failed to load videos", -1)), createBaseVNode("p", _hoisted_40, toDisplayString(error.value), 1), createBaseVNode("button", {
                onClick: handleRefresh,
                class: "px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
            }, " Try Again ")])) : hasDisplayData.value ? (openBlock(),
            createElementBlock("div", _hoisted_44, [createVNode(Transition, {
                name: "tab-fade",
                mode: "out-in"
            }, {
                default: withCtx( () => [(openBlock(),
                createElementBlock("div", {
                    key: currentTab.value + "-grid"
                }, [(openBlock(!0),
                createElementBlock(Fragment, null, renderList(videoChunks.value, (chunk, chunkIndex) => (openBlock(),
                createElementBlock(Fragment, {
                    key: `chunk-${chunkIndex}`
                }, [createBaseVNode("div", _hoisted_45, [(openBlock(!0),
                createElementBlock(Fragment, null, renderList(chunkGridItems.value[chunkIndex], item => (openBlock(),
                createElementBlock(Fragment, {
                    key: item.key
                }, [item.type === "native-ad" ? (openBlock(),
                createBlock(_component_NativeAdCard, {
                    key: 0
                })) : (openBlock(),
                createBlock(unref(__nuxt_component_4), {
                    key: 1,
                    video: item.data,
                    from: "trending",
                    accent: "orange",
                    "hide-left-badges": !0
                }, {
                    "thumbnail-overlays": withCtx( ({video: v, previewing}) => [currentTab.value === "hot" ? (openBlock(),
                    createElementBlock(Fragment, {
                        key: 0
                    }, [item.originalIndex < 10 && !previewing ? (openBlock(),
                    createElementBlock("div", _hoisted_46, [createBaseVNode("div", {
                        class: normalizeClass(["px-2.5 py-1 rounded-lg font-bold text-xs flex items-center gap-1.5 shadow-lg", item.originalIndex === 0 ? "bg-yellow-500 text-black" : item.originalIndex === 1 ? "bg-gray-300 text-black" : item.originalIndex === 2 ? "bg-orange-600 text-white" : "bg-[#2A2A2A] text-white"])
                    }, [item.originalIndex === 0 ? (openBlock(),
                    createBlock(unref(Icon), {
                        key: 0,
                        name: "lucide:trophy",
                        size: "14"
                    })) : item.originalIndex === 1 ? (openBlock(),
                    createBlock(unref(Icon), {
                        key: 1,
                        name: "lucide:medal",
                        size: "14"
                    })) : item.originalIndex === 2 ? (openBlock(),
                    createBlock(unref(Icon), {
                        key: 2,
                        name: "lucide:award",
                        size: "14"
                    })) : createCommentVNode("", !0), createBaseVNode("span", null, "#" + toDisplayString(item.originalIndex + 1), 1)], 2)])) : createCommentVNode("", !0), previewing ? createCommentVNode("", !0) : (openBlock(),
                    createElementBlock("div", _hoisted_47, [createVNode(unref(Icon), {
                        name: "lucide:trending-up",
                        size: "12"
                    }), createBaseVNode("span", null, toDisplayString(formatNumber(v.trendingViewCount || 0)), 1)]))], 64)) : (openBlock(),
                    createElementBlock(Fragment, {
                        key: 1
                    }, [previewing ? createCommentVNode("", !0) : (openBlock(),
                    createElementBlock("div", _hoisted_48, [createBaseVNode("div", _hoisted_49, [_cache[17] || (_cache[17] = createBaseVNode("span", {
                        class: "relative flex h-2 w-2"
                    }, [createBaseVNode("span", {
                        class: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-70"
                    }), createBaseVNode("span", {
                        class: "relative inline-flex rounded-full h-2 w-2 bg-emerald-400"
                    })], -1)), createVNode(unref(Icon), {
                        name: "lucide:tv",
                        size: "12"
                    }), createBaseVNode("span", null, toDisplayString(v.activeViewers || 0) + " watching", 1)])]))], 64))]),
                    _: 2
                }, 1032, ["video"]))], 64))), 128))]), chunkIndex < videoChunks.value.length - 1 ? (openBlock(),
                createElementBlock("div", _hoisted_50, [createVNode(unref(ClientOnly), null, {
                    default: withCtx( () => [createVNode(AdsInlineScrollBanner)]),
                    _: 1
                })])) : createCommentVNode("", !0)], 64))), 128))]))]),
                _: 1
            })])) : (openBlock(),
            createElementBlock("div", _hoisted_41, [createVNode(unref(Icon), {
                name: currentTab.value === "hot" ? "lucide:trending-up" : "lucide:tv",
                size: "64",
                class: "text-gray-600 mx-auto mb-4"
            }, null, 8, ["name"]), createBaseVNode("h3", _hoisted_42, toDisplayString(currentTab.value === "hot" ? "No trending videos" : "No active viewers"), 1), createBaseVNode("p", _hoisted_43, toDisplayString(currentTab.value === "hot" ? "Videos will appear here once they start getting views" : "Videos being watched will appear here"), 1)]))])])
        }
    }
})
  , trending = _export_sfc(_sfc_main, [["__scopeId", "data-v-9104a7ca"]]);
export {trending as default};
