package io.github.luckicla.quaderngo;

import android.content.ComponentName;
import android.content.Context;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.content.res.Configuration;
import android.preference.PreferenceManager;

final class Prefs {

    static final String THEME = "tema";
    static final String ICON = "icona";
    static final String TEXT = "text";
    static final String BACK = "torna";
    static final String COMPACT = "compacte";
    static final String UPDATES = "actualitza";

    // .MainActivity es el nombre de siempre: así no se pierde el icono de quien ya tenía la app
    static final String[] ICONS = {".MainActivity", ".IconaClara", ".IconaFosca", ".IconaMenta"};

    private Prefs() { }

    private static SharedPreferences get(Context context) {
        return PreferenceManager.getDefaultSharedPreferences(context);
    }

    static boolean autoUpdate(Context context) {
        return get(context).getBoolean(UPDATES, true);
    }

    static boolean backToAgenda(Context context) {
        return get(context).getBoolean(BACK, true);
    }

    static boolean compact(Context context) {
        return get(context).getBoolean(COMPACT, true);
    }

    static int textZoom(Context context) {
        return Integer.parseInt(get(context).getString(TEXT, "100"));
    }

    static boolean isDark(Context context) {
        String theme = get(context).getString(THEME, "auto");
        if (!theme.equals("auto")) return theme.equals("fosc");
        int mode = context.getApplicationContext().getResources().getConfiguration().uiMode;
        return (mode & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES;
    }

    /** El mismo contexto, con los colores del tema elegido. */
    static Context themed(Context context) {
        Configuration config = new Configuration(context.getResources().getConfiguration());
        config.uiMode = (config.uiMode & ~Configuration.UI_MODE_NIGHT_MASK)
                | (isDark(context) ? Configuration.UI_MODE_NIGHT_YES : Configuration.UI_MODE_NIGHT_NO);
        return context.createConfigurationContext(config);
    }

    static void setIcon(Context context, String chosen) {
        PackageManager pm = context.getPackageManager();
        // primero se activa el nuevo, para que la app nunca se quede sin icono
        pm.setComponentEnabledSetting(component(context, chosen),
                PackageManager.COMPONENT_ENABLED_STATE_ENABLED, PackageManager.DONT_KILL_APP);
        for (String icon : ICONS) {
            if (icon.equals(chosen)) continue;
            pm.setComponentEnabledSetting(component(context, icon),
                    PackageManager.COMPONENT_ENABLED_STATE_DISABLED, PackageManager.DONT_KILL_APP);
        }
    }

    private static ComponentName component(Context context, String name) {
        return new ComponentName(context, "io.github.luckicla.quaderngo" + name);
    }
}
