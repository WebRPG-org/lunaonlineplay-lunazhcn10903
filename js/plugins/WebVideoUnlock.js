/*:
 * @target MZ
 * @plugindesc Delay video playback until first user gesture on web/mobile browsers.
 * @author ChatGPT
 */

(() => {
    let pendingVideoPlay = false;

    const tryPlayVideo = () => {
        const video = Video._element;
        if (!video) return;
        const p = video.play();
        if (p && typeof p.catch === "function") {
            p.catch(() => {
                pendingVideoPlay = true;
            });
        }
    };

    const _Video_onLoad = Video._onLoad;
    Video._onLoad = function() {
        this._element.volume = this._volume;
        this._updateVisibility(true);
        this._loading = false;
        tryPlayVideo();
    };

    const unlockVideo = () => {
        if (pendingVideoPlay && Video._element) {
            pendingVideoPlay = false;
            tryPlayVideo();
        }
    };

    document.addEventListener("pointerdown", unlockVideo, { passive: true });
    document.addEventListener("touchend", unlockVideo, { passive: true });
    document.addEventListener("mousedown", unlockVideo, { passive: true });
    document.addEventListener("keydown", unlockVideo);
})();