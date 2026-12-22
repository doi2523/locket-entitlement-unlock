/**
 * @file locket_firebase_response_v2.js
 * Locket Firebase Remote Config Override v2
 * Clean & lightweight baseline aligned with real templateVersion 7290
 * Endpoint: https://firebaseremoteconfig.googleapis.com/v1/projects/locket-4252a/+
 */

var obj = {};
try {
    obj = typeof $response.body === "string" ? JSON.parse($response.body) : ($response.body || {});
} catch (e) {
    obj = {};
}

obj.appName = "com.locket.Locket";
obj.state = "UPDATE";
obj.templateVersion = String(Date.now());
obj.entries = obj.entries || {};

// ============================================================
// 1. BASE ENTRIES (từ templateVersion 7290)
// ============================================================
var baseEntries = {
    activity_bar_enabled: "true",
    add_friends_button_style: "1",
    amplitude_session_tracking: "false",
    android_add_widget_button_on_home: "true",
    android_appcheck_enabled: "true",
    android_conversations_enabled: "false",
    android_enable_new_history_provider: "true",
    android_enable_widget_pinning: "true",
    android_foreground_service_enabled: "true",
    android_friends_cache_optimization: "true",
    android_friends_cache_threshold_ms: "7200000",
    android_gallery_initial_num: "10",
    android_gallery_window_size: "5",
    android_get_latest_moment_v2: "true",
    android_gold_subscription_override: "false",
    android_history_ads_early_render_enabled: "false",
    android_history_friend_card_enabled: "true",
    android_history_manager_read_moments_db: "true",
    android_history_manager_read_only_changes: "true",
    android_history_manager_v2_threshold: "1000",
    android_mark_moment_as_viewed: "true",
    android_missed_moments_enabled: "true",
    android_music_caption_send_enabled: "false",
    android_overlay_items_enabled: JSON.stringify(["standard", "time", "static_content"]),
    android_readops_amplitude_logging: "false",
    android_rollcall_banner_config: JSON.stringify({ display_mode: "off", recurring_schedule: null, profile_always: false }),
    android_stop_uploading_main_image: "true",
    android_subscribe_gold_button_enabled: "false",
    android_upload_main_image_quality: "0.7",
    android_upload_main_image_size: "1440",
    android_upload_thumbnail_image_quality: "0.7",
    android_upload_thumbnail_image_size: "1020",
    android_use_fetchuser: "true",
    android_use_functions_v2: "true",
    android_use_moments_from_snapshot: "true",
    android_use_thumbnails_in_timeline: "true",
    android_user_data_export_enabled: "false",
    android_widget_frame_event_enabled: "true",
    app_check_enabled: "true",
    beta_features_enabled: "false",
    birthday_feature_config: JSON.stringify({ profile_menu: true, prompt_interval: 1209600, show_frame: true }),
    calendar_delete_moment_enabled: "true",
    calendar_rewind_enabled: "false",
    camera_roll_preview_enabled: "true",
    camera_styles_premium: "[]",
    captions_enabled: "true",
    capture_classification_config: JSON.stringify({ detection: true, debug_caption: false, expanded_sheet_legacy_support: true, display_reaction_suggestions: true }),
    cdn_domain_replacements: JSON.stringify({ "firebasestorage.googleapis.com": "cdn.locketcamera.com" }),
    cdn_domain_replacements_video: "true",
    celebrity_inbox_limit: "5",
    chat_mode: "5",
    chat_reactions_enabled: "true",
    chat_read_receipts: "true",
    chat_read_receipts_mark_as_delivered_extension: "true",
    chat_websocket_url: "wss://api.locketcamera.com/wss_v2/chat",
    clear_search_on_friend_add: "true",
    clear_token_on_sign_out: "15",
    conversation_config: JSON.stringify({ v2: true, refresh: true }),
    conversation_reactions: "true",
    conversations_enabled: "true",
    custom_profile_pics: "true",
    debug_section_in_profile_menu: "false",
    emoji_friend_suggestions: "true",
    fetch_moments_in_conversation: "true",
    fetch_users_from_cloud_function: "true",
    firestore_amplitude_logging: "0",
    firestore_google_analytics_logging: "true",
    firestore_refresh_v3: "true",
    friend_limit_mode: "0",
    friends_cache_max_age_sec: "2592000",
    friends_cache_v2: "true",
    functions_domains: JSON.stringify(["https://api.locketcamera.com"]),
    functions_v2: "true",
    get_latest_moment_v2: "true",
    get_moment_views_as_cloud_function: "true",
    groups_feature_mode: "enabled",
    help_center: "true",
    hide_chat_button: "false",
    hide_friends_enabled: "true",
    history_cache_age_days: "1000",
    history_friend_card_enabled: "true",
    history_manager_cache_validation_config: JSON.stringify({ enabled: true, valid_cache_threshold: 0.9, ttl_seconds: 7776000 }),
    history_manager_config: JSON.stringify({ enabled: true, pagination: { enabled: true, min_results: 48, limit: 24, users_filter: true }, legacy_cache: "disabled", refresh_moments: true }),
    image_cache_max_age_sec: "157680000",
    image_cache_max_size: "400000000",
    image_cache_use_shared: "true",
    image_fetch_cache: "true",
    image_fetch_logging: "false",
    image_upload_cache_control: "public, max-age=604800",
    improved_friend_suggestions: "true",
    include_social_metadata_in_invite_link: "true",
    link_caption_link_enabled: "true",
    lunar_new_year_app_icon_enabled: "true",
    max_friends_count: "20",
    messages_integration: "true",
    moment_reactions_v2: "true",
    moment_views_enabled: "true",
    moment_views_v2: "true",
    music_caption_enabled: "true",
    music_caption_song_preview_enabled: "true",
    navigation_style: "1",
    navigation_v2_config: JSON.stringify({ tab_bar: true, nav_header: true }),
    new_friends_monitoring_enabled: "true",
    notification_preferences: "true",
    notification_preferences_live_activities: "true",
    notification_reply_body_visible: "true",
    overlays_config: JSON.stringify({ legacy_captions_enabled: true, send_enabled: true, view_enabled: true }),
    overlays_v2_config: JSON.stringify({ suggestions_enabled: false, logging_enabled: false }),
    parent_center: "true",
    profile_badge_visible: "true",
    profile_friends_button: JSON.stringify({ enabled: true }),
    profile_menu_v2_enabled: "true",
    purchases_enabled: "true",
    purchases_entitlement: "Gold",
    qr_code_config: JSON.stringify({ profile_enabled: true, scanning_enabled: true }),
    reaction_emoji: JSON.stringify(["💛", "💖", "🥰", "😂", "🔥", "💋"]),
    record_moment_views: "true",
    reply_prototype_enabled: "true",
    rollcall_comment_actions: "true",
    rollcall_enabled: "true",
    rollcall_profile_button: "true",
    rollcall_prompt_export_after_share: "true",
    safety_center: "true",
    server_driven_phone_auth: "true",
    server_friend_suggestions: "true",
    set_client_data_enabled: "true",
    set_notification_token_function: "true",
    share_history_config: JSON.stringify({ prompt_enabled: true, fetching_enabled: true }),
    show_all_contacts: "true",
    show_friend_limit_on_cam: "false",
    show_friend_suggestions_by_default: "true",
    storage_bucket: "gs://locket-img",
    storage_bucket_video: "gs://locket-video",
    streak_config: JSON.stringify({
        enabled: true,
        widget_streak_style: "hourglass_spinning",
        minimum_display_count: 0,
        calendar_minimum_streak_visualization_count: 1,
        widget_streak_visibility_setting_enabled: true,
        minimum_recovery_count: 3
    }),
    support_v2: "true",
    time_travel_rewind_v2_enabled: "true",
    timestamp_based_history_fetches: "true",
    typing_indicators_enabled: "true",
    unsend_message_enabled: "true",
    upload_main: "false",
    upload_main_image_quality: "0.6",
    upload_main_image_size: "1440",
    upload_thumbnail_image_quality: "0.8",
    upload_thumbnail_image_size: "1020",
    upload_use_heif_main: "false",
    upload_use_heif_thumbnail: "false",
    upload_use_webp_main: "false",
    upload_use_webp_thumbnail: "true",
    use_custom_invite_link_interstitial: "true",
    use_device_check_for_app_check: "true",
    use_doc_dir_for_image_cache: "true",
    use_thumbnails_for_sharing: "true",
    use_thumbnails_in_timeline: "true",
    user_cache_max_age_sec: "691200",
    v2_refresh: "true",
    video_upload_cache_control: "public, max-age=604800",
    widget_auth_fix: "true",
    widget_auth_fix_2: "true",
    widget_badge_enabled: "true",
    widget_badge_v2: "true",
    widget_indicator_duration: "100001",
    widget_last_sent_indicator: "false",
    widget_stale_state_duration: "604800",
    widget_stale_state_enabled: "false",
    widget_sync_token_reload_mode: "clearTokenNever",
    zoom_enabled: "true"
};

