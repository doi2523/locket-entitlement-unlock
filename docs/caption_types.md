# Tổng Hợp Caption & Overlay Từ `Locket.c` (iOS 2.78.0)

Tài liệu này **chỉ trích xuất trực tiếp** từ [Locket.c](file:///Users/amdio/Downloads/Lockt-IPA-2.78.0/decompiled/app/Locket.c) (module `Overlays`), không gộp từ các file Remote Config hay tài liệu ngoài.

---

## 1. Danh Sách Class Caption (`_TtC8Overlays*Caption*`)

| STT | Class trong `Locket.c` | Method tiêu biểu quan sát được |
| :-: | :--- | :--- |
| 1 | `_TtC8Overlays15LinkCaptionView` | `onTouchUp`, `_cxx_destruct` |
| 2 | `_TtC8Overlays15PollCaptionView` | `onTouchUp`, `textFieldShouldReturn_`, `textFieldDidBeginEditing_`, `textFieldDidEndEditing_`, `textField_shouldChangeCharactersInRange_replacementString_`, `_cxx_destruct` |
| 3 | `_TtC8Overlays15TimeCaptionView` | — |
| 4 | `_TtC8Overlays16MusicCaptionView` | — |
| 5 | `_TtC8Overlays16QuoteCaptionView` | — |
| 6 | `_TtC8Overlays17ReviewCaptionView` | — |
| 7 | `_TtC8Overlays17StreakCaptionView` | — |
| 8 | `_TtC8Overlays18FitnessCaptionView` | — |
| 9 | `_TtC8Overlays18WeatherCaptionView` | — |
| 10 | `_TtC8Overlays19AIPromptCaptionView` | `onTouchUp`, `_cxx_destruct` |
| 11 | `_TtC8Overlays19StarSignCaptionView` | — |
| 12 | `_TtC8Overlays20LocationCaptionField` | — |
| 13 | `_TtC8Overlays20StandardCaptionField` | — |
| 14 | `_TtC8Overlays23BrandCaptionArtworkView` | `intrinsicContentSize`, `initWithCoder_`, `initWithImage_`, `initWithImage_highlightedImage_`, `initWithFrame_` |
| 15 | `_TtC8Overlays23BreakingNewsCaptionView` | — |
| 16 | `_TtC8Overlays23ColorPaletteCaptionView` | — |
| 17 | `_TtC8Overlays27MusicRecognitionCaptionView` | `onTouchUp`, `appDidBecomeActive`, `appWillResignActive`, `appDidEnterBackground`, `willMoveToWindow_`, `didMoveToWindow`, `dealloc`, `_cxx_destruct`, `sheetContainerDidDismiss__` |
| 18 | `_TtC8Overlays29CampaignPhraseBankCaptionView` | `onTouchUp`, `_cxx_destruct` |

**Class hỗ trợ/khung caption:**
- `_TtC8Overlays22CaptionOverlayItemView`
- `_TtC8Overlays25CaptionInteractionTipView`
- `_TtC8OverlaysP33_50DD229F4E3CC1B62EB42FC86420FCD230SuggestedCaptionBackgroundView`

---

## 2. Các View / Field Liên Quan Khác Trong `Overlays`

- `_TtC8Overlays13LinkInputView`
- `_TtC8Overlays19StepsHealthHeroView`
- `_TtC8Overlays20OverlayNavigatorView`
- `_TtC8Overlays24StepsSheetView`
- `_TtC8Overlays26MusicRecognitionEffectView`
- `_TtC8Overlays26TrailerSheetView`
- `_TtC8Overlays27OverlayPickerView`
- `_TtC8Overlays28LocationPickerView`
- `_TtC8Overlays31AlignedCollectionView`
- `_TtC8Overlays31ReviewRatingFocusView`
- `_TtC8Overlays31StepsMetricPickerView`
- `_TtC8Overlays33MusicProviderPickerView`
- `_TtC8Overlays34MusicMicrophoneSheetView`
- `_TtC8Overlays36MusicApplicationPickerView`

---

## 3. Các Chuỗi Literal Caption Type Tìm Thấy Trực Tiếp Trong `Locket.c`

```text
color_palette
link
location
locket_count
music
music_recognition
poll
quote
review
standard
star_sign
status
streak
time
```

Chuỗi dạng `caption:*` tìm thấy trực tiếp trong `Locket.c`:
```text
caption:id
```

---

## 4. Vị Trí Tham Chiếu Trong `Locket.c` (Các Class Chính)

- `_TtC8Overlays19AIPromptCaptionView`: dòng `573831`, `574051`
- `_TtC8Overlays29CampaignPhraseBankCaptionView`: dòng `574381`, `574418`
- `_TtC8Overlays15LinkCaptionView`: dòng `575296`, `575311`
- `_TtC8Overlays27MusicRecognitionCaptionView`: dòng `585849`–`586183`
- `_TtC8Overlays15PollCaptionView`: dòng `587344`–`587869`
- `_TtC8Overlays23BrandCaptionArtworkView`: dòng `598168`, `598250`, `2282267`, `2282328`, `2282349`
