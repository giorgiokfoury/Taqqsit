Taqqsit — product images
=========================

Drop your product photos into THIS folder using these exact file names so the
"Featured installment plans" cards pick them up automatically:

  assets/iphone-17-pro-max.png   →  iPhone 17 Pro Max card
  assets/smart-tv.png            →  Samsung Crystal UHD 4K TV card
  assets/party-speaker.png       →  LG XBOOM RNC9 Party Speaker card

Tips
----
- Until a file exists, the card shows a clean placeholder block with the
  expected path — nothing breaks.
- Square or 4:3 images work best (e.g. 800x600). Transparent PNGs look great
  because images are shown with `object-fit: contain` on a light blue panel.
- You can also use .jpg/.webp — just update the `src` in index.html to match.
- To add more products, copy one <article class="product-card"> block in
  index.html and point its <img src> at a new file in this folder.
