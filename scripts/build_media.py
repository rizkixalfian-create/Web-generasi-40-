# Usage: python3 scripts/build_media.py <folder_hasil_ekstrak>  (butuh ffmpeg, Pillow)
# Membaca semua file rekursif, mendeteksi tipe asli (bukan ekstensi), menyalin ke public/media
# dengan nama aman (slug) dan menulis lib/manifest.json (judul dari nama file asli).
import os,sys,re,json,shutil,subprocess
from PIL import Image
src=sys.argv[1]; root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
pub=os.path.join(root,'public/media')
MEMBERS={"Ahmad Fauzan Alfiansyah":"Ahmad Fauzan Alfiansyah.webp","Akmal Sajad Asybiyahi":"Akmal Sajad Asibiyahi.webp","Anbi Burhanudin":"Anbi Burhanudin.png","Azki Ahmad Faisal":"Azki Ahmad Faisal.png","Andika Nasrullah":"Andika Nasrullah.webp","Cahya Gumelar":"Cahya Gumelar.webp","Fahmi Maulidan":"Fahmi Maulidan.webp","Hafidz Bayanudin":"Hafid Bayanudin.png","Maarij Karrem":"Ma'ari karrem.webp","Mugni Muhammad Akbar":"Mugni Muhammad Akbar.webp","Riza Fatra Fadila":"Riza Fatra Fadila.webp","Rizki Muhamad Arifin":"Rizki Muhamad Arifin.webp","Satria Nurdin":"Satria Nurdin Alviansyah.webp","Zaid Zayyan Firzatullah":"Zaid Zayyan Firzatullah.webp"}
slug=lambda s:re.sub(r'[^a-z0-9]+','-',s.lower()).strip('-')
def title(n):
    n=re.sub(r'\.[A-Za-z0-9]+$','',n.strip()); n=re.sub(r'[_\-]+',' ',n)
    return ' '.join(w[:1].upper()+w[1:] for w in n.split())
def kind(p):
    h=open(p,'rb').read(12)
    if h[:4]==b'RIFF' and h[8:12]==b'WEBP': return 'webp'
    if h[:3]==b'\xff\xd8\xff': return 'jpg'
    if h[:4]==b'\x89PNG': return 'png'
    if h[4:8]==b'ftyp': return 'mp4'
    return None
photos=[];videos=[];members={};logo=None;skipped=[]
inv={v:k for k,v in MEMBERS.items()}
for d,_,fs in os.walk(src):
    for f in sorted(fs):
        p=os.path.join(d,f); k=kind(p); rel=os.path.relpath(p,src)
        if not k: skipped.append(rel); continue
        base=slug(re.sub(r'\.[A-Za-z0-9]+$','',f.strip()))
        if f.strip() in inv:
            out=f'members/{base}.{k}'; shutil.copy(p,f'{pub}/{out}'); members[inv[f.strip()]]=f'/media/{out}'; continue
        if f.lower().startswith('logo'):
            shutil.copy(p,f'{pub}/members/logo.{k}'); logo=f'/media/members/logo.{k}'; continue
        if k=='mp4':
            out=f'videos/{base}.mp4'; shutil.copy(p,f'{pub}/{out}')
            dur=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p],capture_output=True,text=True).stdout or 0)
            png=f'posters/{base}.jpg'
            subprocess.run(['ffmpeg','-y','-v','error','-ss',str(min(1,dur/2)),'-i',p,'-frames:v','1','-vf','scale=960:-2',f'{pub}/{png}'])
            videos.append(dict(title=title(f),original=f.strip(),path=rel,src=f'/media/{out}',poster=f'/media/{png}',duration=round(dur),format='mp4'))
        else:
            out=f'photos/{base}.{k}'; shutil.copy(p,f'{pub}/{out}'); w,h=Image.open(p).size
            photos.append(dict(title=title(f),original=f.strip(),path=rel,src=f'/media/{out}',w=w,h=h))
json.dump(dict(photos=photos,videos=videos,members=members,logo=logo,skipped=skipped),open(f'{root}/lib/manifest.json','w'),ensure_ascii=False,indent=1)
print(len(photos),'foto',len(videos),'video',len(members),'anggota','skipped',skipped)
