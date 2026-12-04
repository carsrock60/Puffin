# Pi downloader service

Puffin serves the same app as the website, the installed PWA, and the desktop app. The website and PWA run YouTube search, downloads, and media conversion on this Raspberry Pi service; the desktop app is the only client that downloads locally with its own bundled `yt-dlp` and FFmpeg engine.

Run the service on the Pi and expose it over HTTPS with Tailscale Serve. In Puffin, open Settings → Downloads, enter that HTTPS address, and choose Check Pi connection. The address is stored in the browser and is used by the shared download panel.

See the root [README](../README.md) for the shared download workflow and the desktop packaging architecture.
