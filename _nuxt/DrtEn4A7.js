import {I as InfiniteScrollMemoryNotification, B as BackToTopButton} from "./D1bRQpS2.js";
import {_ as __nuxt_component_3} from "./xkNxtF-V.js";
import {x as defineComponent, aO as useVideoPreviewManager, aX as watch, ap as useAuth, aM as useUserPreferences, as as useContentFilters, an as useAppSiteConfig, av as useHead, Z as onDeactivated, X as onBeforeRouteLeave, aY as withAsyncContext, aw as useIsAdFree, a6 as ref, $ as onMounted, Y as onBeforeUnmount, ae as stopAllVideoPreviews, r as createElementBlock, v as createVNode, aj as unref, o as createBaseVNode, t as createStaticVNode, a_ as withDirectives, U as normalizeClass, I as Icon, af as toDisplayString, F as Fragment, a7 as renderList, q as createCommentVNode, aV as vShow, a$ as withKeys, aU as vModelText, u as createTextVNode, aD as useRoute, n as computed, K as injectNativeAds, ao as useAsyncData, aC as useRequestHeaders, H as getRandomAdPositions, R as nextTick, aG as useRouter, a2 as openBlock, p as createBlock, aZ as withCtx, C as ClientOnly, aL as useToast, i as _export_sfc} from "./C9QtBF4C.js";
import {_ as __nuxt_component_4} from "./CU_3AZNG.js";
import {V as VideoCardSkeleton} from "./D0Pa33xr.js";
import {a as useInfiniteScrollMemory, u as useInfiniteScroll} from "./Bj_HM1r5.js";
import {F as FilteredContentBanner} from "./Li-fbdgQ.js";
import {A as AdsInlineScrollBanner} from "./CLBfSGN0.js";
import "./C-BWbHgg.js";
import "./C8AcHSZZ.js";
import "./D2n-f63N.js";
const _hoisted_1 = {
    class: "popular-dashboard"
}
  , _hoisted_2 = {
    class: "dashboard-header"
}
  , _hoisted_3 = {
    class: "header-main"
}
  , _hoisted_4 = {
    class: "header-right"
}
  , _hoisted_5 = {
    class: "custom-select-wrapper"
}
  , _hoisted_6 = {
    class: "select-content"
}
  , _hoisted_7 = {
    key: 0,
    class: "custom-dropdown compact"
}
  , _hoisted_8 = ["onClick"]
  , _hoisted_9 = {
    key: 0,
    class: "disabled-badge"
}
  , _hoisted_10 = {
    class: "time-filters"
}
  , _hoisted_11 = ["onClick"]
  , _hoisted_12 = {
    key: 0,
    class: "videos-grid-fixed"
}
  , _hoisted_13 = {
    key: 1,
    class: "error-state"
}
  , _hoisted_14 = {
    key: 2,
    class: "dashboard-content"
}
  , _hoisted_15 = {
    class: "videos-grid-fixed"
}
  , _hoisted_16 = {
    class: "rank-badge-container absolute top-3 left-3 z-20"
}
  , _hoisted_17 = {
    class: "rank-number"
}
  , _hoisted_18 = {
    key: 0,
    class: "my-6"
}
  , _hoisted_19 = {
    class: "mt-8"
}
  , _hoisted_20 = {
    key: 0,
    class: "flex justify-center items-center py-8"
}
  , _hoisted_21 = {
    key: 1,
    class: "text-center py-8"
}
  , _hoisted_22 = {
    class: "flex flex-col items-center gap-4 mt-8"
}
  , _hoisted_23 = {
    class: "inline-flex items-center gap-1 select-none",
    "aria-label": "Pagination"
}
  , _hoisted_24 = ["disabled"]
  , _hoisted_25 = ["onClick", "aria-current"]
  , _hoisted_26 = ["disabled"]
  , _hoisted_27 = {
    class: "flex items-center gap-3"
}
  , _hoisted_28 = ["max"]
  , _hoisted_29 = ["disabled"]
  , _hoisted_30 = {
    key: 3,
    class: "empty-state"
}
  , _sfc_main = defineComponent({
    __name: "popular",
    async setup(__props) {
        let __temp, __restore;
        const {stopAllGlobalPreviews} = useVideoPreviewManager()
          , route = useRoute()
          , router = useRouter()
          , lastRouteChangeTs = ref(Date.now());
        watch( () => route.fullPath, () => {
            lastRouteChangeTs.value = Date.now(),
            nextTick( () => {
                try {
                    stopAllVideoPreviews(!0)
                } catch {}
            }
            )
        }
        );
        const {user} = useAuth()
          , {videosPerPage, previewAudioEnabled, previewVolume, skipSeizureWarningPreviews, autoPlayPreviews, infiniteScrolling, setPreviewAudioEnabled} = useUserPreferences()
          , {shouldFilterVideo, initialize: initializeContentFilters} = useContentFilters()
          , site = useAppSiteConfig();
        useHead({
            title: `Most Popular ${site.seoNoun} - ${site.name}`,
            link: [{
                rel: "canonical",
                href: `${site.url}/popular`
            }],
            meta: [{
                name: "description",
                content: `Discover the most popular and highest-rated ${site.seoNoun} on ${site.name}. Browse top-rated videos sorted by views, ratings, and more.`
            }, {
                property: "og:title",
                content: `Most Popular ${site.seoNoun} - ${site.name}`
            }, {
                property: "og:description",
                content: `Discover the most popular and highest-rated ${site.seoNoun} on ${site.name}.`
            }, {
                property: "og:type",
                content: "website"
            }, {
                property: "og:image",
                content: site.ogImage
            }, {
                property: "og:url",
                content: `${site.url}/popular`
            }, {
                property: "og:site_name",
                content: site.name
            }, {
                name: "twitter:card",
                content: "summary_large_image"
            }, {
                name: "twitter:title",
                content: `Most Popular ${site.seoNoun} - ${site.name}`
            }, {
                name: "twitter:description",
                content: `Discover the most popular and highest-rated ${site.seoNoun} on ${site.name}.`
            }, {
                name: "twitter:image",
                content: site.ogImage
            }]
        });
        const timePeriods = [{
            label: "Today",
            value: "today",
            icon: "lucide:calendar-days"
        }, {
            label: "This Week",
            value: "week",
            icon: "lucide:calendar-range"
        }, {
            label: "This Month",
            value: "month",
            icon: "lucide:calendar"
        }, {
            label: "All Time",
            value: "all",
            icon: "lucide:infinity"
        }]
          , selectedPeriod = ref("all")
          , validPeriods = new Set(["today", "week", "month", "all"])
          , initialPeriod = route.query.period || "all";
        validPeriods.has(initialPeriod) && (selectedPeriod.value = initialPeriod),
        onDeactivated( () => {
            stopAllVideoPreviews(!0)
        }
        ),
        onBeforeRouteLeave( () => {
            stopAllGlobalPreviews(void 0, !0)
        }
        );
        const sortBy = ref("-bayesianRating")
          , favoritedVideos = ref(new Set)
          , currentPage = ref(1)
          , skipToPageInput = ref(null)
          , accumulatedVideos = ref([])
          , nextFeedIndex = ref(0)
          , isLoadingMore = ref(!1)
          , pending = ref(!1)
          , error = ref(null)
          , videosData = ref(null)
          , filteredCount = ref(0)
          , serverFilteredCount = ref(0)
          , showFilteredBanner = ref(!1)
          , hydrated = ref(!1);
        function assignFeedIndices(videos2, reset=!1) {
            return reset && (nextFeedIndex.value = 0),
            videos2.map(video => typeof video?.__feedIndex == "number" ? (video.__feedIndex >= nextFeedIndex.value && (nextFeedIndex.value = video.__feedIndex + 1),
            video) : {
                ...video,
                __feedIndex: nextFeedIndex.value++
            })
        }
        const {data: initialData, pending: initialPending, error: initialError} = ([__temp,__restore] = withAsyncContext(async () => useAsyncData("popular-initial", async () => {
            const query = {
                page: currentPage.value,
                limit: videosPerPage.value,
                sort: sortBy.value
            }
              , now = new Date;
            if (selectedPeriod.value === "today") {
                const startOfToday = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
                query.uploadDateFrom = startOfToday.toISOString()
            } else if (selectedPeriod.value === "week") {
                const weekAgo = new Date(now);
                weekAgo.setDate(weekAgo.getDate() - 7),
                query.uploadDateFrom = weekAgo.toISOString()
            } else if (selectedPeriod.value === "month") {
                const monthAgo = new Date(now);
                monthAgo.setDate(monthAgo.getDate() - 30),
                query.uploadDateFrom = monthAgo.toISOString()
            }
            const headers = useRequestHeaders();
            return await $fetch("/api/videos", {
                query,
                headers
            })
        }
        )),
        __temp = await __temp,
        __restore(),
        __temp);
        initialData.value && (videosData.value = initialData.value,
        accumulatedVideos.value = assignFeedIndices(initialData.value?.videos || initialData.value?.data || [], !0)),
        initialError.value && (error.value = initialError.value),
        watch(initialPending, p => {
            videosData.value?.videos?.length || videosData.value?.data?.length || (pending.value = p)
        }
        );
        const {showTrimNotification, trimmedCount, hasBeenTrimmed, trimAccumulatedItems, resetTrimState} = useInfiniteScrollMemory(accumulatedVideos, {
            maxItems: 100,
            trimToCount: 60,
            trimGroupSize: computed( () => videoChunkSize.value),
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
                delete previewLoading.value[id]
            }
        });
        async function fetchVideos(append=!1) {
            (!append || accumulatedVideos.value.length === 0) && (pending.value = !0),
            error.value = null;
            try {
                const query = {
                    page: currentPage.value,
                    limit: videosPerPage.value,
                    sort: sortBy.value
                }
                  , now = new Date
                  , startOfToday = new Date(now.getFullYear(),now.getMonth(),now.getDate());
                if (selectedPeriod.value === "today")
                    query.uploadDateFrom = startOfToday.toISOString();
                else if (selectedPeriod.value === "week") {
                    const weekAgo = new Date(now);
                    weekAgo.setDate(weekAgo.getDate() - 7),
                    query.uploadDateFrom = weekAgo.toISOString()
                } else if (selectedPeriod.value === "month") {
                    const monthAgo = new Date(now);
                    monthAgo.setDate(monthAgo.getDate() - 30),
                    query.uploadDateFrom = monthAgo.toISOString()
                }
                const response = await $fetch("/api/videos", {
                    query
                });
                if (videosData.value = response,
                serverFilteredCount.value = response && typeof response.filteredCount == "number" ? response.filteredCount : 0,
                infiniteScrolling.value && append && currentPage.value > 1) {
                    const newVideos = response?.videos || response?.data || []
                      , existingIds = new Set(accumulatedVideos.value.map(v => v._id || v.id))
                      , uniqueNewVideos = newVideos.filter(v => !existingIds.has(v._id || v.id));
                    accumulatedVideos.value = [...accumulatedVideos.value, ...assignFeedIndices(uniqueNewVideos)]
                } else
                    accumulatedVideos.value = assignFeedIndices(response?.videos || response?.data || [], !0)
            } catch (err) {
                error.value = err
            } finally {
                pending.value = !1
            }
        }
        const videos = computed( () => {
            let list = accumulatedVideos.value;
            if (hydrated.value && user.value) {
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
          , columns = ref(3);
        function evaluateColumns() {
            const w = window.innerWidth;
            w >= 1500 ? columns.value = 4 : w >= 1200 ? columns.value = 3 : w >= 640 ? columns.value = 2 : columns.value = 1
        }
        const videoChunkSize = computed( () => 10 * (columns.value || 1) - (_isAdFree.value ? 0 : 5))
          , videoChunks = computed( () => {
            const vids = videos.value;
            if (!vids.length)
                return [];
            const cols = columns.value || 3
              , chunkSize = videoChunkSize.value
              , chunkMap = new Map;
            for (const video of vids) {
                const feedIndex = typeof video?.__feedIndex == "number" ? video.__feedIndex : 0
                  , absoluteChunkIndex = Math.floor(feedIndex / chunkSize)
                  , chunkStartIndex = absoluteChunkIndex * chunkSize;
                if (!chunkMap.has(absoluteChunkIndex)) {
                    const adPositions = _isAdFree.value ? [] : getRandomAdPositions(chunkSize, `popular-${absoluteChunkIndex}`);
                    chunkMap.set(absoluteChunkIndex, {
                        key: `chunk-${absoluteChunkIndex}`,
                        absoluteChunkIndex,
                        chunkStartIndex,
                        adPositions,
                        videos: []
                    })
                }
                chunkMap.get(absoluteChunkIndex).videos.push(video)
            }
            const chunks = Array.from(chunkMap.values()).sort( (a, b) => a.absoluteChunkIndex - b.absoluteChunkIndex)
              , lastChunk = chunks[chunks.length - 1]
              , countAdsBeforeVideoCount = (videoCount, adPositions) => {
                let renderedVideos = 0
                  , visualPosition = 1
                  , ads = 0;
                for (; renderedVideos < videoCount; )
                    adPositions.includes(visualPosition) ? ads++ : renderedVideos++,
                    visualPosition++;
                return ads
            }
            ;
            if (lastChunk) {
                const n = lastChunk.videos.length;
                if (n > 0) {
                    let trimmed = -1;
                    for (let size = n; size > 0; size--) {
                        const ads = _isAdFree.value ? 0 : countAdsBeforeVideoCount(size, lastChunk.adPositions);
                        if ((size + ads) % cols === 0) {
                            trimmed = size;
                            break
                        }
                    }
                    trimmed > 0 && trimmed < n ? lastChunk.videos = lastChunk.videos.slice(0, trimmed) : trimmed <= 0 && chunks.pop()
                }
            }
            return chunks
        }
        )
          , _isAdFree = useIsAdFree()
          , chunkGridItems = computed( () => videoChunks.value.map(chunk => _isAdFree.value ? chunk.videos.map(video => ({
            type: "video",
            key: video._id || `video-${video.__feedIndex ?? 0}`,
            data: video,
            originalIndex: video.__feedIndex ?? 0
        })) : injectNativeAds(chunk.videos, chunk.chunkStartIndex, chunk.adPositions)))
          , pagination = computed( () => videosData.value?.pagination)
          , hasMore = computed( () => {
            const p = pagination.value;
            return p ? p.page < p.totalPages : !1
        }
        )
          , skeletonCount = computed( () => Math.min(videosPerPage?.value || 24, 12))
          , initialInfiniteScrolling = infiniteScrolling.value
          , infiniteScrollingStable = computed( () => initialInfiniteScrolling ? !0 : infiniteScrolling.value)
          , showPaginationStable = computed( () => !infiniteScrollingStable.value && !!pagination.value && pagination.value.totalPages > 1)
          , getGlobalRank = index => {
            const page = pagination.value?.page || 1
              , limit = videosPerPage.value;
            return (page - 1) * limit + index + 1
        }
        ;
        function goToPage(page) {
            currentPage.value = page,
            accumulatedVideos.value = [],
            nextFeedIndex.value = 0,
            fetchVideos(),
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            })
        }
        async function loadMore() {
            if (!(!infiniteScrolling.value || pending.value || isLoadingMore.value || !hasMore.value)) {
                isLoadingMore.value = !0;
                try {
                    currentPage.value += 1,
                    await fetchVideos(!0),
                    await nextTick(),
                    trimAccumulatedItems()
                } finally {
                    isLoadingMore.value = !1
                }
            }
        }
        function handleScrollToTop() {
            hasBeenTrimmed.value && infiniteScrolling.value && (currentPage.value = 1,
            accumulatedVideos.value = [],
            nextFeedIndex.value = 0,
            resetTrimState(),
            fetchVideos(!1))
        }
        const {sentinel} = useInfiniteScroll({
            enabled: infiniteScrolling,
            loading: computed( () => pending.value || isLoadingMore.value),
            hasMore,
            onLoadMore: loadMore
        });
        watch(infiniteScrolling, newValue => {
            currentPage.value = 1,
            accumulatedVideos.value = [],
            nextFeedIndex.value = 0,
            fetchVideos()
        }
        ),
        watch(sortBy, () => {
            currentPage.value = 1,
            accumulatedVideos.value = [],
            nextFeedIndex.value = 0,
            fetchVideos()
        }
        ),
        watch(videosPerPage, () => {
            currentPage.value = 1,
            accumulatedVideos.value = [],
            nextFeedIndex.value = 0,
            fetchVideos()
        }
        ),
        watch(selectedPeriod, val => {
            currentPage.value = 1,
            accumulatedVideos.value = [],
            nextFeedIndex.value = 0;
            const newQuery = {
                ...route.query
            };
            val === "all" ? "period" in newQuery && delete newQuery.period : newQuery.period = val,
            router.replace({
                query: newQuery
            }),
            fetchVideos()
        }
        ),
        watch( () => route.query.period, q => {
            const next = q || "all";
            validPeriods.has(next) && next !== selectedPeriod.value && (selectedPeriod.value = next)
        }
        ),
        initialData.value || fetchVideos();
        const isValidPageNumber = computed( () => {
            if (!skipToPageInput.value || !pagination.value)
                return !1;
            const page = skipToPageInput.value;
            return page >= 1 && page <= pagination.value.totalPages && page !== currentPage.value
        }
        );
        function skipToPage() {
            isValidPageNumber.value && skipToPageInput.value && (goToPage(skipToPageInput.value),
            skipToPageInput.value = null)
        }
        const visiblePages = computed( () => {
            if (!pagination.value)
                return [];
            const pages = []
              , total = pagination.value.totalPages
              , current = pagination.value.page;
            let start = Math.max(1, current - 2)
              , end = Math.min(total, current + 2);
            end - start < 4 && (start === 1 && (end = Math.min(total, start + 4)),
            end === total && (start = Math.max(1, end - 4)));
            for (let i = start; i <= end; i++)
                pages.push(i);
            return pages
        }
        )
          , dropdownOpen = ref(null)
          , popularSortOptions = [{
            value: "-bayesianRating",
            label: "Highest Rated"
        }, {
            value: "-views",
            label: "Most Views",
            disabled: !0,
            disabledReason: "Temporarily disabled to prevent view manipulation"
        }, {
            value: "-likes",
            label: "Most Liked"
        }]
          , toggleDropdown = which => {
            dropdownOpen.value = dropdownOpen.value === which ? null : which
        }
          , closeDropdown = which => {
            dropdownOpen.value === which && (dropdownOpen.value = null)
        }
          , getPopularSortLabel = val => popularSortOptions.find(o => o.value === val)?.label || "Sort by"
          , selectPopularSort = val => {
            const opt = popularSortOptions.find(o => o.value === val);
            if (opt?.disabled) {
                useToast().add({
                    title: "Option Temporarily Disabled",
                    description: opt.disabledReason || "This option is currently unavailable.",
                    icon: "i-heroicons-information-circle",
                    color: "yellow",
                    timeout: 4e3
                });
                return
            }
            sortBy.value = val,
            dropdownOpen.value = null
        }
          , vClickOutside = {
            mounted(el, binding) {
                el.__clickOutside__ = event => {
                    el === event.target || el.contains(event.target) || binding.value(event)
                }
                ,
                document.addEventListener("click", el.__clickOutside__)
            },
            unmounted(el) {
                document.removeEventListener("click", el.__clickOutside__)
            }
        }
          , previewRefs = ref({})
          , previewingId = ref(null)
          , globalMuted = ref(!previewAudioEnabled.value)
          , previewLoading = ref({});
        watch(previewAudioEnabled, newVal => {
            globalMuted.value = !newVal,
            Object.values(previewRefs.value).forEach(el => {
                el && (el.muted = !newVal,
                newVal && (el.volume = previewVolume.value / 100))
            }
            )
        }
        ),
        watch(previewVolume, newVal => {
            Object.values(previewRefs.value).forEach(el => {
                el && !el.muted && (el.volume = newVal / 100)
            }
            )
        }
        ),
        watch(user, () => {
            user.value ? loadUserFavorites() : favoritedVideos.value.clear()
        }
        );
        async function loadUserFavorites() {
            if (user.value)
                try {
                    const response = await $fetch("/api/user/favorites", {
                        credentials: "include"
                    });
                    response.success && response.favorites && (favoritedVideos.value = new Set(response.favorites.map(v => v._id)))
                } catch (error2) {
                    console.error("Failed to load user favorites:", error2)
                }
        }
        return onMounted( () => {
            hydrated.value = !0,
            evaluateColumns(),
            window.addEventListener("resize", evaluateColumns),
            loadUserFavorites(),
            initializeContentFilters(),
            Array.isArray(videosData.value?.videos) && videosData.value.videos.length > 0 || Array.isArray(videosData.value?.data) && videosData.value.data.length > 0 || Array.isArray(accumulatedVideos.value) && accumulatedVideos.value.length > 0 || (pending.value = !0,
            fetchVideos())
        }
        ),
        onBeforeUnmount( () => {
            window.removeEventListener("resize", evaluateColumns),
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
            previewLoading.value = {},
            previewRefs.value = {}
        }
        ),
        (_ctx, _cache) => {
            const _component_InfiniteScrollMemoryNotification = InfiniteScrollMemoryNotification
              , _component_BackToTopButton = BackToTopButton
              , _component_NativeAdCard = __nuxt_component_3;
            return openBlock(),
            createElementBlock("div", _hoisted_1, [createVNode(_component_InfiniteScrollMemoryNotification, {
                show: unref(showTrimNotification),
                count: unref(trimmedCount),
                "item-type": "videos",
                onClose: _cache[0] || (_cache[0] = $event => showTrimNotification.value = !1)
            }, null, 8, ["show", "count"]), createVNode(FilteredContentBanner, {
                count: filteredCount.value,
                show: showFilteredBanner.value,
                onClose: _cache[1] || (_cache[1] = $event => showFilteredBanner.value = !1)
            }, null, 8, ["count", "show"]), createVNode(_component_BackToTopButton, {
                enabled: unref(infiniteScrolling),
                "show-reset-indicator": unref(hasBeenTrimmed),
                onScrollToTop: handleScrollToTop
            }, null, 8, ["enabled", "show-reset-indicator"]), createBaseVNode("div", _hoisted_2, [createBaseVNode("div", _hoisted_3, [_cache[7] || (_cache[7] = createStaticVNode('<div class="header-left" data-v-496ec119><div class="icon-badge" data-v-496ec119><div class="badge-emoji" data-v-496ec119>📈</div></div><div data-v-496ec119><h1 class="page-title" data-v-496ec119>Most Popular</h1><p class="page-subtitle" data-v-496ec119>Top-rated videos ranked by quality and engagement</p></div></div>', 1)), createBaseVNode("div", _hoisted_4, [withDirectives((openBlock(),
            createElementBlock("div", _hoisted_5, [createBaseVNode("button", {
                type: "button",
                onClick: _cache[2] || (_cache[2] = $event => toggleDropdown("popularSort")),
                class: normalizeClass(["custom-select compact", {
                    "has-value": !!sortBy.value,
                    open: dropdownOpen.value === "popularSort"
                }])
            }, [createBaseVNode("div", _hoisted_6, [createVNode(unref(Icon), {
                name: "lucide:sliders-horizontal",
                size: "16",
                class: "select-icon"
            }), createBaseVNode("span", null, toDisplayString(getPopularSortLabel(sortBy.value)), 1)]), createVNode(unref(Icon), {
                name: "lucide:chevron-down",
                size: "16",
                class: normalizeClass(["chevron", {
                    rotate: dropdownOpen.value === "popularSort"
                }])
            }, null, 8, ["class"])], 2), dropdownOpen.value === "popularSort" ? (openBlock(),
            createElementBlock("div", _hoisted_7, [(openBlock(),
            createElementBlock(Fragment, null, renderList(popularSortOptions, opt => createBaseVNode("button", {
                key: opt.value,
                type: "button",
                onClick: $event => selectPopularSort(opt.value),
                class: normalizeClass(["dropdown-item compact", {
                    active: sortBy.value === opt.value,
                    disabled: opt.disabled
                }])
            }, [createBaseVNode("span", null, toDisplayString(opt.label), 1), opt.disabled ? (openBlock(),
            createElementBlock("span", _hoisted_9, "⚠️")) : sortBy.value === opt.value ? (openBlock(),
            createBlock(unref(Icon), {
                key: 1,
                name: "lucide:check",
                size: "16",
                class: "check-icon"
            })) : createCommentVNode("", !0)], 10, _hoisted_8)), 64))])) : createCommentVNode("", !0)])), [[vClickOutside, () => closeDropdown("popularSort")]])])]), createBaseVNode("div", _hoisted_10, [(openBlock(),
            createElementBlock(Fragment, null, renderList(timePeriods, period => createBaseVNode("button", {
                key: period.value,
                onClick: $event => selectedPeriod.value = period.value,
                class: normalizeClass(["time-btn", {
                    active: selectedPeriod.value === period.value
                }])
            }, [createVNode(unref(Icon), {
                name: period.icon,
                size: "16"
            }, null, 8, ["name"]), createBaseVNode("span", null, toDisplayString(period.label), 1)], 10, _hoisted_11)), 64))])]), pending.value && videos.value.length === 0 ? (openBlock(),
            createElementBlock("div", _hoisted_12, [(openBlock(!0),
            createElementBlock(Fragment, null, renderList(skeletonCount.value, i => (openBlock(),
            createBlock(VideoCardSkeleton, {
                key: `popular-skel-${i}`
            }))), 128))])) : error.value ? (openBlock(),
            createElementBlock("div", _hoisted_13, [createVNode(unref(Icon), {
                name: "lucide:alert-circle",
                size: "48"
            }), _cache[8] || (_cache[8] = createBaseVNode("h3", null, "Failed to load videos", -1)), createBaseVNode("p", null, toDisplayString(error.value.message), 1), createBaseVNode("button", {
                onClick: _cache[3] || (_cache[3] = $event => fetchVideos()),
                class: "retry-btn"
            }, "Try Again")])) : videos.value && videos.value.length > 0 ? (openBlock(),
            createElementBlock("div", _hoisted_14, [(openBlock(!0),
            createElementBlock(Fragment, null, renderList(chunkGridItems.value, (chunkItems, chunkIndex) => (openBlock(),
            createElementBlock(Fragment, {
                key: videoChunks.value[chunkIndex]?.key || `chunk-${chunkIndex}`
            }, [createBaseVNode("div", _hoisted_15, [(openBlock(!0),
            createElementBlock(Fragment, null, renderList(chunkItems, item => (openBlock(),
            createElementBlock(Fragment, {
                key: item.key
            }, [item.type === "native-ad" ? (openBlock(),
            createBlock(_component_NativeAdCard, {
                key: 0
            })) : (openBlock(),
            createBlock(__nuxt_component_4, {
                key: 1,
                video: item.data,
                from: "popular",
                "hide-left-badges": !0,
                accent: "orange"
            }, {
                "thumbnail-overlays": withCtx( ({previewing}) => [withDirectives(createBaseVNode("div", _hoisted_16, [createBaseVNode("div", {
                    class: normalizeClass(["rank-badge", [getGlobalRank(item.originalIndex) === 1 ? "rank-gold" : getGlobalRank(item.originalIndex) === 2 ? "rank-silver" : getGlobalRank(item.originalIndex) === 3 ? "rank-bronze" : "rank-default"]])
                }, [getGlobalRank(item.originalIndex) === 1 ? (openBlock(),
                createBlock(unref(Icon), {
                    key: 0,
                    name: "lucide:trophy",
                    size: "18",
                    class: "trophy-icon"
                })) : getGlobalRank(item.originalIndex) === 2 ? (openBlock(),
                createBlock(unref(Icon), {
                    key: 1,
                    name: "lucide:medal",
                    size: "18",
                    class: "trophy-icon"
                })) : getGlobalRank(item.originalIndex) === 3 ? (openBlock(),
                createBlock(unref(Icon), {
                    key: 2,
                    name: "lucide:award",
                    size: "18",
                    class: "trophy-icon"
                })) : createCommentVNode("", !0), createBaseVNode("span", _hoisted_17, "#" + toDisplayString(getGlobalRank(item.originalIndex)), 1)], 2)], 512), [[vShow, !previewing]])]),
                _: 2
            }, 1032, ["video"]))], 64))), 128))]), chunkIndex < chunkGridItems.value.length - 1 ? (openBlock(),
            createElementBlock("div", _hoisted_18, [createVNode(unref(ClientOnly), null, {
                default: withCtx( () => [createVNode(AdsInlineScrollBanner)]),
                _: 1
            })])) : createCommentVNode("", !0)], 64))), 128)), withDirectives(createBaseVNode("div", _hoisted_19, [(pending.value || isLoadingMore.value) && videos.value.length > 0 ? (openBlock(),
            createElementBlock("div", _hoisted_20, [..._cache[9] || (_cache[9] = [createBaseVNode("div", {
                class: "flex flex-col items-center gap-3"
            }, [createBaseVNode("div", {
                class: "w-12 h-12 border-4 border-orange-600 border-t-transparent rounded-full animate-spin"
            }), createBaseVNode("p", {
                class: "text-gray-400 text-sm font-medium"
            }, "Loading more videos...")], -1)])])) : !hasMore.value && accumulatedVideos.value.length > 0 ? (openBlock(),
            createElementBlock("div", _hoisted_21, [createVNode(unref(Icon), {
                name: "lucide:check-circle",
                size: "48",
                class: "text-green-500 mx-auto mb-2"
            }), _cache[10] || (_cache[10] = createBaseVNode("p", {
                class: "text-gray-400"
            }, "You've reached the end!", -1))])) : createCommentVNode("", !0), createBaseVNode("div", {
                ref_key: "sentinel",
                ref: sentinel,
                class: "h-4"
            }, null, 512)], 512), [[vShow, infiniteScrollingStable.value]]), withDirectives(createBaseVNode("div", _hoisted_22, [createBaseVNode("nav", _hoisted_23, [createBaseVNode("button", {
                class: "px-3 py-2 rounded-l-lg bg-[#232323] border border-[#2A2A2A] text-gray-300 hover:bg-orange-600 hover:text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed",
                disabled: pagination.value.page === 1,
                onClick: _cache[4] || (_cache[4] = $event => goToPage(pagination.value.page - 1)),
                "aria-label": "Previous page"
            }, " « ", 8, _hoisted_24), (openBlock(!0),
            createElementBlock(Fragment, null, renderList(visiblePages.value, page => (openBlock(),
            createElementBlock("button", {
                key: page,
                class: normalizeClass(["px-3 py-2 border-t border-b border-[#2A2A2A] text-gray-300 font-medium hover:bg-orange-600 hover:text-white", page === pagination.value.page ? "bg-orange-600 text-white" : "bg-[#232323]"]),
                onClick: $event => goToPage(page),
                "aria-current": page === pagination.value.page ? "page" : void 0
            }, toDisplayString(page), 11, _hoisted_25))), 128)), createBaseVNode("button", {
                class: "px-3 py-2 rounded-r-lg bg-[#232323] border border-[#2A2A2A] text-gray-300 hover:bg-orange-600 hover:text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed",
                disabled: pagination.value.page === pagination.value.totalPages,
                onClick: _cache[5] || (_cache[5] = $event => goToPage(pagination.value.page + 1)),
                "aria-label": "Next page"
            }, " » ", 8, _hoisted_26)]), createBaseVNode("div", _hoisted_27, [_cache[12] || (_cache[12] = createBaseVNode("label", {
                for: "skip-to-page",
                class: "text-sm text-gray-400 font-medium"
            }, "Skip to page:", -1)), withDirectives(createBaseVNode("input", {
                id: "skip-to-page",
                "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => skipToPageInput.value = $event),
                type: "number",
                min: "1",
                max: pagination.value.totalPages,
                placeholder: "Page #",
                class: "w-20 px-3 py-1.5 bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg text-white text-sm text-center focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent",
                onKeyup: withKeys(skipToPage, ["enter"])
            }, null, 40, _hoisted_28), [[vModelText, skipToPageInput.value, void 0, {
                number: !0
            }]]), createBaseVNode("button", {
                onClick: skipToPage,
                class: "px-4 py-1.5 bg-orange-600 hover:bg-orange-700 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2",
                disabled: !isValidPageNumber.value
            }, [createVNode(unref(Icon), {
                name: "lucide:corner-down-right",
                size: "14"
            }), _cache[11] || (_cache[11] = createTextVNode(" Go ", -1))], 8, _hoisted_29)])], 512), [[vShow, showPaginationStable.value]])])) : (openBlock(),
            createElementBlock("div", _hoisted_30, [createVNode(unref(Icon), {
                name: "lucide:video-off",
                size: "64",
                class: "empty-icon"
            }), _cache[13] || (_cache[13] = createBaseVNode("h3", null, "No videos found", -1)), _cache[14] || (_cache[14] = createBaseVNode("p", null, "Check back later for popular content!", -1))]))])
        }
    }
})
  , popular = _export_sfc(_sfc_main, [["__scopeId", "data-v-496ec119"]]);
export {popular as default};
