
//=============================================================================
// main.js
//=============================================================================

PluginManager.setup($plugins);

window.onload = function() {
    SceneManager.run(Scene_Boot);
};

(function() {

    function resizeGame() {
        if (typeof Graphics === "undefined" || !Graphics._canvas) {
            return;
        }

        var canvas = Graphics._canvas;
        var gameWidth = Graphics.width;
        var gameHeight = Graphics.height;

        var screenWidth = document.documentElement.clientWidth;
        var screenHeight = document.documentElement.clientHeight;

        var scale = Math.min(
            screenWidth / gameWidth,
            screenHeight / gameHeight
        );

        var width = gameWidth * scale;
        var height = gameHeight * scale;

        canvas.style.position = "fixed";
        canvas.style.width = width + "px";
        canvas.style.height = height + "px";
        canvas.style.left = Math.floor((screenWidth - width) / 2) + "px";
        canvas.style.top = Math.floor((screenHeight - height) / 2) + "px";
        canvas.style.margin = "0";
        canvas.style.transform = "none";
    }

    function scheduleResize() {
        requestAnimationFrame(resizeGame);
    }

    window.addEventListener("resize", scheduleResize);
    document.addEventListener("fullscreenchange", scheduleResize);

    window.addEventListener("load", function() {
        setTimeout(resizeGame, 1000);
    });

    setInterval(resizeGame, 500);

})();
