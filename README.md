# PixelToronto — Harbourfront

**[Play PixelToronto in your browser](https://avacadudu.github.io/pixel_request/PixelToronto.html?v=3c066e86f1ce)**
**[file:///Users/yilin/orca/workspaces/pixel_request/sprat/PixelToronto.html]**
Explore Toronto’s waterfront in a 3D browser game. Ride the 509 streetcar, help local shopkeepers with short quests, and collect in-game rewards. The entire neighbourhood fits in one HTML file you can play offline.

![PixelToronto home screen showing the CN Tower, Lake Ontario and a red 509 streetcar](docs/harbourfront.png)

## Play offline

1. Download [PixelToronto.html](PixelToronto.html) using GitHub’s **Download raw file** button.
2. Open the saved file in a browser with WebGL support.
3. Choose **Day** or **Night**, then **Explore**. For a guided introduction, choose **Play demo**.

Use **Save cover** on the home screen to download a 1920 × 1080 PNG of the skyline without the controls. To return to that screen, press **Esc** and choose **Home**.

Progress stays in your browser. Keep using the same browser profile and file location to continue your game. Live weather, external websites and shared chat need a connection.

## Try the bakery quest

Choose **Play demo → Start fresh demo**. Press **E** to speak to June and accept the ferry order. Match three pairs of pastry boxes, then meet June at the counter to redeem your reward. Choose an item or save a postcard to your journal.

The shops and offers are part of a student prototype. Rewards have no cash value and cannot be redeemed at real stores.

## Explore on your own

Open the map to ride the CN Tower elevator, catch a water taxi or visit one of five shops. Turn on **Live Harbourfront** in Settings to follow Toronto’s local time, season and weather.

| Action | Controls |
| --- | --- |
| Move, run, jump | WASD or arrow keys, Shift, Space |
| Look around, zoom, change view | Drag, scroll, V |
| Interact | E |
| Map, quests, rewards | M, Q, R |
| Camera, journal | C, J |
| Chat, wave, cheer | T, H, B |
| Demo, pause menu | P, Esc |

On touchscreens, use the joystick and on-screen buttons. See [the player guide](START-HERE.txt) for vehicle controls, seasonal activities and chat setup.

## Develop locally

Open [game/index.html](game/index.html) in a browser to run the editable source. The project bundles Three.js, game assets and audio. No package installation is needed.

After editing files in [game/](game/), run this command from the repository root with Python 3 installed.

```sh
python3 pack.py
```

This rebuilds `PixelToronto.html` and updates the game links in `README.md` and `index.html` whenever the build changes. Open it offline to check your changes, then commit the source edits, rebuilt file and updated links.

### Optional shared chat

Run `python3 demo_chat.py` and open [the local game](http://127.0.0.1:8765/play) in two browser profiles. Only chat is shared. Each player keeps their own position, inventory and progress. The demo server has no authentication or encryption, so keep it off public networks.

## Credits

[Three.js license](game/THREE-LICENSE) · [Poppins font license](game/homeArt.js) · [Open-Meteo weather data](https://open-meteo.com/)
