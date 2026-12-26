# What was done to make these games load faster

Produced by Jack Orville Rose Jr

Every page in this repo was loaded and timed. The slow ones were profiled, and the slowest start-up steps were rewritten. The numbered lists below say what was changed in each one. Levels, rules, sounds and pictures are meant to be the same as before.

**How it was timed.** The original page and the patched page were opened one after the other in Chrome with an empty profile, over a stand-in for GitHub Pages held to 100 Mbit a second and 30 ms, on a slow two-core computer with no graphics card. "Ready" is when the first screen is up and answers. Each figure is one visit, and two visits to the same page can differ by a tenth, so a small change either way means nothing. That computer cannot show what is gained from more processor cores or from a graphics driver that builds shaders side by side.

**Later visits.** What a game has downloaded is kept on the computer, so it starts without asking the site for each file again, and it also starts without a connection. A new publish clears it.

**If you build a game again** from its source folder, run `node speed/repatch.mjs ../JORJ1989F11/games/the-game` from the JORJ1989F10 repo afterwards. It puts the three.js patches back.

| Game | Ready before | Ready now | Changes |
|---|---:|---:|---:|
| Hollow Woods Remastered | 3.4 s | 2.7 s | 14 |
| Liberty ’95 Remastered | 8.9 s | 7.1 s | 12 |
| Lodgepole | 22.2 s | 19.8 s | 12 |
| Neon Borough Remastered | 8.2 s | 6.8 s | 13 |
| Time Served Remastered | 2.7 s | 1.3 s | 11 |

## Hollow Woods Remastered
`games/hollow-woods-4k/`

1. Words show at once in a stand-in typeface and change over when the game’s own arrives, instead of staying invisible.
2. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
3. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
4. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
5. Laptops with two graphics chips are asked for the faster one.
6. 10 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
7. 17 files the game waits for before anything else are marked as urgent, so they go ahead of the rest of the downloads.
8. 30 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
9. 2 typeface files are fetched with the page, so words do not appear late.
10. The loading cover clears in 0.15 seconds once the game is ready, instead of a slow fade.
11. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
12. 2 PNG pictures are packed tighter with not one pixel changed, which saves 54 KB.
13. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
14. Pointing at Play in the library starts its downloads before you click.

## Liberty ’95 Remastered
`games/liberty-95-remastered/`

1. Words show at once in a stand-in typeface and change over when the game’s own arrives, instead of staying invisible.
2. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
3. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
4. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
5. Laptops with two graphics chips are asked for the faster one.
6. 35 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
7. 2 files the game waits for before anything else are marked as urgent, so they go ahead of the rest of the downloads.
8. 101 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
9. 11 typeface files are fetched with the page, so words do not appear late.
10. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
11. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
12. Pointing at Play in the library starts its downloads before you click.

## Lodgepole
`games/lodgepole/`

1. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
2. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
3. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
4. Laptops with two graphics chips are asked for the faster one.
5. 44 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
6. 55 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
7. 5 typeface files are fetched with the page, so words do not appear late.
8. The loading cover clears in 0.15 seconds once the game is ready, instead of a slow fade.
9. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
10. 2 PNG pictures are packed tighter with not one pixel changed, which saves 85 KB.
11. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
12. Pointing at Play in the library starts its downloads before you click.
6. Grass, plants, flowers and pebbles are drawn only where you are looking. Before, everything around you was drawn, behind you too. That takes the work from about 16.5 million triangles a frame to about 7.5 million, and the picture stays the same.
7. Distant ground is drawn in large blocks, which saves up to 200 separate draws a frame.

## Neon Borough Remastered
`games/neon-borough-remastered/`

1. Words show at once in a stand-in typeface and change over when the game’s own arrives, instead of staying invisible.
2. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
3. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
4. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
5. Laptops with two graphics chips are asked for the faster one.
6. 39 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
7. 2 files the game waits for before anything else are marked as urgent, so they go ahead of the rest of the downloads.
8. 107 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
9. 11 typeface files are fetched with the page, so words do not appear late.
10. The connection to the store of big files (game-data) is opened early.
11. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
12. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
13. Pointing at Play in the library starts its downloads before you click.

## Time Served Remastered
`games/time-served-remastered/`

1. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
2. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
3. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
4. Laptops with two graphics chips are asked for the faster one.
5. 28 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
6. 1 file the game waits for before anything else is marked as urgent, so it goes ahead of the rest of the downloads.
7. 53 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
8. 1 typeface file is fetched with the page, so words do not appear late.
9. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
10. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
11. Pointing at Play in the library starts its downloads before you click.
