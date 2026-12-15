## Features

- **Data Storage**: Uses Google Sheets API for storing and managing invitation data.
- **Responsive Design**: Optimized for various screen sizes.
- **Guest List**: Only guests listed in the `guests` sheet of your Google Sheets file can open the invitation.
- **Themes**: 21 designs (colors, fonts, ornaments and layout), picked with one line in `data.js`. See [Themes](#themes).
- **Landing Page**: The home page (`/`) presents the service with all themes, live demos and a WhatsApp order button.
  See [Landing Page](#landing-page).
- **Dashboard**: Create and edit invitations for many clients at `/admin`, with photo and music upload. Each client
  gets a link like `/raden-dhanika?to=Budi`. See [Dashboard](#dashboard-multi-client).
- **Religion Presets**: Greeting, verse, ceremony name and closing text for Islam, Kristen, Katolik, Hindu, Buddha or a
  general version. See [Religion & Greeting](#religion--greeting).

## Tech Stack

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Google Sheets API](https://img.shields.io/badge/Google%20Sheets%20API-34A853?style=for-the-badge&logo=googlesheets&logoColor=white)
![AOS](https://img.shields.io/badge/AOS-Animate%20On%20Scroll-38B2AC?style=for-the-badge)

<hr/>

### How to Edit `data.js`

- **Details**: Update the names of the bride and groom, the wedding date and time, and the venue address.
- **Links**:
  - **Calendar**: Provide the URL for a Google Calendar event. Create an event, add the title and description, then
    save it. Click "Share" to get the shareable link.

  ![Event Creation](src/assets/images/readme1.png)
  ![Event Sharing](src/assets/images/readme2.png)
  ![Share Link](src/assets/images/readme3.png)
  - **Map**: Include the URL to the location on Google Maps.

- **Gallery**: You may include more than 5 images; just ensure they are optimized for web use.
- **Audio**: Replace default audio files and optimize their sizes.
- **Theme**: Set `theme` to pick the design. See [Themes](#themes).
- **Religion**: Set `religion` and, if needed, `greeting`. See [Religion & Greeting](#religion--greeting).

### Themes

Set `theme` in `data.js`:

```javascript
theme: "batik",
```

| `theme`     | Category            | Look                                                                                     |
| ----------- | ------------------- | ---------------------------------------------------------------------------------------- |
| `classic`   | Default             | Black & white, script titles, wave shapes, floating hearts                               |
| `batik`     | Cultural & Heritage | Sogan brown, maroon & gold, kawung pattern, tumpal borders, gunungan, arch photo frames  |
| `islamic`   | Cultural & Heritage | Emerald & gold, 8-point star pattern, pointed arch photos, hanging lanterns              |
| `peranakan` | Cultural & Heritage | Red & gold, 囍 sign, coin pattern, red lanterns, round moon-gate photos                  |
| `deco`      | Classic & Elegant   | Black & gold Art Deco, fan pattern, sunburst, stepped frames                             |
| `regency`   | Classic & Elegant   | Powder blue & gold, letter with a wax-seal button, oval cameo photos, gold-framed gallery |
| `botanical` | Garden & Nature     | Sage & blush, watercolor washes, leaf sprigs, leaf-wreath photos                         |
| `editorial` | Modern & Minimalist | Black & white magazine look, full-screen photo, numbered sections, polaroid gallery      |
| `minimal`   | Modern & Minimalist | Sand & charcoal, thin serif type, no ornaments                                           |
| `filmstrip` | Modern & Playful    | Dark cinema, marquee lights, flip-clock countdown, ticket-style events, film strip gallery |
| `coquette`  | Playful & Whimsical | Pink gingham, bows, pearl-ring photos, stitched cards, scalloped edges                   |
| `encim`     | Cultural & Heritage | Pastel Peranakan tiles, painted florals, parasols, hummingbirds, envelope cover button   |
| `minang`    | Cultural & Heritage | Red, black & gold, songket pattern, rumah gadang roof, pucuak rabuang border             |
| `bali`      | Cultural & Heritage | Teak & terracotta, frangipani, palm fronds, candi bentar gate                            |
| `celestial` | Classic & Elegant   | Midnight sky, stars, moon phases, gold constellations                                    |
| `watercolor`| Garden & Nature     | Soft watercolor washes and pastel flowers                                                |
| `mediterranean` | Garden & Nature | Azure tiles, lemons, white arches                                                       |
| `ocean`     | Garden & Nature     | Sea blue & sand, waves, shells, bubble countdown                                         |
| `rustic`    | Garden & Nature     | Kraft paper, wood, twine, baby's breath, taped polaroid photos                           |
| `doodle`    | Playful & Whimsical | Cream & maroon, hand-drawn line art, handwritten type, scalloped bow frames, polaroids   |
| `arcade`    | Playful & Whimsical | Neon pixels, scanlines, synthwave grid, "press start" button                             |

**Preview a theme** without editing `data.js` by adding `&theme=<name>` to the invitation link:

```
https://your-site.vercel.app/?to=Budi%20Santoso&theme=regency
```

An unknown name falls back to `classic`.

> **Note:** The theme only changes the design. The text comes from `religion`. `islamic` shows Islamic motifs
> (arches, lanterns), so pick another theme for non-Muslim couples.

**Add a new theme:**

1. Create `src/themes/<name>/theme.css`.
2. Start the file with `@import url('../_shared/flat-layout.css');` to get the shared layout, then your Google Fonts
   `@import`.
3. Prefix every rule with `[data-theme="<name>"]` and override the CSS variables from
   `src/assets/styles/global.css` (`--bg-color`, `--surface`, `--accent`, `--font-body`, `--font-script`, ...).
   Faster: also import `../_shared/theme-kit.css` and only set its variables (title, photo, button, card, band,
   ornaments). The list of variables is at the top of that file; `bali` or `ocean` are short examples.
   To show the invitation as a phone-width column on desktop, also import `../_shared/phone-column.css` (see
   `encim` and `doodle`).
4. Add the name to `themeNames` in `src/themes/registry.js` and to the list in `src/landing/landing.js`.
5. Only if the theme needs different HTML for a section, add it to `themeScripts` in `src/themes/registry.js`. The `editorial` and
   `filmstrip` gallery renderer in `src/themes/_shared/gallery-all.js` is an example.

### Optional Sections

Fill these in the dashboard, or add them to `data.js`. A section stays hidden while it has no data.

```javascript
story: [{ date: "2019", title: "Pertama Bertemu", text: "..." }],     // Kisah Kami timeline
rundown: [{ time: "08.00", title: "Akad Nikah", text: "Keluarga" }], // Susunan Acara
stream: { url: "https://youtube.com/...", text: "Saksikan live" },  // Live Streaming button
video: "https://www.youtube.com/watch?v=...",                        // YouTube video
coHosts: ["Keluarga Besar Bapak ..."],                               // Turut Mengundang
giftAddress: { name: "...", phone: "...", address: "..." },          // Kirim Kado, with a copy button
mapEmbed: false,                                                     // hide the embedded map (shown by default)
checkin: true,                                                       // QR check-in card, see QR Check-in
```

### Religion & Greeting

Set `religion` in `data.js`:

```javascript
religion: "kristen",
greeting: {},
```

| `religion` | Greeting                                    | Verse                     | Ceremony            | Closing                                     |
| ---------- | ------------------------------------------- | ------------------------- | ------------------- | ------------------------------------------- |
| `islam`    | Bismillah + Assalamualaikum Warahmatullahi Wabarakatuh | QS. Ar-Rum Ayat 21 | Akad        | Wassalamualaikum Warahmatullahi Wabarakatuh + Alhamdulillah |
| `kristen`  | Salam Sejahtera dalam Kasih Kristus         | Matius 19:6               | Pemberkatan         | Tuhan Yesus Memberkati                      |
| `katolik`  | Salam Damai Kristus                         | Matius 19:6               | Sakramen Perkawinan | Berkah Dalem                                |
| `hindu`    | Om Swastiastu                               | Rgveda X.85.42            | Pawiwahan           | Om Shanti Shanti Shanti Om                  |
| `buddha`   | Namo Buddhaya                               | none, section hidden      | Pemberkatan         | Sabbe Satta Bhavantu Sukhitatta             |
| `umum`     | Dengan Penuh Sukacita                       | none, section hidden      | Pernikahan          | Terima Kasih                                |

`islam` is the default, and an unknown value falls back to it.

**Change single texts** with `greeting`. Fields you leave out still come from the preset:

```javascript
religion: "kristen",
greeting: {
  verse: "Kasih itu sabar; kasih itu murah hati...",
  verseSource: "1 Korintus 13:4",
},
```

Available fields: `opening`, `salam`, `verseTitle`, `verse`, `verseSource`, `eventIntro`, `ceremony`, `closingSalam`,
`closingLine`. Set a field to `""` to hide it. An empty `verse` hides the whole verse section. `ceremony` names the
first event card; the second card always says "Resepsi".

All presets live in `src/assets/data/greetings.js`. Please check the non-Islamic texts with the couple before
sending the invitation.

### Landing Page

`/` shows the landing page (`index.html`). Invitations live in `invitation.html` and open at `/<slug>`. Old links
like `/?to=Nama` still open the `data.js` invitation.

Edit `src/assets/data/site.js`:

- **brand**: name shown in the menu, title and footer.
- **whatsapp**: order number with country code, without `+` or spaces, e.g. `6281234567890`. While it is empty, the
  order buttons are hidden.
- **demoSlug** / **demoGuest**: the theme cards open `/<demoSlug>?to=<demoGuest>&theme=<theme>`. This demo uses the
  sample couple in `src/assets/data/demo.js` (Arya & Nadia). It needs no Supabase record or Google Sheet: any guest
  name is accepted and wishes stay in the visitor's browser.

The theme screenshots are in `src/assets/images/themes/<theme>.jpg`. Replace them when you change a theme.

**Run locally** with URL rewrites (uses `serve.json`, same routes as Netlify):

```bash
npx serve .
```

Then open `http://localhost:3000` (landing), `http://localhost:3000/admin` and `http://localhost:3000/<slug>?to=Nama`.

### Dashboard (multi-client)

The dashboard at `/admin` saves each client's invitation in [Supabase](https://supabase.com) (free tier). One deploy
then serves every client: `https://your-site.netlify.app/<slug>?to=Nama%20Tamu`. Links without a slug keep using
`data.js`.

**One-time setup:**

1. Create a Supabase project.
2. Open **SQL Editor**, paste the content of `supabase/schema.sql` and run it. It creates the `invitations` table, the
   admin check, the public `get_invitation` function and the `invitations` storage bucket for photos and music.
3. Go to **Authentication > Sign In / Providers** and turn off **Allow new users to sign up**.
4. Go to **Authentication > Users > Add user**, create your admin account and tick **Auto Confirm User**.
5. Make that account the admin. Run this in the SQL Editor with your email:

   ```sql
   insert into public.admins (user_id) select id from auth.users where email = 'you@example.com';
   ```

6. Go to **Project Settings > API**. Copy the **Project URL** and the **anon / publishable key** into
   `src/assets/data/supabase.js`. This key is safe to commit: the rules in `schema.sql` only let guests read one
   invitation by slug, and only admins can write.
7. Deploy, then open `/admin` and log in.

**For each client:**

1. Create a Google Sheet and Apps Script for the client, as in
   [Setting Up Google Sheets API](#setting-up-google-sheets-api). Each client needs their own sheet, otherwise guest
   lists and wishes are mixed.
2. In the dashboard, click **+ Undangan baru**. Fill in the slug, theme, religion, Apps Script URL, couple, dates,
   location, photos, gallery, bank accounts and music, then click **Simpan**.
3. Send each guest their link: `https://your-site.netlify.app/<slug>?to=Nama%20Tamu`.

> **Notes:**
> - On a server without URL rewrites (e.g. `python3 -m http.server`), use `/invitation.html?id=<slug>` instead of
>   `/<slug>`.
> - Deleting an invitation does not delete its uploaded files. Remove them in **Storage > invitations > &lt;slug&gt;**.
> - Compress photos before uploading. The Supabase free tier includes 1 GB of storage.
> - Greeting overrides (`greeting`) are not in the form yet. They are kept when you edit an invitation.

### Setting Up Google Sheets API

1. **Create a Google Sheets file**: Open Google Sheets, create a new file, and name it accordingly.

![Spreadsheet Setup](src/assets/images/readme4.png)

2. **Adjust the Table in Your Sheets**:
   ![Spreadsheet Table](src/assets/images/readme5.png)
   The table consists of (id, name, status, message, date, color)

   Add a second sheet named `guests` for the guest list. Put one guest name per row in **column A**. Row 1 is the header and is ignored. See [Guest List](#guest-list) below. Column B (`check-in`) is filled with the arrival time when you use [QR Check-in](#qr-check-in).

3. **Add Google Apps Script**:
   - Open the Google Sheets file, go to Extensions > Apps Script, and add the following code:

   ```javascript
   const SHEET_NAME = "comentar";
   const GUEST_SHEET_NAME = "guests";

   const normalize = (name) =>
     String(name).trim().replace(/\s+/g, " ").toLowerCase();

   const findGuest = (name) => {
     const sheet =
       SpreadsheetApp.getActiveSpreadsheet().getSheetByName(GUEST_SHEET_NAME);

     if (!sheet) {
       throw new Error(`Sheet "${GUEST_SHEET_NAME}" not found`);
     }

     const [, ...rows] = sheet.getDataRange().getValues();
     const match = rows.find(
       ([guest]) => guest && normalize(guest) === normalize(name),
     );

     return match ? String(match[0]) : null;
   };

   // QR check-in: writes the arrival time in column B of the guests sheet.
   // Set the PIN in Project Settings > Script Properties > CHECKIN_PIN.
   const checkIn = (name, pin) => {
     const expected =
       PropertiesService.getScriptProperties().getProperty("CHECKIN_PIN");
     if (!expected || pin !== expected) {
       return { status: 401, message: "PIN salah" };
     }

     const sheet =
       SpreadsheetApp.getActiveSpreadsheet().getSheetByName(GUEST_SHEET_NAME);
     const rows = sheet.getDataRange().getValues();
     const index = rows.findIndex(
       ([guest], i) => i > 0 && guest && normalize(guest) === normalize(name),
     );
     if (index < 0) return { status: 404, message: "Tamu tidak terdaftar" };

     const timeZone = Session.getScriptTimeZone();
     const [guest, arrived] = rows[index];
     if (arrived) {
       const checkedInAt =
         arrived instanceof Date
           ? Utilities.formatDate(arrived, timeZone, "HH:mm")
           : String(arrived);
       return { status: 200, guest: String(guest), checkedInAt, already: true };
     }

     const now = new Date();
     sheet.getRange(index + 1, 2).setValue(now);
     return {
       status: 200,
       guest: String(guest),
       checkedInAt: Utilities.formatDate(now, timeZone, "HH:mm"),
       already: false,
     };
   };

   const doGet = (e) => {
     try {
       if ("checkin" in e.parameter) {
         return ContentService.createTextOutput(
           JSON.stringify(checkIn(e.parameter.checkin, e.parameter.pin)),
         ).setMimeType(ContentService.MimeType.JSON);
       }

       if ("to" in e.parameter) {
         const response = {
           status: 200,
           guest: findGuest(e.parameter.to),
         };

         return ContentService.createTextOutput(
           JSON.stringify(response),
         ).setMimeType(ContentService.MimeType.JSON);
       }

       const sheet =
         SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
       const [, ...data] = sheet.getDataRange().getValues();

       const comentar = data.map(
         ([id, name, status, message, date, color]) => ({
           id,
           name,
           status,
           message,
           date,
           color,
         }),
       );

       const response = {
         status: 200,
         message: "Success get services",
         comentar,
       };

       return ContentService.createTextOutput(
         JSON.stringify(response),
       ).setMimeType(ContentService.MimeType.JSON);
     } catch (error) {
       const errorMessage = {
         status: 500,
         message: `Error retrieving data: ${error}`,
       };

       return ContentService.createTextOutput(
         JSON.stringify(errorMessage),
       ).setMimeType(ContentService.MimeType.JSON);
     }
   };

   const doPost = (e) => {
     try {
       const { id, name, status, message, date, color } = JSON.parse(
         e.postData.contents,
       );
       const sheet =
         SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);

       if (!sheet) {
         throw new Error(`Sheet "${SHEET_NAME}" not found`);
       }

       sheet.appendRow([id, name, status, message, date, color]);

       const response = {
         status: 200,
         message: "Success add service",
       };

       return ContentService.createTextOutput(
         JSON.stringify(response),
       ).setMimeType(ContentService.MimeType.JSON);
     } catch (error) {
       const errorMessage = {
         status: 500,
         message: `Error adding data: ${error}`,
       };

       return ContentService.createTextOutput(
         JSON.stringify(errorMessage),
       ).setMimeType(ContentService.MimeType.JSON);
     }
   };
   ```

4. **Deploy the Script**:
   - Click "Deploy" and select "New deployment".
   - Choose "Web app" in the deployment settings.

![Deploy](src/assets/images/readme8.png)
![Deployment Settings](src/assets/images/readme7.png)
![Deployment Setup](src/assets/images/readme6.png)

Copy the provided URL into `api` in `data.js`. If you encounter errors, redeploy as cross-origin issues may occur on the first attempt.

> **Updating an existing script?** After pasting the new code, go to Deploy > Manage deployments, click the pencil icon, choose **New version** and deploy. This keeps the same URL. Using "New deployment" instead creates a new URL that you would need to copy into `data.js` again.

### Guest List

Only invited guests can open the invitation. If a visitor changes the name in the URL to someone not on the list, or opens the link without a name, they see **"Mohon maaf, undangan tidak ditemukan"** and the **Buka Undangan** button is hidden.

1. **Fill the `guests` sheet** in the same Google Sheets file. Put one guest name per row in **column A**. Row 1 is the header.

   | A               |
   | --------------- |
   | Nama            |
   | Budi Santoso    |
   | Siti Aminah     |
   | Dandi Setiyawan |

   Already have an Excel list? Open the `guests` sheet, go to File > Import > Upload, choose your `.xlsx` file and select **Replace current sheet**.

2. **Share a personal link** with each guest using the `to` parameter. Use `%20` or `+` for spaces:

   ```
   https://your-site.vercel.app/?to=Budi%20Santoso
   ```

   Matching ignores upper/lower case and extra spaces, so `?to=budi  santoso` also works. The name shown on the invitation and pre-filled in the wishes form is taken from the sheet.

3. **Add guests any time.** Changes in the sheet go live immediately, with no redeploy. To let your partner or family add their own guests, share the spreadsheet with them as **Editor**.

### QR Check-in

Turn on **Check-in Tamu** in the dashboard (or `checkin: true` in `data.js`). Each guest then sees a QR code in their
invitation. At the venue, the reception desk scans it with the phone camera. It opens `/checkin.html`, which saves the
arrival time in column B of the `guests` sheet and shows "Selamat datang, <name>". Scanning twice shows the first
check-in time. Guests without a QR can be checked in by typing their name on the same page.

1. Update the client's Apps Script with the code above (it adds `checkIn`), then **Deploy > Manage deployments >
   edit > New version**.
2. In Apps Script, go to **Project Settings > Script Properties > Add script property**. Name: `CHECKIN_PIN`, value:
   any PIN for the reception desk. Without it, every check-in is refused.
3. On the reception phone, scan the first QR (or open `/checkin.html?id=<slug>`) and enter the PIN once. The phone
   remembers it.

> **Note:** The guest list stays private. The site only asks the Apps Script whether one name is invited. Anyone who knows an invited guest's name can still open that guest's invitation.

5. **Navbar Customization**: If you want to change the icons, adjust them as needed. Using the provided icons can
   simplify the process.

---

Thank you for visiting the repository. I hope your wedding day is smooth and filled with joy! 😊