// Giữ lại các key gốc từ server nếu chưa có trong baseEntries
obj.entries = Object.assign({}, obj.entries, baseEntries);

// ============================================================
// 2. OVERRIDES: NO CACHE + GOLD FEATURES + NO ADS + NO TRACKING
// ============================================================
Object.assign(obj.entries, {
    cache_ttl_seconds: "0",
    client_cache_ttl_sec: "0",

    // Gold Feature Gates
    feature_gates: JSON.stringify({
        app_icon_picker: "enabled",
        camera_roll: "enabled",
        camera_theme: "enabled",
        locket_views: "enabled",
        long_captions: "enabled",
        longer_video: "enabled",
        longer_videos: "enabled",
        longer_camera_roll_videos: "enabled",
        camera_roll_video: "enabled",
        camera_roll_video_upload: "enabled",
        camera_roll_longer_videos: "enabled",
        video_trimmer: "enabled",
        unlimited_friends: "enabled",
        priority_support: "enabled",
        profile_badge: "enabled",
        remove_ads: "enabled",
        video: "enabled",
        custom_widget_frames: "enabled",
        streak_recovery: "enabled",
        camera_filter: "enabled", // custom
        camera_filters: "enabled", // custom
        filters: "enabled", // custom
        ai_filters: "enabled", // custom
        ai_filter: "enabled", // custom
        likeness: "enabled", // custom
        ai_likeness: "enabled", // custom
        create_likeness: "enabled", // custom
        likeness_creation: "enabled", // custom
        face_filter: "enabled", // custom
        face_filters: "enabled", // custom
        ai_styles: "enabled", // custom
        ai_style: "enabled", // custom
        avatars: "enabled", // custom
        avatar: "enabled" // custom
    }),
    upsell_features: JSON.stringify({
        app_icon_picker: true,
        camera_roll: true,
        camera_theme: true,
        locket_views: true,
        remove_ads: true,
        custom_widget_frames: true
    }),
    paywall_presentation_config: JSON.stringify({
        uid: "v1_no_popup",
        onboarding: false,
        after_sent_moment: false,
        on_foreground: false,
        interval: 2592000,
        profile_banner: true
    }),

    // Tắt quảng cáo & tracking
    history_ads_mode: "off",
    history_ads_prefetch_count: "0",
    history_ads_prefetch_immediate: "false",
    history_ads_prefetch_reroute: "false",
    history_ads_dynamic_insertion: "false",
    history_ads_refresh_prefetch_on_foreground: "false",
    history_ads_floor_price: "0",
    history_ads_floor_price_att: "0",
    history_ad_log_displayed_on_background: "false",
    log_opened_history_to_amplitude: "false",
    sentry_sample_rate: "0",
    sentry_network_tracing: "false",
    sentry_performance_tracking: "false",
    sentry_trace_sample_rate: "0",
    sentry_profiles_sample_rate: "0",

    // Camera / Camera Roll / Live Photos
    camera: JSON.stringify({
        ultra_wide: true,
        lanczos: true,
        flash_button: true,
        volume_button: true,
        telephoto: true,
        srgb: true,
        gold_max_duration: 60.0,
        max_duration: 60.0,
        video_max_duration: 60.0,
        quality_mbps: 0.9,
        video_sound_enabled: true,
        microphone_enabled: true,
        audio_enabled: true,
        goldMaxDuration: 60.0, // custom
        maxDuration: 60.0, // custom
        videoMaxDuration: 60.0, // custom
        duration: 60.0, // custom
        ultraWide: true, // custom
        volumeButton: true, // custom
        qualityMbps: 0.9, // custom
        camera_microphone_enabled: true // custom
    }),
    camera_roll: JSON.stringify({
        enabled: true,
        flash_button: true,
        video_enabled: true,
        video_upload_enabled: true,
        longer_videos_enabled: true,
        gold_max_duration: 60.0,
        max_duration: 60.0,
        video_max_duration: 60.0,
        trim_max_duration: 60.0,
        quality_mbps: 0.9,
        video_sound_enabled: true,
        microphone_enabled: true,
        audio_enabled: true,
        goldMaxDuration: 60.0, // custom
        videoMaxDuration: 60.0, // custom
        maxDuration: 60.0, // custom
        trimMaxDuration: 60.0, // custom
        camera_roll_max_duration: 60.0, // custom
        cameraRollMaxDuration: 60.0, // custom
        max_video_duration: 60.0, // custom
        maxVideoDuration: 60.0, // custom
        duration: 60.0, // custom
        qualityMbps: 0.9, // custom
        sound_enabled: true, // custom
        trimmer: {
            max_duration: 60.0,
            gold_max_duration: 60.0
        }
    }),
    live_photos: JSON.stringify({
        capture: true,
        viewing: true,
        catch_up: true,
        widget_looping_mode: "never"
    }),

    // Overlays sạch từ templateVersion 7290
    overlay_items: JSON.stringify([
        {
            section: "General",
            items: [
                { overlay_id: "caption:standard", source: "local", caption: { type: "standard" }, sort_order: 0 },
                { overlay_id: "caption:color_palette", source: "local", caption: { type: "color_palette" }, sort_order: 1 },
                { overlay_id: "caption:review", source: "local", caption: { type: "review" }, sort_order: 2 },
                { overlay_id: "caption:music", source: "local", caption: { type: "music" }, sort_order: 3 },
                { overlay_id: "caption:location", source: "local", caption: { type: "location" }, sort_order: 4 },
                { overlay_id: "caption:weather", source: "local", caption: { type: "weather" }, sort_order: 5 },
                { overlay_id: "caption:time", source: "local", caption: { type: "time" }, sort_order: 6 },
                { overlay_id: "caption:streak", source: "local", caption: { type: "streak" }, sort_order: 7 },
                { overlay_id: "caption:star_sign", source: "local", caption: { type: "star_sign" }, sort_order: 8 }
            ]
        },
        {
            section: "Decorative",
            items: [
                { overlay_id: "caption:party_time", source: "remote", caption: { background: { colors: ["#5EFFF5", "#FCFF57"] }, icon: { data: "🪩", type: "emoji" }, max_lines: 1, text: "Party Time!", localized_text: { en: "Party Time!", ko: "파티 타임!", ar: "وقت الحفلة!", vi: "Quẩy thôi!" }, text_color: "#000000E6", type: "static_content" }, sort_order: 9 },
                { overlay_id: "caption:locket_count", source: "local", caption: { type: "locket_count" }, sort_order: 10 },
                { overlay_id: "caption:good_morning", source: "remote", daily_start_hour: 5, daily_end_hour: 10, caption: { background: { colors: ["#EF7402", "#EABF0F"] }, icon: { data: "☀️", type: "emoji" }, max_lines: 1, text: "Good morning", localized_text: { en: "Good morning", ko: "좋은 아침", ar: "صباح الخير", vi: "Chào ngày mới nè" }, text_color: "#FFFFFFE5", type: "static_content" }, sort_order: 11 },
                { overlay_id: "caption:goodnight", source: "remote", daily_start_hour: 19.5, daily_end_hour: 24, caption: { background: { colors: ["#370C6F", "#575CD4"] }, icon: { data: "🌙", type: "emoji" }, max_lines: 1, text: "Goodnight", localized_text: { en: "Goodnight", ko: "잘 자", ar: "مساء الخير", vi: "Ngủ ngon" }, text_color: "#FFFFFFE6", type: "static_content" }, sort_order: 12 },
                { overlay_id: "caption:ootd", source: "remote", caption: { background: { colors: ["#FFFFFF", "#DBDBDB"] }, icon: { data: "🕶", type: "emoji" }, max_lines: 1, text: "OOTD", text_color: "#101010E6", type: "static_content" }, sort_order: 13 },
                { overlay_id: "caption:miss_you", source: "remote", caption: { background: { colors: ["#EC0C00", "#FF493F"] }, icon: { data: "🥰", type: "emoji" }, max_lines: 1, text: "Miss you", localized_text: { en: "Miss you", ko: "보고 싶어", ar: "أشتاق إليك", vi: "Nhớ quá trờiii" }, text_color: "#FFFFFFDB", type: "static_content" }, sort_order: 14 }
            ]
        },
        {
            section: "More+",
            items: [
                { overlay_id: "caption:quote", source: "local", caption: { type: "quote" } },
                { overlay_id: "caption:breaking_news", source: "local", caption: { type: "breaking_news" } },
                { overlay_id: "caption:music_recognition", source: "local", caption: { type: "music_recognition" } },
                { overlay_id: "caption:add_location", source: "local", caption: { type: "add_location" } },
                { overlay_id: "caption:steps", source: "local", caption: { type: "steps" } },
                { overlay_id: "caption:fitness", source: "local", caption: { type: "fitness" } },
                { overlay_id: "caption:status", source: "local", caption: { type: "status" } },
                { overlay_id: "caption:poll", source: "local", caption: { type: "poll" } },
                { overlay_id: "caption:link", source: "local", caption: { type: "link" } },
                { overlay_id: "caption:campaign_phrase_bank", source: "local", caption: { type: "campaign_phrase_bank" } } // custom
            ]
        }
    ])
});


