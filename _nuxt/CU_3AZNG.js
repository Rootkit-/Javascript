import {x as defineComponent, ap as useAuth, aP as useWatchedVideos, aM as useUserPreferences, aO as useVideoPreviewManager, aE as useRoute, aX as watch, $ as onMounted, ab as setInterval, Y as onBeforeUnmount, X as onBeforeRouteLeave, Z as onDeactivated, ae as stopAllVideoPreviews, a6 as ref, a2 as openBlock, r as createElementBlock, v as createVNode, aZ as withCtx, o as createBaseVNode, a8 as renderSlot, I as Icon, q as createCommentVNode, U as normalizeClass, af as toDisplayString, b0 as withModifiers, a_ as withDirectives, aV as vShow, aj as unref, C as ClientOnly, V as normalizeStyle, a$ as withKeys, F as Fragment, a7 as renderList, c as NuxtLink, p as createBlock, T as Teleport, u as createTextVNode, aU as vModelText, n as computed, R as nextTick, aF as useRouter, Q as navigateTo, ah as trackVideoElement, i as _export_sfc} from "./C9QtBF4C.js";
import {V as VideoRatingBadge} from "./C-BWbHgg.js";
import {u as useVideoUrl} from "./C8AcHSZZ.js";
import {t as toModelSlug} from "./D2n-f63N.js";
function useOptimizedImage() {
    function getVideoThumbnail(video, size="md") {
        if (!video)
            return "";
        const cacheBust = video.thumbnailVersion ? `?v=${video.thumbnailVersion}` : "";
        if (video.thumbnailSizes && video.thumbnailSizes[size])
            return video.thumbnailSizes[size].url + cacheBust;
        const sizePriority = size === "xs" ? ["xs", "sm", "md", "lg"] : size === "sm" ? ["sm", "md", "xs", "lg"] : size === "md" ? ["md", "lg", "sm", "xs"] : ["lg", "md", "sm", "xs"];
        if (video.thumbnailSizes) {
            for (const s of sizePriority)
                if (video.thumbnailSizes[s])
                    return video.thumbnailSizes[s].url + cacheBust
        }
        return (video.thumbnailUrl || "") + cacheBust
    }
    function getThumbnailUrl(imageUrl, _size="small") {
        return imageUrl || ""
    }
    function getAvatarUrl(imageUrl, _size="medium") {
        return imageUrl || ""
    }
    function getVideoThumbnailSrcSet(video) {
        if (!video || !video.thumbnailSizes)
            return "";
        const sizes = video.thumbnailSizes
          , cacheBust = video.thumbnailVersion ? `?v=${video.thumbnailVersion}` : ""
          , srcsetParts = [];
        return sizes.xs && srcsetParts.push(`${sizes.xs.url}${cacheBust} ${sizes.xs.width}w`),
        sizes.sm && srcsetParts.push(`${sizes.sm.url}${cacheBust} ${sizes.sm.width}w`),
        sizes.md && srcsetParts.push(`${sizes.md.url}${cacheBust} ${sizes.md.width}w`),
        sizes.lg && srcsetParts.push(`${sizes.lg.url}${cacheBust} ${sizes.lg.width}w`),
        srcsetParts.join(", ")
    }
    return {
        getThumbnailUrl,
        getAvatarUrl,
        getVideoThumbnail,
        getVideoThumbnailSrcSet
    }
}
const _hoisted_1 = {
    class: "aspect-video bg-[#0F0F0F] overflow-hidden relative"
}
  , _hoisted_2 = {
    key: 0,
    class: "absolute inset-0 bg-black/70 backdrop-blur-sm z-30 flex flex-col items-center justify-center p-2 sm:p-4"
}
  , _hoisted_3 = {
    class: "relative mb-3 sm:mb-4"
}
  , _hoisted_4 = {
    class: "relative w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-red-600/40 to-rose-600/40 border-2 border-red-500/60 flex items-center justify-center"
}
  , _hoisted_5 = {
    class: "px-3 py-1.5 sm:px-4 sm:py-2 bg-red-600/30 border border-red-500/50 rounded-full mb-2 sm:mb-3"
}
  , _hoisted_6 = {
    class: "flex items-center gap-1.5 sm:gap-2"
}
  , _hoisted_7 = {
    key: 1,
    class: "absolute inset-0 bg-black/70 backdrop-blur-sm z-30 flex flex-col items-center justify-center p-2 sm:p-4"
}
  , _hoisted_8 = {
    class: "relative mb-3 sm:mb-4"
}
  , _hoisted_9 = {
    class: "relative w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-orange-600/40 to-amber-600/40 border-2 border-orange-500/60 flex items-center justify-center"
}
  , _hoisted_10 = {
    class: "px-3 py-1.5 sm:px-4 sm:py-2 bg-orange-600/30 border border-orange-500/50 rounded-full mb-2 sm:mb-3"
}
  , _hoisted_11 = {
    class: "flex items-center gap-1.5 sm:gap-2"
}
  , _hoisted_12 = {
    key: 2,
    class: "absolute inset-0 bg-black/70 backdrop-blur-sm z-30 flex flex-col items-center justify-center p-2 sm:p-4"
}
  , _hoisted_13 = {
    class: "relative mb-2 sm:mb-3"
}
  , _hoisted_14 = {
    class: "relative w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-yellow-600/40 to-orange-600/40 border-2 border-yellow-500/60 flex items-center justify-center"
}
  , _hoisted_15 = {
    class: "flex items-center gap-1 sm:gap-1.5 md:gap-2"
}
  , _hoisted_16 = {
    class: "text-[9px] sm:text-xs md:text-sm text-gray-300 text-center max-w-[200px] sm:max-w-xs px-2"
}
  , _hoisted_17 = {
    key: 0
}
  , _hoisted_18 = {
    key: 1
}
  , _hoisted_19 = {
    key: 3,
    class: "absolute inset-0 bg-black/70 backdrop-blur-sm z-30 flex flex-col items-center justify-center p-2 sm:p-4"
}
  , _hoisted_20 = {
    class: "relative mb-2 sm:mb-3"
}
  , _hoisted_21 = {
    class: "relative w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-orange-600/40 to-red-600/40 border-2 border-orange-500/60 flex items-center justify-center"
}
  , _hoisted_22 = {
    class: "px-2 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2 bg-orange-600/30 border border-orange-500/50 rounded-full mb-2 sm:mb-3"
}
  , _hoisted_23 = {
    class: "flex items-center gap-1 sm:gap-1.5 md:gap-2"
}
  , _hoisted_24 = {
    class: "flex items-center justify-center gap-1 sm:gap-1.5 md:gap-2 mb-1.5 sm:mb-2"
}
  , _hoisted_25 = {
    key: 0,
    class: "flex flex-col items-center px-1 sm:px-1.5 md:px-2"
}
  , _hoisted_26 = {
    class: "text-sm sm:text-base md:text-lg lg:text-xl font-bold text-white"
}
  , _hoisted_27 = {
    key: 1,
    class: "flex flex-col items-center px-1 sm:px-1.5 md:px-2"
}
  , _hoisted_28 = {
    class: "text-sm sm:text-base md:text-lg lg:text-xl font-bold text-white"
}
  , _hoisted_29 = {
    class: "flex flex-col items-center px-1 sm:px-1.5 md:px-2"
}
  , _hoisted_30 = {
    class: "text-sm sm:text-base md:text-lg lg:text-xl font-bold text-white"
}
  , _hoisted_31 = {
    class: "flex flex-col items-center px-1 sm:px-1.5 md:px-2"
}
  , _hoisted_32 = {
    class: "text-sm sm:text-base md:text-lg lg:text-xl font-bold text-white"
}
  , _hoisted_33 = {
    class: "text-[9px] sm:text-[10px] md:text-xs text-gray-300 mb-2 sm:mb-3 text-center px-2"
}
  , _hoisted_34 = ["title"]
  , _hoisted_35 = {
    class: "flex items-center gap-1.5 text-xs font-bold"
}
  , _hoisted_36 = ["title"]
  , _hoisted_37 = {
    class: "flex items-center gap-1.5"
}
  , _hoisted_38 = ["title"]
  , _hoisted_39 = {
    class: "flex items-center gap-1.5"
}
  , _hoisted_40 = ["title"]
  , _hoisted_41 = ["title"]
  , _hoisted_42 = {
    key: 11,
    class: "absolute bottom-2 left-2 z-20 flex items-center backdrop-blur-sm rounded font-semibold text-white shadow-lg bg-red-600/90 border border-red-400/50 px-1.5 py-0.5 text-[10px] gap-1",
    title: "Contains flashing/strobing visuals"
}
  , _hoisted_43 = {
    key: 0
}
  , _hoisted_44 = ["title"]
  , _hoisted_45 = {
    key: 12,
    class: "absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-all duration-300 z-15"
}
  , _hoisted_46 = {
    key: 13,
    class: "absolute bottom-0 left-0 right-0 h-1 bg-gray-800/80 z-20"
}
  , _hoisted_47 = ["title"]
  , _hoisted_48 = {
    class: "w-full h-full relative"
}
  , _hoisted_49 = ["src", "muted"]
  , _hoisted_50 = ["src", "alt"]
  , _hoisted_51 = {
    key: 2,
    class: "w-full h-full flex items-center justify-center"
}
  , _hoisted_52 = {
    key: 3,
    class: "absolute bottom-0 left-0 right-0 h-0.5 overflow-hidden bg-transparent z-30"
}
  , _hoisted_53 = {
    class: "p-4 space-y-3"
}
  , _hoisted_54 = {
    class: "flex items-start justify-between gap-2"
}
  , _hoisted_55 = {
    class: "flex-shrink-0"
}
  , _hoisted_56 = {
    class: "flex items-center justify-between gap-2"
}
  , _hoisted_57 = ["aria-label", "onKeydown"]
  , _hoisted_58 = {
    class: "w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0 overflow-hidden relative"
}
  , _hoisted_59 = {
    class: "absolute inset-0 flex items-center justify-center"
}
  , _hoisted_60 = ["src", "alt"]
  , _hoisted_61 = ["title"]
  , _hoisted_62 = {
    class: "text-orange-200 font-semibold"
}
  , _hoisted_63 = {
    class: "flex items-center justify-between text-xs"
}
  , _hoisted_64 = {
    class: "flex items-center gap-3 text-gray-500"
}
  , _hoisted_65 = {
    class: "flex items-center gap-1"
}
  , _hoisted_66 = {
    key: 0,
    class: "flex items-center gap-1"
}
  , _hoisted_67 = {
    class: "text-orange-400"
}
  , _hoisted_68 = {
    key: 1,
    class: "flex items-center gap-1"
}
  , _hoisted_69 = ["title"]
  , _hoisted_70 = {
    class: "text-orange-300"
}
  , _hoisted_71 = ["title"]
  , _hoisted_72 = {
    class: "text-xs font-bold text-yellow-200"
}
  , _hoisted_73 = {
    key: 0,
    class: "flex items-center gap-1.5 flex-wrap"
}
  , _hoisted_74 = ["onClick", "title"]
  , _hoisted_75 = ["title"]
  , _hoisted_76 = {
    class: "flex items-center gap-1.5 flex-wrap"
}
  , _hoisted_77 = ["title"]
  , _hoisted_78 = {
    key: 0,
    class: "truncate"
}
  , _hoisted_79 = {
    key: 1,
    class: "flex-shrink-0"
}
  , _hoisted_80 = {
    key: 1,
    class: "inline-flex items-center gap-1 px-2 py-0.5 bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-400/40 text-pink-300 rounded-md text-xs font-semibold shadow-sm",
    title: "Contains gay content"
}
  , _hoisted_81 = {
    key: 2,
    class: "inline-flex items-center gap-1 px-2 py-0.5 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/40 text-cyan-300 rounded-md text-xs font-semibold shadow-sm",
    title: "Contains trans content"
}
  , _hoisted_82 = {
    key: 3,
    class: "inline-flex items-center gap-1 px-2 py-0.5 bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-400/40 text-orange-300 rounded-md text-xs font-semibold shadow-sm",
    title: "Contains explicit content (nudity)"
}
  , _hoisted_83 = {
    key: 4,
    class: "inline-flex items-center gap-1 px-2 py-0.5 bg-gradient-to-r from-red-600/20 to-rose-600/20 border border-red-500/40 text-red-300 rounded-md text-xs font-semibold shadow-sm",
    title: "Contains extreme content"
}
  , _hoisted_84 = {
    key: 5,
    class: "inline-flex items-center gap-1 px-2 py-0.5 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-400/40 text-green-300 rounded-md text-xs font-semibold shadow-sm",
    title: "Has voice over"
}
  , _hoisted_85 = {
    key: 6,
    class: "inline-flex items-center gap-1 px-2 py-0.5 bg-gradient-to-r from-purple-500/20 to-violet-500/20 border border-purple-400/40 text-purple-300 rounded-md text-xs font-semibold shadow-sm",
    title: "Remix/Edit"
}
  , _hoisted_86 = {
    key: 7,
    class: "inline-flex items-center gap-1 px-2 py-0.5 bg-gradient-to-r from-yellow-500/20 to-amber-500/20 border border-yellow-400/40 text-yellow-300 rounded-md text-xs font-semibold shadow-sm",
    title: "Promotional content"
}
  , _hoisted_87 = {
    class: "bg-[#0a0a0a] border border-orange-500/30 rounded-xl p-6 max-w-md w-full shadow-2xl"
}
  , _hoisted_88 = {
    class: "flex items-center justify-between mb-6"
}
  , _hoisted_89 = {
    class: "text-xl font-bold text-white flex items-center gap-2"
}
  , _hoisted_90 = {
    class: "space-y-4 mb-6"
}
  , _hoisted_91 = {
    class: "bg-orange-500/10 border border-orange-500/30 rounded-lg p-3"
}
  , _hoisted_92 = {
    class: "text-sm text-orange-300"
}
  , _hoisted_93 = {
    class: "flex gap-3"
}
  , _hoisted_94 = ["disabled"]
  , _hoisted_95 = ["href"]
  , longPressDelay = 500
  , _sfc_main = defineComponent({
    __name: "VideoCard",
    props: {
        video: {},
        from: {},
        hideLeftBadges: {
            type: Boolean
        },
        hideWatchedBadge: {
            type: Boolean
        },
        accent: {}
    },
    setup(__props) {
        const {getVideoUrl} = useVideoUrl()
          , {getAvatarUrl, getVideoThumbnail} = useOptimizedImage()
          , props = __props
          , from = computed( () => props.from || "browse")
          , isProfilePage = computed( () => {
            const f = from.value;
            return f === "profile" || f === "profile-pinned" || f === "user-profile" || f.startsWith("profile-")
        }
        )
          , hideLeftBadges = computed( () => !!props.hideLeftBadges)
          , hideWatchedBadge = computed( () => !!props.hideWatchedBadge)
          , accent = computed( () => props.accent || "orange")
          , accentRgb = computed( () => {
            switch (accent.value) {
            case "purple":
                return "168,85,247";
            case "orange":
                return "251,146,60";
            default:
                return "59,130,246"
            }
        }
        )
          , accentClasses = computed( () => accent.value === "purple" ? {
            hoverBorder: "hover:border-purple-500/40",
            hoverShadow: "hover:shadow-purple-500/10",
            playButton: "bg-purple-600/80 hover:bg-purple-600 border border-purple-400/30",
            titleHover: "group-hover:text-purple-400",
            uploaderHover: "hover:text-purple-400",
            tag: "bg-purple-500/10 text-purple-300 border-purple-500/20 hover:bg-purple-500/20"
        } : accent.value === "orange" ? {
            hoverBorder: "hover:border-orange-500/40",
            hoverShadow: "hover:shadow-orange-500/10",
            playButton: "bg-orange-600/80 hover:bg-orange-600 border border-orange-400/30",
            titleHover: "group-hover:text-orange-400",
            uploaderHover: "hover:text-orange-400",
            tag: "bg-orange-500/10 text-orange-300 border-orange-500/20 hover:bg-orange-500/20"
        } : {
            hoverBorder: "hover:border-blue-500/40",
            hoverShadow: "hover:shadow-blue-500/5",
            playButton: "bg-blue-600/80 hover:bg-blue-600 border border-blue-400/30",
            titleHover: "group-hover:text-blue-400",
            uploaderHover: "hover:text-blue-400",
            tag: "bg-blue-500/10 text-blue-400 border-blue-500/20 hover:bg-blue-500/20"
        })
          , {user} = useAuth()
          , {isVideoWatched, watchedVideoIds} = useWatchedVideos()
          , {extendedVideoCardData, extendedVideoCardDataOptions} = useUserPreferences()
          , watchHistoryLoaded = computed( () => watchedVideoIds.value.size > 0 || user.value?.watchHistory && user.value.watchHistory.length > 0)
          , extendedEnabled = computed( () => !!extendedVideoCardData.value)
          , {showSeizureWarnings, videoCardSize, previewMuted, previewAudioEnabled, previewVolume, skipSeizureWarningPreviews, autoPlayPreviews, setPreviewMuted, setPreviewAudioEnabled} = useUserPreferences()
          , {register: registerGlobalPreview, unregister: unregisterGlobalPreview, stopAll: stopAllGlobalPreviews, activePreviewId: globalActivePreviewId} = useVideoPreviewManager()
          , route = useRoute();
        let lastRouteChangeTs = Date.now();
        watch( () => route.fullPath, () => {
            lastRouteChangeTs = Date.now()
        }
        );
        const ratingSize = computed( () => {
            switch (videoCardSize.value) {
            case "dense":
                return 18;
            case "compact":
                return 22;
            default:
                return 26
            }
        }
        )
          , previewRefs = ref({})
          , previewingId = ref(null)
          , globalMuted = ref(!0)
          , previewLoading = ref({})
          , countdown = ref({
            days: 0,
            hours: 0,
            minutes: 0,
            seconds: 0
        });
        let countdownInterval = null;
        const showEditModal = ref(!1)
          , editingReleaseDate = ref("")
          , editingReleaseTime = ref("")
          , isSavingReleaseTime = ref(!1)
          , tagsExpanded = ref(!0)
          , showContextMenu = ref(!1)
          , contextMenuPosition = ref({
            x: 0,
            y: 0
        })
          , contextMenuRef = ref(null);
        let touchTimer = null
          , touchMoved = !1;
        const isVideoOwner = computed( () => {
            const userId = user.value?.id
              , videoUploaderId = props.video.uploaderId;
            return !user.value || !videoUploaderId ? !1 : userId === videoUploaderId
        }
        )
          , isVideoFailed = computed( () => props.video.hlsStatus === "failed")
          , isVideoProcessing = computed( () => isVideoFailed.value ? !1 : !(props.video.hlsEnabled == !0 && props.video.hlsStatus === "completed"))
          , isVideoPendingModeration = computed( () => isVideoProcessing.value || props.video.moderationStatus === "approved" || !props.video.moderationStatus ? !1 : props.video.moderationStatus === "pending" || props.video.moderationStatus === "rejected")
          , isVideoUnreleased = computed( () => isVideoProcessing.value || !(props.video.moderationStatus === "approved" || !props.video.moderationStatus) || !props.video.releaseDate || props.video.isReleased !== !1 ? !1 : new Date(props.video.releaseDate) > new Date)
          , isVideoLocked = computed( () => isVideoFailed.value || isVideoProcessing.value || isVideoPendingModeration.value || isVideoUnreleased.value);
        function updateCountdown() {
            if (!props.video.releaseDate)
                return;
            const now = new Date().getTime()
              , diff = new Date(props.video.releaseDate).getTime() - now;
            if (diff <= 0) {
                countdown.value = {
                    days: 0,
                    hours: 0,
                    minutes: 0,
                    seconds: 0
                },
                countdownInterval && (clearInterval(countdownInterval),
                countdownInterval = null);
                return
            }
            countdown.value = {
                days: Math.floor(diff / (1e3 * 60 * 60 * 24)),
                hours: Math.floor(diff % (1e3 * 60 * 60 * 24) / (1e3 * 60 * 60)),
                minutes: Math.floor(diff % (1e3 * 60 * 60) / (1e3 * 60)),
                seconds: Math.floor(diff % (1e3 * 60) / 1e3)
            }
        }
        function handleContextMenu(event) {
            isVideoLocked.value || (event.preventDefault(),
            showContextMenu.value = !0,
            positionContextMenu(event.clientX, event.clientY))
        }
        function handleTouchStart(event) {
            if (isVideoLocked.value)
                return;
            touchMoved = !1;
            const touch = event.touches[0];
            touchTimer = setTimeout( () => {
                !touchMoved && touch && (event.preventDefault(),
                showContextMenu.value = !0,
                positionContextMenu(touch.clientX, touch.clientY),
                navigator.vibrate && navigator.vibrate(50))
            }
            , longPressDelay)
        }
        function handleTouchMove() {
            touchMoved = !0,
            touchTimer && (clearTimeout(touchTimer),
            touchTimer = null)
        }
        function handleTouchEnd() {
            touchTimer && (clearTimeout(touchTimer),
            touchTimer = null)
        }
        function positionContextMenu(x, y) {
            nextTick( () => {
                if (!contextMenuRef.value)
                    return;
                const menuWidth = contextMenuRef.value.offsetWidth
                  , menuHeight = contextMenuRef.value.offsetHeight
                  , windowWidth2 = window.innerWidth
                  , windowHeight = window.innerHeight;
                let finalX = x
                  , finalY = y;
                x + menuWidth > windowWidth2 && (finalX = windowWidth2 - menuWidth - 10),
                y + menuHeight > windowHeight && (finalY = windowHeight - menuHeight - 10),
                contextMenuPosition.value = {
                    x: finalX,
                    y: finalY
                }
            }
            )
        }
        function closeContextMenu() {
            showContextMenu.value = !1
        }
        function handleClickCapture(event) {
            const target = event.target;
            (target.closest('[role="link"]') || target.closest(".group\\/uploader")) && (event.stopImmediatePropagation(),
            event.preventDefault(),
            navigateToUploader(event))
        }
        function handleCardClick(event) {
            if (event.button === 1 || event.ctrlKey || event.metaKey) {
                isVideoLocked.value && !(isVideoOwner.value && isProfilePage.value) && event.preventDefault();
                return
            }
            const target = event.target;
            if (target.closest('[role="link"]') || target.closest(".group\\/uploader")) {
                event.preventDefault(),
                event.stopPropagation();
                return
            }
            if (isVideoLocked.value && isVideoOwner.value && isProfilePage.value) {
                event.preventDefault(),
                event.stopPropagation(),
                useRouter().push(`/videos/${props.video._id}/edit`);
                return
            }
            if (isVideoLocked.value) {
                event.preventDefault();
                return
            }
            if (target.closest("button")) {
                event.preventDefault();
                return
            }
            stopAllPreviews()
        }
        function handleMiddleMouseDown(event) {
            if (isVideoLocked.value) {
                event.preventDefault();
                return
            }
        }
        function navigateToUploader(event) {
            event.stopImmediatePropagation(),
            event.preventDefault(),
            stopAllPreviews();
            const uploaderPath = `/profile/${props.video.uploaderUsername || props.video.uploaderId || props.video.uploader}`;
            if (event instanceof MouseEvent && (event.button === 1 || event.ctrlKey || event.metaKey)) {
                window.open(uploaderPath, "_blank");
                return
            }
            navigateTo(uploaderPath)
        }
        function formatReleaseDate(date) {
            return new Date(date).toLocaleString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
                hour: "numeric",
                minute: "2-digit",
                hour12: !0
            })
        }
        function openEditModal() {
            if (!props.video.releaseDate)
                return;
            const releaseDate = new Date(props.video.releaseDate)
              , year = releaseDate.getFullYear()
              , month = String(releaseDate.getMonth() + 1).padStart(2, "0")
              , day = String(releaseDate.getDate()).padStart(2, "0");
            editingReleaseDate.value = `${year}-${month}-${day}`;
            const hours = String(releaseDate.getHours()).padStart(2, "0")
              , minutes = String(releaseDate.getMinutes()).padStart(2, "0");
            editingReleaseTime.value = `${hours}:${minutes}`,
            showEditModal.value = !0
        }
        function closeEditModal() {
            showEditModal.value = !1,
            editingReleaseDate.value = "",
            editingReleaseTime.value = ""
        }
        async function saveReleaseTime() {
            if (!editingReleaseDate.value || !editingReleaseTime.value) {
                alert("Please select both date and time");
                return
            }
            try {
                isSavingReleaseTime.value = !0;
                const newReleaseDateTime = new Date(`${editingReleaseDate.value}T${editingReleaseTime.value}`);
                if (newReleaseDateTime <= new Date) {
                    alert("Release time must be in the future");
                    return
                }
                await $fetch(`/api/videos/${props.video._id}/release-time`, {
                    method: "PUT",
                    body: {
                        releaseDate: newReleaseDateTime.toISOString()
                    }
                }) && (props.video.releaseDate = newReleaseDateTime.toISOString(),
                updateCountdown(),
                countdownInterval && clearInterval(countdownInterval),
                countdownInterval = setInterval(updateCountdown, 1e3),
                closeEditModal())
            } catch (error) {
                console.error("Failed to update release time:", error),
                alert(error.data?.message || "Failed to update release time")
            } finally {
                isSavingReleaseTime.value = !1
            }
        }
        onMounted( () => {
            globalMuted.value = !previewAudioEnabled.value,
            isVideoUnreleased.value && (updateCountdown(),
            countdownInterval = setInterval(updateCountdown, 1e3)),
            window.addEventListener("keydown", handleEscapeKey),
            window.addEventListener("click", handleClickOutside)
        }
        ),
        onBeforeUnmount( () => {
            countdownInterval && clearInterval(countdownInterval),
            touchTimer && clearTimeout(touchTimer),
            window.removeEventListener("keydown", handleEscapeKey),
            window.removeEventListener("click", handleClickOutside)
        }
        );
        function handleClickOutside(event) {
            if (showContextMenu.value && contextMenuRef.value) {
                const target = event.target;
                contextMenuRef.value.contains(target) || closeContextMenu()
            }
        }
        function handleEscapeKey(event) {
            event.key === "Escape" && (showContextMenu.value ? closeContextMenu() : showEditModal.value && closeEditModal())
        }
        {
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
            );
            const route2 = useRoute();
            watch( () => route2.fullPath, () => {
                stopAllPreviews()
            }
            ),
            watch(globalActivePreviewId, newId => {
                previewingId.value && newId !== previewingId.value && (delete previewRefs.value[previewingId.value],
                delete previewLoading.value[previewingId.value],
                previewingId.value = null)
            }
            )
        }
        onBeforeRouteLeave( () => {
            stopAllPreviews()
        }
        );
        function setPreviewLoading(id, val) {
            previewLoading.value[id] = val
        }
        function isPreviewLoading(id) {
            return !!previewLoading.value[id]
        }
        function setPreviewRef(id, el) {
            if (!el) {
                unregisterGlobalPreview(id),
                delete previewRefs.value[id],
                delete previewLoading.value[id];
                return
            }
            registerGlobalPreview(id, el),
            trackVideoElement(el),
            previewRefs.value[id] = el,
            el.muted = !previewAudioEnabled.value,
            el.volume = previewVolume.value / 100,
            el.readyState >= 3 ? setPreviewLoading(id, !1) : setPreviewLoading(id, !0);
            const p = el.play?.();
            p && typeof p.then == "function" && p.then( () => setPreviewLoading(id, !1)).catch( () => {}
            )
        }
        function stopPreview(id) {
            if (!id)
                return;
            unregisterGlobalPreview(id);
            const el = previewRefs.value[id];
            if (el) {
                el.muted = !0,
                el.volume = 0,
                el.pause();
                try {
                    el.currentTime = 0
                } catch (error) {
                    console.warn("Unable to reset preview currentTime", error)
                }
            }
            delete previewLoading.value[id],
            delete previewRefs.value[id],
            previewingId.value === id && (previewingId.value = null)
        }
        function stopAllPreviews(exceptId) {
            stopAllGlobalPreviews(exceptId),
            Object.keys(previewRefs.value).forEach(previewId => {
                exceptId && previewId === exceptId || stopPreview(previewId)
            }
            ),
            exceptId || (previewingId.value = null)
        }
        function playPreview(id) {
            autoPlayPreviews.value && (props.video?.seizureWarning && skipSeizureWarningPreviews.value || previewingId.value !== id && (stopAllPreviews(id),
            previewingId.value = id,
            setPreviewLoading(id, !0)))
        }
        function pausePreview(id) {
            stopPreview(id)
        }
        function onAvatarError(event) {
            const img = event.target;
            img && (img.style.display = "none")
        }
        function toggleMute(_id) {
            globalMuted.value = !globalMuted.value,
            setPreviewAudioEnabled(!globalMuted.value),
            Object.values(previewRefs.value).forEach(el => {
                el && (el.muted = globalMuted.value,
                globalMuted.value || (el.volume = previewVolume.value / 100))
            }
            )
        }
        onBeforeUnmount( () => {
            stopAllPreviews(),
            previewLoading.value = {},
            previewRefs.value = {}
        }
        ),
        onDeactivated( () => {
            try {
                stopAllVideoPreviews(!0)
            } catch {}
            stopAllPreviews()
        }
        ),
        onMounted( () => {
            Date.now() - lastRouteChangeTs < 800 && stopAllVideoPreviews(!0)
        }
        );
        const favoritedVideos = ref(new Set(user.value?.favorites || []));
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
                    },
                    credentials: "include"
                });
                response.success && response.video
            } catch (error) {
                console.error("Failed to toggle favorite:", error),
                alert(`Failed to ${action} video: ${error.data?.statusMessage || error.message || "Unknown error"}`),
                isFavorited ? favoritedVideos.value.add(videoId) : favoritedVideos.value.delete(videoId)
            }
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
        function getResolutionTag(_w, h) {
            return h >= 4320 ? "8K" : h >= 2160 ? "4K" : h >= 1440 ? "QHD" : h >= 1080 ? "FHD" : h >= 720 ? "HD" : "SD"
        }
        function getResolutionClass(w, h) {
            switch (getResolutionTag(w, h)) {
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
              , common = [{
                r: 16 / 9,
                l: "16:9"
            }, {
                r: 4 / 3,
                l: "4:3"
            }, {
                r: 1,
                l: "1:1"
            }, {
                r: 9 / 16,
                l: "9:16"
            }, {
                r: 21 / 9,
                l: "21:9"
            }, {
                r: 3 / 2,
                l: "3:2"
            }, {
                r: 5 / 4,
                l: "5:4"
            }, {
                r: 2,
                l: "2:1"
            }];
            for (const c of common)
                if (Math.abs(ratio - c.r) / c.r < .05)
                    return c.l;
            const gcd = (a, b) => b === 0 ? a : gcd(b, a % b)
              , d = gcd(width, height)
              , w = width / d
              , h2 = height / d;
            return w > 50 || h2 > 50 ? (width / height).toFixed(2) + ":1" : `${w}:${h2}`
        }
        function formatDate(dateString) {
            const date = new Date(dateString)
              , diff = Math.abs(new Date().getTime() - date.getTime())
              , mins = Math.floor(diff / (1e3 * 60))
              , hrs = Math.floor(diff / (1e3 * 60 * 60))
              , days = Math.floor(diff / (1e3 * 60 * 60 * 24))
              , weeks = Math.floor(days / 7)
              , months = Math.floor(days / 30)
              , years = Math.floor(days / 365);
            return mins < 1 ? "Just now" : mins < 60 ? `${mins}m ago` : hrs < 24 ? `${hrs}h ago` : days < 7 ? `${days}d ago` : weeks < 5 ? `${weeks}w ago` : months < 12 ? `${months}mo ago` : `${years}y ago`
        }
        function formatPremiereDate(dateString) {
            const date = new Date(dateString)
              , now = new Date
              , dateOptions = {
                month: "short",
                day: "numeric",
                year: date.getFullYear() !== now.getFullYear() ? "numeric" : void 0
            }
              , timeOptions = {
                hour: "numeric",
                minute: "2-digit",
                hour12: !0
            }
              , formattedDate = date.toLocaleDateString("en-US", dateOptions)
              , formattedTime = date.toLocaleTimeString("en-US", timeOptions);
            return `${formattedDate} at ${formattedTime}`
        }
        function formatViews(views) {
            return views >= 1e6 ? (views / 1e6).toFixed(1).replace(/\.0$/, "") + "M" : views >= 1e3 ? (views / 1e3).toFixed(1).replace(/\.0$/, "") + "K" : views.toString()
        }
        function getWatchedInfo(videoId) {
            const watched = isVideoWatched(videoId);
            if (watched && user.value?.watchHistory) {
                const watchEntry = user.value.watchHistory.find(e => e.videoId === videoId);
                if (watchEntry)
                    return {
                        watched: !0,
                        watchedAt: watchEntry.watchedAt
                    }
            }
            return {
                watched,
                watchedAt: void 0
            }
        }
        function formatWatchedTime(watchedAt) {
            const date = new Date(watchedAt)
              , diff = Math.abs(new Date().getTime() - date.getTime())
              , mins = Math.floor(diff / (1e3 * 60))
              , hrs = Math.floor(diff / (1e3 * 60 * 60))
              , days = Math.floor(diff / (1e3 * 60 * 60 * 24))
              , weeks = Math.floor(days / 7)
              , months = Math.floor(days / 30);
            return mins < 60 ? `Seen ${mins}m ago` : hrs < 24 ? `Seen ${hrs}h ago` : days < 7 ? `Seen ${days}d ago` : weeks < 5 ? `Seen ${weeks}w ago` : months < 12 ? `Seen ${months}mo ago` : "Seen long ago"
        }
        function getTimeRemaining(duration, progress) {
            if (!duration || progress <= 0 || progress >= 95)
                return "";
            const parts = duration.split(":").map(p => parseInt(p, 10));
            let total = 0;
            if (parts.length === 2 && parts[0] !== void 0 && parts[1] !== void 0 ? total = parts[0] * 60 + parts[1] : parts.length === 3 && parts[0] !== void 0 && parts[1] !== void 0 && parts[2] !== void 0 && (total = parts[0] * 3600 + parts[1] * 60 + parts[2]),
            total === 0)
                return "";
            const rem = Math.round(total * (100 - progress) / 100);
            if (rem < 60)
                return `${rem}s left`;
            if (rem < 3600)
                return `${Math.ceil(rem / 60)}m left`;
            const h = Math.floor(rem / 3600)
              , m = Math.ceil(rem % 3600 / 60);
            return `${h}h ${m}m left`
        }
        function cardClass(base) {
            return videoCardSize.value === "compact" ? base.replace("p-4", "p-3") : videoCardSize.value === "dense" ? base.replace("p-4", "p-2") : base
        }
        function getDisplayTags(tags) {
            return tags.filter(tag => {
                const tagUpper = tag.toUpperCase();
                return tagUpper !== "PMV" && tagUpper !== "COMPILATION"
            }
            ).slice(0, 5)
        }
        function searchByTag(tag) {
            navigateTo({
                path: "/search",
                query: {
                    tags: tag
                }
            })
        }
        function searchByMusic(music) {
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
            navigateTo(`/model/${toModelSlug(model)}`)
        }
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
        function onPreviewLoadedMeta(_id) {}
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
        function onPreviewError(id, _e) {
            setPreviewLoading(id, !1),
            previewingId.value === id && (previewingId.value = null)
        }
        const windowWidth = ref(0)
          , showSeizureText = computed( () => windowWidth.value >= 1800);
        function updateWindowWidth() {
            windowWidth.value = window.innerWidth
        }
        onMounted( () => {
            updateWindowWidth(),
            window.addEventListener("resize", updateWindowWidth)
        }
        ),
        onBeforeUnmount( () => window.removeEventListener("resize", updateWindowWidth));
        function getUploaderNameColor() {
            const ranks = props.video.uploaderRanks;
            return !ranks || ranks.length === 0 ? "text-gray-400" : ranks.includes("Admin") ? "text-red-400" : ranks.includes("Moderator") ? "text-purple-400" : ranks.includes("Supporter") ? "bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent font-semibold" : "text-gray-400"
        }
        return (_ctx, _cache) => {
            const _component_Icon = Icon
              , _component_ClientOnly = ClientOnly
              , _component_NuxtLink = NuxtLink;
            return openBlock(),
            createElementBlock(Fragment, null, [createVNode(_component_NuxtLink, {
                to: isVideoLocked.value ? void 0 : unref(getVideoUrl)(__props.video, {
                    from: from.value
                }),
                "data-video-id": __props.video._id,
                onClickCapture: handleClickCapture,
                onClick: handleCardClick,
                onMousedown: withModifiers(handleMiddleMouseDown, ["middle"]),
                onContextmenu: withModifiers(handleContextMenu, ["prevent"]),
                onTouchstartPassive: handleTouchStart,
                onTouchend: handleTouchEnd,
                onTouchmovePassive: handleTouchMove,
                class: normalizeClass(cardClass(`bg-gradient-to-br from-[#1A1A1A] to-[#151515] rounded-xl overflow-hidden border border-[#2A2A2A] ${isVideoLocked.value ? "border-yellow-500/40" : accentClasses.value.hoverBorder} transition-all duration-300 hover:shadow-xl ${isVideoLocked.value && isVideoOwner.value && isProfilePage.value ? "cursor-pointer group hover:-translate-y-1" : isVideoLocked.value ? "cursor-not-allowed" : accentClasses.value.hoverShadow + " cursor-pointer group hover:-translate-y-1"}`)),
                style: normalizeStyle(accent.value === "orange" ? {} : {
                    "--accent-rgb": accentRgb.value
                }),
                onMouseenter: _cache[20] || (_cache[20] = $event => !isVideoLocked.value && playPreview(__props.video._id)),
                onMouseleave: _cache[21] || (_cache[21] = $event => !isVideoLocked.value && pausePreview(__props.video._id)),
                onFocus: _cache[22] || (_cache[22] = $event => !isVideoLocked.value && playPreview(__props.video._id)),
                onBlur: _cache[23] || (_cache[23] = $event => !isVideoLocked.value && pausePreview(__props.video._id))
            }, {
                default: withCtx( () => [createBaseVNode("div", _hoisted_1, [renderSlot(_ctx.$slots, "thumbnail-overlays", {
                    video: __props.video,
                    previewing: previewingId.value === __props.video._id
                }, void 0, !0), !isVideoUnreleased.value && isVideoFailed.value ? (openBlock(),
                createElementBlock("div", _hoisted_2, [createBaseVNode("div", _hoisted_3, [_cache[27] || (_cache[27] = createBaseVNode("div", {
                    class: "absolute inset-0 bg-red-500/20 rounded-full blur-xl"
                }, null, -1)), createBaseVNode("div", _hoisted_4, [createVNode(_component_Icon, {
                    name: "lucide:alert-triangle",
                    size: "24",
                    class: "text-red-400 sm:w-7 sm:h-7 md:w-9 md:h-9"
                })])]), createBaseVNode("div", _hoisted_5, [createBaseVNode("div", _hoisted_6, [createVNode(_component_Icon, {
                    name: "lucide:x-circle",
                    size: "14",
                    class: "text-red-400 sm:w-4 sm:h-4"
                }), _cache[28] || (_cache[28] = createBaseVNode("span", {
                    class: "font-bold text-[9px] sm:text-[10px] md:text-xs text-red-400"
                }, " ENCODING FAILED ", -1))])]), _cache[29] || (_cache[29] = createBaseVNode("div", {
                    class: "text-[9px] sm:text-xs md:text-sm text-gray-300 text-center max-w-[200px] sm:max-w-xs"
                }, [createBaseVNode("p", null, " This video failed to process. Please try deleting and re-uploading it. ")], -1))])) : createCommentVNode("", !0), !isVideoUnreleased.value && !isVideoPendingModeration.value && !isVideoFailed.value && isVideoProcessing.value ? (openBlock(),
                createElementBlock("div", _hoisted_7, [createBaseVNode("div", _hoisted_8, [_cache[30] || (_cache[30] = createBaseVNode("div", {
                    class: "absolute inset-0 bg-orange-500/20 rounded-full blur-xl animate-pulse"
                }, null, -1)), createBaseVNode("div", _hoisted_9, [createVNode(_component_Icon, {
                    name: "lucide:loader-2",
                    size: "24",
                    class: "text-orange-400 animate-spin sm:w-7 sm:h-7 md:w-9 md:h-9"
                })])]), createBaseVNode("div", _hoisted_10, [createBaseVNode("div", _hoisted_11, [createVNode(_component_Icon, {
                    name: "lucide:clapperboard",
                    size: "14",
                    class: "text-orange-400 sm:w-4 sm:h-4"
                }), _cache[31] || (_cache[31] = createBaseVNode("span", {
                    class: "font-bold text-[9px] sm:text-[10px] md:text-xs text-orange-400"
                }, " PROCESSING VIDEO ", -1))])]), _cache[32] || (_cache[32] = createBaseVNode("div", {
                    class: "text-[9px] sm:text-xs md:text-sm text-gray-300 text-center max-w-[200px] sm:max-w-xs"
                }, [createBaseVNode("p", null, " This video is being transcoded and will be available to watch shortly. ")], -1))])) : createCommentVNode("", !0), !isVideoUnreleased.value && !isVideoFailed.value && isVideoPendingModeration.value ? (openBlock(),
                createElementBlock("div", _hoisted_12, [createBaseVNode("div", _hoisted_13, [_cache[33] || (_cache[33] = createBaseVNode("div", {
                    class: "absolute inset-0 bg-yellow-500/20 rounded-full blur-xl animate-pulse"
                }, null, -1)), createBaseVNode("div", _hoisted_14, [createVNode(_component_Icon, {
                    name: __props.video.moderationStatus === "rejected" ? "lucide:x-circle" : "lucide:shield-alert",
                    size: 24,
                    class: "sm:w-7 sm:h-7 md:w-9 md:h-9 text-yellow-400"
                }, null, 8, ["name"])])]), createBaseVNode("div", {
                    class: normalizeClass(["px-2 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2 border rounded-full mb-1.5 sm:mb-2", __props.video.moderationStatus === "rejected" ? "bg-red-600/30 border-red-500/50" : "bg-yellow-600/30 border-yellow-500/50"])
                }, [createBaseVNode("div", _hoisted_15, [createVNode(_component_Icon, {
                    name: __props.video.moderationStatus === "rejected" ? "lucide:x-circle" : "lucide:clock",
                    size: "12",
                    class: normalizeClass([__props.video.moderationStatus === "rejected" ? "text-red-400" : "text-yellow-400", "sm:w-3.5 sm:h-3.5 md:w-4 md:h-4"])
                }, null, 8, ["name", "class"]), createBaseVNode("span", {
                    class: normalizeClass(["font-bold text-[9px] sm:text-[10px] md:text-xs", __props.video.moderationStatus === "rejected" ? "text-red-400" : "text-yellow-400"])
                }, toDisplayString(__props.video.moderationStatus === "rejected" ? "REJECTED" : "PENDING APPROVAL"), 3)])], 2), createBaseVNode("div", _hoisted_16, [__props.video.moderationStatus === "rejected" ? (openBlock(),
                createElementBlock("p", _hoisted_17, " This video has been rejected. ")) : (openBlock(),
                createElementBlock("p", _hoisted_18, " Awaiting moderator review. "))])])) : createCommentVNode("", !0), isVideoUnreleased.value ? (openBlock(),
                createElementBlock("div", _hoisted_19, [createBaseVNode("div", _hoisted_20, [_cache[34] || (_cache[34] = createBaseVNode("div", {
                    class: "absolute inset-0 bg-orange-500/20 rounded-full blur-xl animate-pulse"
                }, null, -1)), createBaseVNode("div", _hoisted_21, [createVNode(_component_Icon, {
                    name: "lucide:lock",
                    size: 24,
                    class: "sm:w-7 sm:h-7 md:w-9 md:h-9 text-orange-400"
                })])]), createBaseVNode("div", _hoisted_22, [createBaseVNode("div", _hoisted_23, [createVNode(_component_Icon, {
                    name: "lucide:calendar-clock",
                    size: 12,
                    class: "sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 text-orange-400"
                }), _cache[35] || (_cache[35] = createBaseVNode("span", {
                    class: "text-orange-400 font-bold text-[9px] sm:text-[10px] md:text-xs whitespace-nowrap"
                }, "PREMIERE SCHEDULED", -1))])]), createBaseVNode("div", _hoisted_24, [countdown.value.days > 0 ? (openBlock(),
                createElementBlock("div", _hoisted_25, [createBaseVNode("div", _hoisted_26, toDisplayString(countdown.value.days), 1), _cache[36] || (_cache[36] = createBaseVNode("div", {
                    class: "text-[7px] sm:text-[8px] md:text-[9px] text-gray-400 font-semibold"
                }, "DAYS", -1))])) : createCommentVNode("", !0), countdown.value.days > 0 || countdown.value.hours > 0 ? (openBlock(),
                createElementBlock("div", _hoisted_27, [createBaseVNode("div", _hoisted_28, toDisplayString(countdown.value.hours), 1), _cache[37] || (_cache[37] = createBaseVNode("div", {
                    class: "text-[7px] sm:text-[8px] md:text-[9px] text-gray-400 font-semibold"
                }, "HRS", -1))])) : createCommentVNode("", !0), createBaseVNode("div", _hoisted_29, [createBaseVNode("div", _hoisted_30, toDisplayString(countdown.value.minutes), 1), _cache[38] || (_cache[38] = createBaseVNode("div", {
                    class: "text-[7px] sm:text-[8px] md:text-[9px] text-gray-400 font-semibold"
                }, "MIN", -1))]), createBaseVNode("div", _hoisted_31, [createBaseVNode("div", _hoisted_32, toDisplayString(countdown.value.seconds), 1), _cache[39] || (_cache[39] = createBaseVNode("div", {
                    class: "text-[7px] sm:text-[8px] md:text-[9px] text-gray-400 font-semibold"
                }, "SEC", -1))])]), createBaseVNode("div", _hoisted_33, toDisplayString(formatReleaseDate(__props.video.releaseDate)), 1), isVideoOwner.value ? (openBlock(),
                createElementBlock("button", {
                    key: 0,
                    onClick: withModifiers(openEditModal, ["prevent", "stop"]),
                    class: "px-2 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2 bg-orange-600/80 hover:bg-orange-600 border border-orange-500/50 rounded-lg flex items-center gap-1 sm:gap-1.5 md:gap-2 transition-all duration-200"
                }, [createVNode(_component_Icon, {
                    name: "lucide:edit",
                    size: 12,
                    class: "sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 text-white"
                }), _cache[40] || (_cache[40] = createBaseVNode("span", {
                    class: "text-white font-semibold text-[10px] sm:text-xs md:text-sm whitespace-nowrap"
                }, "Edit Release Time", -1))])) : createCommentVNode("", !0)])) : createCommentVNode("", !0), !isVideoLocked.value && !hideLeftBadges.value && (isNewVideo(__props.video.uploadDate) || isTrendingVideo(__props.video.views, __props.video.uploadDate)) ? withDirectives((openBlock(),
                createElementBlock("div", {
                    key: 4,
                    class: normalizeClass(["absolute top-3 left-3 z-20 px-2.5 py-1 rounded-lg shadow-lg backdrop-blur-sm border", isNewVideo(__props.video.uploadDate) ? "bg-orange-600/90 text-white border-orange-500/50" : "bg-orange-500/90 text-white border-orange-400/50"]),
                    title: isNewVideo(__props.video.uploadDate) ? "Recently uploaded" : "Trending video"
                }, [createBaseVNode("div", _hoisted_35, [createVNode(_component_Icon, {
                    name: isNewVideo(__props.video.uploadDate) ? "lucide:sparkles" : "lucide:trending-up",
                    size: "12"
                }, null, 8, ["name"]), createBaseVNode("span", null, toDisplayString(isNewVideo(__props.video.uploadDate) ? "NEW" : "HOT"), 1)])], 10, _hoisted_34)), [[vShow, previewingId.value !== __props.video._id]]) : createCommentVNode("", !0), !isVideoLocked.value && __props.video.width && __props.video.height ? withDirectives((openBlock(),
                createElementBlock("div", {
                    key: 5,
                    class: normalizeClass([getResolutionClass(__props.video.width, __props.video.height), "absolute top-3 right-3 z-20 text-xs font-bold px-2.5 py-1 rounded-lg shadow-lg backdrop-blur-sm"])
                }, toDisplayString(getResolutionTag(__props.video.width, __props.video.height)), 3)), [[vShow, previewingId.value !== __props.video._id]]) : createCommentVNode("", !0), !isVideoUnreleased.value && __props.video.moderationStatus && __props.video.moderationStatus !== "approved" ? withDirectives((openBlock(),
                createElementBlock("div", {
                    key: 6,
                    class: normalizeClass(["absolute right-3 z-20 px-2.5 py-1 rounded-lg shadow-lg backdrop-blur-sm border text-xs font-bold", __props.video.moderationStatus === "pending" ? "bg-yellow-500/90 text-yellow-900 border-yellow-400/50" : "bg-red-500/90 text-white border-red-400/50", __props.video.width && __props.video.height ? "top-12" : "top-3"]),
                    title: __props.video.moderationStatus === "pending" ? "Awaiting moderator approval" : "Rejected by moderator"
                }, [createBaseVNode("div", _hoisted_37, [createVNode(_component_Icon, {
                    name: __props.video.moderationStatus === "pending" ? "lucide:clock" : "lucide:x-circle",
                    size: "12"
                }, null, 8, ["name"]), createBaseVNode("span", null, toDisplayString(__props.video.moderationStatus === "pending" ? "PENDING" : "REJECTED"), 1)])], 10, _hoisted_36)), [[vShow, previewingId.value !== __props.video._id]]) : createCommentVNode("", !0), !isVideoUnreleased.value && !hideLeftBadges.value && !hideWatchedBadge.value && getWatchedInfo(__props.video._id).watched && watchHistoryLoaded.value ? withDirectives((openBlock(),
                createElementBlock("div", {
                    key: 7,
                    class: normalizeClass(["absolute left-3 z-20 px-2.5 py-1 rounded-lg bg-gradient-to-r from-orange-600/95 to-amber-600/95 text-white shadow-lg backdrop-blur-sm border border-orange-400/50 text-xs font-bold", isNewVideo(__props.video.uploadDate) || isTrendingVideo(__props.video.views, __props.video.uploadDate) ? "top-12" : "top-3"]),
                    title: `Last seen: ${formatWatchedTime(getWatchedInfo(__props.video._id).watchedAt)}`
                }, [createBaseVNode("div", _hoisted_39, [createVNode(_component_Icon, {
                    name: "lucide:eye",
                    size: "12"
                }), createBaseVNode("span", null, toDisplayString(formatWatchedTime(getWatchedInfo(__props.video._id).watchedAt)), 1)])], 10, _hoisted_38)), [[vShow, previewingId.value !== __props.video._id]]) : createCommentVNode("", !0), !isVideoUnreleased.value && __props.video.width && __props.video.height ? withDirectives((openBlock(),
                createElementBlock("div", {
                    key: 8,
                    class: normalizeClass(["absolute right-3 z-20 text-xs font-bold px-2.5 py-1 rounded-lg bg-gradient-to-r from-slate-700/95 to-slate-800/95 text-slate-100 shadow-lg backdrop-blur-sm border border-slate-500/50", __props.video.moderationStatus && __props.video.moderationStatus !== "approved" ? "top-[5.25rem]" : "top-12"]),
                    title: `Aspect ratio: ${getAspectRatio(__props.video.width, __props.video.height)}`
                }, toDisplayString(getAspectRatio(__props.video.width, __props.video.height)), 11, _hoisted_40)), [[vShow, previewingId.value !== __props.video._id]]) : createCommentVNode("", !0), !isVideoUnreleased.value && __props.video.duration ? withDirectives((openBlock(),
                createElementBlock("div", {
                    key: 9,
                    class: "absolute bottom-3 right-3 z-20 text-sm font-bold px-2.5 py-1 rounded-lg bg-black/90 text-white shadow-lg backdrop-blur-sm"
                }, toDisplayString(__props.video.duration), 513)), [[vShow, previewingId.value !== __props.video._id]]) : createCommentVNode("", !0), !isVideoUnreleased.value && unref(user) ? withDirectives((openBlock(),
                createElementBlock("button", {
                    key: 10,
                    onClick: _cache[0] || (_cache[0] = withModifiers($event => toggleFavorite(__props.video._id, $event), ["prevent", "stop"])),
                    class: normalizeClass(["absolute bottom-3 left-3 z-30 p-3 bg-black/80 hover:bg-black/95 backdrop-blur-sm rounded-full transition-all shadow-lg border border-white/10 hover:border-white/20", favoritedVideos.value.has(__props.video._id) ? "text-yellow-400" : "text-white hover:text-yellow-400"]),
                    title: favoritedVideos.value.has(__props.video._id) ? "Remove from favorites" : "Add to favorites"
                }, [createVNode(_component_Icon, {
                    name: (favoritedVideos.value.has(__props.video._id),
                    "lucide:star"),
                    size: "18",
                    class: normalizeClass(favoritedVideos.value.has(__props.video._id) ? "fill-current" : "")
                }, null, 8, ["name", "class"])], 10, _hoisted_41)), [[vShow, previewingId.value === __props.video._id || from.value === "favorites" || from.value === "user-favorites" || from.value === "profile-favorites"]]) : createCommentVNode("", !0), !isVideoUnreleased.value && unref(showSeizureWarnings) && __props.video.seizureWarning ? withDirectives((openBlock(),
                createElementBlock("div", _hoisted_42, [createVNode(_component_Icon, {
                    name: "lucide:alert-triangle",
                    size: "10"
                }), showSeizureText.value ? (openBlock(),
                createElementBlock("span", _hoisted_43, "WARN")) : createCommentVNode("", !0)], 512)), [[vShow, previewingId.value !== __props.video._id]]) : createCommentVNode("", !0), createVNode(_component_ClientOnly, null, {
                    default: withCtx( () => [!isVideoUnreleased.value && __props.video.previewUrl ? withDirectives((openBlock(),
                    createElementBlock("button", {
                        key: 0,
                        onClick: _cache[1] || (_cache[1] = withModifiers($event => toggleMute(__props.video._id), ["prevent", "stop"])),
                        class: "absolute bottom-3 right-3 z-30 p-3 bg-black/80 hover:bg-black/95 backdrop-blur-sm rounded-full text-white transition-all shadow-lg border border-white/10 hover:border-white/20",
                        title: globalMuted.value ? "Unmute preview" : "Mute preview"
                    }, [createVNode(_component_Icon, {
                        name: globalMuted.value ? "lucide:volume-x" : "lucide:volume-2",
                        size: "18"
                    }, null, 8, ["name"])], 8, _hoisted_44)), [[vShow, previewingId.value === __props.video._id]]) : createCommentVNode("", !0)]),
                    _: 1
                }), isVideoUnreleased.value ? createCommentVNode("", !0) : withDirectives((openBlock(),
                createElementBlock("div", _hoisted_45, [createBaseVNode("div", {
                    class: normalizeClass(["w-20 h-20 rounded-full backdrop-blur-sm flex items-center justify-center transform group-hover:scale-110 transition-all duration-300 shadow-xl", accentClasses.value.playButton])
                }, [createVNode(_component_Icon, {
                    name: "lucide:play",
                    size: "28",
                    class: "text-white ml-1"
                })], 2)], 512)), [[vShow, previewingId.value !== __props.video._id]]), (__props.video.watchProgress || 0) > 0 && (__props.video.watchProgress || 0) < 95 ? (openBlock(),
                createElementBlock("div", _hoisted_46, [createBaseVNode("div", {
                    class: "h-full bg-orange-500 transition-all duration-300",
                    style: normalizeStyle({
                        width: `${__props.video.watchProgress || 0}%`
                    }),
                    title: `${Math.round(__props.video.watchProgress || 0)}% watched`
                }, null, 12, _hoisted_47)])) : createCommentVNode("", !0), createBaseVNode("div", _hoisted_48, [previewingId.value === __props.video._id && __props.video.previewUrl ? (openBlock(),
                createElementBlock("video", {
                    key: 0,
                    ref: el => setPreviewRef(__props.video._id, el),
                    src: __props.video.previewUrl,
                    class: "w-full h-full object-contain absolute inset-0 z-10 bg-[#0F0F0F]",
                    autoplay: "",
                    loop: "",
                    muted: globalMuted.value,
                    playsinline: "",
                    onLoadstart: _cache[2] || (_cache[2] = $event => onPreviewLoadStart(__props.video._id)),
                    onWaiting: _cache[3] || (_cache[3] = $event => onPreviewWaiting(__props.video._id)),
                    onLoadedmetadata: _cache[4] || (_cache[4] = $event => (__props.video._id,
                    void 0)),
                    onLoadeddata: _cache[5] || (_cache[5] = $event => onPreviewLoadedData(__props.video._id)),
                    onCanplay: _cache[6] || (_cache[6] = $event => onPreviewCanPlay(__props.video._id)),
                    onCanplaythrough: _cache[7] || (_cache[7] = $event => onPreviewCanPlayThrough(__props.video._id)),
                    onPlay: _cache[8] || (_cache[8] = $event => onPreviewPlay(__props.video._id)),
                    onPlaying: _cache[9] || (_cache[9] = $event => onPreviewPlaying(__props.video._id)),
                    onTimeupdate: _cache[10] || (_cache[10] = $event => onPreviewTimeUpdate(__props.video._id, $event)),
                    onError: _cache[11] || (_cache[11] = $event => onPreviewError(__props.video._id, $event))
                }, null, 40, _hoisted_49)) : createCommentVNode("", !0), __props.video.thumbnailUrl || __props.video.thumbnailSizes ? (openBlock(),
                createElementBlock("img", {
                    key: 1,
                    src: unref(getVideoThumbnail)(__props.video, "lg"),
                    alt: __props.video.title,
                    class: "w-full h-full object-contain group-hover:scale-105 transition-transform duration-300",
                    loading: "lazy"
                }, null, 8, _hoisted_50)) : (openBlock(),
                createElementBlock("div", _hoisted_51, [createVNode(_component_Icon, {
                    name: "lucide:play-circle",
                    size: "48",
                    class: "text-gray-600"
                })])), previewingId.value === __props.video._id && __props.video.previewUrl && isPreviewLoading(__props.video._id) ? (openBlock(),
                createElementBlock("div", _hoisted_52, [..._cache[41] || (_cache[41] = [createBaseVNode("div", {
                    class: "loading-bar"
                }, null, -1)])])) : createCommentVNode("", !0)])]), createBaseVNode("div", _hoisted_53, [createBaseVNode("div", _hoisted_54, [createBaseVNode("h3", {
                    class: normalizeClass(["text-base font-semibold text-white line-clamp-2 transition-colors leading-5 flex-1", accentClasses.value.titleHover])
                }, toDisplayString(__props.video.title), 3), withDirectives(createBaseVNode("div", _hoisted_55, [createVNode(VideoRatingBadge, {
                    "bayesian-rating": __props.video.bayesianRating,
                    likes: __props.video.likes,
                    dislikes: __props.video.dislikes,
                    variant: "chip",
                    size: ratingSize.value,
                    "show-tooltip": !0,
                    subtle: !1
                }, null, 8, ["bayesian-rating", "likes", "dislikes", "size"])], 512), [[vShow, __props.video.bayesianRating !== void 0 || __props.video.likes !== void 0]])]), createBaseVNode("div", _hoisted_56, [createBaseVNode("span", {
                    role: "link",
                    tabindex: "0",
                    "aria-label": `Go to ${__props.video.uploaderUsername || __props.video.uploader}`,
                    onClick: withModifiers(navigateToUploader, ["stop", "prevent"]),
                    onKeydown: [withKeys(withModifiers(navigateToUploader, ["stop", "prevent"]), ["enter"]), withKeys(withModifiers(navigateToUploader, ["stop", "prevent"]), ["space"])],
                    class: normalizeClass(["flex items-center gap-2.5 text-sm transition-colors group/uploader flex-shrink min-w-0", accentClasses.value.uploaderHover])
                }, [createBaseVNode("div", _hoisted_58, [createBaseVNode("span", _hoisted_59, toDisplayString((__props.video.uploaderUsername || __props.video.uploader)?.charAt(0).toUpperCase()), 1), __props.video.uploaderAvatarUrl ? (openBlock(),
                createElementBlock("img", {
                    key: 0,
                    src: unref(getAvatarUrl)(__props.video.uploaderAvatarUrl, "small"),
                    alt: __props.video.uploaderUsername || __props.video.uploader,
                    class: "w-full h-full object-cover relative z-10",
                    onError: onAvatarError
                }, null, 40, _hoisted_60)) : createCommentVNode("", !0)]), createBaseVNode("span", {
                    class: normalizeClass(["truncate transition-colors", getUploaderNameColor()])
                }, toDisplayString(__props.video.uploaderUsername || __props.video.uploader), 3)], 42, _hoisted_57), __props.video.originalCreator && __props.video.originalCreator !== __props.video.uploader && __props.video.originalCreator !== __props.video.uploaderUsername ? (openBlock(),
                createElementBlock("div", {
                    key: 0,
                    class: "flex items-center gap-1.5 px-2 py-1 bg-gradient-to-r from-orange-500/15 to-pink-500/15 border border-orange-400/30 rounded-lg text-xs flex-shrink-0 shadow-sm",
                    title: "Original creator: " + __props.video.originalCreator
                }, [createVNode(_component_Icon, {
                    name: "lucide:pen-tool",
                    size: "11",
                    class: "text-orange-300"
                }), createBaseVNode("span", _hoisted_62, toDisplayString(__props.video.originalCreator), 1)], 8, _hoisted_61)) : createCommentVNode("", !0)]), createBaseVNode("div", _hoisted_63, [createBaseVNode("div", _hoisted_64, [createBaseVNode("div", _hoisted_65, [createVNode(_component_Icon, {
                    name: "lucide:eye",
                    size: "12",
                    class: "text-gray-400"
                }), createBaseVNode("span", null, toDisplayString(formatViews(__props.video.views)), 1)]), isVideoUnreleased.value ? (openBlock(),
                createElementBlock("div", _hoisted_66, [createVNode(_component_Icon, {
                    name: "lucide:calendar-clock",
                    size: "12",
                    class: "text-orange-400"
                }), createBaseVNode("span", _hoisted_67, "Premieres " + toDisplayString(formatPremiereDate(__props.video.releaseDate)), 1)])) : (openBlock(),
                createElementBlock("div", _hoisted_68, [createVNode(_component_Icon, {
                    name: "lucide:calendar",
                    size: "12",
                    class: "text-gray-400"
                }), createBaseVNode("span", null, toDisplayString(formatDate(__props.video.uploadDate)), 1)])), !isVideoUnreleased.value && (__props.video.watchProgress || 0) > 0 && (__props.video.watchProgress || 0) < 95 ? (openBlock(),
                createElementBlock("div", {
                    key: 2,
                    class: "flex items-center gap-1.5 px-2 py-1 bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-400/40 rounded-lg font-bold shadow-sm",
                    title: `${Math.round(__props.video.watchProgress || 0)}% watched`
                }, [createVNode(_component_Icon, {
                    name: "lucide:clock",
                    size: "12",
                    class: "text-orange-300"
                }), createBaseVNode("span", _hoisted_70, toDisplayString(getTimeRemaining(__props.video.duration, __props.video.watchProgress || 0)), 1)], 8, _hoisted_69)) : createCommentVNode("", !0)]), __props.video.featuredStar ? (openBlock(),
                createElementBlock("button", {
                    key: 0,
                    onClick: _cache[12] || (_cache[12] = withModifiers($event => searchByModel(__props.video.featuredStar), ["prevent", "stop"])),
                    onMousedown: _cache[13] || (_cache[13] = withModifiers( () => {}
                    , ["prevent", "stop"])),
                    class: "flex items-center gap-1.5 px-2.5 py-1 bg-gradient-to-r from-yellow-500/25 to-amber-500/25 border border-yellow-400/40 rounded-lg flex-shrink-0 shadow-sm hover:from-yellow-500/35 hover:to-amber-500/35 hover:border-yellow-400/60 transition-all cursor-pointer",
                    title: "View " + __props.video.featuredStar + "'s profile"
                }, [createVNode(_component_Icon, {
                    name: "lucide:award",
                    size: "12",
                    class: "text-yellow-300"
                }), createBaseVNode("span", _hoisted_72, toDisplayString(__props.video.featuredStar), 1)], 40, _hoisted_71)) : createCommentVNode("", !0)]), __props.video.tags && __props.video.tags.length > 0 ? (openBlock(),
                createElementBlock("div", _hoisted_73, [(openBlock(!0),
                createElementBlock(Fragment, null, getDisplayTags(__props.video.tags) , tag => (openBlock(),
                createElementBlock("button", {
                    key: tag,
                    onClick: withModifiers($event => searchByTag(tag), ["prevent", "stop"]),
                    onMousedown: _cache[14] || (_cache[14] = withModifiers( () => {}
                    , ["prevent", "stop"])),
                    class: "px-2.5 py-1 bg-gradient-to-r from-orange-500/15 to-red-500/15 text-orange-300 rounded-lg text-xs font-semibold border border-orange-500/30 hover:from-orange-500/25 hover:to-red-500/25 hover:border-orange-500/50 transition-all shadow-sm truncate max-w-[120px] flex-shrink-0 cursor-pointer",
                    title: "Search for: #" + tag
                }, toDisplayString(tagsExpanded.value ? "−" : `+${getDisplayTags(__props.video.tags).length - 4}`), 41, _hoisted_75)) : createCommentVNode("", !0)])) : createCommentVNode("", !0), withDirectives(createBaseVNode("div", _hoisted_76, [unref(extendedVideoCardDataOptions).showMusic && __props.video.music && __props.video.music.length > 0 ? (openBlock(),
                createElementBlock("button", {
                    key: 0,
                    onClick: _cache[17] || (_cache[17] = withModifiers($event => searchByMusic(__props.video.music), ["prevent", "stop"])),
                    onMousedown: _cache[18] || (_cache[18] = withModifiers( () => {}
                    , ["prevent", "stop"])),
                    class: "inline-flex items-center gap-1 px-2 py-0.5 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-400/40 text-green-300 rounded-md text-xs font-semibold shadow-sm max-w-[300px] truncate hover:from-green-500/30 hover:to-emerald-500/30 hover:border-green-400/60 transition-all cursor-pointer",
                    title: "Search for: " + __props.video.music.map(m => `${m.artist} - ${m.song}`).join(", ")
                }, [createVNode(_component_Icon, {
                    name: "lucide:music",
                    size: "11",
                    class: "flex-shrink-0"
                }), __props.video.music.length === 1 ? (openBlock(),
                createElementBlock("span", _hoisted_78, toDisplayString(__props.video.music[0].artist) + " - " + toDisplayString(__props.video.music[0].song), 1)) : (openBlock(),
                createElementBlock("span", _hoisted_79, toDisplayString(__props.video.music.length) + " songs", 1))], 40, _hoisted_77)) : createCommentVNode("", !0), unref(extendedVideoCardDataOptions).showGayFlag && __props.video.hasGayContent ? (openBlock(),
                createElementBlock("span", _hoisted_80, " 🏳️‍🌈 ")) : createCommentVNode("", !0), unref(extendedVideoCardDataOptions).showTransFlag && __props.video.hasTransContent ? (openBlock(),
                createElementBlock("span", _hoisted_81, " 🏳️‍⚧️ ")) : createCommentVNode("", !0), unref(extendedVideoCardDataOptions).showNudityFlag && __props.video.hasExplicitContent ? (openBlock(),
                createElementBlock("span", _hoisted_82, [createVNode(_component_Icon, {
                    name: "lucide:eye-off",
                    size: "11"
                }), _cache[42] || (_cache[42] = createBaseVNode("span", null, "Nudity", -1))])) : createCommentVNode("", !0), unref(extendedVideoCardDataOptions).showExtremeFlag && __props.video.hasExtremeContent ? (openBlock(),
                createElementBlock("span", _hoisted_83, [createVNode(_component_Icon, {
                    name: "lucide:alert-octagon",
                    size: "11"
                }), _cache[43] || (_cache[43] = createBaseVNode("span", null, "Extreme", -1))])) : createCommentVNode("", !0), unref(extendedVideoCardDataOptions).showVoiceOverFlag && __props.video.hasVoiceOver ? (openBlock(),
                createElementBlock("span", _hoisted_84, [createVNode(_component_Icon, {
                    name: "lucide:mic",
                    size: "11"
                }), _cache[44] || (_cache[44] = createBaseVNode("span", null, "VO", -1))])) : createCommentVNode("", !0), unref(extendedVideoCardDataOptions).showRemixFlag && __props.video.isRemix ? (openBlock(),
                createElementBlock("span", _hoisted_85, [createVNode(_component_Icon, {
                    name: "lucide:shuffle",
                    size: "11"
                }), _cache[45] || (_cache[45] = createBaseVNode("span", null, "Remix", -1))])) : createCommentVNode("", !0), unref(extendedVideoCardDataOptions).showPromoFlag && __props.video.isPromotional ? (openBlock(),
                createElementBlock("span", _hoisted_86, [createVNode(_component_Icon, {
                    name: "lucide:megaphone",
                    size: "11"
                }), _cache[46] || (_cache[46] = createBaseVNode("span", null, "Promo", -1))])) : createCommentVNode("", !0)], 512), [[vShow, extendedEnabled.value && (unref(extendedVideoCardDataOptions).showMusic && __props.video.music && __props.video.music.length > 0 || unref(extendedVideoCardDataOptions).showGayFlag && __props.video.hasGayContent || unref(extendedVideoCardDataOptions).showTransFlag && __props.video.hasTransContent || unref(extendedVideoCardDataOptions).showNudityFlag && __props.video.hasExplicitContent || unref(extendedVideoCardDataOptions).showExtremeFlag && __props.video.hasExtremeContent || unref(extendedVideoCardDataOptions).showVoiceOverFlag && __props.video.hasVoiceOver || unref(extendedVideoCardDataOptions).showRemixFlag && __props.video.isRemix || unref(extendedVideoCardDataOptions).showPromoFlag && __props.video.isPromotional)]]), renderSlot(_ctx.$slots, "info-append", {
                    video: __props.video
                }, void 0, !0)]), _ctx.$slots.actions ? (openBlock(),
                createElementBlock("div", {
                    key: 0,
                    class: "video-card-actions",
                    onClickCapture: _cache[19] || (_cache[19] = withModifiers( () => {}
                    , ["prevent"]))
                }, [renderSlot(_ctx.$slots, "actions", {
                    video: __props.video
                }, void 0, !0)], 32)) : createCommentVNode("", !0)]),
                _: 3
            }, 8, ["to", "data-video-id", "class", "style"]), createVNode(_component_ClientOnly, null, {
                default: withCtx( () => [(openBlock(),
                createBlock(Teleport, {
                    to: "body"
                }, [showEditModal.value ? (openBlock(),
                createElementBlock("div", {
                    key: 0,
                    class: "fixed inset-0 bg-black/90 backdrop-blur-md z-[100] flex items-center justify-center p-4",
                    onClick: withModifiers(closeEditModal, ["self"])
                }, [createBaseVNode("div", _hoisted_87, [createBaseVNode("div", _hoisted_88, [createBaseVNode("h3", _hoisted_89, [createVNode(_component_Icon, {
                    name: "lucide:calendar-clock",
                    size: "24",
                    class: "text-orange-400"
                }), _cache[47] || (_cache[47] = createTextVNode(" Edit Release Time ", -1))]), createBaseVNode("button", {
                    onClick: closeEditModal,
                    class: "text-gray-400 hover:text-white transition-colors"
                }, [createVNode(_component_Icon, {
                    name: "lucide:x",
                    size: "24"
                })])]), createBaseVNode("div", _hoisted_90, [createBaseVNode("div", null, [_cache[48] || (_cache[48] = createBaseVNode("label", {
                    class: "block text-sm font-semibold text-gray-300 mb-2"
                }, "Release Date", -1)), withDirectives(createBaseVNode("input", {
                    "onUpdate:modelValue": _cache[24] || (_cache[24] = $event => editingReleaseDate.value = $event),
                    type: "date",
                    class: "w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-orange-500 focus:outline-none"
                }, null, 512), [[vModelText, editingReleaseDate.value]])]), createBaseVNode("div", null, [_cache[49] || (_cache[49] = createBaseVNode("label", {
                    class: "block text-sm font-semibold text-gray-300 mb-2"
                }, "Release Time", -1)), withDirectives(createBaseVNode("input", {
                    "onUpdate:modelValue": _cache[25] || (_cache[25] = $event => editingReleaseTime.value = $event),
                    type: "time",
                    class: "w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-orange-500 focus:outline-none"
                }, null, 512), [[vModelText, editingReleaseTime.value]])]), createBaseVNode("div", _hoisted_91, [createBaseVNode("p", _hoisted_92, [createVNode(_component_Icon, {
                    name: "lucide:info",
                    size: "16",
                    class: "inline mr-1"
                }), _cache[50] || (_cache[50] = createTextVNode(" Current premiere time: ", -1)), createBaseVNode("strong", null, toDisplayString(formatReleaseDate(__props.video.releaseDate)), 1)])])]), createBaseVNode("div", _hoisted_93, [createBaseVNode("button", {
                    onClick: closeEditModal,
                    class: "flex-1 px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-white font-semibold transition-colors"
                }, " Cancel "), createBaseVNode("button", {
                    onClick: saveReleaseTime,
                    disabled: isSavingReleaseTime.value,
                    class: "flex-1 px-4 py-2 bg-orange-600 hover:bg-orange-700 border border-orange-500/50 rounded-lg text-white font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                }, [isSavingReleaseTime.value ? (openBlock(),
                createBlock(_component_Icon, {
                    key: 0,
                    name: "lucide:loader-2",
                    size: "16",
                    class: "animate-spin"
                })) : createCommentVNode("", !0), createBaseVNode("span", null, toDisplayString(isSavingReleaseTime.value ? "Saving..." : "Save Changes"), 1)], 8, _hoisted_94)])])])) : createCommentVNode("", !0)]))]),
                _: 1
            }), createVNode(_component_ClientOnly, null, {
                default: withCtx( () => [(openBlock(),
                createBlock(Teleport, {
                    to: "body"
                }, [showContextMenu.value ? (openBlock(),
                createElementBlock("div", {
                    key: 0,
                    ref_key: "contextMenuRef",
                    ref: contextMenuRef,
                    class: "fixed bg-[#0a0a0a] border border-orange-500/30 rounded-lg shadow-2xl z-[100] min-w-[200px] overflow-hidden",
                    style: normalizeStyle({
                        top: contextMenuPosition.value.y + "px",
                        left: contextMenuPosition.value.x + "px"
                    }),
                    onClick: _cache[26] || (_cache[26] = withModifiers( () => {}
                    , ["stop"]))
                }, [createBaseVNode("a", {
                    href: unref(getVideoUrl)(__props.video, {
                        from: from.value
                    }),
                    target: "_blank",
                    rel: "noopener noreferrer",
                    onClick: closeContextMenu,
                    class: "w-full px-4 py-3 text-left text-white hover:bg-orange-500/20 transition-colors flex items-center gap-3 no-underline"
                }, [createVNode(_component_Icon, {
                    name: "lucide:external-link",
                    size: "18",
                    class: "text-orange-400"
                }), _cache[51] || (_cache[51] = createBaseVNode("span", null, "Open in new tab", -1))], 8, _hoisted_95)], 4)) : createCommentVNode("", !0)]))]),
                _: 1
            })], 64)
        }
    }
})
  , __nuxt_component_4 = Object.assign(_export_sfc(_sfc_main, [["__scopeId", "data-v-febe6d23"]]), {
    __name: "VideoCard"
});
export {__nuxt_component_4 as _};
