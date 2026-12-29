# Little Kitty Café

## Start in the bedroom

Open `index.html` with its scripts, fonts, styles, icons and manifest in the same folder. For a single local file, run `python3 standalone.py`. It writes `Little-Kitty-Cafe.html` one directory above the project. The single file works without Firebase, with progress stored in this browser. Keep using the same browser and location and copy a backup in Settings before switching devices or clearing storage. Moving between local and hosted versions requires copying and restoring a backup or using an existing shared café in the hosted version.

- **First purchase** — Log 30 minutes of reading with the default settings and buy the 50-point kitty painting in Decorate. Those 50 paw points stay available for real rewards.
- **Dress up** — Preview items, select Get it to buy, then tap to wear or remove. An iPad replaces a controller in the paws. A full dress replaces the top and skirt. Save up to three outfits with Save look and choose a slot. Find them again under Looks.
- **Kitty Phone** — Tap the phone under the bedroom or find it in Kitty Café. It costs 1,000 kitty points and includes Boba Kitty Run. Open Games, tap Play, then tap the screen or press Space to jump. Aim for 36 pearls across 12 jumps. The heart returns to the phone home screen. Style includes three cases, wallpapers and charms. Your best score, trophies and style travel with your closet. Replays are free and pearls only count towards your score.
- **Kitty Bakery** — Open the phone’s Shop and choose See bakery. The one-time unlock costs 500 kitty points. Match the sponge layers and icing, stop the oven in the mint strip, and copy the topping pattern. Earn two stars to open the next order. Tap an occupied spot with the same topping to remove it. Free bake displays your latest cake on the menu. Surprise generates a new three-layer order for practice. Stars unlock baking titles and new counter colours. Check Trophies for your title.
- **Decorate** — New items appear in a default spot. Drag a decoration and select Place here. You can also select a piece and use the arrow keys. Under My things, choose Move to select a covered item, Reset to put it back in its original place or Put away to store it. The bed is fixed and the blanket fits over it.
- **Kitty Café** — Browse clothes, toys and furniture. My things shows owned items. Open Second Hand Paw Shop or the Sell tab to sell an owned item for 75% of its price in kitty points. The free starter room stays available. Buying back costs full price. Houses offers a blossom loft and a cloud palace. Switching between these bedroom themes keeps the furnishings and their positions.
- **Playtime** — Tap the kitten, bed, gift, fish or other interactive items. The play menu also shows which toys unlock more reactions. Switch to the garden to visit the café, or tap the moon to see the bedroom at night.
- **Progress** — Approved activities give kitty points equal to their full XP, even beyond the weekly cap. Manual bonuses and deductions count too. Previous kitty purchases carry over. A change to an activity record can affect how many points are available.

## Activities and paw points

- **Two taps to log**: tap an activity at the top, then a time (15 min, 30 min, 1 hour, 2 hours).
  **Other length** has the rest, in 15-minute steps.
- Drawing earns 50 points per hour. Reading earns 100 points per hour.
- One continuous bike ride earns 100 points for one hour, 250 for two hours or 500 for three hours. A shorter ride earns a proportional share of 100. Between milestones, the last completed milestone counts.
- The weekly activity limit is 1,000 paw points from Monday to Sunday. XP and kitty points keep accumulating past that limit. Manual bonuses are extra. Parent Settings includes cash payout controls.
- The shop starts small. First comes a **$10 Roblox card** for 1,000 points, one full week at the weekly
  max. The **iPad** comes next at 40,000 paw points ($400 at the default rate).
- In **Settings → Reward order**, add existing or new rewards and use the arrows to reorder them. **Give it** spends the current prize cost and advances to the next goal. Unspent paw points carry over.
- Tap **Give points**, choose **Both**, **Kitty only** or **Paw only**, then pick an amount. Check the new balances and tap **Give**. Both gives the full amount to each. Tap **Undo** on the receipt to reverse a mistake. Corrections and notes are under Advanced in Settings.
- Kids can tap **Split my paw points** under their savings to set aside existing points. In family mode the split syncs when a grown-up opens the café. Adults can also use **Give points → Split paw points**. Enter the total to keep for each reward and tap **Save split**. With 350 paw points, saving 300 for Roblox and 30 for the iPad leaves 20 free. The current prize progress includes free points. Set a saved amount to 0 to release it.
- Five smaller treats are also available. Stay up
  30 min late (200), Ice cream trip (300), Anime keychain (500), Anime book or manga (1,100) and Giant
  kitty plushie (3,000). Add, rename, reprice or delete any of them.
