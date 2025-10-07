<?php
if (!defined('ABSPATH')) { exit; }

add_action('after_setup_theme', function () {
    add_theme_support('title-tag');
});

function zp_enqueue_theme_assets() {
    $theme_uri = get_stylesheet_directory_uri();
    $theme_dir = get_stylesheet_directory();

    $manifest_path = $theme_dir . '/dist/manifest.json';
    if (!file_exists($manifest_path)) {
        return; // Build not run yet; nothing to enqueue
    }

    $manifest_json = file_get_contents($manifest_path);
    if ($manifest_json === false) { return; }

    $manifest = json_decode($manifest_json, true);
    if (json_last_error() !== JSON_ERROR_NONE || !is_array($manifest)) { return; }

    $entry = $manifest['src/main.jsx'] ?? ($manifest['src/main.tsx'] ?? null);
    if (!$entry || !is_array($entry)) { return; }

    // Enqueue CSS chunks emitted for the entry
    if (!empty($entry['css']) && is_array($entry['css'])) {
        foreach ($entry['css'] as $i => $css_file) {
            wp_enqueue_style(
                'zoom-parallax-style-' . $i,
                $theme_uri . '/dist/' . ltrim($css_file, '/'),
                [],
                null
            );
        }
    }

    // Enqueue JS entry as an ES module
    if (!empty($entry['file'])) {
        wp_enqueue_script(
            'zoom-parallax-app',
            $theme_uri . '/dist/' . ltrim($entry['file'], '/'),
            [],
            null,
            true
        );
        // Ensure script tag has type="module" for Vite ESM output
        wp_script_add_data('zoom-parallax-app', 'type', 'module');
    }
}
add_action('wp_enqueue_scripts', 'zp_enqueue_theme_assets');
