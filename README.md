# Assets Folder for Irene's Love Website

This folder contains the assets that you can customize for Irene's website.

## 🎵 Music

Replace the placeholder audio file with your own romantic song:

- **File**: `our-song.mp3`
- **Location**: Place your audio file in this assets folder
- **Format**: MP3 recommended
- **Note**: The current file is a placeholder. Replace it with a song that's meaningful to both of you.

## 📸 Photos

Replace the placeholder images in the photo section:

1. **Photo 1**: "Our First Memories" - Add your first photo together
   - Uncomment and update: `<img src="assets/photo1.jpg" alt="Our First Memories">`
   - Place your file as: `assets/photo1.jpg`

2. **Photo 2**: "The Random Moments" - Add a candid photo
   - Uncomment and update: `<img src="assets/photo2.jpg" alt="The Random Moments">`
   - Place your file as: `assets/photo2.jpg`

3. **Photo 3**: "The Beautiful Days" - Add a favorite memory
   - Uncomment and update: `<img src="assets/photo3.jpg" alt="The Beautiful Days">`
   - Place your file as: `assets/photo3.jpg`

4. **Photo 4**: "Still To Come..." - Leave as placeholder or add a photo
   - Uncomment and update: `<img src="assets/photo4.jpg" alt="Still To Come">`
   - Place your file as: `assets/photo4.jpg`

## 📝 How to Add Your Photos

1. Place your photo files in this `assets` folder
2. Name them appropriately (photo1.jpg, photo2.jpg, etc.)
3. Open `index.html` and find the photo section (around line 180)
4. Uncomment the `<img>` tags and replace the placeholder div with your actual image code

Example:
```html
<!-- Before -->
<div class="photo-placeholder">
    <i class="fas fa-heart"></i>
    <p>Our First Memories</p>
</div>

<!-- After -->
<img src="assets/photo1.jpg" alt="Our First Memories">
```

## 🎵 How to Add Your Music

1. Place your romantic song file in this `assets` folder
2. Name it `our-song.mp3` (or update the filename in index.html)
3. The music player will automatically use your file

## 💡 Tips

- Use high-quality photos for the best visual experience
- Choose a song that's meaningful to your relationship
- Keep file sizes reasonable for faster loading
- Use JPG format for photos, MP3 for music

## ❤️ Note

All assets are optional. The website will work beautifully even without adding your own photos or music. The placeholders are designed to look elegant until you're ready to personalize them further.
