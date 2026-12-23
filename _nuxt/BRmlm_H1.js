import {_ as __nuxt_component_3} from "./xkNxtF-V.js";
import {x as defineComponent, aO as useVideoPreviewManager, aX as watch, Z as onDeactivated, X as onBeforeRouteLeave, ap as useAuth, as as useContentFilters, an as useAppSiteConfig, av as useHead, aM as useUserPreferences, aY as withAsyncContext, aw as useIsAdFree, $ as onMounted, Y as onBeforeUnmount, r as createElementBlock, v as createVNode, aZ as withCtx, aj as unref, C as ClientOnly, o as createBaseVNode, t as createStaticVNode, a_ as withDirectives, U as normalizeClass, I as Icon, af as toDisplayString, F as Fragment, a7 as renderList, q as createCommentVNode, aU as vModelText, aV as vShow, a$ as withKeys, u as createTextVNode, a6 as ref, n as computed, Q as navigateTo, H as getRandomAdPositions, ao as useAsyncData, aC as useRequestHeaders, R as nextTick, aD as useRoute, a2 as openBlock, p as createBlock, aL as useToast, K as injectNativeAds, c as NuxtLink, ae as stopAllVideoPreviews, i as _export_sfc} from "./C9QtBF4C.js";
import {A as AdsInlineScrollBanner} from "./CLBfSGN0.js";
import {V as VideoCardSkeleton} from "./D0Pa33xr.js";
import {I as InfiniteScrollMemoryNotification, B as BackToTopButton} from "./D1bRQpS2.js";
import {a as useInfiniteScrollMemory, u as useInfiniteScroll} from "./Bj_HM1r5.js";
import {F as FilteredContentBanner} from "./Li-fbdgQ.js";
import {_ as __nuxt_component_4} from "./CU_3AZNG.js";
import "./C-BWbHgg.js";
import "./C8AcHSZZ.js";
import "./D2n-f63N.js";
const _hoisted_1 = {
    class: "browse-dashboard"
}
  , _hoisted_2 = {
    class: "dashboard-header"
}
  , _hoisted_3 = {
    class: "header-container"
}
  , _hoisted_4 = {
    class: "header-main"
}
  , _hoisted_5 = {
    class: "header-right"
}
  , _hoisted_6 = {
    key: 0,
    class: "custom-select-wrapper"
}
  , _hoisted_7 = {
    class: "select-content"
}
  , _hoisted_8 = {
    key: 0,
    class: "custom-dropdown compact"
}
  , _hoisted_9 = ["onClick"]
  , _hoisted_10 = {
    key: 0,
    class: "disabled-badge"
}
  , _hoisted_11 = {
    class: "search-box"
}
  , _hoisted_12 = {
    class: "header-bottom"
}
  , _hoisted_13 = {
    class: "category-tabs"
}
  , _hoisted_14 = ["onClick"]
  , _hoisted_15 = {
    key: 0,
    class: "count-badge"
}
  , _hoisted_16 = {
    class: "dashboard-content"
}
  , _hoisted_17 = {
    class: "content-container"
}
  , _hoisted_18 = {
    key: 0,
    class: "tab-content"
}
  , _hoisted_19 = {
    key: 0,
    class: "videos-grid-tailwind"
}
  , _hoisted_20 = {
    key: 1
}
  , _hoisted_21 = {
    class: "videos-grid-tailwind"
}
  , _hoisted_22 = {
    key: 0,
    class: "my-6"
}
  , _hoisted_23 = {
    key: 2,
    class: "empty-state"
}
  , _hoisted_24 = {
    class: "mt-8"
}
  , _hoisted_25 = {
    key: 0,
    class: "flex justify-center items-center py-8"
}
  , _hoisted_26 = {
    key: 1,
    class: "text-center py-8"
}
  , _hoisted_27 = {
    class: "flex flex-col items-center gap-4 mt-8"
}
  , _hoisted_28 = {
    class: "w-full flex flex-col items-center gap-4"
}
  , _hoisted_29 = {
    class: "inline-flex items-center gap-1 select-none",
    "aria-label": "Pagination"
}
  , _hoisted_30 = ["disabled"]
  , _hoisted_31 = ["onClick", "aria-current"]
  , _hoisted_32 = ["disabled"]
  , _hoisted_33 = {
    class: "flex items-center justify-center gap-3"
}
  , _hoisted_34 = ["max"]
  , _hoisted_35 = ["disabled"]
  , _hoisted_36 = {
    key: 1,
    class: "tab-content"
}
  , _hoisted_37 = {
    class: "content-header"
}
  , _hoisted_38 = {
    class: "content-title"
}
  , _hoisted_39 = {
    class: "custom-select-wrapper"
}
  , _hoisted_40 = {
    class: "select-content"
}
  , _hoisted_41 = {
    key: 0,
    class: "custom-dropdown compact"
}
  , _hoisted_42 = ["onClick"]
  , _hoisted_43 = {
    key: 0,
    class: "loading-state"
}
  , _hoisted_44 = {
    key: 1,
    class: "creators-grid"
}
  , _hoisted_45 = {
    class: "creator-avatar"
}
  , _hoisted_46 = {
    class: "creator-info"
}
  , _hoisted_47 = {
    class: "creator-name"
}
  , _hoisted_48 = {
    class: "creator-meta"
}
  , _hoisted_49 = {
    class: "meta-item"
}
  , _hoisted_50 = {
    class: "meta-item"
}
  , _hoisted_51 = {
    key: 2,
    class: "empty-state"
}
  , _hoisted_52 = {
    key: 3,
    class: "flex justify-center mt-8"
}
  , _hoisted_53 = {
    class: "inline-flex items-center gap-1 select-none",
    "aria-label": "Pagination"
}
  , _hoisted_54 = ["disabled"]
  , _hoisted_55 = ["onClick", "aria-current"]
  , _hoisted_56 = ["disabled"]
  , _hoisted_57 = {
    key: 2,
    class: "tab-content"
}
  , _hoisted_58 = {
    class: "content-header"
}
  , _hoisted_59 = {
    class: "content-title"
}
  , _hoisted_60 = {
    key: 0,
    class: "loading-state"
}
  , _hoisted_61 = {
    key: 1,
    class: "tags-grid"
}
  , _hoisted_62 = ["onClick"]
  , _hoisted_63 = {
    class: "tag-icon"
}
  , _hoisted_64 = {
    class: "tag-info"
}
  , _hoisted_65 = {
    class: "tag-name"
}
  , _hoisted_66 = {
    class: "tag-type"
}
  , _hoisted_67 = {
    class: "tag-usage"
}
  , _hoisted_68 = {
    key: 2,
    class: "empty-state"
}
  , _hoisted_69 = {
    key: 3,
    class: "flex justify-center mt-8"
}
  , _hoisted_70 = {
    class: "inline-flex items-center gap-1 select-none",
    "aria-label": "Pagination"
}
  , _hoisted_71 = ["disabled"]
  , _hoisted_72 = ["onClick", "aria-current"]
  , _hoisted_73 = ["disabled"]
  , _hoisted_74 = {
    key: 3,
    class: "tab-content"
}
  , _hoisted_75 = {
    class: "content-header"
}
  , _hoisted_76 = {
    class: "content-title"
}
  , _hoisted_77 = {
    key: 0,
    class: "loading-state"
}
  , _hoisted_78 = {
    key: 1,
    class: "tags-grid"
}
  , _hoisted_79 = ["onClick"]
  , _hoisted_80 = {
    class: "tag-icon tag-icon-model"
}
  , _hoisted_81 = {
    class: "tag-info"
}
  , _hoisted_82 = {
    class: "tag-name"
}
  , _hoisted_83 = {
    class: "tag-usage"
}
  , _hoisted_84 = {
    key: 2,
    class: "empty-state"
}
  , _hoisted_85 = {
    key: 3,
    class: "flex justify-center mt-8"
}
  , _hoisted_86 = {
    class: "inline-flex items-center gap-1 select-none",
    "aria-label": "Pagination"
}
  , _hoisted_87 = ["disabled"]
  , _hoisted_88 = ["onClick", "aria-current"]
  , _hoisted_89 = ["disabled"]
  , _hoisted_90 = {
    key: 4,
    class: "tab-content"
}
  , _hoisted_91 = {
    class: "content-header"
}
  , _hoisted_92 = {
    class: "content-title"
}
  , _hoisted_93 = {
    key: 0,
    class: "loading-state"
}
  , _hoisted_94 = {
    key: 1,
    class: "music-grid"
}
  , _hoisted_95 = ["onClick"]
  , _hoisted_96 = {
    class: "music-icon"
}
  , _hoisted_97 = {
    class: "music-info"
}
  , _hoisted_98 = {
    class: "music-name"
}
  , _hoisted_99 = {
    class: "music-artist"
}
  , _hoisted_100 = {
    class: "music-usage"
}
  , _hoisted_101 = {
    key: 2,
    class: "empty-state"
}
  , _hoisted_102 = {
    key: 3,
    class: "flex justify-center mt-8"
}
  , _hoisted_103 = {
    class: "inline-flex items-center gap-1 select-none",
    "aria-label": "Pagination"
}
  , _hoisted_104 = ["disabled"]
  , _hoisted_105 = ["onClick", "aria-current"]
  , _hoisted_106 = ["disabled"]
  , NATIVE_AD_COUNT = 5
  , _sfc_main = defineComponent({
    __name: "browse",
    async setup(__props) {
        let __temp, __restore;
        const {stopAllGlobalPreviews} = useVideoPreviewManager()
          , route = useRoute()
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
        ),
        onDeactivated( () => {
            stopAllVideoPreviews(!0)
        }
        ),
        onBeforeRouteLeave( () => {
            stopAllGlobalPreviews(void 0, !0)
        }
        );
        const dropdownOpen = ref(null)
          , videoSortOptions = [{
            value: "-uploadDate",
            label: "Most Recent"
        }, {
            value: "-views",
            label: "Most Viewed",
            disabled: !0,
            disabledReason: "Temporarily disabled to prevent view manipulation"
        }, {
            value: "-bayesianRating",
            label: "Highest Rated"
        }, {
            value: "-likes",
            label: "Most Liked"
        }, {
            value: "title",
            label: "A-Z"
        }, {
            value: "-duration",
            label: "Longest"
        }, {
            value: "duration",
            label: "Shortest"
        }]
          , creatorSortOptions = [{
            value: "popular",
            label: "Most Popular"
        }, {
            value: "videos",
            label: "Most Videos"
        }, {
            value: "name",
            label: "A-Z"
        }, {
            value: "recent",
            label: "Recently Joined"
        }]
          , toggleDropdown = which => {
            dropdownOpen.value = dropdownOpen.value === which ? null : which
        }
          , closeDropdown = which => {
            dropdownOpen.value === which && (dropdownOpen.value = null)
        }
          , getVideoSortLabel = val => videoSortOptions.find(o => o.value === val)?.label || "Sort by"
          , getCreatorSortLabel = val => creatorSortOptions.find(o => o.value === val)?.label || "Sort by"
          , selectVideoSort = val => {
            const opt = videoSortOptions.find(o => o.value === val);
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
            videoSort.value = val,
            dropdownOpen.value = null
        }
          , selectCreatorSort = val => {
            creatorSort.value = val,
            dropdownOpen.value = null,
            sortCreators()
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
          , {user} = useAuth()
          , {shouldFilterVideo, initialize: initializeContentFilters} = useContentFilters()
          , site = useAppSiteConfig();
        useHead({
            title: `Browse Everything - Videos, Tags & More - ${site.name}`,
            link: [{
                rel: "canonical",
                href: `${site.url}/browse`
            }],
            meta: [{
                name: "description",
                content: `Browse everything on ${site.name} - discover ${site.seoNoun}, explore tags, models, and music. Your gateway to the best content.`
            }, {
                property: "og:title",
                content: `Browse Everything - ${site.name}`
            }, {
                property: "og:description",
                content: `Discover ${site.seoNoun}, explore tags, models, and music on ${site.name}.`
            }, {
                property: "og:type",
                content: "website"
            }, {
                property: "og:image",
                content: site.ogImage
            }, {
                property: "og:url",
                content: `${site.url}/browse`
            }, {
                property: "og:site_name",
                content: site.name
            }, {
                name: "twitter:card",
                content: "summary_large_image"
            }, {
                name: "twitter:title",
                content: `Browse Everything - ${site.name}`
            }, {
                name: "twitter:description",
                content: `Discover ${site.seoNoun}, explore tags, models, and music on ${site.name}.`
            }, {
                name: "twitter:image",
                content: site.ogImage
            }]
        });
        const tabs = [{
            label: "Videos",
            value: "videos",
            icon: "lucide:video"
        }, {
            label: "Users",
            value: "creators",
            icon: "lucide:users"
        }, {
            label: "Tags",
            value: "tags",
            icon: "lucide:tag"
        }, {
            label: "Models",
            value: "models",
            icon: "lucide:star"
        }, {
            label: "Music",
            value: "music",
            icon: "lucide:music"
        }]
          , activeTab = ref("videos")
          , searchQuery = ref("")
          , hydrated = ref(!1)
          , filteredCount = ref(0)
          , serverFilteredCount = ref(0)
          , showFilteredBanner = ref(!1)
          , videos = ref([])
          , accumulatedVideos = ref([])
          , nextFeedIndex = ref(0)
          , videosLoading = ref(!1)
          , videosPagination = ref(null)
          , videoSort = ref("-uploadDate")
          , {videosPerPage, infiniteScrolling} = useUserPreferences();
        function assignFeedIndices(videos2, reset=!1) {
            return reset && (nextFeedIndex.value = 0),
            videos2.map(video => typeof video?.__feedIndex == "number" ? (video.__feedIndex >= nextFeedIndex.value && (nextFeedIndex.value = video.__feedIndex + 1),
            video) : {
                ...video,
                __feedIndex: nextFeedIndex.value++
            })
        }
        const currentPage = ref(1)
          , totalPages = ref(1)
          , skipToPageInput = ref(null)
          , hasMoreVideos = computed( () => currentPage.value < totalPages.value)
          , skeletonCount = computed( () => Math.min(videosPerPage?.value || 24, 12))
          , creators = ref([])
          , allCreators = ref([])
          , creatorsLoading = ref(!1)
          , creatorSort = ref("videos")
          , creatorsCount = ref(0)
          , creatorsPage = ref(1)
          , creatorsTotalPages = ref(1)
          , creatorsPerPage = ref(60)
          , creatorVideoCounts = ref({})
          , tags = ref([])
          , allTags = ref([])
          , tagsLoading = ref(!1)
          , tagsCount = ref(0)
          , tagsPage = ref(1)
          , tagsTotalPages = ref(1)
          , tagsPerPage = ref(60)
          , models = ref([])
          , allModels = ref([])
          , modelsLoading = ref(!1)
          , modelsCount = ref(0)
          , modelsPage = ref(1)
          , modelsTotalPages = ref(1)
          , modelsPerPage = ref(60)
          , music = ref([])
          , allMusic = ref([])
          , musicLoading = ref(!1)
          , musicCount = ref(0)
          , musicPage = ref(1)
          , musicTotalPages = ref(1)
          , musicPerPage = ref(60)
          , fetchVideos = async (reset=!0, append=!1) => {
            try {
                videosLoading.value = !0,
                reset && (currentPage.value = 1,
                accumulatedVideos.value = [],
                nextFeedIndex.value = 0);
                const response = await $fetch("/api/videos", {
                    query: {
                        page: currentPage.value,
                        limit: videosPerPage?.value || 24,
                        sort: videoSort.value
                    }
                });
                if (response.videos) {
                    const newVideos = assignFeedIndices(response.videos, !append);
                    if (serverFilteredCount.value = response && typeof response.filteredCount == "number" ? response.filteredCount : 0,
                    infiniteScrolling.value && append && currentPage.value > 1) {
                        const existingIds = new Set(accumulatedVideos.value.map(v => v._id))
                          , uniqueNewVideos = newVideos.filter(v => !existingIds.has(v._id));
                        accumulatedVideos.value = [...accumulatedVideos.value, ...assignFeedIndices(uniqueNewVideos)]
                    } else
                        accumulatedVideos.value = newVideos;
                    if (videos.value = infiniteScrolling.value ? accumulatedVideos.value : newVideos,
                    videosPagination.value = response.pagination,
                    response.pagination && typeof response.pagination == "object") {
                        const {totalPages: tp} = response.pagination;
                        totalPages.value = tp || 1,
                        append || (currentPage.value = response.pagination.page || 1)
                    } else
                        append || (currentPage.value = 1,
                        totalPages.value = 1)
                }
            } catch (err) {
                console.error("Error fetching videos:", err)
            } finally {
                videosLoading.value = !1
            }
        }
          , {data: initialVideosData, pending: ssrVideosPending, error: ssrVideosError} = ([__temp,__restore] = withAsyncContext(async () => useAsyncData("browse-videos-initial", async () => {
            if (activeTab.value !== "videos")
                return null;
            const headers = useRequestHeaders();
            return await $fetch("/api/videos", {
                query: {
                    page: 1,
                    limit: videosPerPage?.value || 24,
                    sort: videoSort.value
                },
                headers
            })
        }
        )),
        __temp = await __temp,
        __restore(),
        __temp);
        if (initialVideosData.value) {
            const response = initialVideosData.value;
            response?.videos && (accumulatedVideos.value = assignFeedIndices(response.videos, !0),
            videos.value = accumulatedVideos.value,
            videosPagination.value = response.pagination,
            response.pagination && (currentPage.value = response.pagination.page || 1,
            totalPages.value = response.pagination.totalPages || 1))
        }
        const {data: initialCountsData, pending: ssrCountsPending, error: ssrCountsError} = ([__temp,__restore] = withAsyncContext(async () => useAsyncData("browse-counts-initial", async () => {
            const headers = useRequestHeaders()
              , [creatorsRes,tagsRes,modelsRes,musicRes] = await Promise.all([$fetch("/api/users/count", {
                headers
            }).catch( () => null), $fetch("/api/tags/count", {
                headers,
                query: {
                    type: "general"
                }
            }).catch( () => null), $fetch("/api/tags/count", {
                headers,
                query: {
                    type: "stars"
                }
            }).catch( () => null), $fetch("/api/music/count", {
                headers
            }).catch( () => null)]);
            return {
                creators: creatorsRes?.count || 0,
                tags: tagsRes?.count || 0,
                models: modelsRes?.count || 0,
                music: musicRes?.count || 0
            }
        }
        )),
        __temp = await __temp,
        __restore(),
        __temp);
        initialCountsData.value && (creatorsCount.value = initialCountsData.value.creators,
        tagsCount.value = initialCountsData.value.tags,
        modelsCount.value = initialCountsData.value.models,
        musicCount.value = initialCountsData.value.music);
        const fetchAllCreators = async () => {
            if (!(allCreators.value.length > 0))
                try {
                    const response = await $fetch("/api/users", {
                        query: {
                            limit: 1e3
                        }
                    });
                    response.success && response.data && (allCreators.value = response.data)
                } catch (err) {
                    console.error("Error fetching all users:", err)
                }
        }
          , fetchCreatorVideoCounts = async () => {
            try {
                const response = await $fetch("/api/videos/creator-counts");
                response.success && response.data && (creatorVideoCounts.value = response.data)
            } catch (err) {
                console.error("Error fetching user video counts:", err)
            }
        }
          , fetchCreators = async () => {
            try {
                creatorsLoading.value = !0;
                const response = await $fetch("/api/users", {
                    query: {
                        page: creatorsPage.value,
                        limit: creatorsPerPage.value,
                        sort: creatorSort.value
                    }
                });
                response.success && response.data && (creators.value = response.data,
                response.pagination && (creatorsPage.value = response.pagination.page,
                creatorsTotalPages.value = response.pagination.totalPages,
                creatorsCount.value === 0 && (creatorsCount.value = response.pagination.total)),
                (creatorSort.value === "name" || creatorSort.value === "recent") && sortCreators())
            } catch (err) {
                console.error("Error fetching users:", err)
            } finally {
                creatorsLoading.value = !1
            }
        }
          , fetchAllTags = async () => {
            if (!(allTags.value.length > 0))
                try {
                    const response = await $fetch("/api/tags/popular", {
                        query: {
                            limit: 1e3,
                            type: "general"
                        }
                    });
                    response.success && response.data && (allTags.value = response.data)
                } catch (err) {
                    console.error("Error fetching all tags:", err)
                }
        }
          , fetchAllModels = async () => {
            if (!(allModels.value.length > 0))
                try {
                    const response = await $fetch("/api/tags/popular", {
                        query: {
                            limit: 1e3,
                            type: "stars"
                        }
                    });
                    response.success && response.data && (allModels.value = response.data)
                } catch (err) {
                    console.error("Error fetching all models:", err)
                }
        }
          , fetchTags = async () => {
            try {
                tagsLoading.value = !0;
                const query = {
                    page: tagsPage.value,
                    limit: tagsPerPage.value,
                    type: "general"
                }
                  , response = await $fetch("/api/tags/popular", {
                    query
                });
                response.success && response.data && (tags.value = response.data,
                response.pagination && (tagsPage.value = response.pagination.page,
                tagsTotalPages.value = response.pagination.totalPages,
                tagsCount.value = response.pagination.total))
            } catch (err) {
                console.error("Error fetching tags:", err)
            } finally {
                tagsLoading.value = !1
            }
        }
          , fetchModels = async () => {
            try {
                modelsLoading.value = !0;
                const query = {
                    page: modelsPage.value,
                    limit: modelsPerPage.value,
                    type: "stars"
                }
                  , response = await $fetch("/api/tags/popular", {
                    query
                });
                response.success && response.data && (models.value = response.data,
                response.pagination && (modelsPage.value = response.pagination.page,
                modelsTotalPages.value = response.pagination.totalPages,
                modelsCount.value = response.pagination.total))
            } catch (err) {
                console.error("Error fetching models:", err)
            } finally {
                modelsLoading.value = !1
            }
        }
          , fetchAllMusic = async () => {
            if (!(allMusic.value.length > 0))
                try {
                    const response = await $fetch("/api/music/popular", {
                        query: {
                            limit: 1e3
                        }
                    });
                    response.success && response.data && (allMusic.value = response.data)
                } catch (err) {
                    console.error("Error fetching all music:", err)
                }
        }
          , fetchMusic = async () => {
            try {
                musicLoading.value = !0;
                const response = await $fetch("/api/music/popular", {
                    query: {
                        page: musicPage.value,
                        limit: musicPerPage.value
                    }
                });
                response.success && response.data && (music.value = response.data,
                response.pagination && (musicPage.value = response.pagination.page,
                musicTotalPages.value = response.pagination.totalPages,
                musicCount.value === 0 && (musicCount.value = response.pagination.total)))
            } catch (err) {
                console.error("Error fetching music:", err)
            } finally {
                musicLoading.value = !1
            }
        }
          , fetchCounts = async () => {
            try {
                const api = $fetch
                  , [creatorsRes,tagsRes,modelsRes,musicRes] = await Promise.all([api("/api/users/count"), api("/api/tags/count", {
                    query: {
                        type: "general"
                    }
                }), api("/api/tags/count", {
                    query: {
                        type: "stars"
                    }
                }), api("/api/music/count")]);
                creatorsRes?.success && (creatorsCount.value = creatorsRes.count),
                tagsRes?.success && (tagsCount.value = tagsRes.count),
                modelsRes?.success && (modelsCount.value = modelsRes.count),
                musicRes?.success && (musicCount.value = musicRes.count)
            } catch (err) {
                console.error("Error fetching counts:", err)
            }
        }
          , visiblePages = computed( () => {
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
        function goToPage(page) {
            page < 1 || page > totalPages.value || page === currentPage.value || (currentPage.value = page,
            accumulatedVideos.value = [],
            nextFeedIndex.value = 0,
            fetchVideos(!1),
            scrollToContent())
        }
        function skipToPage() {
            skipToPageInput.value && skipToPageInput.value >= 1 && skipToPageInput.value <= totalPages.value && (goToPage(skipToPageInput.value),
            skipToPageInput.value = null)
        }
        function goToCreatorsPage(page) {
            page < 1 || page > creatorsTotalPages.value || page === creatorsPage.value || (creatorsPage.value = page,
            fetchCreators(),
            scrollToContent())
        }
        function goToTagsPage(page) {
            page < 1 || page > tagsTotalPages.value || page === tagsPage.value || (tagsPage.value = page,
            fetchTags(),
            scrollToContent())
        }
        function goToModelsPage(page) {
            page < 1 || page > modelsTotalPages.value || page === modelsPage.value || (modelsPage.value = page,
            fetchModels(),
            scrollToContent())
        }
        function goToMusicPage(page) {
            page < 1 || page > musicTotalPages.value || page === musicPage.value || (musicPage.value = page,
            fetchMusic(),
            scrollToContent())
        }
        function scrollToContent() {
            if (typeof window < "u") {
                const mainSection = document.querySelector(".tab-content");
                mainSection ? mainSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                }) : window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                })
            }
        }
        const creatorsVisiblePages = computed( () => {
            const pages = [];
            let start = Math.max(1, creatorsPage.value - 2)
              , end = Math.min(creatorsTotalPages.value, creatorsPage.value + 2);
            end - start < 4 && (start === 1 && (end = Math.min(creatorsTotalPages.value, start + 4)),
            end === creatorsTotalPages.value && (start = Math.max(1, end - 4)));
            for (let i = start; i <= end; i++)
                pages.push(i);
            return pages
        }
        )
          , tagsVisiblePages = computed( () => {
            const pages = [];
            let start = Math.max(1, tagsPage.value - 2)
              , end = Math.min(tagsTotalPages.value, tagsPage.value + 2);
            end - start < 4 && (start === 1 && (end = Math.min(tagsTotalPages.value, start + 4)),
            end === tagsTotalPages.value && (start = Math.max(1, end - 4)));
            for (let i = start; i <= end; i++)
                pages.push(i);
            return pages
        }
        )
          , modelsVisiblePages = computed( () => {
            const pages = [];
            let start = Math.max(1, modelsPage.value - 2)
              , end = Math.min(modelsTotalPages.value, modelsPage.value + 2);
            end - start < 4 && (start === 1 && (end = Math.min(modelsTotalPages.value, start + 4)),
            end === modelsTotalPages.value && (start = Math.max(1, end - 4)));
            for (let i = start; i <= end; i++)
                pages.push(i);
            return pages
        }
        )
          , musicVisiblePages = computed( () => {
            const pages = [];
            let start = Math.max(1, musicPage.value - 2)
              , end = Math.min(musicTotalPages.value, musicPage.value + 2);
            end - start < 4 && (start === 1 && (end = Math.min(musicTotalPages.value, start + 4)),
            end === musicTotalPages.value && (start = Math.max(1, end - 4)));
            for (let i = start; i <= end; i++)
                pages.push(i);
            return pages
        }
        );
        async function loadMoreVideos() {
            !infiniteScrolling.value || videosLoading.value || !hasMoreVideos.value || activeTab.value !== "videos" || (currentPage.value += 1,
            await fetchVideos(!1, !0),
            await nextTick(),
            trimAccumulatedItems())
        }
        function handleScrollToTop() {
            hasBeenTrimmed.value && infiniteScrolling.value && activeTab.value === "videos" && (currentPage.value = 1,
            accumulatedVideos.value = [],
            nextFeedIndex.value = 0,
            resetTrimState(),
            fetchVideos(!1, !1))
        }
        const {showTrimNotification, trimmedCount, hasBeenTrimmed, trimAccumulatedItems, resetTrimState} = useInfiniteScrollMemory(accumulatedVideos, {
            enabled: computed( () => infiniteScrolling.value && activeTab.value === "videos"),
            maxItems: 100,
            trimToCount: 60,
            trimGroupSize: computed( () => videoChunkSize.value),
            onCleanupItem: _id => {}
        })
          , {sentinel: videosSentinel} = useInfiniteScroll({
            enabled: computed( () => infiniteScrolling.value && activeTab.value === "videos"),
            loading: videosLoading,
            hasMore: hasMoreVideos,
            onLoadMore: loadMoreVideos
        });
        watch([infiniteScrolling, activeTab], () => {
            activeTab.value === "videos" && (currentPage.value = 1,
            accumulatedVideos.value = [],
            nextFeedIndex.value = 0,
            initialVideosData.value || fetchVideos())
        }
        );
        const switchTab = tab => {
            activeTab.value = tab,
            searchQuery.value = "",
            tab === "videos" && videos.value.length === 0 ? fetchVideos() : tab === "creators" ? creators.value.length === 0 && (creatorsPage.value = 1,
            fetchCreators()) : tab === "tags" ? tags.value.length === 0 && (tagsPage.value = 1,
            fetchTags()) : tab === "models" ? models.value.length === 0 && (modelsPage.value = 1,
            fetchModels()) : tab === "music" && music.value.length === 0 && (musicPage.value = 1,
            fetchMusic())
        }
        ;
        let videoSearchTimeout = null;
        const handleSearch = () => {
            searchQuery.value && (activeTab.value === "videos" && (videoSearchTimeout && clearTimeout(videoSearchTimeout),
            videoSearchTimeout = setTimeout( () => {
                navigateTo({
                    path: "/search",
                    query: {
                        q: searchQuery.value
                    }
                })
            }
            , 500)),
            activeTab.value === "creators" && fetchAllCreators(),
            activeTab.value === "tags" && fetchAllTags(),
            activeTab.value === "models" && fetchAllModels(),
            activeTab.value === "music" && fetchAllMusic())
        }
          , sortCreators = () => {
            if (creatorSort.value === "popular" || creatorSort.value === "videos") {
                fetchCreators();
                return
            }
            const sorted = [...creators.value];
            creatorSort.value === "name" ? sorted.sort( (a, b) => a.username.localeCompare(b.username)) : creatorSort.value === "recent" && sorted.sort( (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
            creators.value = sorted
        }
          , searchByTag = tagName => {
            navigateTo({
                path: "/search",
                query: {
                    tags: tagName
                }
            })
        }
          , searchByMusic = musicItem => {
            navigateTo({
                path: "/search",
                query: {
                    musicArtist: musicItem.artist,
                    musicSong: musicItem.song
                }
            })
        }
          , filteredVideos = computed( () => {
            let list = videos.value;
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
        const videoChunkSize = computed( () => 10 * (columns.value || 1) - (_isAdFree.value ? 0 : NATIVE_AD_COUNT))
          , videoChunks = computed( () => {
            const videos2 = filteredVideos.value;
            if (!videos2.length)
                return [];
            const cols = columns.value || 3
              , chunkSize = videoChunkSize.value
              , chunkMap = new Map;
            for (const video of videos2) {
                const feedIndex = typeof video?.__feedIndex == "number" ? video.__feedIndex : 0
                  , absoluteChunkIndex = Math.floor(feedIndex / chunkSize)
                  , chunkStartIndex = absoluteChunkIndex * chunkSize;
                if (!chunkMap.has(absoluteChunkIndex)) {
                    const adPositions = _isAdFree.value ? [] : getRandomAdPositions(chunkSize, `browse-${absoluteChunkIndex}`);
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
          , filteredCreators = computed( () => {
            const sourceData = searchQuery.value ? allCreators.value : creators.value;
            if (!searchQuery.value)
                return sourceData;
            const query = searchQuery.value.toLowerCase();
            return sourceData.filter(c => c.username.toLowerCase().includes(query) || c.email.toLowerCase().includes(query))
        }
        )
          , filteredTags = computed( () => {
            const sourceData = searchQuery.value ? allTags.value : tags.value;
            if (!searchQuery.value)
                return sourceData;
            const query = searchQuery.value.toLowerCase();
            return sourceData.filter(t => t.name.toLowerCase().includes(query))
        }
        )
          , filteredModels = computed( () => {
            const sourceData = searchQuery.value ? allModels.value : models.value;
            if (!searchQuery.value)
                return sourceData;
            const query = searchQuery.value.toLowerCase();
            return sourceData.filter(m => m.name.toLowerCase().includes(query))
        }
        )
          , filteredMusic = computed( () => {
            const sourceData = searchQuery.value ? allMusic.value : music.value;
            if (!searchQuery.value)
                return sourceData;
            const query = searchQuery.value.toLowerCase();
            return sourceData.filter(m => m.artist.toLowerCase().includes(query) || m.song.toLowerCase().includes(query))
        }
        )
          , getCategoryCount = category => {
            switch (category) {
            case "videos":
                return videosPagination.value?.total || videos.value.length;
            case "creators":
                return creatorsCount.value || creators.value.length;
            case "tags":
                return tagsCount.value || tags.value.length;
            case "models":
                return modelsCount.value || models.value.length;
            case "music":
                return musicCount.value || music.value.length;
            default:
                return 0
            }
        }
          , getCreatorVideoCount = username => creatorVideoCounts.value[username] || 0
          , formatNumber = num => num >= 1e6 ? (num / 1e6).toFixed(1) + "M" : num >= 1e3 ? (num / 1e3).toFixed(1) + "K" : num.toString()
          , formatDate = dateString => {
            try {
                const d = new Date(dateString);
                if (isNaN(d.getTime()))
                    return dateString;
                const y = d.getUTCFullYear()
                  , m = String(d.getUTCMonth() + 1).padStart(2, "0")
                  , day = String(d.getUTCDate()).padStart(2, "0");
                return `${y}-${m}-${day}`
            } catch {
                return dateString
            }
        }
        ;
        return watch(videoSort, () => {
            currentPage.value = 1,
            fetchVideos()
        }
        ),
        watch(activeTab, newTab => {
            newTab === "videos" && (currentPage.value = 1)
        }
        ),
        onMounted( () => {
            evaluateColumns(),
            window.addEventListener("resize", evaluateColumns),
            initialVideosData.value || fetchVideos(),
            initialCountsData.value || fetchCounts(),
            fetchCreatorVideoCounts(),
            initializeContentFilters(),
            hydrated.value = !0
        }
        ),
        onBeforeUnmount( () => {
            window.removeEventListener("resize", evaluateColumns)
        }
        ),
        watch(videosPerPage, () => {
            currentPage.value = 1,
            accumulatedVideos.value = [],
            nextFeedIndex.value = 0,
            fetchVideos(!0)
        }
        ),
        (_ctx, _cache) => {
            const _component_NativeAdCard = __nuxt_component_3
              , _component_NuxtLink = NuxtLink;
            return openBlock(),
            createElementBlock("div", _hoisted_1, [createVNode(unref(ClientOnly), null, {
                default: withCtx( () => [createVNode(BackToTopButton, {
                    enabled: unref(infiniteScrolling) && activeTab.value === "videos",
                    "show-reset-indicator": unref(hasBeenTrimmed),
                    onScrollToTop: handleScrollToTop
                }, null, 8, ["enabled", "show-reset-indicator"])]),
                _: 1
            }), createVNode(InfiniteScrollMemoryNotification, {
                show: unref(showTrimNotification),
                count: unref(trimmedCount),
                "item-type": "videos",
                onClose: _cache[0] || (_cache[0] = $event => showTrimNotification.value = !1)
            }, null, 8, ["show", "count"]), createVNode(FilteredContentBanner, {
                count: filteredCount.value,
                show: showFilteredBanner.value,
                onClose: _cache[1] || (_cache[1] = $event => showFilteredBanner.value = !1)
            }, null, 8, ["count", "show"]), createBaseVNode("div", _hoisted_2, [createBaseVNode("div", _hoisted_3, [createBaseVNode("div", _hoisted_4, [_cache[16] || (_cache[16] = createStaticVNode('<div class="header-left" data-v-71be9284><div class="icon-badge" data-v-71be9284><div class="search-emoji" data-v-71be9284>🔍</div></div><div data-v-71be9284><h1 class="title" data-v-71be9284>Browse Everything</h1><p class="subtitle" data-v-71be9284>Explore videos, users, tags, music, and more</p></div></div>', 1)), createBaseVNode("div", _hoisted_5, [activeTab.value === "videos" ? withDirectives((openBlock(),
            createElementBlock("div", _hoisted_6, [createBaseVNode("button", {
                type: "button",
                onClick: _cache[2] || (_cache[2] = $event => toggleDropdown("videoSort")),
                class: normalizeClass(["custom-select compact", {
                    "has-value": !!videoSort.value,
                    open: dropdownOpen.value === "videoSort"
                }])
            }, [createBaseVNode("div", _hoisted_7, [createVNode(unref(Icon), {
                name: "lucide:sliders-horizontal",
                size: "16",
                class: "select-icon"
            }), createBaseVNode("span", null, toDisplayString(getVideoSortLabel(videoSort.value)), 1)]), createVNode(unref(Icon), {
                name: "lucide:chevron-down",
                size: "16",
                class: normalizeClass(["chevron", {
                    rotate: dropdownOpen.value === "videoSort"
                }])
            }, null, 8, ["class"])], 2), dropdownOpen.value === "videoSort" ? (openBlock(),
            createElementBlock("div", _hoisted_8, [(openBlock(),
            createElementBlock(Fragment, null, renderList(videoSortOptions, opt => createBaseVNode("button", {
                key: opt.value,
                type: "button",
                onClick: $event => selectVideoSort(opt.value),
                class: normalizeClass(["dropdown-item compact", {
                    active: videoSort.value === opt.value,
                    disabled: opt.disabled
                }])
            }, [createBaseVNode("span", null, toDisplayString(opt.label), 1), opt.disabled ? (openBlock(),
            createElementBlock("span", _hoisted_10, "⚠️")) : videoSort.value === opt.value ? (openBlock(),
            createBlock(unref(Icon), {
                key: 1,
                name: "lucide:check",
                size: "16",
                class: "check-icon"
            })) : createCommentVNode("", !0)], 10, _hoisted_9)), 64))])) : createCommentVNode("", !0)])), [[vClickOutside, () => closeDropdown("videoSort")]]) : createCommentVNode("", !0), createBaseVNode("div", _hoisted_11, [createVNode(unref(Icon), {
                name: "lucide:search",
                size: "18"
            }), withDirectives(createBaseVNode("input", {
                "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => searchQuery.value = $event),
                type: "text",
                placeholder: "Search...",
                class: "search-input",
                onInput: handleSearch
            }, null, 544), [[vModelText, searchQuery.value]])])])]), createBaseVNode("div", _hoisted_12, [createBaseVNode("div", _hoisted_13, [(openBlock(),
            createElementBlock(Fragment, null, renderList(tabs, tab => createBaseVNode("button", {
                key: tab.value,
                onClick: $event => switchTab(tab.value),
                class: normalizeClass(["tab-btn", {
                    active: activeTab.value === tab.value
                }])
            }, [createVNode(unref(Icon), {
                name: tab.icon,
                size: "18"
            }, null, 8, ["name"]), createBaseVNode("span", null, toDisplayString(tab.label), 1), getCategoryCount(tab.value) > 0 ? (openBlock(),
            createElementBlock("span", _hoisted_15, toDisplayString(formatNumber(getCategoryCount(tab.value))), 1)) : createCommentVNode("", !0)], 10, _hoisted_14)), 64))])])])]), createBaseVNode("div", _hoisted_16, [createBaseVNode("div", _hoisted_17, [activeTab.value === "videos" ? (openBlock(),
            createElementBlock("div", _hoisted_18, [videosLoading.value && videos.value.length === 0 ? (openBlock(),
            createElementBlock("div", _hoisted_19, [(openBlock(!0),
            createElementBlock(Fragment, null, renderList(skeletonCount.value, i => (openBlock(),
            createBlock(VideoCardSkeleton, {
                key: `browse-skel-${i}`
            }))), 128))])) : filteredVideos.value.length > 0 ? (openBlock(),
            createElementBlock("div", _hoisted_20, [(openBlock(!0),
            createElementBlock(Fragment, null, renderList(videoChunks.value, (chunk, chunkIndex) => (openBlock(),
            createElementBlock(Fragment, {
                key: chunk.key
            }, [createBaseVNode("div", _hoisted_21, [(openBlock(!0),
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
                from: "browse",
                accent: "orange"
            }, null, 8, ["video"]))], 64))), 128))]), chunkIndex < videoChunks.value.length - 1 ? (openBlock(),
            createElementBlock("div", _hoisted_22, [createVNode(unref(ClientOnly), null, {
                default: withCtx( () => [createVNode(AdsInlineScrollBanner)]),
                _: 1
            })])) : createCommentVNode("", !0)], 64))), 128))])) : (openBlock(),
            createElementBlock("div", _hoisted_23, [createVNode(unref(Icon), {
                name: "lucide:video-off",
                size: "64"
            }), _cache[17] || (_cache[17] = createBaseVNode("h3", null, "No videos found", -1)), _cache[18] || (_cache[18] = createBaseVNode("p", null, "Try adjusting your search or filters", -1))])), withDirectives(createBaseVNode("div", _hoisted_24, [videosLoading.value && currentPage.value > 1 && filteredVideos.value.length > 0 ? (openBlock(),
            createElementBlock("div", _hoisted_25, [..._cache[19] || (_cache[19] = [createBaseVNode("div", {
                class: "flex flex-col items-center gap-3"
            }, [createBaseVNode("div", {
                class: "w-12 h-12 border-4 border-orange-600 border-t-transparent rounded-full animate-spin"
            }), createBaseVNode("p", {
                class: "text-gray-400 text-sm font-medium"
            }, "Loading more videos...")], -1)])])) : !hasMoreVideos.value && filteredVideos.value.length > 0 ? (openBlock(),
            createElementBlock("div", _hoisted_26, [createVNode(unref(Icon), {
                name: "lucide:check-circle",
                size: "48",
                class: "text-green-500 mx-auto mb-2"
            }), _cache[20] || (_cache[20] = createBaseVNode("p", {
                class: "text-gray-400"
            }, "You've reached the end!", -1))])) : createCommentVNode("", !0), createBaseVNode("div", {
                ref_key: "videosSentinel",
                ref: videosSentinel,
                class: "h-4"
            }, null, 512)], 512), [[vShow, unref(infiniteScrolling) && activeTab.value === "videos"]]), createBaseVNode("div", _hoisted_27, [withDirectives(createBaseVNode("div", _hoisted_28, [createBaseVNode("nav", _hoisted_29, [createBaseVNode("button", {
                class: "px-3 py-2 rounded-l-lg bg-[#232323] border border-[#2A2A2A] text-gray-300 hover:bg-orange-600 hover:text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed",
                disabled: currentPage.value === 1,
                onClick: _cache[4] || (_cache[4] = $event => goToPage(currentPage.value - 1)),
                "aria-label": "Previous page"
            }, " « ", 8, _hoisted_30), (openBlock(!0),
            createElementBlock(Fragment, null, renderList(visiblePages.value, page => (openBlock(),
            createElementBlock("button", {
                key: page,
                class: normalizeClass(["px-3 py-2 border-t border-b border-[#2A2A2A] text-gray-300 font-medium hover:bg-orange-600 hover:text-white", page === currentPage.value ? "bg-orange-600 text-white" : "bg-[#232323]"]),
                onClick: $event => goToPage(page),
                "aria-current": page === currentPage.value ? "page" : void 0
            }, toDisplayString(page), 11, _hoisted_31))), 128)), createBaseVNode("button", {
                class: "px-3 py-2 rounded-r-lg bg-[#232323] border border-[#2A2A2A] text-gray-300 hover:bg-orange-600 hover:text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed",
                disabled: currentPage.value === totalPages.value,
                onClick: _cache[5] || (_cache[5] = $event => goToPage(currentPage.value + 1)),
                "aria-label": "Next page"
            }, " » ", 8, _hoisted_32)]), createBaseVNode("div", _hoisted_33, [_cache[22] || (_cache[22] = createBaseVNode("label", {
                for: "skip-to-page",
                class: "text-sm text-gray-400 font-medium"
            }, "Skip to page:", -1)), withDirectives(createBaseVNode("input", {
                id: "skip-to-page",
                "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => skipToPageInput.value = $event),
                type: "number",
                min: "1",
                max: totalPages.value,
                placeholder: "Page #",
                class: "w-20 px-3 py-1.5 bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg text-white text-sm text-center focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent",
                onKeyup: withKeys(skipToPage, ["enter"])
            }, null, 40, _hoisted_34), [[vModelText, skipToPageInput.value, void 0, {
                number: !0
            }]]), createBaseVNode("button", {
                onClick: skipToPage,
                class: "px-4 py-1.5 bg-orange-600 hover:bg-orange-700 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2",
                disabled: !skipToPageInput.value || skipToPageInput.value < 1 || skipToPageInput.value > totalPages.value
            }, [createVNode(unref(Icon), {
                name: "lucide:corner-down-right",
                size: "14"
            }), _cache[21] || (_cache[21] = createTextVNode(" Go ", -1))], 8, _hoisted_35)])], 512), [[vShow, !unref(infiniteScrolling) && activeTab.value === "videos" && totalPages.value > 1]])])])) : createCommentVNode("", !0), activeTab.value === "creators" ? (openBlock(),
            createElementBlock("div", _hoisted_36, [createBaseVNode("div", _hoisted_37, [createBaseVNode("h2", _hoisted_38, [createVNode(unref(Icon), {
                name: "lucide:users",
                size: "24"
            }), _cache[23] || (_cache[23] = createTextVNode(" Users ", -1))]), withDirectives((openBlock(),
            createElementBlock("div", _hoisted_39, [createBaseVNode("button", {
                type: "button",
                onClick: _cache[7] || (_cache[7] = $event => toggleDropdown("creatorSort")),
                class: normalizeClass(["custom-select compact", {
                    "has-value": !!creatorSort.value,
                    open: dropdownOpen.value === "creatorSort"
                }])
            }, [createBaseVNode("div", _hoisted_40, [createVNode(unref(Icon), {
                name: "lucide:sliders-horizontal",
                size: "16",
                class: "select-icon"
            }), createBaseVNode("span", null, toDisplayString(getCreatorSortLabel(creatorSort.value)), 1)]), createVNode(unref(Icon), {
                name: "lucide:chevron-down",
                size: "16",
                class: normalizeClass(["chevron", {
                    rotate: dropdownOpen.value === "creatorSort"
                }])
            }, null, 8, ["class"])], 2), dropdownOpen.value === "creatorSort" ? (openBlock(),
            createElementBlock("div", _hoisted_41, [(openBlock(),
            createElementBlock(Fragment, null, renderList(creatorSortOptions, opt => createBaseVNode("button", {
                key: opt.value,
                type: "button",
                onClick: $event => selectCreatorSort(opt.value),
                class: normalizeClass(["dropdown-item compact", {
                    active: creatorSort.value === opt.value
                }])
            }, [createBaseVNode("span", null, toDisplayString(opt.label), 1), creatorSort.value === opt.value ? (openBlock(),
            createBlock(unref(Icon), {
                key: 0,
                name: "lucide:check",
                size: "16",
                class: "check-icon"
            })) : createCommentVNode("", !0)], 10, _hoisted_42)), 64))])) : createCommentVNode("", !0)])), [[vClickOutside, () => closeDropdown("creatorSort")]])]), creatorsLoading.value ? (openBlock(),
            createElementBlock("div", _hoisted_43, [..._cache[24] || (_cache[24] = [createBaseVNode("div", {
                class: "spinner"
            }, null, -1), createBaseVNode("p", null, "Loading users...", -1)])])) : filteredCreators.value.length > 0 ? (openBlock(),
            createElementBlock("div", _hoisted_44, [(openBlock(!0),
            createElementBlock(Fragment, null, renderList(filteredCreators.value, creator => (openBlock(),
            createBlock(_component_NuxtLink, {
                key: creator._id,
                to: `/profile/${creator.username}`,
                class: "creator-card"
            }, {
                default: withCtx( () => [createBaseVNode("div", _hoisted_45, [createVNode(unref(Icon), {
                    name: "lucide:user-circle",
                    size: "48"
                })]), createBaseVNode("div", _hoisted_46, [createBaseVNode("h3", _hoisted_47, toDisplayString(creator.username), 1), createBaseVNode("div", _hoisted_48, [createBaseVNode("span", _hoisted_49, [createVNode(unref(Icon), {
                    name: "lucide:video",
                    size: "14"
                }), createTextVNode(" " + toDisplayString(formatNumber(getCreatorVideoCount(creator.username))) + " videos ", 1)]), createBaseVNode("span", _hoisted_50, [createVNode(unref(Icon), {
                    name: "lucide:calendar",
                    size: "14"
                }), createTextVNode(" Joined " + toDisplayString(formatDate(creator.createdAt)), 1)])])])]),
                _: 2
            }, 1032, ["to"]))), 128))])) : (openBlock(),
            createElementBlock("div", _hoisted_51, [createVNode(unref(Icon), {
                name: "lucide:user-x",
                size: "64"
            }), _cache[25] || (_cache[25] = createBaseVNode("h3", null, "No users found", -1)), _cache[26] || (_cache[26] = createBaseVNode("p", null, "Try adjusting your search", -1))])), !searchQuery.value && creatorsTotalPages.value > 1 ? (openBlock(),
            createElementBlock("div", _hoisted_52, [createBaseVNode("nav", _hoisted_53, [createBaseVNode("button", {
                class: "px-3 py-2 rounded-l-lg bg-[#232323] border border-[#2A2A2A] text-gray-300 hover:bg-orange-600 hover:text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed",
                disabled: creatorsPage.value === 1,
                onClick: _cache[8] || (_cache[8] = $event => goToCreatorsPage(creatorsPage.value - 1)),
                "aria-label": "Previous page"
            }, " « ", 8, _hoisted_54), (openBlock(!0),
            createElementBlock(Fragment, null, renderList(creatorsVisiblePages.value, page => (openBlock(),
            createElementBlock("button", {
                key: page,
                class: normalizeClass(["px-3 py-2 border-t border-b border-[#2A2A2A] text-gray-300 font-medium hover:bg-orange-600 hover:text-white", page === creatorsPage.value ? "bg-orange-600 text-white" : "bg-[#232323]"]),
                onClick: $event => goToCreatorsPage(page),
                "aria-current": page === creatorsPage.value ? "page" : void 0
            }, toDisplayString(page), 11, _hoisted_55))), 128)), createBaseVNode("button", {
                class: "px-3 py-2 rounded-r-lg bg-[#232323] border border-[#2A2A2A] text-gray-300 hover:bg-orange-600 hover:text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed",
                disabled: creatorsPage.value === creatorsTotalPages.value,
                onClick: _cache[9] || (_cache[9] = $event => goToCreatorsPage(creatorsPage.value + 1)),
                "aria-label": "Next page"
            }, " » ", 8, _hoisted_56)])])) : createCommentVNode("", !0)])) : createCommentVNode("", !0), activeTab.value === "tags" ? (openBlock(),
            createElementBlock("div", _hoisted_57, [createBaseVNode("div", _hoisted_58, [createBaseVNode("h2", _hoisted_59, [createVNode(unref(Icon), {
                name: "lucide:tag",
                size: "24"
            }), _cache[27] || (_cache[27] = createTextVNode(" Popular Tags ", -1))])]), tagsLoading.value ? (openBlock(),
            createElementBlock("div", _hoisted_60, [..._cache[28] || (_cache[28] = [createBaseVNode("div", {
                class: "spinner"
            }, null, -1), createBaseVNode("p", null, "Loading tags...", -1)])])) : filteredTags.value.length > 0 ? (openBlock(),
            createElementBlock("div", _hoisted_61, [(openBlock(!0),
            createElementBlock(Fragment, null, renderList(filteredTags.value, tag => (openBlock(),
            createElementBlock("div", {
                key: tag._id,
                class: "tag-card",
                onClick: $event => searchByTag(tag.name)
            }, [createBaseVNode("div", _hoisted_63, [createVNode(unref(Icon), {
                name: "lucide:hash",
                size: "32"
            })]), createBaseVNode("div", _hoisted_64, [createBaseVNode("h3", _hoisted_65, "#" + toDisplayString(tag.name), 1), createBaseVNode("p", _hoisted_66, toDisplayString(tag.type), 1), createBaseVNode("div", _hoisted_67, [createVNode(unref(Icon), {
                name: "lucide:video",
                size: "12"
            }), createBaseVNode("span", null, toDisplayString(formatNumber(tag.usageCount)) + " videos", 1)])])], 8, _hoisted_62))), 128))])) : (openBlock(),
            createElementBlock("div", _hoisted_68, [createVNode(unref(Icon), {
                name: "lucide:tag-off",
                size: "64"
            }), _cache[29] || (_cache[29] = createBaseVNode("h3", null, "No tags found", -1)), _cache[30] || (_cache[30] = createBaseVNode("p", null, "Try adjusting your search", -1))])), !searchQuery.value && tagsTotalPages.value > 1 ? (openBlock(),
            createElementBlock("div", _hoisted_69, [createBaseVNode("nav", _hoisted_70, [createBaseVNode("button", {
                class: "px-3 py-2 rounded-l-lg bg-[#232323] border border-[#2A2A2A] text-gray-300 hover:bg-orange-600 hover:text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed",
                disabled: tagsPage.value === 1,
                onClick: _cache[10] || (_cache[10] = $event => goToTagsPage(tagsPage.value - 1)),
                "aria-label": "Previous page"
            }, " « ", 8, _hoisted_71), (openBlock(!0),
            createElementBlock(Fragment, null, renderList(tagsVisiblePages.value, page => (openBlock(),
            createElementBlock("button", {
                key: page,
                class: normalizeClass(["px-3 py-2 border-t border-b border-[#2A2A2A] text-gray-300 font-medium hover:bg-orange-600 hover:text-white", page === tagsPage.value ? "bg-orange-600 text-white" : "bg-[#232323]"]),
                onClick: $event => goToTagsPage(page),
                "aria-current": page === tagsPage.value ? "page" : void 0
            }, toDisplayString(page), 11, _hoisted_72))), 128)), createBaseVNode("button", {
                class: "px-3 py-2 rounded-r-lg bg-[#232323] border border-[#2A2A2A] text-gray-300 hover:bg-orange-600 hover:text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed",
                disabled: tagsPage.value === tagsTotalPages.value,
                onClick: _cache[11] || (_cache[11] = $event => goToTagsPage(tagsPage.value + 1)),
                "aria-label": "Next page"
            }, " » ", 8, _hoisted_73)])])) : createCommentVNode("", !0)])) : createCommentVNode("", !0), activeTab.value === "models" ? (openBlock(),
            createElementBlock("div", _hoisted_74, [createBaseVNode("div", _hoisted_75, [createBaseVNode("h2", _hoisted_76, [createVNode(unref(Icon), {
                name: "lucide:star",
                size: "24"
            }), _cache[31] || (_cache[31] = createTextVNode(" Popular Models ", -1))])]), modelsLoading.value ? (openBlock(),
            createElementBlock("div", _hoisted_77, [..._cache[32] || (_cache[32] = [createBaseVNode("div", {
                class: "spinner"
            }, null, -1), createBaseVNode("p", null, "Loading models...", -1)])])) : filteredModels.value.length > 0 ? (openBlock(),
            createElementBlock("div", _hoisted_78, [(openBlock(!0),
            createElementBlock(Fragment, null, renderList(filteredModels.value, model => (openBlock(),
            createElementBlock("div", {
                key: model._id,
                class: "tag-card",
                onClick: $event => searchByTag(model.name)
            }, [createBaseVNode("div", _hoisted_80, [createVNode(unref(Icon), {
                name: "lucide:star",
                size: "32"
            })]), createBaseVNode("div", _hoisted_81, [createBaseVNode("h3", _hoisted_82, "#" + toDisplayString(model.name), 1), _cache[33] || (_cache[33] = createBaseVNode("p", {
                class: "tag-type"
            }, "model", -1)), createBaseVNode("div", _hoisted_83, [createVNode(unref(Icon), {
                name: "lucide:video",
                size: "12"
            }), createBaseVNode("span", null, toDisplayString(formatNumber(model.usageCount)) + " videos", 1)])])], 8, _hoisted_79))), 128))])) : (openBlock(),
            createElementBlock("div", _hoisted_84, [createVNode(unref(Icon), {
                name: "lucide:star-off",
                size: "64"
            }), _cache[34] || (_cache[34] = createBaseVNode("h3", null, "No models found", -1)), _cache[35] || (_cache[35] = createBaseVNode("p", null, "Try adjusting your search", -1))])), !searchQuery.value && modelsTotalPages.value > 1 ? (openBlock(),
            createElementBlock("div", _hoisted_85, [createBaseVNode("nav", _hoisted_86, [createBaseVNode("button", {
                class: "px-3 py-2 rounded-l-lg bg-[#232323] border border-[#2A2A2A] text-gray-300 hover:bg-orange-600 hover:text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed",
                disabled: modelsPage.value === 1,
                onClick: _cache[12] || (_cache[12] = $event => goToModelsPage(modelsPage.value - 1)),
                "aria-label": "Previous page"
            }, " « ", 8, _hoisted_87), (openBlock(!0),
            createElementBlock(Fragment, null, renderList(modelsVisiblePages.value, page => (openBlock(),
            createElementBlock("button", {
                key: page,
                class: normalizeClass(["px-3 py-2 border-t border-b border-[#2A2A2A] text-gray-300 font-medium hover:bg-orange-600 hover:text-white", page === modelsPage.value ? "bg-orange-600 text-white" : "bg-[#232323]"]),
                onClick: $event => goToModelsPage(page),
                "aria-current": page === modelsPage.value ? "page" : void 0
            }, toDisplayString(page), 11, _hoisted_88))), 128)), createBaseVNode("button", {
                class: "px-3 py-2 rounded-r-lg bg-[#232323] border border-[#2A2A2A] text-gray-300 hover:bg-orange-600 hover:text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed",
                disabled: modelsPage.value === modelsTotalPages.value,
                onClick: _cache[13] || (_cache[13] = $event => goToModelsPage(modelsPage.value + 1)),
                "aria-label": "Next page"
            }, " » ", 8, _hoisted_89)])])) : createCommentVNode("", !0)])) : createCommentVNode("", !0), activeTab.value === "music" ? (openBlock(),
            createElementBlock("div", _hoisted_90, [createBaseVNode("div", _hoisted_91, [createBaseVNode("h2", _hoisted_92, [createVNode(unref(Icon), {
                name: "lucide:music",
                size: "24"
            }), _cache[36] || (_cache[36] = createTextVNode(" Popular Music ", -1))])]), musicLoading.value ? (openBlock(),
            createElementBlock("div", _hoisted_93, [..._cache[37] || (_cache[37] = [createBaseVNode("div", {
                class: "spinner"
            }, null, -1), createBaseVNode("p", null, "Loading music...", -1)])])) : filteredMusic.value.length > 0 ? (openBlock(),
            createElementBlock("div", _hoisted_94, [(openBlock(!0),
            createElementBlock(Fragment, null, renderList(filteredMusic.value, music2 => (openBlock(),
            createElementBlock("div", {
                key: music2._id,
                class: "music-card",
                onClick: $event => searchByMusic(music2)
            }, [createBaseVNode("div", _hoisted_96, [createVNode(unref(Icon), {
                name: "lucide:music",
                size: "40"
            })]), createBaseVNode("div", _hoisted_97, [createBaseVNode("h3", _hoisted_98, toDisplayString(music2.song), 1), createBaseVNode("p", _hoisted_99, toDisplayString(music2.artist), 1), createBaseVNode("div", _hoisted_100, [createVNode(unref(Icon), {
                name: "lucide:video",
                size: "12"
            }), createBaseVNode("span", null, toDisplayString(formatNumber(music2.usageCount)) + " videos", 1)])])], 8, _hoisted_95))), 128))])) : (openBlock(),
            createElementBlock("div", _hoisted_101, [createVNode(unref(Icon), {
                name: "lucide:music-2",
                size: "64"
            }), _cache[38] || (_cache[38] = createBaseVNode("h3", null, "No music found", -1)), _cache[39] || (_cache[39] = createBaseVNode("p", null, "Try adjusting your search", -1))])), !searchQuery.value && musicTotalPages.value > 1 ? (openBlock(),
            createElementBlock("div", _hoisted_102, [createBaseVNode("nav", _hoisted_103, [createBaseVNode("button", {
                class: "px-3 py-2 rounded-l-lg bg-[#232323] border border-[#2A2A2A] text-gray-300 hover:bg-orange-600 hover:text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed",
                disabled: musicPage.value === 1,
                onClick: _cache[14] || (_cache[14] = $event => goToMusicPage(musicPage.value - 1)),
                "aria-label": "Previous page"
            }, " « ", 8, _hoisted_104), (openBlock(!0),
            createElementBlock(Fragment, null, renderList(musicVisiblePages.value, page => (openBlock(),
            createElementBlock("button", {
                key: page,
                class: normalizeClass(["px-3 py-2 border-t border-b border-[#2A2A2A] text-gray-300 font-medium hover:bg-orange-600 hover:text-white", page === musicPage.value ? "bg-orange-600 text-white" : "bg-[#232323]"]),
                onClick: $event => goToMusicPage(page),
                "aria-current": page === musicPage.value ? "page" : void 0
            }, toDisplayString(page), 11, _hoisted_105))), 128)), createBaseVNode("button", {
                class: "px-3 py-2 rounded-r-lg bg-[#232323] border border-[#2A2A2A] text-gray-300 hover:bg-orange-600 hover:text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed",
                disabled: musicPage.value === musicTotalPages.value,
                onClick: _cache[15] || (_cache[15] = $event => goToMusicPage(musicPage.value + 1)),
                "aria-label": "Next page"
            }, " » ", 8, _hoisted_106)])])) : createCommentVNode("", !0)])) : createCommentVNode("", !0)])])])
        }
    }
})
  , browse = _export_sfc(_sfc_main, [["__scopeId", "data-v-71be9284"]]);
export {browse as default};
