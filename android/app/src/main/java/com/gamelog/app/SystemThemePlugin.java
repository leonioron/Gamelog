package com.gamelog.app;

import android.app.Activity;
import android.content.Context;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.view.View;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "SystemTheme")
public class SystemThemePlugin extends Plugin {
    public static final String PREFS_NAME = "gamelog_native_prefs";
    public static final String KEY_BAR_COLOR = "system_bar_color";
    public static final String KEY_BAR_IS_DARK = "system_bar_is_dark";
    public static final String DEFAULT_BAR_COLOR = "#0B0F0D";
    public static final boolean DEFAULT_BAR_IS_DARK = true;

    @PluginMethod
    public void setBarColor(PluginCall call) {
        String colorHex = call.getString("color", DEFAULT_BAR_COLOR);
        if (colorHex == null || colorHex.trim().isEmpty()) {
            call.reject("Invalid color");
            return;
        }

        final String sanitizedHex = colorHex.trim();
        final boolean isDark = Boolean.TRUE.equals(call.getBoolean("isDark", DEFAULT_BAR_IS_DARK));
        final int parsedColor;
        try {
            parsedColor = Color.parseColor(sanitizedHex);
        } catch (IllegalArgumentException ex) {
            call.reject("Invalid hex color: " + sanitizedHex);
            return;
        }

        Activity activity = getActivity();
        if (activity == null) {
            call.resolve();
            return;
        }

        SharedPreferences prefs = activity.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        prefs
            .edit()
            .putString(KEY_BAR_COLOR, sanitizedHex)
            .putBoolean(KEY_BAR_IS_DARK, isDark)
            .apply();

        activity.runOnUiThread(() -> {
            View contentView = activity.findViewById(android.R.id.content);
            if (contentView != null) {
                contentView.setBackgroundColor(parsedColor);
            }
            if (activity.getWindow() != null) {
                View decorView = activity.getWindow().getDecorView();
                decorView.setBackgroundColor(parsedColor);
                WindowInsetsControllerCompat controller =
                    WindowCompat.getInsetsController(activity.getWindow(), decorView);
                if (controller != null) {
                    controller.setAppearanceLightStatusBars(!isDark);
                    controller.setAppearanceLightNavigationBars(!isDark);
                }
            }
            call.resolve();
        });
    }
}
