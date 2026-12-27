"""Art Saver 7. Локальная конвертация. Входные файлы всегда сохраняются."""
from pathlib import Path
import io,subprocess,sys,json,shutil,tempfile,zipfile,re
def run(args):
    tool=shutil.which('ffmpeg')
    if not tool:
        try:
            from imageio_ffmpeg import get_ffmpeg_exe
            tool=get_ffmpeg_exe()
        except Exception:
            raise RuntimeError('Для конвертации нужен FFmpeg или imageio-ffmpeg')
    p=subprocess.run([tool,'-nostdin','-v','error','-n',*args],capture_output=True,creationflags=getattr(subprocess,'CREATE_NO_WINDOW',0))
    if p.returncode:raise ValueError('Не удалось декодировать файл или совместить дорожки.')
def archive(src):
    with zipfile.ZipFile(src) as z:
        if z.getinfo('frames.json').file_size>1500000 or z.getinfo('ugoira.zip').file_size>85000000:raise ValueError('Слишком большой архив')
        frames=json.loads(z.read('frames.json'))
        with zipfile.ZipFile(io.BytesIO(z.read('ugoira.zip'))) as inner:
            if not 0<len(frames)<=5000:raise ValueError('Нет кадров')
            total=0
            for f in frames:
                if not re.fullmatch(r'\d+\.(jpg|jpeg|png)',f['file'],re.I) or not 1<=f['delay']<=60000:raise ValueError('Ошибочная последовательность')
                total+=inner.getinfo(f['file']).file_size
                if total>500000000:raise ValueError('Слишком много данных')
                yield inner.read(f['file']),f['delay']
def pictures(src):
    from PIL import Image
    if src.suffix.lower()=='.zip':
        for raw,delay in archive(src):
            with Image.open(io.BytesIO(raw)) as im:
                yield im.convert('RGBA'),delay
    else:
        with Image.open(src) as im:
            if getattr(im,'n_frames',1)>5000:raise ValueError('Слишком много кадров')
            for n in range(int(getattr(im,'default_image',False)),getattr(im,'n_frames',1)):
                im.seek(n)
                yield im.convert('RGBA'),int(im.info.get('duration') or 100)
def convert(name,mode='auto',sound=None):
    src=Path(name).resolve(strict=True)
    still=src.suffix.lower() in ['.gif','.png','.apng','.webp','.zip']
    if mode=='auto':mode='mp4' if still else 'gif'
    if mode not in ('gif','mp4','pair'):raise ValueError('Неверный формат')
    if mode=='pair' and not sound:raise ValueError('Укажите аудиодорожку')
    suffix='.gif' if mode=='gif' else '.mp4'
    target=src.with_name(src.stem+'-converted'+suffix)
    i=1
    while target.exists():
        target=src.with_name(src.stem+'-converted-'+str(i)+suffix);i+=1
    def source(path):return ['-protocol_whitelist','file','-i',str(path)]
    with tempfile.TemporaryDirectory(dir=src.parent) as work:
        result=Path(work)/('result'+suffix)
        if mode=='pair':
            run(source(src)+source(Path(sound).resolve(strict=True))+['-map','0:v:0','-map','1:a:0','-c:v','copy','-c:a','aac','-shortest','-movflags','+faststart',str(result)])
        else:
            if still:
                lines=['ffconcat version 1.0'];pixels=0
                for n,(im,ms) in enumerate(pictures(src)):
                    pixels+=im.width*im.height
                    if pixels>1200000000:raise ValueError('Достигнут предел размера анимации')
                    file='frame%06d.png'%n
                    im.save(Path(work)/file)
                    lines.extend(['file '+file,'option framerate 100','duration %.3f'%(ms/1000)])
                lines.extend(['file '+file,'option framerate 100'])
                script=Path(work)/'frames.txt'
                script.write_text('\n'.join(lines)+'\n','ascii')
                args=['-f','concat','-safe','0',*source(script)]
            else:args=source(src)
            if mode=='gif':
                vf=("" if still else "fps=15,scale='min(960,iw)':-2:flags=lanczos,")+"split[a][b];[a]palettegen[p];[b][p]paletteuse"
                args+=['-filter_complex',vf,'-loop','0','-an']
            else:args+=['-vf','pad=ceil(iw/2)*2:ceil(ih/2)*2','-fps_mode','vfr','-c:v','libx264','-pix_fmt','yuv420p','-movflags','+faststart','-c:a','aac']
            run(args+[str(result)])
        if not result.stat().st_size:raise ValueError('Пустой результат')
        with result.open('rb') as f,target.open('xb') as t:shutil.copyfileobj(f,t)
    return target
if __name__=='__main__':
    if len(sys.argv)>1:
        print(convert(*sys.argv[1:]))
    else:
        import tkinter as tk
        from tkinter import filedialog,messagebox
        root=tk.Tk();root.title('Art Saver 7');root.geometry('420x256')
        tk.Label(root,text='Локальный конвертер',font=('Segoe UI',15,'bold')).pack(pady=14)
        def select(mode):
            file=filedialog.askopenfilename(title='Исходный файл',filetypes=[('Медиа','*.zip *.gif *.mp4 *.apng *.webp *.png *.mov *.webm *.ts *.m4v *.mkv')])
            if not file:return
            sound=None
            if mode=='pair':
                sound=filedialog.askopenfilename(title='Аудиодорожка',filetypes=[('Аудио','*.m4a *.mp4 *.aac *.wav *.ogg *.webm')])
                if not sound:return
            try:messagebox.showinfo('Файл сохранён',str(convert(file,mode,sound)))
            except Exception as e:messagebox.showerror('Art Saver',str(e))
        for mode,title in [('mp4','Создать MP4'),('gif','Создать GIF'),('pair','Объединить видео и звук')]:
            tk.Button(root,text=title,command=lambda m=mode:select(m),width=36).pack(pady=4)
        tk.Label(root,text='Исходные файлы остаются на месте').pack(pady=8)
        root.mainloop()
