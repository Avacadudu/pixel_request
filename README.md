# PixelToronto — Harbourfront

**[Play PixelToronto in your browser](https://avacadudu.github.io/pixel_request/PixelToronto.html?v=6bf82b535e80)**

Explore Toronto’s waterfront in a 3D browser game. Ride the 509 streetcar, help local shopkeepers with short quests, and collect in-game rewards. The entire neighbourhood fits in one HTML file you can play offline.

![PixelToronto home screen showing the CN Tower, Lake Ontario and a red 509 streetcar](docs/harbourfront.png)

## Play offline

1. Download [PixelToronto.html](PixelToronto.html) using GitHub’s **Download raw file** button.
2. Open the saved file in a browser with WebGL support.
3. Choose **Day**, **Night** or **Live**, then **Explore**. For a guided introduction, choose **Play demo**.

Use **Save cover** on the home screen to download a 1920 × 1080 PNG of the skyline without the controls. To return to that screen, press **Esc** and choose **Home**.

Progress stays in your browser. Keep using the same browser profile and file location to continue your game. Live weather, external websites and shared chat need a connection.

## Order food and explore the waterfront

Choose **Food & drinks** from the menu or tap **Shop** inside a store. Filter by food or drinks and tap a price to review your order. Use the demo wallet or preview a direct card, Apple Pay or Google Pay purchase without a deposit. In the wallet, open **My items → Voucher → Carry again** to switch items.

**Menu → Transport** offers the in-game 509 streetcar and water taxi. The separate real travel section has walking and transit directions to Pier 6 and an address you can copy into Uber. **Real pickup & delivery** opens the merchant’s ordering page or delivery searches. Confirm any real order or trip in the external service. The game never places an order, books a ride or transfers a wallet balance to another service.

## Play with a friend

1. Both players open the game, choose **Explore**, then **Menu → Play together**.
2. One player selects **Host game** and sends the 10-character code privately. The other enters it and selects **Join game**.
3. Both select **Meet at Pier 6**. Look for the name above your friend or the teal dot on the map. Press **T** for Friend chat, **H** to wave or **B** to cheer.

Play together uses [PeerJS](https://peerjs.com/) and WebRTC. An internet connection is required. Only share the code with someone you trust. Peers may see each other’s network addresses. Some school or public networks block these connections. Choose **Disconnect** in the same menu to leave.

Friends can see each other on foot, in the same shop or on the observation deck. Quests, vehicles, inventories and saves are separate. The Friend tab sends text to the other player. World chat remains separate.

## Talk to neighbours

Approach a neighbour and press **E**. NPCs remember details within the current tab, including a name, pet or preference. They use local dialogue rules and can use the browser’s built-in language model for open-ended questions if it is already installed and available. No model downloads or remote AI accounts are required.

## Try the CAD wallet

Select **Deposit** next to your balance. Choose an amount and preview a card, Apple Pay or Google Pay deposit. Review the amount before confirming. In a shop, select a price to review a purchase or add the exact shortfall.

The wallet simulates Canadian dollars in this browser. It never collects payment details or transfers funds. Prices are examples. An old save keeps items, vouchers and progress, and starts the new wallet at $0.00. Quests award XP and vouchers. Symbolic pledge points stay separate.

## Try the bakery quest

Choose **Play demo → Start fresh demo**. Press **E** to speak to June and accept the ferry order. Match three pairs of pastry boxes, then meet June at the counter to redeem your reward. Choose an item or save a postcard to your journal.

The shops and offers are part of a student prototype. Rewards have no cash value and cannot be redeemed at real stores.

## Explore on your own

Open the map to ride the CN Tower elevator, catch a water taxi or visit one of five shops. Choose **Live** on the home screen or **Live Harbourfront** in Settings to follow Toronto’s clock and season. The game estimates sunrise and sunset by month, even offline. With internet access, it also updates the weather.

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

### Optional LAN chat server

Run `python3 demo_chat.py` and open [the local game](http://127.0.0.1:8765/play) in two browser profiles. Only chat is shared. Each player keeps their own position, inventory and progress. The demo server has no authentication or encryption, so keep it off public networks.

## Credits

[PeerJS license](game/PEERJS-LICENSE) · [Three.js license](game/THREE-LICENSE) · [Poppins font license](game/homeArt.js) · [Open-Meteo weather data](https://open-meteo.com/)
