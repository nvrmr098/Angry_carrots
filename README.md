# 🥕😠 Angry Carrots

A 3D Android tower defense and action game. You ride a horse with a bow, shoot the angry carrot army, grab the coins they drop, and spend them on towers to protect your castle.

<img src="icon.png" width="120" alt="Angry Carrots icon">

## Download and install (Android)

1. Open the **[latest release](../../releases/latest)** on your phone.
2. Tap **AngryCarrots.apk** to download it.
3. Open the file. If Android asks, allow **Install unknown apps** for your browser or "My Files".
4. Tap **Install**, then open **Angry Carrots**.

Works on Android 7.0 and newer with WebGL. Built for portrait phones like the Samsung Galaxy S24 Ultra. Progress saves automatically on the phone.

## How to play

| | |
|---|---|
| 🐎 Ride | Drag anywhere on the screen (floating joystick) |
| 🏹 Fight | Your knight shoots the nearest carrot automatically |
| 🪙 Coins | Carrots drop coins. Ride near them to collect |
| 🟨 Build | Ride onto a glowing pad and stay. Coins flow in and it upgrades. The gold arrow shows what you can afford |
| ⚡ Storm | Big button: lightning arrow storm around you |
| 💾 Save | Save any time outside raids. Auto checkpoints at every new land and after every raid. If the castle falls you return to the last checkpoint |
| ◀ Back | Pause menu (gem shop, secret codes, stats) |

## Content (about 10 hours)

* **One big open 3D kingdom** you expand through 8 lands: Royal Meadow, Whispering Woods, Golden Fields, Sunscorch Dunes, Frostpeak Tundra, Murkroot Swamp, Crystal Caverns, Carrot Volcano.
* **About 560 upgrades**, each done in a second by standing on a pad.
* **8 weapons:** Longbow, Crossbow, Musket, Twin Pistols, Shotgun, Minigun, Rocket Launcher, Plasma Laser (40 armory levels).
* **An army of up to 24 soldiers** that rides with you: Spearmen, Archers, Knights, Musketeers, Riflemen.
* **36 towers in 8 types:** Archer, Cannon, Frost, Flame, Tesla, Mortar, Laser, Missile Battery (10 levels each).
* Gold mines, Royal Stable (horse to golden unicorn), Blacksmith, Castle Walls, Storm Shrine.
* **12 carrot types** including flyers, armored potato guards, healers, bombers, splitters, golems, raid bosses and the **Carrot King**.
* Night raids, treasure chests, endless quests, gem shop with 8 permanent perks.

## Secret codes

Enter in Menu → Secret code (once per save each).

| Code | Reward |
|---|---|
| `xylof` | 100,000,000 coins |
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
