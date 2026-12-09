window.addEventListener("load", function() {
    "use strict";

    if (typeof ConfigManager !== "undefined") {
        if (typeof ConfigManager.getLanguage !== "function") {
            ConfigManager.getLanguage = function() {
                return "English";
            };
        }

        if (typeof ConfigManager.isDefaultLanguage !== "function") {
            ConfigManager.isDefaultLanguage = function() {
                return true;
            };
        }

        if (ConfigManager._language === undefined) {
            ConfigManager._language = 0;
        }
    }

    window.__isatFontReady = false;

    var originalFontCheck = Scene_Boot.prototype.isGameFontLoaded;

    Scene_Boot.prototype.isGameFontLoaded = function() {
        if (!window.__isatFontReady) {
            return false;
        }

        return originalFontCheck.call(this);
    };

    document.fonts.load('10px "GameFont"').then(function() {
        window.__isatFontReady = true;
        console.log("[ISAT] Heh, it's my jarona.");
    }).catch(function(error) {
        console.error("[ISAT] Ah shit, here we go again:", error);
    });

});