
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
        canvas.style.width = "100vw";
        canvas.style.height = "100vh";
        canvas.style.objectFit = "contain";
    }

    window.addEventListener("resize", resizeGame);

    window.addEventListener("load", function() {
        setTimeout(resizeGame, 1000);
    });
})();
