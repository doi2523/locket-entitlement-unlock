/**
 * @file locket_firebase_response.js
 * Locket VIP - Firebase Remote Config Override Engine (Video 30s + AI Filters & Photobooth)
 * 100% Aligned with NightmarketServer production-verified baseline
 */
// ============================================================
// Locket Remote Config Rewrite
// Endpoint: firebaseremoteconfig.googleapis.com

// ============================================================
// 🎨 BỘ SƯU TẬP WIDGET FRAME VIP (CHỌN KHUNG BẠN THÍCH DƯỚI ĐÂY)
// 1. "royal_gold" : Khung Hoàng Gia VIP Gold (MẶC ĐỊNH - viền vàng sang trọng trên widget)
// 2. "daily"      : Tự động đổi khung theo ngày trong tuần (Thứ 2 - CN)
// 3. "lowg"       : Low G - 'L2K' The Album (Windows 95/98 Retro UI)
// 4. "kitty_shin" : Hello Kitty & Shin-chan (Cute Pink Retro Gingham)
// 5. "citopia"    : Citopia Y2K (Metallic Chrome Organic Fluid)
// 6. "halloween"  : Cute Ghost & Pumpkin (Halloween)
// 7. "random"     : Tự động đổi ngẫu nhiên mỗi lần mở app
// ============================================================
var SELECTED_FRAME = "shin_chan";

var FRAME_CATALOG = {
    shin_chan: {
        uid: "midautumn_2026",
        url: "https://i.ibb.co/1Yt1Dzzy/Shin-chan-1.png",
        placement: "below"
    },
    royal_gold: {
        uid: "midautumn_2026",
        url: "https://cdn.jsdelivr.net/gh/doi2523/locket-entitlement-unlock@main/assets/frames/frame_royal_gold.png",
        placement: "below"
    },
    kitty_shin: {
        uid: "midautumn_2026",
        url: "https://cdn.jsdelivr.net/gh/doi2523/locket-entitlement-unlock@main/assets/frames/frame_kitty_shinchan.png",
        placement: "below"
    },
    halloween: {
        uid: "midautumn_2026",
        url: "https://i.postimg.cc/HsLkTkmm/locket-halloween-frame-transparent.png",
        placement: "below"
    },
    lowg: {
        uid: "midautumn_2026",
        url: "https://cdn.jsdelivr.net/gh/doi2523/locket-entitlement-unlock@main/assets/frames/frame_lowg_l2k.png",
        placement: "below"
    },
    citopia: {
        uid: "midautumn_2026",
        url: "https://cdn.jsdelivr.net/gh/doi2523/locket-entitlement-unlock@main/assets/frames/frame_citopia_y2k.png",
        placement: "below"
    }
};

var DAILY_FRAMES = {
    1: { uid: "frame_mon_galaxy_cat", url: "https://i.ibb.co/84j69JnV/frame-mon-640.png" },
    2: { uid: "frame_tue_mecha_dragon", url: "https://i.ibb.co/fVQvW41Z/frame-tue-640.png" },
    3: { uid: "frame_wed_bamboo_rabbit_v2", url: "https://i.ibb.co/Lzv9bQbJ/frame-wed-640.png" },
    4: { uid: "frame_thu_baby_bear_v2", url: "https://i.ibb.co/8wWQF1R/frame-thu-640.png" },
    5: { uid: "frame_fri_astro_boy", url: "https://i.ibb.co/VYmyDN1g/frame-fri-640.png" },
    6: { uid: "frame_sat_cyber_cat", url: "https://i.ibb.co/wFdwxy9w/frame-sat-640.png" },
    0: { uid: "frame_sun_robot_gamer", url: "https://i.ibb.co/d4vFGDw2/frame-sun-640.png" }
};

function getActiveFrame() {
    if (SELECTED_FRAME === "daily") {
        var nowUtc = new Date();
        var vnTime = new Date(nowUtc.getTime() + (7 * 60 * 60 * 1000));
        var dayFrame = DAILY_FRAMES[vnTime.getUTCDay()] || DAILY_FRAMES[1];
        return {
            uid: dayFrame.uid + "_" + vnTime.getUTCFullYear() + "_" + (vnTime.getUTCMonth() + 1) + "_" + vnTime.getUTCDate(),
            url: dayFrame.url,
            placement: "below"
        };
    }
    if (SELECTED_FRAME === "random") {
        var keys = Object.keys(FRAME_CATALOG);
        var randomKey = keys[Math.floor(Math.random() * keys.length)];
        return FRAME_CATALOG[randomKey];
    }
    return FRAME_CATALOG[SELECTED_FRAME] || FRAME_CATALOG["royal_gold"];
}

var currentFrame = getActiveFrame();

var ua = "";
if (typeof $request !== "undefined" && $request && $request.headers) {
    ua = $request.headers["User-Agent"] || $request.headers["user-agent"] || "";
}

var obj = {};
try {
    obj = typeof $response.body === "string" ? JSON.parse($response.body) : ($response.body || {});
} catch (e) {
    obj = {};
}

obj.state = "UPDATE";
obj.templateVersion = String(Date.now());
obj.Attention = "Locket VIP Activated (Video 30s + AI Filters + Photobooth)!";
obj.entries = obj.entries || {};
obj.entries.cache_ttl_seconds = "0";
obj.entries.client_cache_ttl_sec = "0";

