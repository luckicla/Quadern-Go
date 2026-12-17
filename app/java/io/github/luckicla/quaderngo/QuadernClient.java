package io.github.luckicla.quaderngo;

import android.content.Context;
import android.webkit.WebResourceRequest;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;

import org.json.JSONObject;

class QuadernClient extends WebViewClient {

    private final Context context;
    private final String script;

    QuadernClient(Context context) {
        this.context = context;
        script = read("quadern.js").replace("__CSS__", JSONObject.quote(read("quadern.css")));
    }

    @Override
    public void onPageFinished(WebView view, String url) {
        boolean dark = MainActivity.isDark(context.getResources().getConfiguration());
        view.evaluateJavascript("window.qmDark=" + dark + ";" + script, null);
    }

    // Nada que no sea qBid se abre dentro de la app
    @Override
    public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
        return !request.getUrl().toString().startsWith(MainActivity.HOME);
    }

    private String read(String name) {
        try (InputStream in = context.getAssets().open(name)) {
            byte[] data = new byte[in.available()];
            int total = 0;
            while (total < data.length) {
                int n = in.read(data, total, data.length - total);
                if (n < 0) break;
                total += n;
            }
            return new String(data, 0, total, StandardCharsets.UTF_8);
        } catch (IOException e) {
            throw new IllegalStateException(e);
        }
    }
}