// ============================================================
// 2.5. CUSTOM ENTRIES (bổ sung từ locket_firebase_response_v2.js)
// ============================================================
Object.assign(obj.entries, {
    "workout_caption_enabled": "true", // custom
    "steps_caption_enabled": "true", // custom
    "caption_interaction_tips_enabled": "true", // custom
    "overlay_carousel_scroll_loop_enabled": "true", // custom
    "review_caption_location_enabled": "true", // custom
    "camera_filter_enabled": "true", // custom
    "camera_filters_enabled": "true", // custom
    "filters_enabled": "true", // custom
    "ai_filters_enabled": "true", // custom
    "camera_filter_sheet_enabled": "true", // custom
    "camera_filter_picker_enabled": "true", // custom
    "camera_ai_filters_enabled": "true", // custom
    "likeness_enabled": "true", // custom
    "ai_likeness_enabled": "true", // custom
    "create_likeness_enabled": "true", // custom
    "likeness_creation_enabled": "true", // custom
    "camera_filter_likeness_enabled": "true", // custom
    "camera_likeness_enabled": "true", // custom
    "face_filters_enabled": "true", // custom
    "face_filter_enabled": "true", // custom
    "ai_styles_enabled": "true", // custom
    "feature_discovery_popup_config": "{\"tag\":\"LOCKET GOLD VIP\",\"tag_gradient\":true,\"tag_style\":\"gold_gradient\",\"title\":\"Đã Kích Hoạt 💛\",\"feature_set\":[{\"title\":\"Locket VIP ✨\",\"body\":\"Quay video 30s • AI & Photobooth • Khung & Caption VIP\",\"imageURL\":\"https://raw.githubusercontent.com/Xwuan19/locket-gold-hub/main/shadowrocket/assets/locket_gold.jpg\"}],\"primary_button_title\":\"Bắt Đầu\",\"campaign\":\"locket_gold_welcome_v3\",\"start_at\":\"2020-01-01T00:00:00\",\"end_at\":\"2099-12-31T23:59:59\",\"use_local_time_zone\":true}", // custom
    "history_ads_debug_menu": "false", // custom
    "sheet_filters_selectable": "true", // custom
    "camera_roll_video_enabled": "true", // custom
    "camera_roll_video_upload_enabled": "true", // custom
    "internal_camera_roll_video_upload_enabled": "true", // custom
    "longer_camera_roll_videos_enabled": "true", // custom
    "camera_roll_longer_videos_enabled": "true", // custom
    "longer_video_enabled": "true", // custom
    "longer_videos_enabled": "true", // custom
    "video_enabled": "true", // custom
    "video_trimmer_enabled": "true", // custom
    "camera_roll_video_max_duration": "60.0", // custom
    "camera_roll_max_duration": "60.0", // custom
    "camera_roll_duration": "60.0", // custom
    "camera_roll_video_trim_max_duration": "60.0", // custom
    "camera_roll_trim_max_duration": "60.0", // custom
    "video_trimmer_max_duration": "60.0", // custom
    "video_trim_max_duration": "60.0", // custom
    "trim_max_duration": "60.0", // custom
    "max_video_duration": "60.0", // custom
    "video_max_duration": "60.0", // custom
    "video_duration": "60.0", // custom
    "longer_video_duration": "60.0", // custom
    "longer_video_max_duration": "60.0", // custom
    "camera_video_max_duration": "60.0", // custom
    "camera_max_duration": "60.0", // custom
    "max_recording_duration": "60.0", // custom
    "recording_max_duration": "60.0", // custom
    "gold_max_duration": "60.0", // custom
    "goldMaxDuration": "60.0", // custom
    "camera_roll_video_max_duration_sec": "60", // custom
    "camera_roll_max_duration_sec": "60", // custom
    "video_max_duration_sec": "60", // custom
    "trim_max_duration_sec": "60", // custom
    "video_quality_mbps": "0.9", // custom
    "video_sound_enabled": "true", // custom
    "video_audio_enabled": "true", // custom
    "microphone_enabled": "true", // custom
    "camera_microphone_enabled": "true", // custom
    "camera_roll_video_sound_enabled": "true", // custom
    "audio_session_deactivation_enabled": "true", // custom
    "audio_enabled": "true", // custom
    "sound_enabled": "true", // custom
    "record_audio_enabled": "true", // custom
    "soft_friend_limit_threshold_count": "999999", // custom
    "signup_max_friends_count": "999999", // custom
    "friend_limit_geo_override": "{\"experiments\":{},\"area_code_overrides\":{}}", // custom
    "friends_sheet_locket_count_config": "{\"items\":[{\"threshold\":0,\"icon_name\":\"heart\"},{\"threshold\":1,\"icon_name\":\"heart.fill\"},{\"threshold\":10,\"emoji\":\"🤍\"},{\"threshold\":100,\"emoji\":\"💛\"},{\"threshold\":500,\"emoji\":\"❤️‍🔥\"},{\"threshold\":1000,\"emoji\":\"🌟🫶🌟\"},{\"threshold\":2000,\"emoji\":\"✨💟✨\"},{\"threshold\":5000,\"emoji\":\"⚡️😵‍💫⚡\"},{\"threshold\":10000,\"emoji\":\"✨⚡️😱⚡✨\"}]}", // custom
    "friend_locket_count_config": "{\"items\":[{\"threshold\":0,\"icon_name\":\"heart\"},{\"threshold\":1,\"icon_name\":\"heart.fill\"},{\"threshold\":10,\"emoji\":\"🤍\"},{\"threshold\":100,\"emoji\":\"💛\"},{\"threshold\":500,\"emoji\":\"❤️‍🔥\"},{\"threshold\":1000,\"emoji\":\"✨💗✨\"},{\"threshold\":2000,\"emoji\":\"✨️⭐️✨\"},{\"threshold\":5000,\"emoji\":\"✨💎✨\"},{\"threshold\":10000,\"emoji\":\"✨🔐💛✨\"}]}", // custom
    "prompt_contact_permissions_on_search": "true", // custom
    "populate_phone_numbers_from_suggest_friends": "true", // custom
    "hide_invite_links": "false", // custom
    "hide_skip_contacts": "true", // custom
    "show_invite_suggestions": "true", // custom
    "show_no_friends_bottom_sheet": "false", // custom
    "signup_allow_skip_add_friends": "true", // custom
    "notify_moment_views": "true", // custom
    "groups_enabled": "true", // custom
    "send_to_self_only_mode": "always_enabled", // custom
    "locket_yearbook_story_sharing_encouraged": "true", // custom
    "rollcall_confirm_skip_tagging": "false", // custom
    "rollcall_tap_to_tag_enabled": "false", // custom
    "widget_frame_event_max_images": "5", // custom
    "ios_widget_frame_event_enabled": "true", // custom
    "widget_frame_event_enabled": "true", // custom
    "widget_frame_event": "{\"uid\":\"midautumn_2026\",\"url\":\"https://i.ibb.co/1Yt1Dzzy/Shin-chan-1.png\",\"use_local_time_zone\":true,\"placement\":\"below\",\"start_at\":\"2020-01-01T00:00:00\",\"end_at\":\"2099-12-31T23:59:59\"}", // custom
    "custom_widget_frames": "enabled", // custom
    "custom_widget_frames_enabled": "true", // custom
    "live_activity_onboarding": "true", // custom
    "live_activity_onboarding_variant": "friending", // custom
    "register_live_activity_push_to_start_token": "true", // custom
    "live_activity_remove_stale_start_token": "true", // custom
    "prompt_notification_permissions_after_friending": "true", // custom
    "journal_activity_bar_enabled": "true", // custom
    "journal_settings": "{\"debug_menu_enabled\":false,\"focus_animation\":true,\"compact_header\":true,\"friends_button\":true,\"reverse_scroll_direction\":false,\"streak_visualization\":true,\"streak_visualization_style\":\"gradient\",\"streak_header_minimum_count\":0,\"streak_visualization_minimum_count\":2,\"overlay_indicators\":{\"location\":true,\"music\":true,\"static_content\":true,\"weather\":true}}", // custom
    "efficient_history_cache_invalidation": "true", // custom
    "refresh_interval": "60", // custom
    "firestore_refresh_v2": "true", // custom
    "keychain_access_retries": "true", // custom
    "blocked_users_cached_sync_enabled": "true", // custom
    "join_testflight_enabled": "true", // custom
    "privacy_choices_setting": "true", // custom
    "request_att_permission": "true", // custom
    "invite_link_preview_variant": "4", // custom
    "share_history_prompt_enabled": "false", // custom
    "persist_onboarding_step": "true", // custom
    "onboarding_contact_permission_step": "true", // custom
    "overlay_navigator_enabled": "true", // custom
    "overlay_dynamic_captions": "[\"standard\",\"poll\",\"color_palette\",\"review\",\"music\",\"location\",\"weather\",\"time\",\"streak\",\"star_sign\",\"party_time\",\"locket_count\",\"good_morning\",\"goodnight\",\"ootd\",\"miss_you\"]" // custom
});

// ============================================================
// 3. RESPONSE HEADERS: KHÔNG CACHE (giữ nguyên các header khác)
// ============================================================
var responseHeaders = (typeof $response !== "undefined" && $response && $response.headers)
    ? Object.assign({}, $response.headers)
    : {};
responseHeaders["Cache-Control"] = "no-store, no-cache, must-revalidate, max-age=0";
responseHeaders["Pragma"] = "no-cache";
responseHeaders["Expires"] = "0";

$done({ headers: responseHeaders, body: JSON.stringify(obj) });
