import subprocess, os

src_video = r"D:\Sun Public School\IMAGES\students\WhatsApp Video 2026-09-25 at 1.08.09 PM (1).mp4"
dst_dir = r"D:\Sun Public School\Sun Scroll\public\assets\videos"
os.makedirs(dst_dir, exist_ok=True)
dst_mp4 = os.path.join(dst_dir, "yoga_celebration.mp4")
dst_poster = os.path.join(dst_dir, "yoga_celebration_poster.jpg")

# Extract poster frame at 2s
cmd_poster = [
    r"C:\ffmpeg\bin\ffmpeg.EXE", "-y", "-ss", "00:00:02", "-i", src_video,
    "-vframes", "1", "-q:v", "2", dst_poster
]
subprocess.run(cmd_poster, check=True)

# Convert 20-second highlight to web-friendly MP4 (faststart, CRF 26, 30fps)
cmd_video = [
    r"C:\ffmpeg\bin\ffmpeg.EXE", "-y", "-ss", "00:00:01", "-t", "25",
    "-i", src_video,
    "-c:v", "libx264", "-preset", "medium", "-crf", "26",
    "-movflags", "+faststart",
    "-vf", "scale=848:480:force_original_aspect_ratio=decrease,pad=848:480:(ow-iw)/2:(oh-ih)/2:black",
    "-an", # muted for background video autoplay compliance
    dst_mp4
]
subprocess.run(cmd_video, check=True)

print(f"Video converted! Size: {os.path.getsize(dst_mp4)//1024} KB")
print(f"Poster extracted! Size: {os.path.getsize(dst_poster)//1024} KB")
