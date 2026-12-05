# 🥕😠 Angry Carrots

An Android tower defense and action game. You ride a horse with a bow, shoot the angry carrot army, grab the coins they drop, and spend them on towers to protect your castle.

<img src="icon.png" width="120" alt="Angry Carrots icon">

## Download and install (Android)

1. Open the **[latest release](../../releases/latest)** on your phone.
2. Tap **AngryCarrots.apk** to download it.
3. Open the file. If Android asks, allow **Install unknown apps** for your browser or "My Files".
4. Tap **Install**, then open **Angry Carrots**.

Works on Android 7.0 and newer. Built for portrait phones like the Samsung Galaxy S24 Ultra. Progress saves automatically on the phone.

## How to play

| | |
|---|---|
| 🐎 Move | Drag anywhere on the screen (floating joystick) |
| 🏹 Shoot | Automatic, at the nearest carrot |
| 🪙 Coins | Ride close to pick them up. Leftover coins fly to you after 12 s |
| 🏰 Build | Ride onto a dashed square, tap a tower. Stand on a tower to upgrade (level 5 max) or sell |
| 🌧 Volley | Big button: rains arrows around you |
| ⚔ Call wave | Start the next wave early for bonus coins |
| ◀ Back button | Pause / go back |

## Content (about 10 hours)

* **60 levels in 6 kingdoms**: Greenfield Meadows, Autumn Orchard, Sunscorch Desert, Frostbite Peaks, Murkroot Swamp, Carrot Volcano. 1 to 3 enemy paths per map.
* **Levels grow from 6 to 26 waves.** A boss every 5 levels and a **King Carrot** every 10.
* **8 enemy types:** Carrot, Baby Carrot (fast), Giant Carrot (tank), Copter Carrot (flies over the path), Potato Guard (armored), Purple Healer, Carrot Bunch (splits into 3), Bosses.
* **6 towers, unlocked as you go:** Archer (level 1), Cannon (3), Frost (7), Fire Mage (13), Lightning (21), Ballista (31). Each upgrades to level 5.
* **13 permanent upgrades** paid with 💎 gems: bow damage, fire rate, multishot, piercing, crits, horse speed, coin magnet, war chest, bounty, tower damage and range, castle walls, arrow storm.
* **3 star ratings**, replays for gems, and **Endless Siege** (unlocks after level 10).
* No energy timers and no waiting: play as long as you like.

## Project layout

```
app/src/main/assets/index.html            the whole game (HTML5 canvas + JavaScript)
app/src/main/java/.../MainActivity.java   fullscreen Android WebView wrapper
.github/workflows/build-apk.yml           builds and signs the APK, publishes a release on every push
```

### Build it yourself
Open this folder in Android Studio and press Run. Or from the command line with Gradle 8.9+ and the Android SDK: `gradle :app:assembleRelease`.
