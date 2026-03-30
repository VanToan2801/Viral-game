# Rimuru Raid Overlay

Overlay game cho OBS, nhận event từ TikFinity WebSocket (`ws://localhost:21213`) hoặc chạy demo mode.

## Cấu trúc project

- `rimuru-raid-overlay.html`: entry HTML, chỉ chứa layout
- `styles/main.css`: toàn bộ style/animation
- `src/js/state.js`: config + game state
- `src/js/dom.js`: DOM references
- `src/js/svg.js`: boss SVG theo phase
- `src/js/effects.js`: hiệu ứng popup/particle/flash/shake
- `src/js/game.js`: game loop, round, damage, boss skills
- `src/js/tiktok.js`: parser event TikFinity
- `src/js/demo.js`: mô phỏng chat/gift
- `src/js/main.js`: bootstrap app

## Chạy local

Mở trực tiếp file `rimuru-raid-overlay.html` trong browser, hoặc dùng local server tĩnh.

Ví dụ:

```bash
python -m http.server 8080
```

Sau đó truy cập `http://localhost:8080/Downloads/mvp/rimuru-raid-overlay.html`.
