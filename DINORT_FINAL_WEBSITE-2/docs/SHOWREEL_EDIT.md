# Showreel edit list

File: `assets/media/showreel/dinort-showreel-720.mp4`. About 61.5 seconds, 1280x720, 24 fps, H.264, no audio. A 854x480 copy is used on small screens and when the browser asks to save data. Transitions are a 0.3 s dip to navy (#041528) at the start and end of each segment.

All sources are DINORT films supplied by the owner. Source files are not in this ZIP (they are large). Names below match `asset-manifest.json`.

| # | Reel time | Chapter | Source file | Source in to out (s) |
|---|---|---|---|---|
| 1 | 0:00.0 to 0:01.6 | Intro | minimax-h3-max_b_DINORT_GROUP___PREMI.mp4 | 0.5 to 2.1 |
| 2 | 0:01.6 to 0:04.0 | | gemini-omni-1-1-flash_b_GLOBAL_STYLE_LOCK___.mp4 | 2.0 to 4.4 |
| 3 | 0:04.0 to 0:08.2 | Film & Animation | minimax-h3-max_a_GLOBAL_STYLE_LOCK_____1_.mp4 | 4.6 to 8.8 |
| 4 | 0:08.2 to 0:15.6 | | wan2_6-t2v_a_DINORT_STYLE_LOCK__E.mp4 | 0.0 to 7.4 |
| 5 | 0:15.6 to 0:22.2 | | minimax-h3-max_b_DINORT_STYLE_LOCK__E__2_.mp4 | 3.0 to 9.6 |
| 6 | 0:22.2 to 0:28.2 | Animation & 3D | a_DINORT_STYLE_LOCK__E.mp4 | 3.5 to 9.5 |
| 7 | 0:28.2 to 0:31.0 | | dreamina-seedance-2_0-720p_b_GLOBAL_STYLE_LOCK_____1_.mp4 | 1.6 to 4.4 |
| 8 | 0:31.0 to 0:39.2 | Architecture | a_DINORT_STYLE_LOCK__E__2_.mp4 | 1.4 to 9.6 |
| 9 | 0:39.2 to 0:45.4 | AI & Software | flux-3-video_b_GLOBAL_STYLE_LOCK___.mp4 | 1.2 to 7.4 |
| 10 | 0:45.4 to 0:50.0 | | kling-v3_b_DINORT_STYLE_LOCK__E.mp4 | 0.3 to 4.9 |
| 11 | 0:50.0 to 0:56.5 | | gemini-omni-1_1-flash_b_DINORT_STYLE_LOCK__E__2_.mp4 | 0.3 to 6.8 |
| 12 | 0:56.5 to 1:01.5 | Close | minimax-h3-max_b_DINORT_GROUP___PREMI.mp4 | 3.6 to 8.6 |

Cuts were chosen to skip frames with an opaque logo background (the first seconds of two sources) and frames where generated text overlaps or breaks.

The chapter buttons on the home page read their start times from the markup in `index.html` (`data-seek`). If you re-edit the reel, update those numbers and the text description under the video.

Audio: none. The source files carried audio of unknown origin. If you add music you own, add it with ffmpeg (`-i music.mp3 -c:a aac -shortest`) and remove the word "silent" from the note under the video.

Render recipe (per segment, then joined with fade in and fade out of 0.3 s to navy):

```
trim=start=IN:end=OUT, setpts=PTS-STARTPTS,
scale=1280:720:force_original_aspect_ratio=increase, crop=1280:720, fps=24,
fade=t=in:st=0:d=0.3:color=0x041528, fade=t=out:st=DURATION-0.3:d=0.3:color=0x041528
```
Encode: `-c:v libx264 -preset slow -crf 24 -profile:v high -maxrate 2800k -bufsize 5600k -movflags +faststart -an`.
