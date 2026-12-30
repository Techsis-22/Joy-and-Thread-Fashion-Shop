# Joy & Thread: a demo fashion shop

A women's fashion shop with 28 products in seven outfits. The brand, products and prices are invented. Checkout is a demo: it takes no payment and sends nothing.

![The home page: a striped dress shown with the bag, loafers and jumper it is worn with](cover.jpg)

**[Open the live site](https://joyandthread-jacobjoy.netlify.app)**

## What you can do

- **Start from any piece.** Pick a dress, a bag or a pair of shoes, and the shop shows the three pieces it is worn with and the price of all four.
- **Add a whole outfit at once.** Choose a clothes size and a shoe size. If one piece is sold out in your size, the shop says which one and adds the rest.
- **Filter, order and check out.** Filter by type and colour, change the bag, choose a delivery speed and place a demo order.

## How it is made

- **28 pieces in seven outfits.** Names, prices, sizes and outfits all live in one file, so the shop can change without touching the pages.
- **Colour from the photos.** Most patches take their colour from the photo's own studio backdrop. Text turns dark or white, whichever reads better on that colour.
- **Plain HTML, CSS and JavaScript.** No framework and no server. I set the direction and built it with AI tools.
- **Checked on the live site.** The bag, sizes, filters, checkout messages, every photo and the text contrast.

## Things to know

- Joy & Thread is not a real shop. The brand, products and prices are invented, and no order is charged or sent.
- The photos are free-licence, from Unsplash and Pixabay. The people in them have no connection with the shop.
- The phone checks used a phone-sized browser window, not a range of real phones.

![The shop page with dresses and jumpers](shop.jpg)

## Files

- `site/` is the website. Open `site/index.html` in a browser. This is the only folder to publish.
- `site/products.js` holds every name, price, size, description and outfit. Edit it to change the shop.
- `xd-screens/` holds six desktop and six phone screens as SVG, for Adobe XD.
- `tools/` holds the tests (`node tools/test-shop.mjs`) and the screen exporter. They need Node 22 or newer and Google Chrome. If Chrome is somewhere unusual, put its path in the `CHROME` setting.

## Opening the screens in Adobe XD
1. Install the two fonts from Google Fonts: Darker Grotesque and Figtree. Without them XD swaps in another font.
2. In XD choose File, Import, and pick the SVG files. Text stays editable, and layers are named after what they show.
3. In Prototype mode, drag from a button to the next screen: home, shop, product, bag, checkout, confirmed.

If you change the website, run `node tools/xd-screens.mjs` to make the screens again.

## Photos
Free photos from Unsplash and Pixabay. The source of each one is in `photo-sources.json`.

## Before a real launch
Use your own product photos, add a payment service, and write real delivery and returns terms.
