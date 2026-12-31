# Adding characters and Chapters

Every character has a folder in [`cast`](cast), and every Chapter of the comic
has one in [`chapters`](chapters). Add or change a folder here and the website
updates itself a minute or two later. No code needed.

- [Add a character](#add-a-character)
- [Add a Chapter](#add-a-chapter)
- [Change or remove something](#change-or-remove-something)
- [If something is wrong](#if-something-is-wrong)

**This repository is public.** Anyone can see what you upload, even before the
page is ready, and old versions can still be found after you delete them.

## Add a character

1. On your computer, make a folder named after the character, for example
   `all-seeing-dove`. Use only lowercase letters, numbers and hyphens. The name
   becomes the web address: `/characters/all-seeing-dove`.
2. Put these files in it:

   | File | What it is |
   | --- | --- |
   | `bio.md` | Name, facts and bio. Start from [this blank copy](cast/_template/bio.md): open it and press the download button |
   | `thumbnail.png` | Square picture for the cast page, **in colour**, 360 x 360 or larger, without the name on it |
   | `portrait.png` | Tall, narrow picture for the bio page, about 2 wide by 7 high, 320 x 1120 or larger |

   JPG and WebP work too. The website makes smaller copies by itself, but GitHub
   takes at most 25 MB per file.
3. Fill in `bio.md` with any text editor, such as Notepad. See below.
4. On GitHub, open the [`cast`](cast) folder, choose **Add file**, then
   **Upload files**, and drag the whole folder in.
5. Press **Commit changes**.

Only `Name` and the thumbnail are needed to begin with. The character then
appears on the cast page and opens "Coming Soon" until there is a portrait and
a bio.

## bio.md

```
Name: Dr. Morphine
Title: Dr. Morphine, expert in Entities and Humans
Order: 10
Classification: B, C
Occupation: Doctor
Age: 30's (in human years)
Height: 220cm / 7'2
Species: Vourelian
Danger Level: Vigil (Keep Watch)
Character Ref: https://example.com/reference-sheet
Toyhouse: https://toyhou.se/example
Artist: LiLaiRa
Artist Link: https://www.tumblr.com/lilaira
---
The bio goes here, below the line with three hyphens.

Leave an empty line to start a new paragraph.
```

Everything except `Name` can be left empty or removed. The page then leaves it
out.

| Line | Good to know |
| --- | --- |
| Name | Must be written exactly like the character's Tag on Chapters |
| Title | Big heading of the page. The name is used if it is empty |
| Order | Place on the cast page: lower numbers come first. Characters without a number follow in alphabetical order |
| Danger Level | Starts with `Vigil`, `Rigid`, `Dire` or `Imminent`. Write what you like after it |
| Character Ref, Toyhouse, Artist Link | Full web addresses, starting with `https://` |

In the bio, `**two stars**` make text **bold** and `*one star*` makes it
*italic*. For a blacked-out word, copy these blocks: `███`

## Add a Chapter

1. On your computer, make a folder named with the Chapter's number and a short
   name, for example `3-movie-night`. Use only lowercase letters, numbers and
   hyphens. The number is the Chapter's place in the reading order and its web
   address: `/comics/3`.
2. Put these files in it:

   | File | What it is |
   | --- | --- |
   | `chapter.md` | Title and other details. Start from [this blank copy](chapters/_template/chapter.md) |
   | `01.png`, `02.png`, ... | The comic pages, 1280 wide or larger. They are shown in the order of their names |
   | `cover.png` | Not needed. Wide picture for the home page, about 7 wide by 3 high, 1000 x 420 or larger. The first page is used without it |

3. Fill in `chapter.md`:

   ```
   Title: Celebratory Karaoke, (Morphine x Morgane)
   Date: May 1 2026
   Status: In Progress
   Tags: Dr. Morphine, Dr. Morgane, Comic, Romance
   Description: The Entity side hosted a karaoke party.
   ```

   | Line | Good to know |
   | --- | --- |
   | Title | The only line that is needed |
   | Date | Shown exactly as you write it |
   | Status | `In Progress` or `Complete`. Empty means In Progress |
   | Tags | Separated by commas. A character's name, written exactly like in their `bio.md`, puts the Chapter on their page |
   | Description | Keep it on one line, however long it is |

4. On GitHub, open the [`chapters`](chapters) folder, choose **Add file**, then
   **Upload files**, and drag the whole folder in. GitHub takes 100 files at a
   time.
5. Press **Commit changes**.

To add more pages later, upload them into the Chapter's folder. Without any
pages, the Chapter shows a placeholder.

## Change or remove something

- **Text:** open `bio.md` or `chapter.md`, press the pencil, edit, and press
  **Commit changes**.
- **Picture:** upload a new file with the same name into the folder. If the new
  one is a different type, such as JPG instead of PNG, delete the old one too.
- **Remove:** open the folder, press the **...** menu, then **Delete directory**.

## If something is wrong

The website stays as it was, so nothing breaks for visitors. GitHub sends you an
email if your notifications are on.

1. Open the **Actions** tab at the top of the repository.
2. Open the newest run, the one with a red cross.
3. The message says which file and line to fix, for example:
   `content/cast/silk/bio.md, line 3: "Specis" is not a label. Did you mean "Species"?`

Fix it and commit again. Until then, no other update can go live either. The
same page also lists notes, such as a picture that may look blurry. Those are
only tips.
