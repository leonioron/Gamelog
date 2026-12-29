package com.gamelog.app;

import android.content.Context;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.os.Bundle;
import android.view.View;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(SystemThemePlugin.class);
        super.onCreate(savedInstanceState);

        SharedPreferences prefs = getSharedPreferences(SystemThemePlugin.PREFS_NAME, Context.MODE_PRIVATE);
        String savedHex = prefs.getString(SystemThemePlugin.KEY_BAR_COLOR, SystemThemePlugin.DEFAULT_BAR_COLOR);
        boolean isDark = prefs.getBoolean(SystemThemePlugin.KEY_BAR_IS_DARK, SystemThemePlugin.DEFAULT_BAR_IS_DARK);
        int barColor;
        try {
            barColor = Color.parseColor(savedHex);
        } catch (Exception ex) {
            barColor = Color.parseColor(SystemThemePlugin.DEFAULT_BAR_COLOR);
        }

        // Adapt system bar icon contrast automatically for light and dark themes
        View decorView = getWindow().getDecorView();
        decorView.setBackgroundColor(barColor);
        WindowInsetsControllerCompat controller = WindowCompat.getInsetsController(getWindow(), decorView);
        if (controller != null) {
            controller.setAppearanceLightStatusBars(!isDark);
            controller.setAppearanceLightNavigationBars(!isDark);
        }

        // Apply exact system bar, display cutout, and keyboard insets to the root content view
        // so app headers, modals, and bottom navigation never collide with system UI (Android 15/16+)
        View contentView = findViewById(android.R.id.content);
        if (contentView != null) {
            contentView.setBackgroundColor(barColor);
            ViewCompat.setOnApplyWindowInsetsListener(contentView, (view, windowInsets) -> {
                Insets bars = windowInsets.getInsets(
                    WindowInsetsCompat.Type.systemBars()
                        | WindowInsetsCompat.Type.displayCutout()
                        | WindowInsetsCompat.Type.ime()
                );
                view.setPadding(bars.left, bars.top, bars.right, bars.bottom);
                return WindowInsetsCompat.CONSUMED;
            });
            ViewCompat.requestApplyInsets(contentView);
        }
    }
}
