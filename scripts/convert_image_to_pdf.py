"""
Utility script to convert images (PNG, JPG, WEBP, etc.) to PDF losslessly using img2pdf or Pillow.
Usage:
    python scripts/convert_image_to_pdf.py [input_image] [output_pdf]
Defaults to converting Document/SELF-CERTIFICATION.png to Document/SELF-CERTIFICATION.pdf and public/documents/self-certification-proforma.pdf
"""
import sys
import os
from pathlib import Path

def convert_image_to_pdf(input_path: str, output_path: str):
    input_file = Path(input_path)
    output_file = Path(output_path)

    if not input_file.exists():
        raise FileNotFoundError(f"Input image not found: {input_file}")

    output_file.parent.mkdir(parents=True, exist_ok=True)

    # Prefer img2pdf for lossless embedding, fallback to Pillow
    try:
        import img2pdf
        with open(input_file, 'rb') as f_in, open(output_file, 'wb') as f_out:
            f_out.write(img2pdf.convert(f_in.read()))
        print(f"[img2pdf] Successfully converted '{input_file}' to '{output_file}' ({output_file.stat().st_size / 1024:.1f} KB)")
        return
    except Exception as e:
        print(f"[img2pdf] Fallback due to: {e}")

    from PIL import Image
    img = Image.open(input_file)
    if img.mode in ('RGBA', 'LA'):
        # Convert transparent background to white for PDF
        bg = Image.new('RGB', img.size, (255, 255, 255))
        bg.paste(img, mask=img.split()[-1])
        img = bg
    elif img.mode != 'RGB':
        img = img.convert('RGB')
    img.save(output_file, 'PDF', resolution=150.0)
    print(f"[Pillow] Successfully converted '{input_file}' to '{output_file}' ({output_file.stat().st_size / 1024:.1f} KB)")

if __name__ == '__main__':
    base_dir = Path(__file__).resolve().parent.parent
    if len(sys.argv) >= 3:
        inp = sys.argv[1]
        out = sys.argv[2]
        convert_image_to_pdf(inp, out)
    else:
        # Default workflow for SELF-CERTIFICATION
        src_img = base_dir / "Document" / "SELF-CERTIFICATION.png"
        target_doc_pdf = base_dir / "Document" / "SELF-CERTIFICATION.pdf"
        target_pub_pdf = base_dir / "public" / "documents" / "self-certification-proforma.pdf"
        
        convert_image_to_pdf(str(src_img), str(target_doc_pdf))
        convert_image_to_pdf(str(src_img), str(target_pub_pdf))
