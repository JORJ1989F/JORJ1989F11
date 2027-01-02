# JORJ1989F11: Green Hill and the newest remasters

**Green Hill**. Live off grid in a ten-by-ten log cabin with a dog named Tick and a bay mare. Hunt, fish, trap, cook, garden, build, ride and explore two valleys through four seasons. On the third night somebody comes for the dog, and you go up and get him back.

**Hollow Woods Remastered**. A boy, a firefly and the long way through the dark. All 75 levels of the shadow platformer, rebuilt as real 3D places.

**Neon Borough Remastered**. One pigeon, a borrowed car and forty neighborhoods after dark. The whole of Neon Borough as a real 3D city.

**Liberty ’95 Remastered**. Twenty-five favors in a West Virginia river town in the fall, with a gold-domed Capitol, two rivers and seven bridges.

**Time Served Remastered**. Stand trial, do the time and get out, or work the block as an officer. Time Served with real rooms, a real courtroom and the grounds outside.

**Beta versions**. Neon Borough, Liberty ’95 and Time Served Remastered with everybody as a stuffed animal: real fur, button eyes, the same jobs and the same prison. Each has a switch back to people.

Part of [J@ck's Projects](https://jorj1989f.github.io/JORJ1989F10/).

| Title | Folder | Size | First version |
| --- | --- | --- | --- |
| Green Hill | `games/lodgepole/` | 31 MB |  |
| Hollow Woods Remastered | `games/hollow-woods-4k/` | 41 MB | [Hollow Woods](https://jorj1989f.github.io/JORJ1989F06/games/hollow-woods/) |
| Neon Borough Remastered | `games/neon-borough-remastered/` | 4 MB + 36 MB | [Neon Borough](https://jorj1989f.github.io/JORJ1989F08/games/neon-borough/) |
| Liberty ’95 Remastered | `games/liberty-95-remastered/` | 4 MB + 36 MB | [Liberty ’95](https://jorj1989f.github.io/JORJ1989F03/games/liberty-95/) |
| Time Served Remastered | `games/time-served-remastered/` | 3 MB + 36 MB | [Time Served](https://jorj1989f.github.io/JORJ1989F03/games/time-served/) |
| Neon Borough Remastered Beta | `games/neon-borough-remastered-beta/` | 4 MB + 45 MB | [Neon Borough](https://jorj1989f.github.io/JORJ1989F08/games/neon-borough/) |
| Liberty ’95 Remastered Beta | `games/liberty-95-remastered-beta/` | 4 MB + 45 MB | [Liberty ’95](https://jorj1989f.github.io/JORJ1989F03/games/liberty-95/) |
| Time Served Remastered Beta | `games/time-served-remastered-beta/` | 4 MB + 45 MB | [Time Served](https://jorj1989f.github.io/JORJ1989F03/games/time-served/) |

## Turn the site on

1. Open **Settings**, then **Pages** in this repository.
2. Under **Branch**, choose **main** and **/ (root)**, then **Save**.
3. After a few minutes it is at https://jorj1989f.github.io/JORJ1989F11/

Each game's folder has a `LICENSES.txt` for the pictures, models, letters and code it uses.

Produced by Jack Orville Rose Jr

How each game was made to load faster: [SPEED.md](SPEED.md)

## The play box, 4K and the F10 menu

Every game page here loads `games/shared/screen.js` first. It starts the game in a box half as wide and half as high as the screen, sets the picture to 4K detail (full screen is 3840 x 2160, the box is its share of that), and lowers the detail by itself if a game runs slow. Phones and tablets fill the screen and keep the game's own detail.

On a phone, every game page with a controller layout loads `games/shared/phonepad.js` first of all. The game then fills the whole screen and see-through controls float over it: a D-pad, a diamond of four buttons (A B X Y, or the four shapes), L, R, L2 and R2. They fade while you play, they step aside for menus, and anything of the game's own that sits under them is moved clear. The small button with three lines switches the controller off for one game or for all of them; a tab on the edge of the screen switches it on again. On a computer or a tablet the file does nothing. Each repo's copy holds the layouts of its own games; all of them together are in `picks/phonepad.js` in JORJ1989F10, which also adds the controls to games in repos that do not have the file yet.

**Big picture** (fills the window) and **Full screen** are buttons under the box, in the top right corner when there is no box, and Alt+Enter works everywhere. A game with its own box tells `screen.js` about it through `window.Box` (`set()` with either `third` or `mode`).

Press F10, or the button under the box, for the options menu (`games/shared/options.js`): more than 200 settings that work in every game. They cover game speed (slow motion to 8x, pause, frame by frame), shaders and filters (2x to 12x upscaling, SuperEagle, 2xSaI, xBR, CRT screens, palettes, art styles; `games/shared/shaders.js`), world mods for 3D games, sound, key and controller remapping, turbo, on-screen readouts, pictures, video recording and presets. Everything starts as the game was made.

Save states are in the same menu: they keep the game's saved progress in slots in your browser, and can be exported to a file and imported again, for one game or for all of them. Loading one restarts the game from that progress.

Adding a game: put `<script src="../shared/screen.js" data-game="folder-name"></script>` straight after `<head>`.
