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
| 🐎 Ride | Drag anywhere (optional manual aim with the right thumb in Settings) |
| 🏹 Fight | Your knight shoots automatically |
| 🐎💥📯⚡ Abilities | Charge, Leap Slam, War Cry, Arrow Storm |
| 🟨 Build | Stand on a glowing pad. Coins flow in and it upgrades |
| 💾 Save | Any time outside raids, plus auto checkpoints. Lose the castle and you return to the last checkpoint |

## What's inside

* **One huge 3D kingdom** with 8 lands, real-time day/night, weather (rain, storms, snow, fog), lakes, a river and bridges, swaying 3D grass and textured buildings.
* **Surreal cinematic intro** and a redesigned title screen and HUD.
* **About 560 upgrades:** 36 towers in 8 types, gold mines, 8 weapons (bow to plasma laser), an army of up to 24 soldiers, stable, blacksmith, castle walls, storm shrine.
* **Hero levels and skill tree** (Ranger, Warrior, Lord), **loot** in 5 rarities across 6 gear slots, **combo system**.
* **A unique boss for every land** with dodgeable attacks, night raids, the **Carrot King**.
* **Shop** (gem packs, coin packs, deals, gear boxes; all free in this version), **daily login rewards**, **lucky spin wheel**, **offline earnings**, quests, gem perks.
* **Story campaign** with King Reginald (26 missions), **dungeon portals** with waves and a guardian, **buried treasure**, a **living town** that grows with villagers.
* **Pets** (fox, wolf, owl, golden cat, baby dragon) and **mounts** (horse, dire wolf, war bear, griffin, flying dragon), **armor and tower skins**.
* **110+ trophies**, **Royal Pass** with 40 free and premium tiers each month, **Ascend (prestige)** for permanent Crowns, so the game never ends.
* **Graphics quality** setting (Low/Medium/High), procedural medieval **music** with volume sliders.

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
