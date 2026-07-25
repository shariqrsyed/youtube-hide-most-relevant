# Hide 'Most Relevant' on YouTube Subscriptions

A lightweight, open-source Chrome extension (Manifest V3) that automatically hides the algorithmically sorted "Most Relevant" shelf on the YouTube Subscriptions page (`https://www.youtube.com/feed/subscriptions`).

## Features

- ⚡ **Zero latency**: Instantly hides the "Most Relevant" shelf as soon as it enters the DOM.
- 🎯 **Privacy-focused & Lightweight**: Uses no external libraries, tracks zero user data, and requires minimal permissions (`*://*.youtube.com/*`).
- 🔄 **SPA Native**: Built with a MutationObserver to work seamlessly with YouTube's dynamic single-page application navigation.

## Installation (Local / Developer Mode)

1. Clone or download this repository.
2. Open Chrome and navigate to `chrome://extensions/`.
3. Enable **Developer mode** in the upper right corner.
4. Click **Load unpacked** in the top left.
5. Select the project directory (`youtube-hide-most-relevant`).
6. Visit `https://www.youtube.com/feed/subscriptions` to see it in action!

## Project Structure

```
├── manifest.json   # Extension manifest (V3)
├── content.js      # Main content script (MutationObserver logic)
├── icon16.png      # Toolbar icon (16x16)
├── icon48.png      # Extension manager icon (48x48)
├── icon128.png     # Web store / install icon (128x128)
├── README.md       # Documentation
├── PRIVACY.md      # Privacy Policy
└── LICENSE         # MIT License
```

## Contributing

Contributions, issues, and feature requests are welcome! Feel free to open an issue or pull request.

## License

This project is licensed under the [MIT License](LICENSE).
