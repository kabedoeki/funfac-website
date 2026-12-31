# Adding characters

Every character has a folder in [`cast`](cast). Add or change a folder here and
the website updates itself a minute or two later. No code needed.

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

   JPG and WebP work too. Big files are fine: the website makes smaller copies.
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

## Change or remove a character

- **Text:** open the character's `bio.md`, press the pencil, edit, and press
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
