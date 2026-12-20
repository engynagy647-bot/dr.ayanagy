DR. AYA NAGY | PREMIUM NUTRITION & WELLNESS WEBSITE
===================================================

HOW TO OPEN THE WEBSITE
-----------------------
1. Unzip the folder anywhere on your computer.
2. Double-click  index.html
   It opens in your browser (Chrome, Edge, Safari or Firefox).
   No installation, server or internet connection is needed.

Folder contents:
  index.html   the page structure
  style.css    colours, fonts, layout and animations
  script.js    ALL editable content (prices, text, contact details) and the site logic
  assets/      local images (botanical artwork, photo placeholder, offline fallbacks)
  README.txt   this file

To edit a file: right-click it, choose "Open with", then pick Notepad (Windows) or
TextEdit (Mac). For easier editing you can use the free editor "Visual Studio Code".
Save the file, then refresh the browser page (F5, or Cmd+R on Mac).

GOLDEN RULE: when editing script.js, only change the text BETWEEN the quotation marks
"like this". Keep the quotation marks, the commas and the brackets exactly as they are.


1) CHANGING THE PRICES
----------------------
Open script.js and find the section called  "2. PRICES"  near the top:

    const PRICES = {
      essential:      3500,
      transformation: 10500,
      premium:        15000,
      elite:          27000,
      consultation:   1200,
      followup:       750
    };

Type numbers only, with no commas and no "EGP". Example: change 3500 to 3900.
Every price updates automatically everywhere it appears: the package cards, the monthly
equivalent, the comparison table, the services section and the printed catalog, in both
English and Arabic.


2) ADDING WHATSAPP, INSTAGRAM, LOCATION AND AVAILABILITY
-------------------------------------------------------
In script.js, section "1. CONFIG":

    whatsapp: "201001234567",        country code + number, digits only (no + or spaces)
    instagram: "dr.ayanagy",         username without @
    location: { en: "Gym name, Street, Fifth Settlement", ar: "اسم الجيم، الشارع، التجمع الخامس" },
    mapUrl: "https://maps.google.com/...",          optional
    availability: { en: "Sunday to Thursday, 4 pm to 10 pm", ar: "الأحد إلى الخميس، 4 م إلى 10 م" },

(The values above are only examples of the format. Enter the real details.)

WhatsApp buttons stay INACTIVE until a real number is entered. While inactive, clicking
them shows a short note and nothing is sent. Once you add the number, every "Book via
WhatsApp" and "Enquire about this package" button opens WhatsApp with a ready-written
message in the visitor's chosen language, including the package name.

Anything left empty shows "To be added soon" / "ستتم الإضافة قريبًا".


3) CHANGING THE ENGLISH AND ARABIC TEXT
---------------------------------------
All wording lives in script.js, always as an English + Arabic pair:

  "3. PACKAGES"    package names, durations, badges, descriptions and inclusions
                   (includes.en and includes.ar are lists: one item per line,
                    each in quotes, separated by commas)
  "4. SERVICES"    the 10 services: name and description
  "5. COMPARISON"  rows of the comparison table. Write false for "not included"
                   (shows a dash) and true for "included" (shows a tick)
  "6. FAQ"         questions (q) and answers (a)
  "7. TEXT"        everything else: menu, hero, About, buttons, notes, footer.
                   The English block is TEXT.en and the Arabic block is TEXT.ar.
                   Each line looks like:  "hero.sub": "Your text here",
                   Change the text on the right side of the colon only, and change
                   the same key in both languages.

The page title and Google description are "meta.title" and "meta.desc" in section 7.

Tip: To make the site open in Arabic from a link, add ?lang=ar to the address,
for example  index.html?lang=ar


4) ADDING DR. AYA'S PHOTO
-------------------------
1. Copy the photo into the assets folder and give it a simple name, e.g.  dr-aya.jpg
   (Best: a portrait/vertical photo, about 1200 x 1500 pixels, soft natural light.)
2. In script.js, section "1. CONFIG", change:
       photo: "assets/dr-aya-placeholder.svg",
   to:
       photo: "assets/dr-aya.jpg",
3. Save and refresh. If the file name is wrong, the elegant placeholder is shown instead.


5) ADDING CREDENTIALS AND BIOGRAPHY
-----------------------------------
No degrees, certificates, memberships or years of experience have been invented.
Until you add them, the About section shows three "Qualification to be added" lines.

In script.js, section "1. CONFIG":

    credentials: [
      { en: "Your first qualification", ar: "المؤهل الأول" },
      { en: "Your second qualification", ar: "المؤهل الثاني" },
    ],

Add one line per credential. Once at least one is added, the placeholders disappear.

For an extra biography paragraph, fill in:
    bio: { en: "Biography in English...", ar: "النبذة بالعربية..." }

The two main About paragraphs are "about.lead" and "about.p2" in section 7.


6) PRINT OR SAVE THE CATALOG AS PDF
-----------------------------------
Click "Print / Save catalog as PDF" in the Packages section (or press Ctrl+P / Cmd+P).
A clean 4-page catalog is produced (packages, services, comparison) in the language
currently shown. Choose "Save as PDF" as the printer to create a PDF.
Turn on "Background graphics" in the print options for the best result.


7) WHAT NEEDS THE INTERNET (AND WHAT DOESN'T)
---------------------------------------------
Everything works offline: language switching, Arabic RTL layout, navigation, package
cards, comparison table, FAQ, animations, WhatsApp button logic and printing.

Only two kinds of optional resource load from the internet:
  - Web fonts from Google Fonts: Cormorant Garamond + Manrope (English) and
    Amiri + IBM Plex Sans Arabic (Arabic). Offline, the site automatically uses
    elegant system fonts (Georgia, Segoe UI, Tahoma and similar) instead.
  - Two food photographs from Unsplash (hero image and the wide photo band).
    Offline, they are replaced automatically by local artwork from the assets folder.

To make the photos fully offline: save your own photos into assets/ and, in index.html,
replace the two addresses that start with https://images.unsplash.com/ with
assets/your-photo.jpg. Use only photos you have the right to use. Professional photos
of Dr. Aya and the gym will look the most authentic.

Note: if you open the site with no internet, the browser's developer console may list
the fonts and photos as "failed to load". That only means they were swapped for the
offline versions. It is not an error in the website.


8) PUBLISHING ONLINE (OPTIONAL)
-------------------------------
The folder is a ready static website. To put it online, upload the whole folder to any
static host such as Netlify Drop (drag and drop the folder), GitHub Pages or your
domain's hosting.
