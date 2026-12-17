package io.github.luckicla.quaderngo;

import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.content.res.Configuration;
import android.os.Bundle;
import android.webkit.CookieManager;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;

public class QuadernActivity extends Activity {

    static final String HOME = "https://www.empresaiformacio.org/sBid/";

    /** Pantallas de la app que están delante ahora mismo. */
    static int visible;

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
        setContentView(web);
        web.loadUrl(HOME);

        updater = new Updater(this);
        if (Prefs.autoUpdate(this)) updater.check(null);
    }

    void openSettings() {
        startActivity(new Intent(this, SettingsActivity.class));
    }

    // Girar el móvil o cambiar de tema no recarga la página, así no se pierden horas a medias
    @Override
    public void onConfigurationChanged(Configuration config) {
        super.onConfigurationChanged(config);
        applySettings();
    }

    @Override
    protected void onStart() {
        super.onStart();
        visible++;
        applySettings();
    }

    private void applySettings() {
        Context themed = Prefs.themed(this);
        getWindow().setStatusBarColor(themed.getColor(R.color.barra));
        getWindow().setNavigationBarColor(themed.getColor(R.color.barra));
        web.setBackgroundColor(themed.getColor(R.color.fons));
        web.getSettings().setTextZoom(Prefs.textZoom(this));
        web.evaluateJavascript("window.qmBack=" + Prefs.backToAgenda(this)
                + ";window.qmSetCompact && qmSetCompact(" + Prefs.compact(this) + ")"
                + ";window.qmSetDark && qmSetDark(" + Prefs.isDark(this) + ")", null);
    }

    @Override
    protected void onStop() {
        super.onStop();
        visible--;
        if (visible > 0 || !Prefs.autoUpdate(this) || !updater.hasSilentUpdate()) return;
        // instalar cierra la app: solo si no hay nada a medio escribir
        web.evaluateJavascript("!!window.qmBusy && qmBusy()", busy -> {
            if ("false".equals(busy) && visible == 0) updater.install();
        });
    }

    @Override
    protected void onPause() {
        super.onPause();
        CookieManager.getInstance().flush();
    }
}
