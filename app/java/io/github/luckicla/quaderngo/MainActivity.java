package io.github.luckicla.quaderngo;

import android.app.Activity;
import android.content.res.Configuration;
import android.os.Bundle;
import android.webkit.CookieManager;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;

public class MainActivity extends Activity {

    static final String HOME = "https://www.empresaiformacio.org/sBid/";

    static boolean visible;

    private WebView web;
    private Updater updater;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);

        web = new WebView(this);
        WebSettings settings = web.getSettings();
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setBuiltInZoomControls(true);
        settings.setDisplayZoomControls(false);
        settings.setUseWideViewPort(true);
        settings.setLoadWithOverviewMode(true);
        CookieManager.getInstance().setAcceptCookie(true);

        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new QuadernClient(this));
        web.setBackgroundColor(getColor(R.color.fons));
        setContentView(web);
        web.loadUrl(HOME);

        updater = new Updater(this);
        updater.check();
    }

    // Girar el móvil o cambiar de tema no recarga la página, así no se pierden horas a medias
    @Override
    public void onConfigurationChanged(Configuration config) {
        super.onConfigurationChanged(config);
        getWindow().setStatusBarColor(getColor(R.color.barra));
        getWindow().setNavigationBarColor(getColor(R.color.barra));
        web.setBackgroundColor(getColor(R.color.fons));
        web.evaluateJavascript("window.qmSetDark && qmSetDark(" + isDark(config) + ")", null);
    }

    static boolean isDark(Configuration config) {
        return (config.uiMode & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES;
    }

    @Override
    protected void onStart() {
        super.onStart();
        visible = true;
    }

    @Override
    protected void onStop() {
        super.onStop();
        visible = false;
        if (!updater.hasSilentUpdate()) return;
        // instalar cierra la app: solo si no hay nada a medio escribir
        web.evaluateJavascript("!!window.qmBusy && qmBusy()", busy -> {
            if ("false".equals(busy) && !visible) updater.install();
        });
    }

    @Override
    protected void onPause() {
        super.onPause();
        CookieManager.getInstance().flush();
    }
}
