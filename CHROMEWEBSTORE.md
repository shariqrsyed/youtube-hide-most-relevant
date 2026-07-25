# Chrome Web Store Listing — Hide 'Most Relevant' on YouTube Subscriptions

> Last Updated: 2026-07-22

This document contains all listing metadata, permission justifications, privacy declarations, and publishing instructions required for submitting this extension to the Chrome Web Store Developer Dashboard.

---

## Store Listing

**Extension Name**
Hide 'Most Relevant' on YouTube Subscriptions

**Short Description**
Automatically hides the algorithmically sorted 'Most Relevant' section on the YouTube Subscriptions feed.

**Detailed Description**
Hide 'Most Relevant' on YouTube Subscriptions is a lightweight, open-source utility designed to declutter your YouTube Subscriptions feed.

When visiting your Subscriptions page, YouTube often presents an algorithmically sorted 'Most Relevant' section at the top of your feed rather than a pure reverse-chronological list. This extension automatically detects and hides the 'Most Relevant' shelf, giving you cleaner control over your subscription feed.

Features:
- Instant hiding: Eliminates the 'Most Relevant' shelf immediately as the page loads.
- Lightweight & fast: Pure vanilla JavaScript with zero dependencies and no performance overhead.
- Privacy focused: Does not collect, store, or transmit any user data.

## Privacy Policy

**Privacy Policy URL**: `https://github.com/shariqrsyed/youtube-hide-most-relevant/blob/main/PRIVACY.md`

How to Use:
1. Install the extension.
2. Navigate to your YouTube Subscriptions page (youtube.com/feed/subscriptions).
3. The 'Most Relevant' section will automatically be hidden.

**Category**
Productivity

**Single Purpose**
Automatically hides the 'Most Relevant' shelf on the YouTube Subscriptions feed.

**Primary Language**
English

---

## Graphics & Assets

| Asset | Dimensions | Status | Filename |
|-------|-----------|--------|----------|
| Store Icon [REQUIRED] | 128×128 PNG | ✅ Ready | `icon128.png` |
| Extension Icon [REQUIRED] | 48×48 PNG | ✅ Ready | `icon48.png` |
| Toolbar Icon [REQUIRED] | 16×16 PNG | ✅ Ready | `icon16.png` |
| Screenshot 1 [REQUIRED] | 1280×800 or 640×400 | 🟡 Needs capture | |

---

## Permissions Justification

| Permission | Type | Justification |
|------------|------|---------------|
| `*://*.youtube.com/*` | `matches` / host | Required to inject content script on YouTube pages to detect and hide the 'Most Relevant' section on the subscriptions feed. |

---

## Privacy & Data Use

### Data Collection

**Does the extension collect user data?** No

| Data Type | Collected? | Transmitted Off-Device? | Purpose | Shared with Third Parties? |
|-----------|-----------|------------------------|---------|---------------------------|
| Personally identifiable info | No | No | N/A | No |
| Web history | No | No | N/A | No |
| User activity | No | No | N/A | No |
| Website content | No | No | N/A | No |

### Data Use Certification
- [x] Data is NOT sold to third parties
- [x] Data is NOT used for purposes unrelated to the extension's core functionality
- [x] Data is NOT used for creditworthiness or lending purposes

---

## Distribution

- **Visibility**: Public
- **Regions**: All regions
- **Pricing**: Free

---

## Pre-Publish Build Instructions

To build the submission `.zip` file for Chrome Web Store upload, run the following command in the project root:

```bash
zip -r youtube-hide-most-relevant.zip manifest.json content.js icon16.png icon48.png icon128.png
```

Upload `youtube-hide-most-relevant.zip` to the [Chrome Developer Dashboard](https://chrome.google.com/webstore/devconsole).
