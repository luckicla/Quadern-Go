package io.github.luckicla.quaderngo;

import android.app.Activity;
import android.app.AlertDialog;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageInfo;
import android.content.pm.PackageInstaller;
import android.content.pm.PackageManager;
import android.os.Build;
import android.util.Log;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.DigestInputStream;
import java.security.MessageDigest;

import org.json.JSONObject;

/**
 * Busca versiones nuevas en la web y las instala.
 * Android rechaza cualquier APK que no lleve la misma firma que esta app.
 */
class Updater {

    private static final String TAG = "QuadernGo";
    private static final int MAX_SIZE = 20 * 1024 * 1024;

    String site = "https://luckicla.github.io/Quadern-Go/descargas/";

    private final Activity activity;
    private final File apk;
    private boolean ready;
    private boolean installing;

    Updater(Activity activity) {
        this.activity = activity;
        apk = new File(activity.getCacheDir(), "quadern-go.apk");
    }

    static SharedPreferences prefs(Context context) {
        return context.getSharedPreferences("updates", Context.MODE_PRIVATE);
    }

    interface Result {
        void show(String text);
    }

    /** Si la búsqueda la pide el usuario, result recibe el texto que hay que enseñarle. */
    void check(Result result) {
        new Thread(() -> {
            String text;
            try {
                String version;
                // los ajustes y la pantalla principal comparten el archivo descargado
                synchronized (Updater.class) {
                    version = download();
                }
                if (version != null) activity.runOnUiThread(() -> onReady(version, result != null));
                text = version == null ? activity.getString(R.string.al_dia)
                        : activity.getString(R.string.nova_descarregada, version);
            } catch (Exception e) {
                Log.i(TAG, "No se ha podido buscar una versión nueva", e);
                text = activity.getString(R.string.sense_connexio);
            }
            String message = text;
            if (result != null) activity.runOnUiThread(() -> result.show(message));
        }).start();
    }

    /** Devuelve el nombre de la versión descargada, o null si no hay ninguna nueva. */
    String download() throws Exception {
        ByteArrayOutputStream text = new ByteArrayOutputStream();
        fetch(site + "version.json", text);
        JSONObject latest = new JSONObject(text.toString("UTF-8"));
        int code = latest.getInt("versionCode");

        PackageManager pm = activity.getPackageManager();
        if (code <= pm.getPackageInfo(activity.getPackageName(), 0).versionCode) {
            apk.delete();
            return null;
        }

        String expected = latest.getString("sha256");
        if (!apk.exists() || !expected.equals(sha256(apk))) {
            try (OutputStream out = new FileOutputStream(apk)) {
                fetch(site + "quadern-go.apk?v=" + code, out);
            }
        }
        PackageInfo info = pm.getPackageArchiveInfo(apk.getPath(), 0);
        boolean valid = expected.equals(sha256(apk)) && info != null
                && activity.getPackageName().equals(info.packageName) && info.versionCode == code;
        if (!valid) {
            apk.delete();
            throw new IOException("El APK descargado no coincide con version.json");
        }
        return latest.getString("versionName");
    }

    private void onReady(String version, boolean asked) {
        if (activity.isFinishing() || activity.isDestroyed()) return;
        ready = true;
        if (QuadernActivity.visible == 0 || (canInstallSilently() && !asked)) return;
        new AlertDialog.Builder(activity)
                .setTitle(R.string.versio_nova)
                .setMessage(activity.getString(R.string.versio_nova_text, version))
                .setPositiveButton(R.string.actualitza, (dialog, which) -> install())
                .setNegativeButton(R.string.ara_no, null)
                .show();
    }

    boolean hasSilentUpdate() {
        return ready && !installing && canInstallSilently();
    }

    // Android 12 o superior lo permite si la app ya se instaló a sí misma una vez
    private boolean canInstallSilently() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.S) return false;
        if (prefs(activity).getBoolean("ask", false)) return false;
        PackageManager pm = activity.getPackageManager();
        try {
            String self = activity.getPackageName();
            return pm.canRequestPackageInstalls()
                    && self.equals(pm.getInstallSourceInfo(self).getInstallingPackageName());
        } catch (PackageManager.NameNotFoundException e) {
            return false;
        }
    }

    void install() {
        if (installing) return;
        installing = true;
        new Thread(() -> {
            try {
                commit();
            } catch (Exception e) {
                Log.w(TAG, "No se ha podido instalar la versión nueva", e);
            } finally {
                installing = false;
            }
        }).start();
    }

    private void commit() throws IOException {
        PackageInstaller installer = activity.getPackageManager().getPackageInstaller();
        PackageInstaller.SessionParams params =
                new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL);
        params.setAppPackageName(activity.getPackageName());
        int flags = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            params.setRequireUserAction(PackageInstaller.SessionParams.USER_ACTION_NOT_REQUIRED);
            flags |= PendingIntent.FLAG_MUTABLE;
        }

        int id = installer.createSession(params);
        try (PackageInstaller.Session session = installer.openSession(id)) {
            try (InputStream in = new FileInputStream(apk);
                 OutputStream out = session.openWrite("quadern-go", 0, apk.length())) {
                copy(in, out);
                session.fsync(out);
            }
            Intent result = new Intent(activity, UpdateReceiver.class);
            session.commit(PendingIntent.getBroadcast(activity, id, result, flags).getIntentSender());
        }
    }

    private static void fetch(String address, OutputStream out) throws IOException {
        HttpURLConnection connection = (HttpURLConnection) new URL(address).openConnection();
        connection.setConnectTimeout(10000);
        connection.setReadTimeout(20000);
        connection.setUseCaches(false);
        try {
            if (connection.getResponseCode() != 200) {
                throw new IOException(address + ": " + connection.getResponseCode());
            }
            try (InputStream in = connection.getInputStream()) {
                copy(in, out);
            }
        } finally {
            connection.disconnect();
        }
    }

    private static void copy(InputStream in, OutputStream out) throws IOException {
        byte[] buffer = new byte[8192];
        int total = 0;
        for (int n; (n = in.read(buffer)) > 0; ) {
            total += n;
            if (total > MAX_SIZE) throw new IOException("Archivo demasiado grande");
            out.write(buffer, 0, n);
        }
    }

    private static String sha256(File file) throws Exception {
        MessageDigest digest = MessageDigest.getInstance("SHA-256");
        try (InputStream in = new DigestInputStream(new FileInputStream(file), digest)) {
            byte[] buffer = new byte[8192];
            while (in.read(buffer) > 0) { }
        }
        StringBuilder hex = new StringBuilder();
        for (byte b : digest.digest()) hex.append(String.format("%02x", b));
        return hex.toString();
    }
}
