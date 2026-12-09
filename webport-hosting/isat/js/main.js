
//=============================================================================
// main.js
//=============================================================================

PluginManager.setup($plugins);

window.onload = function() {
    SceneManager.run(Scene_Boot);
};

(function() {
    function resizeGame() {
        if (typeof Graphics === "undefined" || !Graphics._canvas) return;

        Graphics._updateRealScale();

        var canvas = Graphics._canvas;
        var gameWidth = Graphics.width;
        var gameHeight = Graphics.height;

        var scale = Math.min(
            window.innerWidth / gameWidth,
            window.innerHeight / gameHeight
        );

        canvas.style.width = (gameWidth * scale) + "px";
        canvas.style.height = (gameHeight * scale) + "px";
        canvas.style.position = "absolute";
        canvas.style.left = ((window.innerWidth - gameWidth * scale) / 2) + "px";
        canvas.style.top = ((window.innerHeight - gameHeight * scale) / 2) + "px";
    }

    function scheduleResize() {
        requestAnimationFrame(resizeGame);
    }

    window.addEventListener("resize", scheduleResize);
    document.addEventListener("fullscreenchange", scheduleResize);

    setInterval(resizeGame, 500);

    window.addEventListener("load", function() {
        setTimeout(resizeGame, 1000);
    });
})();
