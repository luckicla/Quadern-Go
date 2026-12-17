package io.github.luckicla.quaderngo;

import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Bundle;
import android.preference.ListPreference;
import android.preference.Preference;
import android.preference.PreferenceActivity;
import android.view.MenuItem;

public class SettingsActivity extends PreferenceActivity {

    private static final String REPO = "https://github.com/luckicla/Quadern-Go";

    @Override
    protected void attachBaseContext(Context base) {
        super.attachBaseContext(Prefs.themed(base));
    }

    @Override
    protected boolean isValidFragment(String name) {
        return false;
    }

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        getActionBar().setDisplayHomeAsUpEnabled(true);
        addPreferencesFromResource(R.xml.configuracio);

        onChange(Prefs.THEME, value -> recreate());
        onChange(Prefs.TEXT, value -> { });
        onChange(Prefs.ICON, value -> Prefs.setIcon(this, value));

        findPreference("cerca").setOnPreferenceClickListener(this::searchUpdate);
        open("web", "https://luckicla.github.io/Quadern-Go/");
        open("error", REPO + "/issues");
        findPreference("versio").setSummary(version());
    }

    private interface Change {
        void to(String value);
    }

    private void onChange(String key, Change change) {
        ListPreference list = (ListPreference) findPreference(key);
        list.setSummary(list.getEntry());
        list.setOnPreferenceChangeListener((preference, value) -> {
            if (value.equals(list.getValue())) return false;
            list.setValue((String) value);
            list.setSummary(list.getEntry());
            change.to((String) value);
            return false;
        });
    }

    private boolean searchUpdate(Preference preference) {
        preference.setEnabled(false);
        preference.setSummary(R.string.cercant);
        new Updater(this).check(result -> {
            preference.setEnabled(true);
            preference.setSummary(result);
        });
        return true;
    }

    private void open(String key, String address) {
        findPreference(key).setIntent(new Intent(Intent.ACTION_VIEW, Uri.parse(address)));
    }

    private String version() {
        try {
            return getPackageManager().getPackageInfo(getPackageName(), 0).versionName;
        } catch (PackageManager.NameNotFoundException e) {
            return "";
        }
    }

    @Override
    public boolean onOptionsItemSelected(MenuItem item) {
        if (item.getItemId() != android.R.id.home) return super.onOptionsItemSelected(item);
        finish();
        return true;
    }

    @Override
    protected void onStart() {
        super.onStart();
        QuadernActivity.visible++;
    }

    @Override
    protected void onStop() {
        super.onStop();
        QuadernActivity.visible--;
    }
}
