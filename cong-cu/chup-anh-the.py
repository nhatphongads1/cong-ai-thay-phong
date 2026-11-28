"""Chup anh the cho Cong AI: moi trang Vercel 1 anh 1280x800 -> anh/the/<ten>.jpg (800x500).
Dung: python cong-cu/chup-anh-the.py ten1 ten2 ...   (ten = phan truoc .vercel.app)
0 tin dung, chay Chrome headless tren may."""
import subprocess, sys, pathlib, tempfile
from PIL import Image
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
goc = pathlib.Path(__file__).resolve().parent.parent
ra = goc / "anh" / "the"; ra.mkdir(parents=True, exist_ok=True)
tam = pathlib.Path(tempfile.mkdtemp())
for ten in sys.argv[1:]:
    png = tam / (ten + ".png")
    url = "https://%s.vercel.app/" % ten
    lenh = [CHROME, "--headless=new", "--hide-scrollbars", "--mute-audio", "--enable-unsafe-swiftshader",
            "--user-data-dir=" + str(tam / "hoso"), "--window-size=1280,800", "--screenshot=" + str(png)]
    # Lan 1: virtual-time (trang thuong). Trang 3D chay vong lap mai -> treo -> lan 2: cho that 15 giay.
    for them in (["--virtual-time-budget=12000"], ["--timeout=15000"]):
        try:
            subprocess.run(lenh + them + [url], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=45)
        except subprocess.TimeoutExpired:
            pass
        if png.exists(): break
    if png.exists():
        im = Image.open(png).convert("RGB").resize((800, 500), Image.LANCZOS)
        im.save(ra / (ten + ".jpg"), quality=82, optimize=True)
        print("ok", ten)
    else:
        print("LOI", ten)
