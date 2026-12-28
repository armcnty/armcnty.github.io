2027 Atlantic AI Summit — Website
==================================

Static website for the 2027 Atlantic AI Summit (May 26-28, 2027,
Acadia University, Wolfville, Nova Scotia), themed in Acadia red
(#C41424) and Acadia blue (#004077). No build step, database, or
server-side code is required — plain HTML, one shared CSS file, and
one shared JavaScript file.

File structure
--------------
index.html        Home page (about, focus areas, countdown)
program.html      Program outline
speakers.html     Speakers (to be announced)
sponsors.html     Sponsorship tiers and package download
host.html         Host & organizers, member-university logo wall
venue.html        Venue & Wolfville, previous-edition photos
register.html     Registration / register interest, FAQ
assets/
  styles.css      All site styles (mobile-first)
  script.js       All site JavaScript (menu, countdown, filters, tabs)
  *.jpg           Photographs used on the pages
  summit-logo.jpg Official 2027 Atlantic AI Summit logo
                  (header only — once per page)
  favicon.png     Site favicon (from the summit logo mark)
  2027-atlantic-ai-summit-sponsorship-package.pdf
                  Sponsorship package, linked from sponsors.html
                  and the home page
  logos/          Member-university logos used on host.html
README.txt        This file

How to deploy
-------------
1. Unzip this archive.
2. Upload the *contents* of the unzipped folder (index.html, the
   other .html pages, and the assets/ folder) to your web server —
   either the web root, or a subfolder such as 2027/ if the site
   should live at e.g. aiarc.ca/2027. Keep the folder structure
   intact; all links are relative, so the site works from any path.
3. Make sure the server serves index.html as the directory index
   (the default on virtually all static hosts).

To preview locally, run a static server from the unzipped folder,
for example:  python3 -m http.server 8000
then open http://localhost:8000/ in a browser.

Notes
-----
- Fonts load from Google Fonts, so an internet connection is needed
  for the intended typography; the site still works without it.
- Speakers, detailed program, and registration details were not
  yet announced when this package was made and are marked as
  coming soon / TBA on the relevant pages. Sponsorship tiers are
  final; see sponsors.html and the sponsorship package PDF.
- Sponsorship inquiries go to Aaloak Jaswal
  (aaloak.jaswal@unb.ca); general contact, speaking inquiries,
  and the register-interest form use admin@aiarc.ca.
