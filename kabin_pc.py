"""Local fitting UI for Windows. All images remain in memory until Save."""
from concurrent.futures import ThreadPoolExecutor
import os
import tkinter as tk
from tkinter import filedialog, ttk, messagebox
from PIL import Image, ImageOps, ImageTk
from tryon import FashnProvider, ROOT

GREEN="#1b4332"
CREAM="#faf9f6"


class Studio:
    def __init__(self,root):
        self.root=root
        root.title("StyloAI   •   Fotoğrafla dene")
        root.configure(bg=CREAM)
        root.minsize(760,580)
        self.pool=ThreadPoolExecutor(1)
        self.model=None
        self.photos=[None]*3
        self.pending=None
        self.views=[]
        self.inputs=[]
        self.consent=tk.BooleanVar()
        tk.Label(root,text="  StyloAI     /     Fotoğrafla dene",font=("Segoe UI",18,"bold"),anchor="w",
                 fg="white",bg=GREEN,pady=14).pack(fill="x")
        area=tk.Frame(root,bg=CREAM,padx=18,pady=12)
        area.pack(fill="both",expand=True)
        for i,title in enumerate(["01   Profil fotoğrafı","02   Giysi görseli","03   Sonuç"]):
            area.columnconfigure(i,weight=1,uniform="col")
            tk.Label(area,text=title,font=("Segoe UI",11,"bold"),bg=CREAM,fg=GREEN).grid(row=0,column=i,pady=6)
            card=tk.Label(area,bg="#e9eee9",text="Henüz görsel yok",fg=GREEN)
            card.grid(row=1,column=i,padx=5,sticky="nsew")
            self.views.append(card)
            btn=ttk.Button(area,text=["Fotoğraf seç","Giysi seç","Sonucu kaydet"][i],
                           command=lambda k=i:self.choose(k))
            btn.grid(row=2,column=i,padx=5,pady=8,sticky="ew")
            self.inputs.append(btn)
        area.rowconfigure(1,weight=1)
        self.inputs[2].configure(state="disabled")
        self.category=ttk.Combobox(area,values=("Üst giyim","Alt giyim","Elbise / tulum"),state="readonly")
        self.kind=ttk.Combobox(area,values=("Tek ürün fotoğrafı","Manken üzerinde"),state="readonly")
        for i,c in enumerate([self.category,self.kind]):
            c.current(0)
            c.grid(row=3,column=i,padx=5,sticky="ew")
            c.bind("<<ComboboxSelected>>",lambda e:self.show(2,None))
        self.run=tk.Button(area,text="Fotoğrafta dene",bg=GREEN,fg="white",font=("Segoe UI",11,"bold"),
                           relief="flat",pady=9,command=self.begin)
        self.run.grid(row=3,column=2,padx=5,sticky="ew")
        self.check=tk.Checkbutton(area,text="18 yaşımı doldurdum. Kendi fotoğrafımı bu bilgisayarda işlemek istiyorum.",
                                  variable=self.consent,bg=CREAM,fg=GREEN)
        self.check.grid(row=4,columnspan=3,sticky="w",pady=7)
        self.status=tk.Label(area,text="Önden çekilmiş bir fotoğraf seç. Sonuç görsel bir tahmindir.",fg=GREEN,bg=CREAM)
        self.status.grid(row=5,columnspan=3,sticky="w")

    def show(self,k,image):
        self.photos[k]=image
        view=self.views[k]
        view.image=ImageTk.PhotoImage(ImageOps.contain(image,(234,300))) if image else None
        view.configure(image=view.image or "",text="" if image else "Henüz görsel yok")
        self.inputs[2].configure(state="normal" if self.photos[2] else "disabled")

    def choose(self,k):
        if k==2:
            path=filedialog.asksaveasfilename(defaultextension=".jpg",filetypes=[("JPEG","*.jpg")])
            if path:self.photos[2].save(path,quality=95)
            return
        path=filedialog.askopenfilename(filetypes=[("Fotoğraf","*.jpg *.jpeg *.png *.webp")])
        if not path:return
        try:
            with Image.open(path) as im:
                if im.width*im.height>32_000_000 or min(im.size)<64:raise ValueError()
                image=ImageOps.exif_transpose(im).convert("RGB")
                image.thumbnail((1400,1400))
            self.show(k,image)
            self.show(2,None)
        except Exception:
            messagebox.showerror("Görsel okunamadı","JPEG, PNG veya WebP biçiminde 32 MP altında bir görsel seç.")

    def generate(self,person,garment,category,kind):
        if self.model is None:
            self.model=FashnProvider(ROOT/"weights",os.getenv("STYLO_DEVICE","auto"))
        return self.model.generate(person,garment,category,kind)

    def begin(self):
        if not self.consent.get() or not all(self.photos[:2]):
            self.status.configure(text="İki fotoğrafı seç ve onay kutusunu işaretle.")
            return
        self.show(2,None)
        for c in [*self.inputs,self.run,self.category,self.kind,self.check]:c.configure(state="disabled")
        self.status.configure(text="Model çalışıyor. İlk açılış daha uzun sürebilir.")
        self.pending=self.pool.submit(self.generate,*self.photos[:2],
            ("tops","bottoms","one-pieces")[self.category.current()],("flat-lay","model")[self.kind.current()])
        self.root.after(250,self.poll)

    def poll(self):
        if not self.pending.done():
            self.root.after(250,self.poll)
            return
        for c in [*self.inputs[:2],self.run,self.check]:c.configure(state="normal")
        for c in [self.category,self.kind]:c.configure(state="readonly")
        try:
            self.show(2,self.pending.result())
            self.status.configure(text="Sonuç hazır. Kaydetmediğin görseller oturum sonunda silinir.")
        except Exception as err:
            self.status.configure(text="Model çalışamadı. Kurulumu ve boş belleği kontrol et. "+type(err).__name__)
        self.pending=None


if __name__=="__main__":
    window=tk.Tk()
    studio=Studio(window)
    window.mainloop()
