# 🥕😠 Angry Carrots

A 3D Android tower defense and action game. You ride a horse with a bow, shoot the angry carrot army, grab the coins they drop, and spend them on towers to protect your castle.

<img src="icon.png" width="120" alt="Angry Carrots icon">

## New in 5.1
- **Visit the castle:** tap 🏰 VISIT to enter a walkable castle courtyard, where time outside pauses. There you can:
  - Fund 8 buildings with coins: Kitchen, Treasury, Armory, Chapel, Training Yard, Library, Garden and Games Hall.
  - Meet 12 townsfolk who greet you, and greet them back.
  - Eat meals that give boosts, and talk to the king.
- **Mini games:** 7 of them: Whack-a-Carrot, Royal Archery, Coin Catcher, Cup Shuffle, Royal Memory, Carrot Rain and Bard's Song.
- **The castle:** 30 levels, each with a visible new piece, from a wooden fort to a celestial palace. From level 5 the castle defends itself with ballistas, then cannons (level 10), fire mortars (15), a lightning spire (20) and a holy sunbeam (25).
- **Combat:** 5x more soldiers, each one weaker, so 5 new soldiers equal 3 old ones. The rider only shoots at close range.
- **Other changes:**
  - Upbeat new music.
  - A tidier top bar.
  - The red alarm edge only shows during the main night raid.
  - Grass and decorations load in a bigger radius.
  - Lights switch on instantly.
  - The lucky spin is fixed, with icons, more prizes and win effects.

## New in 5.0
- **Bigger kingdom:** every land is much wider. A full day lasts 15 minutes: about 12 minutes of daylight and a 3 minute night.
- **Lives:** you have 3 hearts and 3 castle lives. Lose all of either and the kingdom falls. Then you can start over, or continue for 250 💎 × your land number. One life of each kind comes back every dawn you survive without losing one.
- **Walls:** there is an inner city wall, a wall at every land border, and a huge outer wall. Ground mounts leap over walls automatically. Flying mounts glide over them.
- **The last land:** it is open with no wall. Four guardian giants patrol it. They are strong by day and weak at night.
- **Destruction:** carrots can wreck towers, gold mines, villager huts and walls. Builders rebuild everything for free: buildings take 1 min, mines and walls take 3 min. If the inner wall falls, thieves steal up to 20% of your coins. Kill them to get it back.
- **Night hordes:** huge raids come in waves. Every 4th night is a Blood Moon. Saboteurs can black out the city lights.
- **Daytime adventures:** carrot nests, lost villagers, a daily bounty carrot, golden carrots, and 3 day contracts.
- **Carrots grow stronger:** their weapons upgrade as your defences grow, and the Carrot King swings a golden hammer.
- **Your hero:** pick a male or female knight and customise the face. Use pinch zoom, tap the minimap for the full kingdom map, and tap a story step or task to be guided there.
- **Other additions:** a recall horn, a healing fountain, kill-streak announcer, fireworks, photo mode, vibration, a castle alarm, a new HUD, a new pause menu, and the game and music pause when the app is minimised.

## Download and install (Android)

1. Open the **[latest release](../../releases/latest)** on your phone.
2. Tap **AngryCarrots.apk** to download it.
3. Open the file. If Android asks, allow **Install unknown apps** for your browser or "My Files".
4. Tap **Install**, then open **Angry Carrots**.

Works on Android 7.0 and newer with WebGL. Built for portrait phones like the Samsung Galaxy S24 Ultra. Progress saves automatically on the phone.

## How to play

| | |
|---|---|
| 🐎 Ride | Drag anywhere (optional manual aim with the right thumb in Settings) |
| 🏹 Fight | Your knight shoots automatically |
| 🐎💥📯⚡ Abilities | Charge, Leap Slam, War Cry, Arrow Storm |
| 🟨 Build | Stand on a glowing pad. Coins flow in and it upgrades |
| 💾 Save | Any time outside raids, plus auto checkpoints. Lose the castle and you return to the last checkpoint |

## What's inside

* **A huge 3D kingdom** with 8 giant lands (about 8 times the old map). Every unlock opens a wide new region with its own ground, weather and landmarks: windmills and farms, ancient trees and ruins, barns, pyramids and an oasis, ice spires and igloos, witch huts, glowing crystal spires and a smoking volcano.
* **Siege defense:** build Palisade Walls around the castle (wood, stone, iron, gold), Spring Traps that launch carrots into the sky and a hidden Bomb Field. Carrots must smash your towers and walls before they can touch the castle. Broken walls and towers rebuild on a timer.
* **Raids everywhere:** random raids from any direction (often several at once), huge night raids led by a boss and battering-ram carrots, ambushes out in the wild, and a peaceful cooldown after every night you survive.
* **Cinematic trailer intro** rendered as a real video with a matching soundtrack, a redesigned start screen and pause menu.
* **Over 1,000 upgrades:** 61 towers in 8 types, 25 gold mines, 8 weapons (bow to plasma laser), an army of up to 24 soldiers, stable, blacksmith, castle, storm shrine, walls, traps and bombs.
* **Hero levels and skill tree** (Ranger, Warrior, Lord), **loot** in 5 rarities across 6 gear slots, **combo system**.
* **A unique boss for every land** with dodgeable attacks and the **Carrot King**.
* **Royal Pass:** a 30-day season with 50 tiers, daily and weekly missions, and a premium track with exclusive mounts (Royal Pegasus, Phoenix), the Phoenix Chick pet, armor and tower skins.
* **Shop** (gem packs, coin packs, deals, gear boxes; all free in this version), **daily login rewards**, **lucky spin wheel**, **offline earnings**, quests, gem perks.
* **Story campaign** with King Reginald (28 missions), **dungeon portals**, **buried treasure**, a **living town** inside the walls.
* **Pets and mounts** (including flying griffin, dragon, pegasus and phoenix), **armor and tower skins**, **110+ trophies**, **Ascend (prestige)** for permanent Crowns.
* **New soundtrack:** composed day, night and battle themes with harp, strings, brass, flute and taiko.
* **Graphics quality** setting (Low/Medium/High) and volume sliders. Old saves are converted to the new map automatically.

## Secret codes

Enter in Menu → Secret code (once per save each).

| Code | Reward |
|---|---|
| `xylof` | 500,000,000 coins |
| `plof` | 5,000 gems |
| `gamer` | 1,000,000 coins |

## Project layout

```
app/src/main/assets/index.html            the whole game (HTML5 canvas + JavaScript)
app/src/main/java/.../MainActivity.java   fullscreen Android WebView wrapper
.github/workflows/build-apk.yml           builds and signs the APK, publishes a release on every push
```

### Build it yourself
Open this folder in Android Studio and press Run. Or from the command line with Gradle 8.9+ and the Android SDK: `gradle :app:assembleRelease`.
