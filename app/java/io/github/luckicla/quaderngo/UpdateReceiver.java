package io.github.luckicla.quaderngo;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageInstaller;
import android.util.Log;

/** Recibe el resultado de la instalación. */
public class UpdateReceiver extends BroadcastReceiver {

    @Override
    public void onReceive(Context context, Intent intent) {
        int status = intent.getIntExtra(PackageInstaller.EXTRA_STATUS, PackageInstaller.STATUS_FAILURE);

        if (status == PackageInstaller.STATUS_PENDING_USER_ACTION) {
            Intent confirm = intent.getParcelableExtra(Intent.EXTRA_INTENT);
            if (QuadernActivity.visible > 0 && confirm != null) {
                Updater.prefs(context).edit().remove("ask").apply();
                context.startActivity(confirm.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
            } else {
                // Android quiere confirmación y la app ya no está delante: se pregunta al volver a abrirla
                Updater.prefs(context).edit().putBoolean("ask", true).apply();
                int id = intent.getIntExtra(PackageInstaller.EXTRA_SESSION_ID, -1);
                if (id != -1) context.getPackageManager().getPackageInstaller().abandonSession(id);
            }
        } else if (status != PackageInstaller.STATUS_SUCCESS) {
            Log.w("QuadernGo", "Actualización no instalada: "
                    + intent.getStringExtra(PackageInstaller.EXTRA_STATUS_MESSAGE));
        }
    }
}
