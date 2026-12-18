# War of Ideologies

**A WW2 grand-strategy game where armies are living dots, supply lines decide campaigns, and
a smaller, better-trained force can break a larger one.**

War of Ideologies is a commercial, proprietary desktop game for **Linux and Windows**. The
game's source code is private. This repository is the game's public home: the website, the free
Field HQ server downloads, credits, store links and support.

[Buy on itch.io](https://uzairdeveloper.itch.io/war-of-ideologies) ·
[Website](https://uzairdeveloper223.github.io/War-of-Ideologies/) ·
[Free Field HQ server](https://github.com/uzairdeveloper223/War-of-Ideologies/releases/latest) ·
[Community Discord](https://discord.gg/XrUfP2Jb6f) ·
[Report a problem](https://github.com/uzairdeveloper223/War-of-Ideologies/issues)

![War of Ideologies title screen](screenshots/title.webp)

## The game

It is 1 January 1936. Europe is an armed camp of democracies, dictatorships, monarchies and
factions, and every one of them is watching the others. Take command of a nation and run the
whole war effort from a single atlas: the cabinet and the economy, research and national
directives, diplomacy and statecraft, and armies that march, dig in, fight and surrender as
dots on the map.

Battles are not decided by numbers alone. Training from Green to Elite, equipment, morale,
organisation, terrain, supply, doctrine and commanders all multiply into the result, and every
factor is shown in the interface. A well-led, well-supplied force can hold a forest against a
much larger conscript army — or encircle it and watch the pocket surrender.

![The 1936 campaign atlas](screenshots/campaign.webp)

## What is in the game

- **A real 1936 atlas.** 494 provinces and 40 countries built from Natural Earth geography:
  coastlines, rivers, lakes, mountains and cities, with eight map modes for terrain, supply,
  industry, unrest and more. The game opens in fullscreen and scales from small laptops to
  large displays.
- **Scenarios for every mood.** The 1936 sandbox, a historical 1939 start, seeded procedural
  campaigns of your own, six hand-built challenges, a short skirmish, and a guided Winter War
  tutorial.
- **Armies as living dots.** Infantry, armour, motorised and specialist divisions; training
  tiers, stances, generals with standing orders, an operation planner, air wings, fleets and
  naval landings.
- **Supply and pockets.** Cut-off provinces and divisions lose effectiveness and can be
  encircled; the map warns you before a pocket closes.
- **A full home front.** Tax, conscription and propaganda levers, 12 building types, national
  stability, provincial unrest, 56 technologies and 20 national directives in a single cabinet.
- **Diplomacy and statecraft.** Wars and peace conferences with terms, defensive alliances,
  non-aggression pacts, trade agreements, guarantees, military access, lend-lease, sanctions,
  propaganda campaigns, coups, puppets and blocs — answered through a proper offer desk.
- **A world that pushes back.** World tension, a live news feed, 36 procedural decision events
  plus historical event rails, and a Chief of Staff who sets priorities.
- **Autosave.** A single-player campaign saves itself to its own autosave file every ten days
  and whenever you leave for the title screen. **CONTINUE** reopens it when it is your newest
  save, and **LOAD CAMPAIGN** lists it as **AUTO**; your three manual slots are never
  overwritten. Autosave can be switched off in **Settings → GAMEPLAY**. It is off in
  multiplayer, where the server owns the campaign.
- **Field HQ multiplayer.** Two to twelve players share one campaign on a dedicated server, each
  with their own nation, fog of war, a room code and password, snapshots and reconnects.
  Play over your LAN, or over the internet through a tunnel.

![The cabinet: policies, research and national directives](screenshots/cabinet.webp)

## Buy and install the game

The game is sold on itch.io:
**[uzairdeveloper.itch.io/war-of-ideologies](https://uzairdeveloper.itch.io/war-of-ideologies)**.
One purchase covers both the Linux x86_64 and Windows x64 builds. After buying, unzip the
archive for your platform.

**Linux:** unzip the archive, then run `./WarOfIdeologies.x86_64` from inside the extracted
folder. If the file lost its executable bit, run `chmod +x WarOfIdeologies.x86_64` once.

**Windows:** unzip the archive and run `WarOfIdeologies.exe`. The build is not code-signed, so
Windows SmartScreen may ask for confirmation the first time — choose **More info → Run anyway**.

Both builds are self-contained: you do not need to install Godot, .NET or anything else.
The game starts fullscreen; you can switch to a window in **Settings → DISPLAY**.

**System requirements** — 64-bit Linux or Windows 10/11 desktop with OpenGL 3.3-compatible
graphics; mouse and keyboard. No account or internet connection is needed for single-player.

## Free Field HQ server

The standalone **Field HQ server** is free for everyone — anyone can download it and host a
campaign. Get it from the
[Releases page](https://github.com/uzairdeveloper223/War-of-Ideologies/releases/latest):

| File | What it is |
| --- | --- |
| `WarOfIdeologies-Server-<version>-linux.zip` | The standalone Field HQ server for Linux x86_64 (free) |
| `WarOfIdeologies-Server-<version>-windows.zip` | The standalone Field HQ server for Windows x64 (free) |
| `latest.json`, `SHA256SUMS.txt` | Update manifest and checksums; verify the server zips against `SHA256SUMS.txt` |

The server is self-contained too. Unzip it in its own folder and run it — see
[Field HQ multiplayer](#field-hq-multiplayer) below for the full walkthrough.

## Field HQ multiplayer

Field HQ is a host-authoritative multiplayer mode for **two to twelve players**. One machine
runs the separate **Field HQ server** app and the others join it from the game. There is no
central service and no account: the server belongs to whoever runs it, and its data stays on
that machine.

**There is no AI in multiplayer.** Every country without a player stays a grey neutral state:
it never negotiates, signs treaties or declares war, and it never wins. The map and the
nation index show which commander owns each state, and all thirty-odd other nations stay
quietly neutral until someone claims them.

The server is a truly separate app, not part of the game. Its release zip contains the
self-contained server executable and `data/map/map.json`. Unzip it into its own folder.

1. **Start the server.**
   - Linux: `./WarOfIdeologies.Server`
   - Windows: `WarOfIdeologies.Server.exe`

   On first run it asks for an **operator name** and remembers it. It also records a machine
   ID — a hash of the machine's hardware fingerprint that changes only when the machine itself
   is replaced — and never stores the raw hardware identifiers. The operator profile
   (`server.json`) and fallback machine ID live in the server's data directory and belong to
   that server.

   The server picks the best interface for your session automatically:
   - **On a desktop**, it opens an **operator dashboard** in your browser (served only on
     `127.0.0.1`, protected by a one-time token in the address). From there you can start,
     pause and resume the clock, change its speed, advance a day, assign a nation to a seat,
     mark a seat ready, kick or kick-and-ban, unban a player, broadcast a notice, open the
     public tunnel and stop the server. The server window keeps printing the activity log, and
     you can still type commands in it.
   - **Without a display**, it opens a **full-screen terminal UI** with the same seats, clock,
     join addresses and activity log, live hotkeys (`P` pause/resume, `S` start, `D` +1 day,
     `T` tunnel, `0`–`4` speed, `Q` twice to quit) and a command line with history.
   - **With redirected output or `--headless`**, it falls back to a plain line-by-line console.
2. **Share the printed address.** The server shows a Local URL and LAN URLs; give players the
   LAN URL (`ws://<your-lan-ip>:8787/...`) on the same network. It also serves a small landing
   page in a browser if someone wants to check it is running.
3. **Join from the game.** On the title screen choose **FIELD HQ · MULTIPLAYER**, paste the
   address, enter your name and the room password (if one was set), then **JOIN SERVER**.
4. **Take a seat.** Pick a nation in the lobby, press **READY UP**, and the war room opens
   when the host starts the campaign. The operator can also assign nations and mark seats
   ready from the dashboard, TUI or console. The server owns the clock and sends each player
   only what their nation can see.

![The Field HQ operator dashboard](screenshots/server-dashboard.webp)

**Useful server options** (run with `--help` for the full list):

```
--gui / --tui / --no-gui  Choose the dashboard, the terminal UI, or turn the browser dashboard off
--dashboard-port <0-65535> Loopback port for the dashboard (default 0: pick a free port)
--headless              No interactive UI; log lines only, stop with Ctrl+C
--name <operator>       Operator name shown in logs and saved with the profile
--port <1-65535>        Port to listen on (default 8787)
--password <text>       Require a room password
--lan / --loopback      Accept LAN connections (default) or this computer only
--scenario <id>         Sandbox-1936 (default), historical-1939, a challenge id, ...
--speed <0-4>           Clock speed: 0 paused, 1 = 1, 2 = 2, 3 = 4, 4 = 8 days/second
--max-players <2-12>    Seat cap (default 4)
--auto-start            Start when two seats are ready (default); --manual-start waits for you
--tunnel                Open a public link so players anywhere can join (needs cloudflared)
--data-dir <path>       Where server.json and the machine-id fallback are kept
```

Operator commands (identical in the console, TUI, terminal and dashboard):

```
status | seats | start | pause | resume | speed <0-4> | day
ready <name|id> [off] | assign <name|id> <country|none>
kick <name|id> [ban] | unban <name> | say <message> | tunnel | help | quit
```

**Playing over the internet.** LAN play needs nothing but the same network. To play with
players anywhere in the world, the server can open a secure Cloudflare Quick Tunnel for you:

1. Install `cloudflared` once (Cloudflare's free tunnel client, available for Linux and
   Windows from Cloudflare's download page) and make sure it is on your `PATH`.
2. Start the server with `--tunnel`, or type `tunnel` at the server console. Within a few
   seconds it prints lines like:

   ```
   Public URL : wss://random-words-1234.trycloudflare.com/join?room=K7M2Q4
   Public page: https://random-words-1234.trycloudflare.com/
   Deep link  : warofideologies://join?host=random-words-1234.trycloudflare.com&port=443&room=K7M2Q4&secure=1
   ```

3. Share the **Public URL** with the other players. They paste it into **FIELD HQ** in the
   game; opening it in a browser only shows a join guide with the connection address to copy,
   the password status and numbered steps for the FIELD HQ screen — the page never launches
   the game itself. If you started the server with `--password`, tell the invited players the
   password separately; the guide only tells them it is required. Keep the server window open
   while you play; closing it closes the tunnel too.

A quick tunnel gets a new random address each time you start it and has no uptime guarantee,
so it is best for a game night with friends. For a permanent address, use a named Cloudflare
tunnel or another reverse proxy in front of the server's port, then start the server with
`--public-host <your-hostname> --secure`; or forward the port on your router (only share
`ws://` on a network you trust, since plain `ws://` is not encrypted).

![The Field HQ join desk](screenshots/field-hq.webp)

## Updates

At launch the game quietly asks GitHub Releases for its `latest.json` manifest. If a newer
version is published, a prompt shows the release notes and a download button. Nothing is
installed behind your back: the button opens the game's itch.io page in your browser, where
existing buyers can download the new build without paying again. You can also update any time
by visiting your itch.io purchase page. The Field HQ server is updated from the Releases page
or the website's download section.

![The in-app update prompt](screenshots/update-prompt.webp)

## Accessibility and comfort

- Fullscreen on by default, switchable to a resizable window, with V-Sync.
- Interface scale at 85%, 100%, 115% or 130%.
- A colourblind-safe map palette, plus shapes on unit counters and a `UNIT SHAPES` legend on
  the map so armies never rely on colour alone.
- Reduce-motion mode, adjustable starting speed, auto-pause on battle and map layer toggles
  (rivers, province borders, country borders, supply, markers).
- Rebindable campaign hotkeys, with conflict swapping.
- Music and effects levels, or master mute.

![Settings](screenshots/settings.webp)

## A note on the subject

War of Ideologies is a work of historical fiction set in Europe in the late 1930s and early
1940s. It treats war, occupation and political ideologies in the abstract as systems to
understand and command. It does not depict atrocities or use hate symbols.

## Credits and licence

**War of Ideologies is proprietary software.** Copyright © 2026 Uzair Mughal. All rights
reserved. The game, its source code, data, artwork and text may not be copied, redistributed,
sold, reverse engineered or used to create derivative works without written permission. See
[`LICENSE`](LICENSE) for the full terms.

Third-party components keep their own licences: the Godot Engine and .NET runtime (MIT),
Barlow Condensed and IBM Plex typefaces (SIL Open Font License 1.1), five pieces of music by
Kevin MacLeod (CC BY 4.0) and Natural Earth geographic data (public domain). The full list
with sources and attribution is in [`CREDITS.md`](CREDITS.md), and the same attribution
appears under **CREDITS** on the game's title screen.

## Support and community

- **Store page:** https://uzairdeveloper.itch.io/war-of-ideologies
- **Bug reports and suggestions:** open an issue on the
  [issue tracker](https://github.com/uzairdeveloper223/War-of-Ideologies/issues). Please
  include your game version, operating system, what you were doing, and what happened.
- **Release notes:** every version is described on the
  [Releases page](https://github.com/uzairdeveloper223/War-of-Ideologies/releases).
- **Community Discord:** join at https://discord.gg/XrUfP2Jb6f for strategy talk, multiplayer
  game nights, announcements and patch notes.
- **Website:** https://uzairdeveloper223.github.io/War-of-Ideologies/