- **Pictures for treats**: on a computer, drag a picture onto the Kitty shop to make a new treat
  with it, or onto a treat to change its picture. On iPad or phone, tap **Add a treat**, or 🖼️
  next to a reward in Settings. Pictures are shrunk to small thumbnails so the cafe stays fast.
- **Points for $1** sets the cash rate (100 by default, so 250 points is worth $2.50).
- **History** lists everything, each with ✕ to remove a mistake (and Undo). **So far** shows
  points earned this week and all time, spent on treats and paid out in cash.
- **Settings** has her name, the rate, the weekly max, activities, rewards, bonus or take-away points, and
  backup copy and restore.
- Without sharing, data stays in the browser it's used in (copy a backup to move it).

## Sharing with another grown-up

The main page stays local. Use Grown-ups → **Open family version** on a trusted phone to copy the current save once. Bookmark the family URL with `?family=1`. The local and family saves then progress separately. Daily quests and local PIN controls remain on the original page.

1. For the dedicated littlekittycafe project, enable Google and Anonymous authentication, authorise asciikat.github.io and publish the complete firestore.rules in Firestore. Never publish these rules over a project shared with other apps.
2. Open [Family home](https://asciikat.github.io/little_kitty_cafe/?family=1) and choose **Sign in with Google**. If this is your first family café, choose **Start a new family café**. If you already have one, check the account before creating another.
3. Open **Family settings → Grown-ups**. Enter the other grown-up’s Google email, tap **Allow access**, then **Copy invite link** and send it to them.
4. They open the link and sign in with that email.

Bookmark Family home on both phones. Tap **View kids’ screen** (or **View Sahara’s screen** when named Sahara) to see the shared child page. Scroll to check the bedroom, balances, prizes and wishes. The preview follows the same shared updates as the iPad. It does not stream the iPad display or show temporary menus, unsaved edits or game play. **Family home** returns to the parent controls. Opening the preview requires no new pairing.

Tap **Give points** for a bonus, **Log an activity** for regular tasks, or **History** to check entries. **Family settings → Her iPad & notes** handles pairing. **Full café** opens the game.

From then on every change shows on both phones within a second or two. If you both log something at
the same moment, both entries are kept; a removed entry is removed for both; settings follow
whoever changed them last. Only the emails on the list can open the cafe, and either of you can add
or remove people there.

The shared version uses the whole app folder on an authorised HTTPS origin. Keep the child link private. Update all devices together to recognise the new purchases.

## Her own view and wish list

Once the cafe is shared, Family settings → **Her iPad & notes** → **Show QR code** gives a private link
(`…/little_kitty_cafe/?kid=…`) for her iPad or phone. Her page shows her paw points and what they're worth, the
kitty jar and bar, the treats and what she did, plus:

- **What did you do today?** She taps what she did. The automatic allowance starts at zero
  (change it in Family settings → Her iPad & notes, or 0 to turn it off). Anything bigger, like a 3-hour bike
  ride, shows on your phone as "Not counted yet" until you tap **Count it** in History.
- **Aim for this** on any treat picks the prize she's saving for (you can still star one too).
- **A note for you**: a sticker and a short note you write in Family settings → Her iPad & notes.
- **Upgrades** for her kitty, which she gets and puts on by herself. The Sell tab offers 75% of the price back in kitty points.
- **My wish list**, where she adds things she'd love with a picture and why.

For an iPad, open `?kid=ipad` in Safari, add it to the Home Screen and launch the icon before pairing. Tap **Photograph QR code** in the app and photograph the fresh code on the adult phone within five minutes. Returning visits use the stored view ID and Firebase sign-in. Safari and the installed app may have separate storage. If storage is cleared, choose **New QR code** to transfer access and preserve wishes. **Turn off her link** deletes that view including its wishes. New purchases are processed when a grown-up has the shared cafe open.

Her wishes show on your page under her wish list: **Put in shop** (you set the price, and it
becomes a reward), **Seen ♡**, or ✕ to remove. She sees each wish's status.

## Project notes

The home artwork lives in room.js and garden.js. The tabby and reactions use kitty.js and kitty.css. The item catalogue, placement constraints and purchases are in collection.js. The room editor and shop are in cafe.js and cafe.css. The activity tracker and family sync remain in index.html.

For checks, run each tests/*-test.js with Node and Playwright Chromium. The suites use local test data and a simulated Firebase service. Keep the adult page on a trusted device. A child link grants access to that view without a password.

## Kids mode on a shared device

On the local version, select **Kids mode** below the bedroom and set a separate 4–8 digit parent PIN. Keep it safe. Select **Grown-ups** to unlock, then **Kids mode** or reload to lock again. This protects the normal controls on this browser. It does not secure the device against someone editing browser storage. Clearing site data removes the PIN and local progress.

Kids can spend kitty points and decorate. Paw points, goals, payouts and activity logs are read-only. **My ideas** saves notes for Kitty Café upgrades or gifts on this browser. A parent can mark either as seen and turn a gift into a reward. The optional Firebase child links have separate permissions and do not use this PIN.

## Undo and Redo

On the local version, use Undo and Redo below the bedroom for up to 20 recent changes. Settings also has an Undo button and the café offers Undo when the latest change involved the kitty or room. Undoing a purchase restores the previous outfit, room and kitty points. Reloading or switching modes clears this history. Undo changes app records only and cannot reverse a gift already handed out.

## Daily Kitty Quests

On the local site, tap **Edit quests** beside Daily Kitty Quests in the grown-up view. Add, remove or rename tasks, change their kitty points, set the completion bonus (zero switches it off), or pause for holidays. The default seven tasks give 150 kitty points plus 50 for finishing all seven. Kids can tick off each task once per local weekday. Completed tasks keep their original points. Weekends are off. Quests do not affect paw points, XP, the weekly reward limit or the real-world rewards log. Undo is available in the current session.

## Kitty upgrades & travel

Select Kitty upgrades & travel below the bedroom or inside Café shop. Preview a style and buy it once. Select it again to switch back to the tabby. Styles leave the wardrobe, saved outfits and house intact. Each style includes a floating collectible. Mix them in Collectibles, sell them at the usual resale rate, or buy them back there. Styles and tickets stay unlocked.

Travel opens the Japan postcard. A single 3,200 kitty point ticket covers unlimited visits. Tap the cat for fireworks, switch day and night, and use Home to return to the bedroom. The eight styles and Japan together cost 12,950 kitty points. No paw points are spent.

## Kitty Passport

Open Kitty Passport below the bedroom. Existing Japan tickets receive a dated stamp automatically. While in Japan, switch day or night, tap kitty for fireworks and choose Dance under Playtime. Finish all three in any order to unlock a permanent Sakura charm in Kitty upgrades & travel → Collectibles. The passport offers free return trips after the first ticket.

## Savings and surprise offers

Choose a target in the Kitty Savings Jar. This tracks the existing kitty balance without reserving points. The purchase screen shows how much would remain after buying something else. Buying the goal clears it.

The Paw Shop returns 75% of the item price. About one in five items gets a gold star and a 120% offer on its first sale. The item and original purchase day determine the offer so checking again, changing outfits and refreshing never reroll it. Repurchased items always get the regular rate. Earlier sales keep their original payouts. Undo cancels a transaction in full.

## Christmas in Australia

Select Christmas in Australia below the bedroom, in the passport or under Travel. Sydney beach is free all year. The first visit stamps the passport. Tap Home to return. December 1–25 each unlock one Advent door according to the device’s local calendar. Missed doors remain available through December 31. Each pays 10 kitty points, or 20 on days 5, 10, 15 and 20. Christmas Day gives 50 and unlocks the permanent Christmas koala in Collectibles. Each year has its own doors. Real reward points are unchanged.