// ============================================================
// 1. CẤU HÌNH GOLD, FEATURE GATES & PAYWALL
// ============================================================
    Object.assign(obj.entries, {
        feature_gates: JSON.stringify({
            app_icon_picker: "enabled",
            camera_roll: "enabled",
            camera_theme: "enabled",
            locket_views: "enabled",
            long_captions: "enabled",
            longer_video: "enabled",
            unlimited_friends: "enabled",
            priority_support: "enabled",
            profile_badge: "enabled",
            remove_ads: "enabled",
            video: "enabled",
            custom_widget_frames: "enabled",
            streak_recovery: "enabled",
            longer_videos: "enabled",
            longer_camera_roll_videos: "enabled",
            camera_roll_video: "enabled",
            camera_roll_video_upload: "enabled",
            camera_roll_longer_videos: "enabled",
            video_trimmer: "enabled",
            camera_filter: "enabled",
            camera_filters: "enabled",
            camera_filter_sheet: "enabled",
            filters: "enabled",
            ai_filters: "enabled",
            ai_filter: "enabled",
            likeness: "enabled",
            ai_likeness: "enabled",
            create_likeness: "enabled",
            likeness_creation: "enabled",
            face_filter: "enabled",
            face_filters: "enabled",
            ai_styles: "enabled",
            ai_style: "enabled",
            avatars: "enabled",
            avatar: "enabled"
        }),
        camera_filter_enabled: "true",
        camera_filters_enabled: "true",
        filters_enabled: "true",
        ai_filters_enabled: "true",
        camera_filter_sheet_enabled: "true",
        camera_filter_picker_enabled: "true",
        camera_ai_filters_enabled: "true",
        likeness_enabled: "true",
        ai_likeness_enabled: "true",
        create_likeness_enabled: "true",
        likeness_creation_enabled: "true",
        camera_filter_likeness_enabled: "true",
        camera_likeness_enabled: "true",
        face_filters_enabled: "true",
        face_filter_enabled: "true",
        ai_styles_enabled: "true",
        upsell_features: JSON.stringify({
            app_icon_picker: true,
            camera_roll: true,
            camera_theme: true,
            locket_views: true,
            remove_ads: true,
            custom_widget_frames: true
        }),
        paywall_presentation_config: JSON.stringify({
            uid: "paywall_testflight",
            onboarding: false,
            after_sent_moment: false,
            on_foreground: false,
            interval: 2592000,
            profile_banner: true
        }),
        feature_discovery_popup_config: JSON.stringify({
            tag: "LOCKET GOLD VIP",
            tag_gradient: true,
            tag_style: "gold_gradient",
            title: "Đã Kích Hoạt 💛",
            feature_set: [
                {
                    title: "Locket VIP ✨",
                    body: "Quay video 30s • AI & Photobooth • Khung & Caption VIP",
                    imageURL: "https://raw.githubusercontent.com/doi2523/locket-entitlement-unlock/main/assets/locket_gold.jpg"
                }
            ],
            primary_button_title: "Bắt Đầu",
            campaign: "locket_gold_welcome_v3",
            start_at: "2020-01-01T00:00:00",
            end_at: "2099-12-31T23:59:59",
            use_local_time_zone: true
        }),
        android_subscribe_gold_button_enabled: "false",
        profile_badge_visible: "true",
        lunar_new_year_app_icon_enabled: "true",
        
    });

    // ============================================================
    // 2. CHẶN QUẢNG CÁO & TẮT TRACKING (SENTRY)
    // ============================================================
    Object.assign(obj.entries, {
        history_ads_mode: "off",
        history_ads_prefetch_count: "0",
        history_ads_prefetch_immediate: "false",
        history_ads_prefetch_reroute: "false",
        history_ads_dynamic_insertion: "false",
        history_ads_refresh_prefetch_on_foreground: "false",
        history_ads_floor_price: "0",
        history_ads_floor_price_att: "0",
        history_ad_log_displayed_on_background: "false",
        history_ads_debug_menu: "false",
        sentry_sample_rate: "0",
        sentry_network_tracing: "false",
        sentry_performance_tracking: "false",
        sentry_trace_sample_rate: "0",
        sentry_profiles_sample_rate: "0"
    });

    // ============================================================
    // 3. CAMERA, VIDEO, FILTERS & UPLOAD QUALITY (QUAY & UP 30S CÓ TIẾNG)
    // ============================================================
    Object.assign(obj.entries, {
        camera: JSON.stringify({
            gold_max_duration: 60.0,
            goldMaxDuration: 60.0,
            max_duration: 60.0,
            maxDuration: 60.0,
            video_max_duration: 60.0,
            videoMaxDuration: 60.0,
            duration: 60.0,
            ultra_wide: true,
            ultraWide: true,
            volume_button: true,
            volumeButton: true,
            flash_button: true,
            telephoto: true,
            srgb: true,
            lanczos: true,
            quality_mbps: 0.9,
            qualityMbps: 0.9,
            video_sound_enabled: true,
            microphone_enabled: true,
            camera_microphone_enabled: true,
            audio_enabled: true
        }),
        camera_roll: JSON.stringify({
            enabled: true,
            video_enabled: true,
            video_upload_enabled: true,
            longer_videos_enabled: true,
            gold_max_duration: 60.0,
            goldMaxDuration: 60.0,
            video_max_duration: 60.0,
            videoMaxDuration: 60.0,
            max_duration: 60.0,
            maxDuration: 60.0,
            trim_max_duration: 60.0,
            trimMaxDuration: 60.0,
            camera_roll_max_duration: 60.0,
            cameraRollMaxDuration: 60.0,
            max_video_duration: 60.0,
            maxVideoDuration: 60.0,
            duration: 60.0,
            quality_mbps: 0.9,
            qualityMbps: 0.9,
            flash_button: true,
            video_sound_enabled: true,
            microphone_enabled: true,
            audio_enabled: true,
            sound_enabled: true,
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
    });

    // ============================================================
    // CAMERA FILTER CONFIG (chính gốc từ templateVersion 7293)
    // ============================================================
    Object.assign(obj.entries, {
        camera_filter_config: "{\"picker_filters\":[\"looks_maxxing\",\"giraffe\",\"blonde_bleached\"],\"remote_filters\":[],\"promo\":{\"uid\":\"us_rollout\",\"title\":{\"en\":\"Add a Look\"}},\"sheet_filters\":[{\"title\":{\"en\":\"Goofy\"},\"filter_ids\":[\"okay_wig\",\"influencer\",\"looks_maxxing\",\"toothless\",\"bye_brows\"]},{\"title\":{\"en\":\"Looks\"},\"filter_ids\":[\"bowling_ball\",\"blonde_bleached\",\"beard\",\"bob_cut\",\"buns\",\"tatted\",\"mohawk\",\"braces\",\"bye_brows\"]},{\"title\":{\"en\":\"Celebrate\"},\"filter_ids\":[\"slimed\",\"princess\",\"disco_lights\",\"cash_money\",\"happy_birthday\"]},{\"title\":{\"en\":\"Cute\"},\"filter_ids\":[\"cutesy\",\"sticker_face\",\"flower_crown\",\"love_bug\"]},{\"title\":{\"en\":\"Costumes\"},\"filter_ids\":[\"wedding\",\"cowboy_cowgirl\",\"giraffe\",\"clown\"]},{\"title\":{\"en\":\"Holidays\"},\"filter_ids\":[\"easter_bunney_cutout\",\"easter_chick_cutout\",\"bearded\",\"leprechaun\",\"lucky_face\",\"sweet_hearts\",\"elf_cutout\",\"santa_cutout\",\"frosty\"]}],\"show_filter_button\":true,\"allows_custom_filters\":false,\"open_sheet_immediately\":true,\"sheet_enabled\":true}",
        celebrity_camera_filter_config: "{\"celebrity_uid\":\"Hoil4BVxfrVALhV9DAb7i4dqyO62\",\"camera_filter_config\":{\"picker_filters\":[\"dune\"],\"remote_filters\":[{\"uid\":\"dune\",\"name\":\"Arrakis Glow\",\"prompt\":\"backend\",\"style\":\"cutout\",\"colors\":[\"#662F00\"],\"icon\":{\"url\":\"https://storage.googleapis.com/locket-public/camera_filters/icons/Arrakis_Glow_Look_icon.png\"},\"overlay\":true,\"overlay_image_url\":\"https://storage.googleapis.com/locket-public/camera_filters/icons/post_capture_dune_look_icon.png\"}],\"promo\":{\"uid\":\"dune\",\"title\":{\"en\":\"Try Arrakis Glow\"}},\"sheet_filters\":[{\"title\":{\"en\":\"Dune\"},\"filter_ids\":[\"dune\"]},{\"title\":{\"en\":\"Goofy\"},\"filter_ids\":[\"okay_wig\",\"influencer\",\"looks_maxxing\",\"toothless\",\"bye_brows\"]},{\"title\":{\"en\":\"Looks\"},\"filter_ids\":[\"bowling_ball\",\"blonde_bleached\",\"beard\",\"bob_cut\",\"buns\",\"tatted\",\"mohawk\",\"braces\",\"bye_brows\"]},{\"title\":{\"en\":\"Celebrate\"},\"filter_ids\":[\"slimed\",\"princess\",\"disco_lights\",\"cash_money\",\"happy_birthday\"]},{\"title\":{\"en\":\"Cute\"},\"filter_ids\":[\"cutesy\",\"sticker_face\",\"flower_crown\",\"love_bug\"]},{\"title\":{\"en\":\"Costumes\"},\"filter_ids\":[\"wedding\",\"cowboy_cowgirl\",\"giraffe\",\"clown\"]},{\"title\":{\"en\":\"Holidays\"},\"filter_ids\":[\"easter_bunney_cutout\",\"easter_chick_cutout\",\"bearded\",\"leprechaun\",\"lucky_face\",\"sweet_hearts\",\"elf_cutout\",\"santa_cutout\",\"frosty\"]}],\"show_filter_button\":true,\"allows_custom_filters\":false,\"open_sheet_immediately\":false,\"sheet_enabled\":true}}",
        sheet_filters_selectable: "true",
        camera_roll_preview_enabled: "true",
        camera_roll_video_enabled: "true",
        camera_roll_video_upload_enabled: "true",
        internal_camera_roll_video_upload_enabled: "true",
        longer_camera_roll_videos_enabled: "true",
        camera_roll_longer_videos_enabled: "true",
        longer_video_enabled: "true",
        longer_videos_enabled: "true",
        video_enabled: "true",
        video_trimmer_enabled: "true",
        camera_roll_video_max_duration: "60.0",
        camera_roll_max_duration: "60.0",
        camera_roll_duration: "60.0",
        camera_roll_video_trim_max_duration: "60.0",
        camera_roll_trim_max_duration: "60.0",
        video_trimmer_max_duration: "60.0",
        video_trim_max_duration: "60.0",
        trim_max_duration: "60.0",
        max_video_duration: "60.0",
        video_max_duration: "60.0",
        video_duration: "60.0",
        longer_video_duration: "60.0",
        longer_video_max_duration: "60.0",
        camera_video_max_duration: "60.0",
        camera_max_duration: "60.0",
        max_recording_duration: "60.0",
        recording_max_duration: "60.0",
        gold_max_duration: "60.0",
        goldMaxDuration: "60.0",
        camera_roll_video_max_duration_sec: "60",
        camera_roll_max_duration_sec: "60",
        video_max_duration_sec: "60",
        trim_max_duration_sec: "60",
        video_quality_mbps: "0.9",
        video_sound_enabled: "true",
        video_audio_enabled: "true",
        microphone_enabled: "true",
        camera_microphone_enabled: "true",
        camera_roll_video_sound_enabled: "true",
        audio_session_deactivation_enabled: "true",
        audio_enabled: "true",
        sound_enabled: "true",
        record_audio_enabled: "true",
        zoom_enabled: "true",
        upload_main: "true",
        upload_main_image_quality: "1.0",
        upload_main_image_size: "1440",
        upload_thumbnail_image_quality: "1.0",
        upload_thumbnail_image_size: "1020"
    });

    // ============================================================
    // 4. BẠN BÈ, GIỚI HẠN & ĐỀ XUẤT KẾT BẠN
    // ============================================================
    Object.assign(obj.entries, {
        max_friends_count: "999999",
        friend_limit_mode: "0",
        soft_friend_limit_threshold_count: "999999",
        show_friend_limit_on_cam: "false",
        signup_max_friends_count: "999999",
        celebrity_inbox_limit: "999999",
        friend_limit_geo_override: JSON.stringify({ experiments: {}, area_code_overrides: {} }),
        friends_sheet_locket_count_config: JSON.stringify({
            items: [
                { threshold: 0, icon_name: "heart" },
                { threshold: 1, icon_name: "heart.fill" },
                { threshold: 10, emoji: "🤍" },
                { threshold: 100, emoji: "💛" },
                { threshold: 500, emoji: "❤️‍🔥" },
                { threshold: 1000, emoji: "🌟🫶🌟" },
                { threshold: 2000, emoji: "✨💟✨" },
                { threshold: 5000, emoji: "⚡️😵‍💫⚡" },
                { threshold: 10000, emoji: "✨⚡️😱⚡✨" }
            ]
        }),
        friend_locket_count_config: JSON.stringify({
            items: [
                { threshold: 0, icon_name: "heart" },
                { threshold: 1, icon_name: "heart.fill" },
                { threshold: 10, emoji: "🤍" },
                { threshold: 100, emoji: "💛" },
                { threshold: 500, emoji: "❤️‍🔥" },
                { threshold: 1000, emoji: "✨💗✨" },
                { threshold: 2000, emoji: "✨️⭐️✨" },
                { threshold: 5000, emoji: "✨💎✨" },
                { threshold: 10000, emoji: "✨🔐💛✨" }
            ]
        }),
        new_friends_monitoring_enabled: "true",
        improved_friend_suggestions: "true",
        show_friend_suggestions_by_default: "true",
        emoji_friend_suggestions: "true",
        prompt_contact_permissions_on_search: "true",
        populate_phone_numbers_from_suggest_friends: "true",
        hide_friends_enabled: "true",
        hide_invite_links: "false",
        hide_skip_contacts: "true",
        show_all_contacts: "true",
        show_invite_suggestions: "true",
        show_no_friends_bottom_sheet: "false",
        signup_allow_skip_add_friends: "true"
    });

    // ============================================================
    // 5. MOMENTS, STREAK, CHAT & TƯƠNG TÁC
    // ============================================================
    try {
        var streak = JSON.parse(obj.entries.streak_config || "{}");
        streak.minimum_recovery_count = 0;
        streak.minimum_display_count = 0;
        obj.entries.streak_config = JSON.stringify(streak);
    } catch (e) {}

    Object.assign(obj.entries, {
        moment_views_enabled: "true",
        moment_views_v2: "true",
        record_moment_views: "true",
        notify_moment_views: "true",
        get_moment_views_as_cloud_function: "true",
        moment_reactions_v2: "true",
        chat_reactions_enabled: "true",
        conversation_reactions: "true",
        typing_indicators_enabled: "true",
        unsend_message_enabled: "true",
        reply_prototype_enabled: "true",
        messages_integration: "true",
        conversations_enabled: "true",
        fetch_moments_in_conversation: "true",
        hide_chat_button: "false",
        groups_enabled: "true",
        send_to_self_only_mode: "always_enabled",
        time_travel_rewind_v2_enabled: "true",
        calendar_delete_moment_enabled: "true",
        calendar_rewind_enabled: "false",
        locket_yearbook_story_sharing_encouraged: "true",
        rollcall_enabled: "true",
        rollcall_comment_actions: "true",
        rollcall_profile_button: "true",
        rollcall_prompt_export_after_share: "true",
        rollcall_confirm_skip_tagging: "false",
        rollcall_tap_to_tag_enabled: "false"
    });

    // ============================================================
    // 6. WIDGET, THÔNG BÁO & GIAO DIỆN (JOURNAL / PROFILE)
    // ============================================================
    Object.assign(obj.entries, {
        widget_frame_event_max_images: "5",
        android_widget_frame_event_enabled: "true",
        ios_widget_frame_event_enabled: "true",
        widget_frame_event_enabled: "true",
        widget_badge_enabled: "true",
        widget_badge_v2: "true",
        widget_stale_state_enabled: "false",
        widget_last_sent_indicator: "false",
        widget_sync_token_reload_mode: "clearTokenNever",
        widget_frame_event: JSON.stringify({
            uid: currentFrame.uid || "midautumn_2026",            
            url: currentFrame.url,
            use_local_time_zone: true,
            placement: currentFrame.placement || "below",
            start_at: "2020-01-01T00:00:00",
            end_at: "2099-12-31T23:59:59"
        }),
        custom_widget_frames: "enabled",
        custom_widget_frames_enabled: "true",
        live_activity_onboarding: "true",
        live_activity_onboarding_variant: "friending",
        register_live_activity_push_to_start_token: "true",
        live_activity_remove_stale_start_token: "true",
        notification_preferences_live_activities: "true",
        notification_preferences: "true",
        notification_reply_body_visible: "true",
        prompt_notification_permissions_after_friending: "true",
        activity_bar_enabled: "true",
        journal_activity_bar_enabled: "true",
        journal_settings: JSON.stringify({
            debug_menu_enabled: false,
            focus_animation: true,
            compact_header: true,
            friends_button: true,
            reverse_scroll_direction: false,
            streak_visualization: true,
            streak_visualization_style: "gradient",
            streak_header_minimum_count: 0,
            streak_visualization_minimum_count: 2,
            overlay_indicators: { location: true, music: true, static_content: true, weather: true }
        }),
        qr_code_config: JSON.stringify({ profile_enabled: true, scanning_enabled: true }),
        custom_profile_pics: "true",
        profile_menu_v2_enabled: "true"
    });

    // ============================================================
    // 7. HỆ THỐNG, CACHE & STORAGE CDN
    // ============================================================
    Object.assign(obj.entries, {
        cdn_domain_replacements: JSON.stringify({}),
        cdn_domain_replacements_video: "true",
        storage_bucket: "gs://locket-img",
        storage_bucket_video: "gs://locket-video",
        image_cache_max_age_sec: "157680000",
        image_cache_max_size: "400000000",
        history_cache_age_days: "1000",
        user_cache_max_age_sec: "691200",
        friends_cache_max_age_sec: "2592000",
        image_fetch_cache: "true",
        image_cache_use_shared: "true",
        use_doc_dir_for_image_cache: "true",
        efficient_history_cache_invalidation: "true",
        timestamp_based_history_fetches: "true",
        get_latest_moment_v2: "true",
        fetch_users_from_cloud_function: "true",
        refresh_interval: "60",
        firestore_refresh_v2: "true",
        firestore_refresh_v3: "true",
        keychain_access_retries: "true",
        blocked_users_cached_sync_enabled: "true",
        beta_features_enabled: "true",
        join_testflight_enabled: "true",
        safety_center: "true",
        help_center: "true",
        support_v2: "true",
        privacy_choices_setting: "true",
        request_att_permission: "true",
        invite_link_preview_variant: "4",
        share_history_config: JSON.stringify({ prompt_enabled: false, fetching_enabled: true }),
        share_history_prompt_enabled: "false",
        use_thumbnails_for_sharing: "true",
        use_thumbnails_in_timeline: "true",
        persist_onboarding_step: "true",
        onboarding_contact_permission_step: "true"
    });

    // ============================================================
    // 8. OVERLAY & CUSTOM CAPTIONS
    // ============================================================
    Object.assign(obj.entries, {
        overlay_navigator_enabled: "true",
        overlays_v2_config: JSON.stringify({ suggestions_enabled: true }),
        captions_enabled: "true",
        music_caption_enabled: "true",
        music_caption_song_preview_enabled: "true",
        link_caption_link_enabled: "true",
        overlay_dynamic_captions: JSON.stringify([
            "standard", "poll", "color_palette", "review", "music", "location",
            "weather", "time", "streak", "star_sign", "party_time", "locket_count",
            "good_morning", "goodnight", "ootd", "miss_you", "custom", "phunu_2010", "halloween_2026"
        ]),
        overlay_items: JSON.stringify([
            {
                section: "General",
                items: [
                    { overlay_id: "caption:standard", source: "local", caption: { type: "standard" } },
                    { overlay_id: "caption:color_palette", source: "local", caption: { type: "color_palette" } },
                    { overlay_id: "caption:review", source: "local", caption: { type: "review" } },
                    { overlay_id: "caption:music", source: "local", caption: { type: "music" } },
                    { overlay_id: "caption:location", source: "local", caption: { type: "location" } },
                    { overlay_id: "caption:weather", source: "local", caption: { type: "weather" } },
                    { overlay_id: "caption:time", source: "local", caption: { type: "time" } },
                    { overlay_id: "caption:streak", source: "local", caption: { type: "streak" } },
                    { overlay_id: "caption:star_sign", source: "local", caption: { type: "star_sign" } }
                ]
            },
            {
                section: "Decorative",
                items: [
                    { overlay_id: "caption:party_time", source: "remote", caption: { background: { colors: ["#5EFFF5", "#FCFF57"] }, icon: { data: "🪩", type: "emoji" }, max_lines: 1, text: "Party Time!", localized_text: { en: "Party Time!", ko: "파티 타임!", ar: "وقت الحفلة!", vi: "Quẩy thôi!" }, text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:locket_count", source: "local", caption: { type: "locket_count" } },
                    { overlay_id: "caption:good_morning", source: "remote", daily_start_hour: 5, daily_end_hour: 10, caption: { background: { colors: ["#EF7402", "#EABF0F"] }, icon: { data: "☀️", type: "emoji" }, max_lines: 1, text: "Good morning", localized_text: { en: "Good morning", ko: "좋은 아침", ar: "صباح الخير", vi: "Chào ngày mới nè" }, text_color: "#FFFFFFE5", type: "static_content" } },
                    { overlay_id: "caption:goodnight", source: "remote", daily_start_hour: 19.5, daily_end_hour: 24, caption: { background: { colors: ["#370C6F", "#575CD4"] }, icon: { data: "🌙", type: "emoji" }, max_lines: 1, text: "Goodnight", localized_text: { en: "Goodnight", ko: "잘 자", ar: "مساء الخير", vi: "Ngủ ngon" }, text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:ootd", source: "remote", caption: { background: { colors: ["#FFFFFF", "#DBDBDB"] }, icon: { data: "🕶", type: "emoji" }, max_lines: 1, text: "OOTD", text_color: "#101010E6", type: "static_content" } },
                    { overlay_id: "caption:miss_you", source: "remote", caption: { background: { colors: ["#EC0C00", "#FF493F"] }, icon: { data: "🥰", type: "emoji" }, max_lines: 1, text: "Miss you", localized_text: { en: "Miss you", ko: "보고 싶어", ar: "أشتاق إليك", vi: "Nhớ quá trờiii" }, text_color: "#FFFFFFDB", type: "static_content" } }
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
                    { overlay_id: "caption:alt_text", source: "local", caption: { type: "alt_text" } },
                    { overlay_id: "caption:camera_filter", source: "local", caption: { type: "camera_filter" } },
                    { overlay_id: "caption:campaign_phrase_bank", source: "local", caption: { type: "campaign_phrase_bank" } } // custom
                ]
            }
        ])
    });

// ============================================================
// BỔ SUNG TỪ BẢN SAO locket-entitlement-unlock (233 entries)
// ============================================================
var extraFromBackup = {
    "add_friends_button_style": "1",
    "amplitude_session_tracking": "false",
    "android_add_widget_button_on_home": "true",
    "android_appcheck_enabled": "true",
    "android_conversations_enabled": "false",
    "android_enable_new_history_provider": "true",
    "android_enable_widget_pinning": "true",
    "android_foreground_service_enabled": "true",
    "android_friends_cache_optimization": "true",
    "android_friends_cache_threshold_ms": "7200000",
    "android_gallery_initial_num": "10",
    "android_gallery_window_size": "5",
    "android_get_latest_moment_v2": "true",
    "android_gold_subscription_override": "false",
    "android_history_ads_early_render_enabled": "false",
    "android_history_friend_card_enabled": "true",
    "android_history_manager_read_moments_db": "true",
    "android_history_manager_read_only_changes": "true",
    "android_history_manager_v2_threshold": "1000",
    "android_mark_moment_as_viewed": "true",
    "android_missed_moments_enabled": "true",
    "android_music_caption_send_enabled": "false",
    "android_overlay_items_enabled": "[\"standard\",\"time\",\"static_content\"]",
    "android_readops_amplitude_logging": "false",
    "android_rollcall_banner_config": "{\"display_mode\":\"off\",\"recurring_schedule\":null,\"profile_always\":false}",
    "android_stop_uploading_main_image": "true",
    "android_upload_main_image_quality": "0.7",
    "android_upload_main_image_size": "1440",
    "android_upload_thumbnail_image_quality": "0.7",
    "android_upload_thumbnail_image_size": "1020",
    "android_use_fetchuser": "true",
    "android_use_functions_v2": "true",
    "android_use_moments_from_snapshot": "true",
    "android_use_thumbnails_in_timeline": "true",
    "android_user_data_export_enabled": "false",
    "app_check_enabled": "true",
    "birthday_feature_config": "{\"profile_menu\":true,\"prompt_interval\":1209600,\"show_frame\":true}",
    "camera_styles_premium": "[]",
    "capture_classification_config": "{\"detection\":true,\"debug_caption\":false,\"expanded_sheet_legacy_support\":true,\"display_reaction_suggestions\":true}",
    "chat_mode": "5",
    "chat_read_receipts": "true",
    "chat_read_receipts_mark_as_delivered_extension": "true",
    "chat_websocket_url": "wss://api.locketcamera.com/wss_v2/chat",
    "clear_search_on_friend_add": "true",
    "clear_token_on_sign_out": "15",
    "conversation_config": "{\"v2\":true,\"refresh\":true}",
    "debug_section_in_profile_menu": "false",
    "firestore_amplitude_logging": "0",
    "firestore_google_analytics_logging": "true",
    "friends_cache_v2": "true",
    "functions_domains": "[\"https://api.locketcamera.com\"]",
    "functions_v2": "true",
    "groups_feature_mode": "enabled",
    "history_friend_card_enabled": "true",
    "history_manager_cache_validation_config": "{\"enabled\":true,\"valid_cache_threshold\":0.9,\"ttl_seconds\":7776000}",
    "history_manager_config": "{\"enabled\":true,\"pagination\":{\"enabled\":true,\"min_results\":48,\"limit\":24,\"users_filter\":true},\"legacy_cache\":\"disabled\",\"refresh_moments\":true}",
    "image_fetch_logging": "false",
    "image_upload_cache_control": "public, max-age=604800",
    "include_social_metadata_in_invite_link": "true",
    "navigation_style": "1",
    "navigation_v2_config": "{\"tab_bar\":true,\"nav_header\":true}",
    "overlays_config": "{\"legacy_captions_enabled\":true,\"send_enabled\":true,\"view_enabled\":true}",
    "parent_center": "true",
    "profile_friends_button": "{\"enabled\":true}",
    "purchases_enabled": "true",
    "purchases_entitlement": "Gold",
    "reaction_emoji": "[\"💛\",\"💖\",\"🥰\",\"😂\",\"🔥\",\"💋\"]",
    "server_driven_phone_auth": "true",
    "server_friend_suggestions": "true",
    "set_client_data_enabled": "true",
    "set_notification_token_function": "true",
    "upload_use_heif_main": "false",
    "upload_use_heif_thumbnail": "false",
    "upload_use_webp_main": "false",
    "upload_use_webp_thumbnail": "true",
    "use_custom_invite_link_interstitial": "true",
    "use_device_check_for_app_check": "true",
    "v2_refresh": "true",
    "video_upload_cache_control": "public, max-age=604800",
    "widget_auth_fix": "true",
    "widget_auth_fix_2": "true",
    "widget_indicator_duration": "100001",
    "widget_stale_state_duration": "604800",
    "log_opened_history_to_amplitude": "false",
    "workout_caption_enabled": "true",
    "steps_caption_enabled": "true",
    "caption_interaction_tips_enabled": "true",
    "overlay_carousel_scroll_loop_enabled": "true",
    "review_caption_location_enabled": "true",
    "android_camera_config": "{   \"video\": {     \"resolution\": \"HD_16_9\",     \"preview_width\": 1280,     \"preview_height\": 720,     \"output_size\": 720   },   \"photo\": {},   \"capture_method\": \"takeSnapshot\",   \"take_photo_api_levels\": {     \"min\": 34   },   \"exposure_bias_video\": 0,   \"shutter_sound\": \"off\" }",
    "android_flag_10": "0",
    "android_flag_11": "0",
    "android_flag_12": "0",
    "android_flag_2": "0",
    "android_flag_3": "0",
    "android_flag_4": "0",
    "android_flag_5": "0",
    "android_flag_6": "0",
    "android_flag_7": "0",
    "android_flag_8": "0",
    "android_flag_9": "0",
    "android_report_problem_suggestions": "[{\"uid\":\"widget_not_updating\",\"title\":{\"en\":\"My Locket widget isn't updating\"},\"help_center_url\":\"https://help.locket.com/en/articles/5859739-my-locket-widget-isn-t-updating\"},{\"uid\":\"issues_adding_friends\",\"title\":{\"en\":\"Issues adding friends\"},\"help_center_url\":\"https://help.locket.com/en/articles/5859741-issues-adding-friends\"},{\"uid\":\"widget_not_appearing\",\"title\":{\"en\":\"Can't add the widget\"},\"help_center_url\":\"https://help.locket.com/en/articles/5859709-locket-doesn-t-appear-when-i-try-to-add-the-widget\"},{\"uid\":\"camera_not_working\",\"title\":{\"en\":\"My camera isn't working\"},\"help_center_url\":\"https://help.locket.com/en/articles/7914993-my-camera-is-not-working-and-i-can-t-take-pictures\"},{\"uid\":\"photos_missing\",\"title\":{\"en\":\"Where did my photos go?\"},\"help_center_url\":\"https://help.locket.com/en/articles/7915000-where-did-my-photos-go\"},{\"uid\":\"see_more\",\"title\":{\"en\":\"See more...\"},\"help_center_url\":\"https://help.locket.com/\"}]",
    "appsflyer_sharing_filter_partners": "[]",
    "auth_config": "{\"auth_button_config\":\"set_up_your_locket\",\"show_apple_sign_in_backwards_compatibility\":false,\"create_account_auth_type_config\":\"phone\",\"sign_in_auth_type_config\":\"phone\",\"prompt_for_email_after_phone_sign_in\":false,\"allow_skip_email_after_phone_sign_in\":true,\"unlink_phone_number_setting\":false,\"use_password_for_phone_auth\":false,\"prompt_username_sign_up\":true,\"prompt_username_sign_in\":true,\"username_section_on_profile\":true,\"username_search\":true,\"username_discoverability_setting\":true,\"prompt_username_existing_user_interval\":604800,\"show_email_sign_in_option_for_phone\":true}",
    "camera_styles_config": "{   \"sections\": [     {       \"title\": {         \"en\": \"Digital\",         \"vi\": \"Kỹ thuật số\",         \"id\": \"Digital\"       },       \"filter_ids\": [         \"fisheye\",         \"digicam\",         \"cybershot_w80\",         \"ricoh_gr_iii\",         \"vhs\"       ]     },     {       \"title\": {         \"en\": \"Film\",         \"vi\": \"Phim\",         \"id\": \"Film\"       },       \"filter_ids\": [         \"quicksnap\",         \"funsaver\",         \"leica_m6\",         \"super_8\"       ]     },     {       \"title\": {         \"en\": \"Instant\",         \"vi\": \"Lấy liền\",         \"id\": \"Instan\"       },       \"filter_ids\": [         \"polaroid_600\",         \"instax_mini_12\"       ]     },     {       \"title\": {         \"en\": \"Special\",         \"vi\": \"Đặc biệt\",         \"id\": \"Spesial\"       },       \"filter_ids\": [         \"lofi\",         \"laptop\"       ]     }   ] }",
    "catch_up_show_nav_bar": "false",
    "catch_up_stack_style": "0",
    "catch_up_tutorial_subtitle": "swipe",
    "celebrity_camera_filter_config": "{\"celebrity_uid\":\"Hoil4BVxfrVALhV9DAb7i4dqyO62\",\"camera_filter_config\":{\"picker_filters\":[\"dune\"],\"remote_filters\":[{\"uid\":\"dune\",\"name\":\"Arrakis Glow\",\"prompt\":\"backend\",\"style\":\"cutout\",\"colors\":[\"#662F00\"],\"icon\":{\"url\":\"https://storage.googleapis.com/locket-public/camera_filters/icons/Arrakis_Glow_Look_icon.png\"},\"overlay\":true,\"overlay_image_url\":\"https://storage.googleapis.com/locket-public/camera_filters/icons/post_capture_dune_look_icon.png\"}],\"promo\":{\"uid\":\"dune\",\"title\":{\"en\":\"Try Arrakis Glow\"}},\"sheet_filters\":[{\"title\":{\"en\":\"Dune\"},\"filter_ids\":[\"dune\"]},{\"title\":{\"en\":\"Goofy\"},\"filter_ids\":[\"okay_wig\",\"influencer\",\"looks_maxxing\",\"toothless\",\"bye_brows\"]},{\"title\":{\"en\":\"Looks\"},\"filter_ids\":[\"bowling_ball\",\"blonde_bleached\",\"beard\",\"bob_cut\",\"buns\",\"tatted\",\"mohawk\",\"braces\",\"bye_brows\"]},{\"title\":{\"en\":\"Celebrate\"},\"filter_ids\":[\"slimed\",\"princess\",\"disco_lights\",\"cash_money\",\"happy_birthday\"]},{\"title\":{\"en\":\"Cute\"},\"filter_ids\":[\"cutesy\",\"sticker_face\",\"flower_crown\",\"love_bug\"]},{\"title\":{\"en\":\"Costumes\"},\"filter_ids\":[\"wedding\",\"cowboy_cowgirl\",\"giraffe\",\"clown\"]},{\"title\":{\"en\":\"Holidays\"},\"filter_ids\":[\"easter_bunney_cutout\",\"easter_chick_cutout\",\"bearded\",\"leprechaun\",\"lucky_face\",\"sweet_hearts\",\"elf_cutout\",\"santa_cutout\",\"frosty\"]}],\"show_filter_button\":true,\"allows_custom_filters\":false,\"open_sheet_immediately\":false,\"sheet_enabled\":true}}",
    "community_requirements": "{\"photos_sent\":100,\"friends_added\":6,\"discord_link\":\"https://mw2mc37446w.typeform.com/to/i0VW1NXo\"}",
    "create_dynamic_links_as_cloud_function": "true",
    "daily_checkmark_style": "false",
    "daily_reminder_config": "{\"items\":[{\"title_string\":{\"en\":\"Tap to take your Locket 💛\"},\"streak_body_string\":{\"en\":\"Capture the highlight of your day to share with friends • 🔥#streak#\"},\"body_string\":{\"en\":\"Capture the highlight of your day to share with friends ⭐️\"},\"body_string_plural\":{\"en\":\"Capture the highlight of your day to share with friends ⭐️\"},\"day\":1},{\"title_string\":{\"en\":\"Tap to update your friends 💛\"},\"body_string\":{\"en\":\"Send them a surprise! It's been #day# day since your last Locket.\"},\"body_string_plural\":{\"en\":\"Send them a surprise! It's been #day# days since your last Locket.\"},\"day\":3,\"hour\":10},{\"title_string\":{\"en\":\"Tap to update your friends 💛\"},\"body_string\":{\"en\":\"They love hearing from you. It's been #day# day.\"},\"body_string_plural\":{\"en\":\"They love hearing from you. It's been #day# days.\"},\"day\":7,\"hour\":19},{\"title_string\":{\"en\":\"Tap to update your Locket 💛\"},\"body_string\":{\"en\":\"It's been #day# day! Send one to a friend 🫶\"},\"body_string_plural\":{\"en\":\"It's been #day# days! Send one to a friend 🫶\"},\"day\":14,\"hour\":10}],\"is_time_sensitive\":true}",
    "dynamic_links_as_cloud_function": "true",
    "fan_send_to_celebrities": "[\"WE4QXyB3SNMrMZGkANjmQQosdd83\",\"EuAN2PILlzXjDhMDsJ00teABZiI2\",\"tkh3wGfe1Odp5w6v82ir9nowJJI3\",\"V2MedvzGcydatSIp5DZDQRfOu5i1\",\"VelNUMzwL1derY9IFhAIWYaXCbP2\",\"oIVgV6Xbk0Vj1T027sZ2s49wqHI2\",\"KlIsrtnjqKg51iyO4zdsBYnxo4W2\",\"HEZzqEf4DHR2OGSAiahTLDHoS413\",\"G0N2LBfwM6NrkazSyp5iOmzKv7S2\",\"YYRVZ9rmKiO2dI4JxZc0jAqWeOd2\"]",
    "flag_1": "4000",
    "flag_10": "500",
    "flag_12": "1292",
    "flag_18": "1003",
    "flag_20": "2007080892",
    "flag_21": "190",
    "flag_22": "1003",
    "flag_24": "1",
    "flag_4": "41",
    "flag_9": "21",
    "force_upgrade_version_pattern_android": "",
    "friend_suggestion_notification_config": "{\"schedule\":[{\"day\":1,\"hour\":17},{\"day\":2,\"hour\":17},{\"day\":3,\"hour\":17},{\"day\":4,\"hour\":17},{\"day\":5,\"hour\":17}],\"content_options\":[{\"id\":\"is_on_locket\",\"title\":\"%@ is on Locket! 🎉\",\"body\":\"Tap to add them\"},{\"id\":\"to_home_screen\",\"title\":\"Add %@ to your home screen 💛\",\"body\":\"Tap to add them\"},{\"id\":\"add_to_top_20\",\"title\":\"Add %@ to your top 20 😎\",\"body\":\"Tap to add them\"},{\"id\":\"check_out_pics\",\"title\":\"Check out the pics from %@ 🤳\",\"body\":\"Tap to add them\"}]}",
    "friend_suggestions_count": "4",
    "friends_invite_links_use_share_extension": "false",
    "friends_sheet_contact_permission_banner": "true",
    "get_friend_request_reengagement_status": "true",
    "grid_image_loading_mode": "velocity",
    "groups_onboarding_accept_invite_preview_enabled": "true",
    "history_ad_slot_config": "{\"appearance_probability\":1,\"uid\":\"v2_heavy\",\"show_first_probability\":0,\"first_slot_position\":1,\"interval\":6}",
    "history_ads_always_reset_has_prefetched_initial": "true",
    "history_ads_automatic_retry_max": "1",
    "history_ads_click_protection_v2": "custom_tap",
    "history_ads_earliest_legal_notice_date": "1694470853",
    "history_ads_floor_price_config": "{   \"native_price\": 0,   \"static_price\": 0.85,   \"video_price\": 0.7 }",
    "history_ads_floor_price_config_att": "{\"native_price\":0,\"static_price\":1,\"video_price\":1.15}",
    "history_ads_max_requests_per_minute": "10",
    "history_ads_nimbus_formats": "[{\"width\":320,\"height\":480},{\"width\":480,\"height\":320},{\"width\":300,\"height\":250},{\"width\":300,\"height\":600}]",
    "history_ads_nimbus_interceptors": "[\"admob\",\"vungleWithNative\",\"moloco\"]",
    "history_ads_nimbus_visibility_min_percentage_override": "true",
    "history_ads_offscreen_render_mode": "first",
    "history_ads_timeline_position_id": "history_timeline_oct_2025_experiment_moloco_ads",
    "history_friend_card_display_config": "{   \"id\": \"new_shuffled_friend_shuffled_new_default_smart_invites\",   \"invite_link_display_style\": 0,   \"options\": [],   \"weights\": {     \"new_users_shuffle_friends\": 0.2,     \"shuffle_friend_suggestions\": 0.15,     \"new_users\": 0.15, \"smart_invite_suggestions\" : 0.5    } }",
    "history_friend_card_rollback": "false",
    "history_friend_card_slot_config": "{\"uid\":\"friend_card\",\"show_first_probability\":0,\"first_slot_position\":6,\"appearance_probability\":1,\"interval\":0}",
    "history_friend_card_source": "legacy",
    "history_gold_upsell_slot_config": "{   \"appearance_probability\": 0.10,   \"uid\": \"exp_1\",   \"show_first_probability\": 0,   \"first_slot_position\": 2,   \"interval\": 0 }",
    "invite_link_config": "{\"variant\":1002,\"body\":{\"en\":\"Wanna do this?\",\"pt\":\"Quero adicionar você à minha tela de início com o Locket. Toque no link para aceitar 💛\",\"fr\":\"Je veux t'ajouter à mon écran d’accueil avec Locket. Appuie sur le lien pour accepter 💛\",\"es\":\"Quiero añadirte a mi pantalla de inicio con Locket. Pulsa en el enlace para aceptar la invitación 💛\",\"ru\":\"Я хочу добавить вас себе на экран в виджет Locket. Чтобы принять приглашение, нажмите ссылку 💛\",\"th\":\"ฉันต้องการเพิ่มคุณลงในหน้าหลักด้วย Locket แตะลิงก์เพื่อยอมรับ 💛\",\"ar\":\"💛 أريد إضافتك إلى شاشتي الرئيسية باستخدام Locket. اضغط على الرابط لقبول الدعوة.\",\"id\":\"Saya ingin menambahkan Anda ke Layar Beranda saya dengan Locket. Ketuk tautan untuk menerima 💛\",\"vi\":\"Tôi muốn thêm bạn vào màn hình chính của tôi qua Locket. Chạm vào liên kết để chấp nhận 💛\",\"ja\":\"Locket であなのをホーム画面に追 加したいで。リンクをタップして承認してください。\"},\"title\":{\"en\":\"Add me on Locket 💛\",\"pt\":\"Adicione-me no Locket 💛\",\"fr\":\"Ajoute-moi sur Locket 💛\",\"es\":\"Añádeme en Locket 💛\",\"ru\":\"Добавьте меня в Locket 💛\",\"th\":\"เพิ่มฉันลงใน Locket 💛\",\"ar\":\"أضفني على Locket 💛\",\"id\":\"Tambahkan saya di Locket 💛\",\"vi\":\"Thêm tôi trên Locket 💛\",\"ja\":\"Locket で私をアッドしてください 💛\"},\"description\":{\"en\":\"I want to add you to my Home Screen with Locket. Tap the link to accept.\",\"pt\":\"Quero adicionar você à minha tela de início com o Locket. Toque no link para aceitar.\",\"fr\":\"Je veux t'ajouter à mon écran d’accueil avec Locket. Appuie sur le lien pour accepter.\",\"es\":\"Quiero añadirte a mi pantalla de inicio con Locket. Pulsa en el enlace para aceptar la invitación.\",\"ru\":\"Я хочу добавить вас себе на экран в виджет Locket. Чтобы принять приглашение, нажмите ссылку.\",\"th\":\"ฉันต้องการเพิ่มคุณลงในหน้าหลักด้วย Locket แตะลิงก์เพื่อยอมรับ.\",\"ar\":\"أريد إضافتك إلى شاشتي الرئيسية باستخدام Locket. اضغط على الرابط لقبول الدعوة.\",\"id\":\"Saya ingin menambahkan Anda ke Layar Beranda saya dengan Locket. Ketuk tautan untuk menerima.\",\"vi\":\"Tôi muốn thêm bạn vào Màn hình chính của tôi qua Locket. Chạm vào liên kết để chấp nhận.\",\"ja\":\"Locket であなのをホーム画面に追 加したいで。リンクをタップして承認してください。\"},\"image\":{\"en\":\"en\",\"pt\":\"pt\",\"fr\":\"fr\",\"es\":\"sp\"},\"exclude_url_from_body\":false,\"link_preview_variant\":2}",
    "invite_link_display_style": "4",
    "invite_link_types": "[\"InstagramDirectMessages\",\"InstagramStories\",\"Messages\",\"WhatsApp\",\"Line\",\"SnapchatMessages\",\"Messenger\",\"KakaoTalk\",\"Telegram\",\"Link\"]",
    "invite_link_use_share_extension_types": "[\"InstagramDirectMessages\",\"SnapchatMessages\",\"Snapchat\",\"Messages\",\"WhatsApp\",\"Line\",\"Link\",\"Messenger\",\"KakaoTalk\",\"Telegram\"]",
    "invite_subtitle_types": "[\"already_on_locket\",\"common_friends_count\",\"invite_them_to_join_hearts\",\"recently_joined\",\"ghost_network_friends_on_locket\"]",
    "invite_suggestion_score_threshold": "2",
    "invite_suggestions_count": "4",
    "invite_suggestions_title": "Add your contacts",
    "join_community_enabled": "true",
    "journal_holidays": "[{\"name\":\"Christmas\",\"icon_url\":\"https://public.locketcamera.com/locket-public/journal_calendar_assets/holiday_indicators/christmas_indicator%403x.png\",\"date_appearing\":{\"day\":25,\"month\":12}},{\"name\":\"Fourth of July\",\"icon_url\":\"https://public.locketcamera.com/locket-public/journal_calendar_assets/holiday_indicators/fourth_of_july_indicator%403x.png\",\"date_appearing\":{\"day\":4,\"month\":7}},{\"name\":\"Halloween\",\"icon_url\":\"https://public.locketcamera.com/locket-public/journal_calendar_assets/holiday_indicators/halloween_indicator%403x.png\",\"date_appearing\":{\"day\":31,\"month\":10}},{\"name\":\"St. Patrick's Day\",\"icon_url\":\"https://public.locketcamera.com/locket-public/journal_calendar_assets/holiday_indicators/st_patricks_indicator%403x.png\",\"date_appearing\":{\"day\":17,\"month\":3}},{\"name\":\"Valentine's Day\",\"icon_url\":\"https://public.locketcamera.com/locket-public/journal_calendar_assets/holiday_indicators/valentines_indicator%403x.png\",\"date_appearing\":{\"day\":14,\"month\":2}},{\"name\":\"Thanksgiving 2024\",\"icon_url\":\"https://public.locketcamera.com/locket-public/journal_calendar_assets/holiday_indicators/thanksgiving_indicator%403x.png\",\"date_appearing\":{\"day\":28,\"month\":11,\"year\":2024}},{\"name\":\"Thanksgiving 2023\",\"icon_url\":\"https://public.locketcamera.com/locket-public/journal_calendar_assets/holiday_indicators/thanksgiving_indicator%403x.png\",\"date_appearing\":{\"day\":23,\"month\":11,\"year\":2023}},{\"name\":\"Thanksgiving 2022\",\"icon_url\":\"https://public.locketcamera.com/locket-public/journal_calendar_assets/holiday_indicators/thanksgiving_indicator%403x.png\",\"date_appearing\":{\"day\":24,\"month\":11,\"year\":2022}}]",
    "legal_notice_config": "{\"mode\":\"privacy_policy_sheet\",\"last_update_uid\":\"privacy_sept_11\",\"last_update_date\":1694470853,\"description\":\"Tap here to read the latest version. These updates include an explanation of how, going forward, we may use some of the information you provide us with to deliver relevant ads to you at the right time. We also expanded the policy to encompass our chat and reaction features. You may change your privacy preferences through the app settings. Thanks for using Locket 💛\",\"description_highlights\":[\"here\"],\"accept_title\":\"Continue\",\"reject_title\":\"Remind me later\",\"prompt_interval\":14400}",
    "live_activity_push_to_start_token_force_update": "false",
    "live_activity_push_to_start_token_logging": "true",
    "live_activity_push_to_start_token_upload_nonce": "start_token_refresh_exp_1",
    "map_prototype_enabled": "false",
    "memory_notification_display_config": "{   \"calendar_presentation_mode\": \"full\",   \"badge_expiration_seconds\": 172800,   \"pending_memory_badge\": true }",
    "memory_notifications_config": "null",
    "moderation_alert_config": "{\"categories\":{\"grooming\":{\"title\":{\"en\":\"Do you know this person?\"},\"subtitle\":{\"en\":\"You never have to share anything that makes you uncomfortable, with anyone. Don't be afraid to talk to an adult who you trust.\"},\"icon\":\"safety_alert_locket_hearts\",\"actions\":[{\"type\":\"block_person\",\"title\":{\"en\":\"Block this person\"},\"subtitle\":{\"en\":\"They won't be notified\"},\"icon\":\"hand.raised.fill\"},{\"type\":\"dismiss\",\"title\":{\"en\":\"Dismiss\"}}]},\"bullying\":{\"title\":{\"en\":\"Are you feeling okay?\"},\"subtitle\":{\"en\":\"If someone is making you feel bad, you don't have to put up with it. Don't be afraid to talk to an adult who you trust.\"},\"icon\":\"safety_alert_locket_hearts\",\"actions\":[{\"type\":\"block_person\",\"title\":{\"en\":\"Block this person\"},\"subtitle\":{\"en\":\"They won't be notified\"},\"icon\":\"hand.raised.fill\"},{\"type\":\"dismiss\",\"title\":{\"en\":\"Dismiss\"}}]},\"sexual_coercion\":{\"title\":{\"en\":\"Do you know this person?\"},\"subtitle\":{\"en\":\"You never have to share anything that makes you uncomfortable, with anyone. Don't be afraid to talk to an adult who you trust.\"},\"icon\":\"safety_alert_locket_hearts\",\"actions\":[{\"type\":\"block_person\",\"title\":{\"en\":\"Block this person\"},\"subtitle\":{\"en\":\"They won't be notified\"},\"icon\":\"hand.raised.fill\"},{\"type\":\"dismiss\",\"title\":{\"en\":\"Dismiss\"}}]},\"self_injury\":{\"title\":{\"en\":\"Support is available\"},\"subtitle\":{\"en\":\"It sounds like you might be going through a difficult time. If you want, you can explore support options. You don't have to do this alone.\"},\"icon\":\"safety_alert_locket_hearts\",\"actions\":[{\"type\":\"support_yourself\",\"title\":{\"en\":\"Find support\"},\"url\":\"https://locket.findahelpline.com/countries/us/topics/self-harm\"},{\"type\":\"dismiss\",\"title\":{\"en\":\"Close\"}}]},\"suicidal_thoughts\":{\"title\":{\"en\":\"Support is available\"},\"subtitle\":{\"en\":\"It sounds like you might be going through a difficult time. If you want, you can explore support options. You can talk to someone who will listen.\"},\"icon\":\"safety_alert_locket_hearts\",\"actions\":[{\"type\":\"support_yourself\",\"title\":{\"en\":\"Find support\"},\"url\":\"https://locket.findahelpline.com/countries/us/topics/suicidal-thoughts\"},{\"type\":\"dismiss\",\"title\":{\"en\":\"Close\"}}]},\"suicide_intent_or_attempt\":{\"title\":{\"en\":\"Help is available now\"},\"subtitle\":{\"en\":\"If you are in immediate danger, contact local emergency services now. If you want to talk, you can also reach a helpline. You don't have to go through this alone.\"},\"icon\":\"safety_alert_locket_hearts\",\"actions\":[{\"type\":\"support_yourself\",\"title\":{\"en\":\"Get help now\"},\"url\":\"https://locket.findahelpline.com/countries/us/topics/suicidal-thoughts\"},{\"type\":\"dismiss\",\"title\":{\"en\":\"Close\"}}]}}}",
    "nimbus_cancellable_requests": "true",
    "nimbus_errors_logged_override": "{\"NimbusFetchError\":0.001,\"NimbusRateLimitError\":0.001}",
    "onboarding_accept_invites_step": "true",
    "onboarding_contact_permission_review_fix": "false",
    "onboarding_friend_circle_config": "{\"friend_count\":5,\"skip_mode\":\"never\",\"presentation_mode\":\"limited_or_denied_contacts\",\"expiration_duration\":300,\"expiration_notification\":true}",
    "onboarding_invite_step_config": "{\"invite_count\":5,\"skip_mode\":\"hidden\",\"expiration_duration\":3600,\"expiration_notification\":true,\"auto_advance\":false}",
    "other_image_upload_cache_control": "private, max-age=0",
    "overlay_status_captions": "[]",
    "pad_server_friend_suggestions": "false",
    "parent_center_url": "https://locket.com/parents",
    "persist_manual_contacts": "true",
    "pop_up_survey": "null",
    "privacy_choices_opt_out_description": "In addition to opting out via the iOS Settings app, you can use this toggle to prevent us sharing additional information for cross-context targeted advertising.\n\nThis setting applies only to users in California.",
    "privacy_choices_opt_out_title": "Opt out of targeted advertising",
    "prompt_contacts_on_search": "false",
    "prompt_friend_request_reengagement": "false",
    "prompt_min_friend_count_sign_up": "false",
    "prompt_notification_permissions_after_create_account": "true",
    "qr_code_discovery_tooltips_enabled": "false",
    "quick_reaction_params": "{  \"default_reactions\": [    \"💛\",    \"🔥\",    \"😍\", \"💕\"  ],  \"suggestions_enabled\": true,  \"time_weight\": 0.4,  \"frequency_weight\": 0.6,  \"default_bonus_count\": 6}",
    "recommend_upgrade_version_pattern_android": "",
    "remotely_enabled_amplitude_events": "[\"chat_sent_reaction\",\"chat_unsent_message\",\"history_affiliate_link_shown\",\"history_cache_validation\",\"opened_friends\",\"opened_from_widget\",\"opened_history_today\",\"opened_notification\",\"queued_memory_notification\",\"rollcall_began_export_after_post\",\"rollcall_began_friending_after_post\",\"rollcall_began_photo_library_permissions\",\"rollcall_began_picker_onboarding\",\"rollcall_began_picking\",\"rollcall_began_posting\",\"rollcall_began_tag_friend\",\"rollcall_began_tag_onboarding\",\"rollcall_began_welcome\",\"rollcall_commented\",\"rollcall_completed_export_after_post\",\"rollcall_completed_friending_after_post\",\"rollcall_completed_live_activity_preview_onboarding\",\"rollcall_completed_photo_library_permissions\",\"rollcall_completed_picker_onboarding\",\"rollcall_completed_tag_onboarding\",\"rollcall_completed_welcome\",\"rollcall_deleted_comment\",\"rollcall_finished_tag_friend\",\"rollcall_friend_card_shown\",\"rollcall_liked_comment\",\"rollcall_memories_opened\",\"rollcall_opened_add_friends\",\"rollcall_opened_link\",\"rollcall_opened_post_details\",\"rollcall_opened\",\"rollcall_picked_items\",\"rollcall_picked_tag_friend\",\"rollcall_post_deleted\",\"rollcall_post_failed\",\"rollcall_post_reported\",\"rollcall_posted\",\"rollcall_reacted\",\"rollcall_reported_comment\",\"rollcall_shared_export\",\"rollcall_skipped_picking\",\"sent_conversation_message\",\"sent_image\",\"sent_reaction\",\"viewed_reaction\",\"time_travel_rewind_v2_shared_export\",\"history_ad_video_completed\",\"camera_filter_promo_shown\",\"chat_moderation_alert_shown\",\"chat_moderation_alert_action_selected\",\"history_app_promo_shown\",\"history_app_promo_opened_link\",\"friend_suggestion_presented\",\"friend_suggestion_selected\",\"friend_suggestions_loaded\",\"presented_rewarded_referrals_popup\",\"dismissed_rewarded_referrals_popup\",\"rewarded_referrals_opened\",\"rewarded_referrals_get_link_tapped\",\"rewarded_referrals_hub_load_failed\",\"rewarded_referrals_minted_link\",\"rewarded_referrals_copied_link\",\"rewarded_referrals_shared_link\",\"rewarded_referrals_phone_verif_presented\",\"rewarded_referrals_phone_verif_dismissed\",\"rewarded_referrals_attempted_phone_verif\",\"rewarded_referrals_phone_verif_failed\",\"rewarded_referrals_phone_verified\",\"rewarded_referrals_link_received\",\"rewarded_referrals_claim_presented\",\"rewarded_referrals_claim_continue_tapped\",\"rewarded_referrals_claim_result\",\"resend_verif_code\",\"memory_share_opened\",\"memory_share_presented\",\"memory_share_cancel_tapped\",\"memory_share_finished\",\"trailer_action_tapped\",\"trailer_sheet_opened\"]",
    "reply_moment_photo_enabled": "false",
    "report_problem_suggestions": "[{\"uid\":\"widget_not_updating\",\"title\":{\"en\":\"My Locket widget isn't updating\"},\"help_center_url\":\"https://help.locket.com/en/articles/5859739-my-locket-widget-isn-t-updating\"},{\"uid\":\"issues_adding_friends\",\"title\":{\"en\":\"Issues adding friends\"},\"help_center_url\":\"https://help.locket.com/en/articles/5859741-issues-adding-friends\"},{\"uid\":\"widget_not_appearing\",\"title\":{\"en\":\"Can't add the widget\"},\"help_center_url\":\"https://help.locket.com/en/articles/5859709-locket-doesn-t-appear-when-i-try-to-add-the-widget\"},{\"uid\":\"camera_not_working\",\"title\":{\"en\":\"My camera isn't working\"},\"help_center_url\":\"https://help.locket.com/en/articles/7914993-my-camera-is-not-working-and-i-can-t-take-pictures\"},{\"uid\":\"photos_missing\",\"title\":{\"en\":\"Where did my photos go?\"},\"help_center_url\":\"https://help.locket.com/en/articles/7915000-where-did-my-photos-go\"},{\"uid\":\"restore_streak\",\"title\":{\"en\":\"How do I restore my streak?\"},\"help_center_url\":\"https://help.locket.com/en/articles/14189020-how-do-i-restore-my-locket-streak\"},{\"uid\":\"see_more\",\"title\":{\"en\":\"See more...\"},\"help_center_url\":\"https://help.locket.com/\"}]",
    "resolve_dynamic_links_as_cloud_function": "true",
    "rewarded_referrals_popup_config": "{\"banner\":true,\"banner_title\":{\"en\":\"Earn free Locket Gold!\"},\"banner_subtitle\":{\"en\":\"Invite friends, unlock Gold\"},\"campaign\":\"us_gold_rollout_christmas\",\"image_url\":\"https://public.locketcamera.com/locket-public/gold_promos/christmas_gold_promo_6.png\",\"interval\":604800,\"max_invites\":12,\"reward_amount\":1,\"reward_type\":\"gold\",\"title\":{\"en\":\"Earn free Locket Gold!\"},\"subtitle\":{\"en\":\"Get a free month for each friend who joins.\\nThe more who join, the more you get!\"},\"invite_config\":{\"variant\":3040,\"download_url\":\"https://apps.apple.com/us/app/locket-widget/id1600525061?ppid=722bcc20-5b0e-477a-84f1-e68d0d3d62c9\",\"body\":{\"en\":\"Add me on Locket! We'll both get free Locket Gold if you join\"},\"link_preview_variant\":8}}",
    "rollcall_badge_refresh_config": "null",
    "rollcall_banner_config": "{ \"display_mode\": \"always\", \"start_at\": \"2025-05-11T17:00:00Z\", \"end_at\": \"2025-05-12T07:00:00Z\" }",
    "rollcall_banner_treatment": "image_stack",
    "rollcall_banner_v2_config": "{   \"active_time_range\": {     \"start_day\": \"sunday\",     \"start_time\": {       \"hour\": 12,       \"minute\": 0     },     \"end_day\": \"monday\",     \"end_time\": {       \"hour\": 0,       \"minute\": 0     },     \"time_zone\": \"America/Los_Angeles\"   },   \"long_press_enabled\": true,   \"add_post_badge_enabled\": true,   \"auto_present_banner\": true }",
    "rollcall_friend_card_display_config": "{\"weights\":{\"new_users_shuffle_friends\":0.2,\"shuffle_friend_suggestions\":0.15,\"new_users\":0.15,\"smart_invite_suggestions\":0.5}}",
    "rollcall_history_feature_popup_config": "{\"tag\":\"NEW\",\"title\":\"Your Rollcall History\",\"description\":\"Look back at your favorite moments\\nfrom each week on the Rollcall page\",\"image_url\":\"https://public.locketcamera.com/locket-public/feature_popup_graphics/rollcall_history.png\",\"campaign\":\"rollcall_history\",\"start_at\":\"2025-08-18T00:00:00\",\"end_at\":\"2025-08-22T23:59:59\",\"use_local_time_zone\":true}",
    "rollcall_invite_link_config": "{\"variant\":5000,\"body\":{\"en\":\"Wanna do this?\"},\"title\":{\"en\":\"Add me on Rollcall 📣\"},\"description\":{\"en\":\"Weekly photo dumps with all your best friends\"},\"image\":{\"en\":\"en\"},\"reengagement_body\":{\"en\":\"Wanna do this?\"},\"exclude_url_from_body\":false,\"link_preview_variant\":6,\"download_url\":\"https://locketcamera.com/rollcall\"}",
    "rollcall_invite_link_preview_style": "spread",
    "rollcall_live_activity_config": "{\"empty_previews_by_default\":true}",
    "rollcall_memories_streaks_enabled": "false",
    "rollcall_profile_memories_config": "{   \"share_previews\": true,   \"reactions\": true,   \"current_week_placeholder\": true }",
    "rollcall_profile_memories_enabled": "true",
    "rollcall_share_templates": "{\"templates\":[\"bold\",\"pop_off\",\"stacking\",\"full_screen\",\"shadow_box\",\"collage\",\"pop_collage\"],\"random_order\":true}",
    "rollcall_tag_app_clip_message_config": "{\"body\":\"Tagged you in my Rollcall!\",\"description\":\"Weekly photo dumps with all your best friends\",\"title\":\"See the pics!\",\"download_url\":\"https://locket.camera/rc_tag\"}",
    "rollcall_tag_friend_mode": "imessage",
    "rollcall_tag_friend_sheet_config": "{\"enabled\":true,\"suggestion_mode\":\"none\"}",
    "rollcall_tag_message_config": "{\"body\":\"Tagged you in my Rollcall!\",\"description\":\"Weekly photo dumps with all your best friends\",\"title\":\"Tap to see the photos!\",\"download_url\":\"https://locket.camera/rollcall_tag\"}",
    "settings_instagram_url": "",
    "settings_tiktok_url": "",
    "show_invite_button_title": "False",
    "signup_custom_profile_picture": "false",
    "signup_method_config": "phoneOnly",
    "signup_show_invite_button_title": "False",
    "signup_survey": "null",
    "signup_use_counting_header": "true",
    "signup_use_rotating_subtitle": "[\"best friends\", \"so ❤️\", \"siblings 👧‍👦\"]",
    "smart_friend_suggestions": "2",
    "smart_suggestions_contact_prompt_retry_interval": "1209600",
    "streak_fetch_delay_count_upper_bound": "20",
    "streak_reminders": "false",
    "third_party_sdk_urls": "{}",
    "time_travel_rewind_v2_share_templates": "{   \"templates\": [     \"rounded_square\",     \"grid_collage\",     \"cutout_collage\",     \"rounded_square_bold\",     \"wall_calendar\"   ],   \"random_order\": false }",
    "update_contacts_permission_ui": "1",
    "use_directed_invite_links": "true",
    "use_invite_links_for_temp_users": "false",
    "user_data_export_enabled": "true",
    "video_contest_config": "null",
    "widget_rewind_event": "null",
};
for (var ek of Object.keys(extraFromBackup)) {
    if (!(ek in obj.entries)) {
        obj.entries[ek] = extraFromBackup[ek];
    }
}

$done({ body: JSON.stringify(obj) });
