import os
import shutil

# Paths
brain_dir = r"C:\Users\rajab\.gemini\antigravity\brain\636b0ac3-6484-4569-9775-82cdbca80d04"
archive_dir = r"C:\Users\rajab\Downloads\archive"
dest_dir = r"C:\Users\rajab\.gemini\antigravity\scratch\gympire-fitness\assets"

# Create destination directory if not exists
os.makedirs(dest_dir, exist_ok=True)

# 1. Copy Logo
logo_src = os.path.join(brain_dir, "media__1781032775517.jpg")
if os.path.exists(logo_src):
    shutil.copy(logo_src, os.path.join(dest_dir, "logo.png"))
    print("Copied logo to assets/logo.png")
else:
    print("Logo not found in brain folder")

# 2. Copy Brain photos
brain_photos = [
    "media__1781033728983.jpg",
    "media__1781033728991.jpg",
    "media__1781033728999.jpg",
    "media__1781033729096.jpg"
]

photo_count = 1
for bp in brain_photos:
    bp_path = os.path.join(brain_dir, bp)
    if os.path.exists(bp_path):
        dest_path = os.path.join(dest_dir, f"gym-{photo_count}.jpg")
        shutil.copy(bp_path, dest_path)
        print(f"Copied {bp} as assets/gym-{photo_count}.jpg")
        photo_count += 1

# 3. Copy Archive photos
if os.path.exists(archive_dir):
    archive_files = [f for f in os.listdir(archive_dir) if f.lower().endswith(('.jpeg', '.jpg', '.png'))]
    for af in archive_files:
        af_path = os.path.join(archive_dir, af)
        dest_path = os.path.join(dest_dir, f"gym-{photo_count}.jpg")
        shutil.copy(af_path, dest_path)
        print(f"Copied archive image {af} as assets/gym-{photo_count}.jpg")
        photo_count += 1
else:
    print("Archive directory not found")

print(f"Total assets organized: {photo_count - 1} images + logo.")
