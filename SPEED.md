# What was done to make these games load faster

Produced by Jack Orville Rose Jr

Every page in this repo was loaded and timed. The slow ones were profiled, and the slowest start-up steps were rewritten. The numbered lists below say what was changed in each one. Levels, rules, sounds and pictures are meant to be the same as before.

**On a Windows PC with Intel graphics.** The first visit is mostly spent building shaders, and the table below does not show that, because it was timed without a graphics card. Measured on a Windows PC with Intel UHD 630 graphics: twenty ordinary shaders took about 10 seconds one after another and 4.7 seconds started together. The texture painters that were split up went from 9 to 2.4 seconds (Kitefur), from 7.8 to 1.2 seconds (Duskbell, Quiltwake, Tidelost) and from over 60 seconds to about 1 second for ten materials (Seamrippers). These are shader timings, not whole page loads. After the first visit Chrome keeps the finished shaders.

**How it was timed.** The original page and the patched page were opened one after the other in Chrome with an empty profile, over a stand-in for GitHub Pages held to 100 Mbit a second and 30 ms, on a slow two-core computer with no graphics card. "Ready" is when the first screen is up and answers. Each figure is one visit, and two visits to the same page can differ by a tenth, so a small change either way means nothing. That computer cannot show what is gained from more processor cores or from a graphics driver that builds shaders side by side.

**Later visits.** What a game has downloaded is kept on the computer, so it starts without asking the site for each file again, and it also starts without a connection. A new publish clears it.

**If you build a game again** from its source folder, run `node speed/repatch.mjs ../JORJ1989F11/games/the-game` from the JORJ1989F10 repo afterwards. It puts the three.js patches back.

| Game | Ready before | Ready now | Changes |
|---|---:|---:|---:|
| Hollow Woods Remastered | 3.4 s | 2.7 s | 16 |
| Liberty ’95 Remastered | 8.9 s | 7.1 s | 14 |
| Green Hill | 22.2 s | 19.8 s | 13 |
| Neon Borough Remastered | 8.2 s | 6.8 s | 15 |
| Time Served Remastered | 2.7 s | 1.3 s | 12 |

## Hollow Woods Remastered
`games/hollow-woods-4k/`

1. Words show at once in a stand-in typeface and change over when the game’s own arrives, instead of staying invisible.
2. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
3. Whenever something new comes into view, all the shaders it needs are started together. Before, the game started one, waited for it, drew, and only then started the next.
4. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
5. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
6. Laptops with two graphics chips are asked for the faster one.
7. 10 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
8. 17 files the game waits for before anything else are marked as urgent, so they go ahead of the rest of the downloads.
9. 30 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
10. 2 typeface files are fetched with the page, so words do not appear late.
11. The loading cover clears in 0.15 seconds once the game is ready, instead of a slow fade.
12. Its libraries were shipped with every comment and space. They are now squeezed, which saves 13 KB of download.
13. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
14. 2 PNG pictures are packed tighter with not one pixel changed, which saves 54 KB.
15. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
16. Pointing at Play in the library starts its downloads before you click.

## Liberty ’95 Remastered
`games/liberty-95-remastered/`

1. Words show at once in a stand-in typeface and change over when the game’s own arrives, instead of staying invisible.
2. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
3. Whenever something new comes into view, all the shaders it needs are started together. Before, the game started one, waited for it, drew, and only then started the next.
4. Shaders are built once, for the picture the game draws into. They used to be built a second time for a screen format that was never used.
5. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
6. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
7. Laptops with two graphics chips are asked for the faster one.
8. 35 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
9. 2 files the game waits for before anything else are marked as urgent, so they go ahead of the rest of the downloads.
10. 101 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
11. 11 typeface files are fetched with the page, so words do not appear late.
12. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
13. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
14. Pointing at Play in the library starts its downloads before you click.

## Green Hill
`games/lodgepole/`

1. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
2. Whenever something new comes into view, all the shaders it needs are started together. Before, the game started one, waited for it, drew, and only then started the next.
3. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
4. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
5. Laptops with two graphics chips are asked for the faster one.
6. 45 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
7. 56 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
8. 5 typeface files are fetched with the page, so words do not appear late.
9. The loading cover clears in 0.15 seconds once the game is ready, instead of a slow fade.
10. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
11. 2 PNG pictures are packed tighter with not one pixel changed, which saves 85 KB.
12. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
13. Pointing at Play in the library starts its downloads before you click.

## Neon Borough Remastered
`games/neon-borough-remastered/`

1. Words show at once in a stand-in typeface and change over when the game’s own arrives, instead of staying invisible.
2. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
3. Whenever something new comes into view, all the shaders it needs are started together. Before, the game started one, waited for it, drew, and only then started the next.
4. Shaders are built once, for the picture the game draws into. They used to be built a second time for a screen format that was never used.
5. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
6. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
7. Laptops with two graphics chips are asked for the faster one.
8. 39 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
9. 2 files the game waits for before anything else are marked as urgent, so they go ahead of the rest of the downloads.
10. 107 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
11. 11 typeface files are fetched with the page, so words do not appear late.
12. The connection to the store of big files (game-data) is opened early.
13. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
14. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
15. Pointing at Play in the library starts its downloads before you click.

## Time Served Remastered
`games/time-served-remastered/`

1. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
2. Whenever something new comes into view, all the shaders it needs are started together. Before, the game started one, waited for it, drew, and only then started the next.
3. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
4. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
5. Laptops with two graphics chips are asked for the faster one.
6. 28 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
7. 1 file the game waits for before anything else is marked as urgent, so it goes ahead of the rest of the downloads.
8. 53 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
9. 1 typeface file is fetched with the page, so words do not appear late.
10. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
11. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
12. Pointing at Play in the library starts its downloads before you click.
