        const STORAGE_KEY = 'styloai_app_state_v3';

        const PREF_LABELS = {
            kadin: 'Kadın',
            erkek: 'Erkek',
            unisex: 'Unisex',
        };

        const PRODUCT_CATALOG = {
            kadin: [
                {
                    id: 'k-blazer',
                    name: 'Keten Blazer',
                    brand: 'Trendyol',
                    category: 'Ceket / Dış Giyim',
                    fit: 'Regular',
                    stretch: 'Az Esnek',
                    fabric: '%70 Keten, %30 Pamuk',
                    cut: 'V yaka kruvaze, kalça hizası',
                    url: 'https://www.trendyol.com/sr?q=kadin+keten+blazer',
                    icon: '🧥',
                    tint: 'linear-gradient(180deg, rgba(27,67,50,0.10) 0%, rgba(27,67,50,0.38) 55%, rgba(27,67,50,0.18) 100%)',
                    overlaySvg: `<path d="M72 86 L102 74 L120 112 L138 74 L168 86 L186 196 L158 202 L152 132 L154 246 L86 246 L88 132 L82 202 L54 196 Z" fill="#1B4332" fill-opacity="0.78" stroke="#E9F2EE" stroke-width="2"/><path d="M102 74 L120 128 L138 74" fill="none" stroke="#FAF9F6" stroke-width="3"/><circle cx="114" cy="158" r="3" fill="#D4AF37"/><circle cx="126" cy="158" r="3" fill="#D4AF37"/>`,
                    combos: [
                        { cat: 'Pantolon', name: 'Ekru Yüksek Bel Kumaş Pantolon', store: 'Trendyol', url: 'https://www.trendyol.com/sr?q=ekru+yuksek+bel+pantolon' },
                        { cat: 'Ayakkabı', name: 'Taba Deri Loafer Ayakkabı', store: 'Hepsiburada', url: 'https://www.hepsiburada.com/ara?q=taba+deri+loafer' },
                        { cat: 'Çanta', name: 'Bej Minimal Omuz Çantası', store: 'Trendyol', url: 'https://www.trendyol.com/sr?q=bej+minimal+omuz+cantasi' },
                    ]
                },
                {
                    id: 'k-elbise',
                    name: 'Saten Midi Elbise',
                    brand: 'Hepsiburada',
                    category: 'Elbise',
                    fit: 'Slim',
                    stretch: 'Az Esnek',
                    fabric: '%100 Polyester Saten',
                    cut: 'Degaje yaka, A kesim midi boy',
                    url: 'https://www.hepsiburada.com/ara?q=saten+midi+elbise',
                    icon: '👗',
                    tint: 'linear-gradient(180deg, rgba(111,78,55,0.12) 0%, rgba(111,78,55,0.40) 55%, rgba(111,78,55,0.22) 100%)',
                    overlaySvg: `<path d="M90 82 Q120 106 150 82 L156 146 L176 292 Q120 306 64 292 L84 146 Z" fill="#6F4E37" fill-opacity="0.78" stroke="#FAF9F6" stroke-width="2"/><path d="M90 82 Q120 112 150 82" fill="none" stroke="#FAF9F6" stroke-width="2.5"/>`,
                    combos: [
                        { cat: 'Ayakkabı', name: 'İnce Bantlı Topuklu Sandal', store: 'Hepsiburada', url: 'https://www.hepsiburada.com/ara?q=ince+bantli+topuklu' },
                        { cat: 'Çanta', name: 'Zümrüt Mini Clutch Çanta', store: 'Trendyol', url: 'https://www.trendyol.com/sr?q=yesil+clutch+canta' },
                        { cat: 'Dış Giyim', name: 'Kısa Ekru Ceket', store: 'Trendyol', url: 'https://www.trendyol.com/sr?q=kisa+ekru+ceket' },
                    ]
                },
                {
                    id: 'k-triko',
                    name: 'Triko Kazak',
                    brand: 'Trendyol',
                    category: 'Üst Giyim',
                    fit: 'Oversize',
                    stretch: 'Yüksek (Esnek)',
                    fabric: '%75 Viskon, %25 Poliamid',
                    cut: 'Bisiklet yaka, dökümlü örgü',
                    url: 'https://www.trendyol.com/sr?q=kadin+triko+kazak',
                    icon: '🧶',
                    tint: 'linear-gradient(180deg, rgba(45,106,79,0.10) 0%, rgba(45,106,79,0.34) 55%, rgba(45,106,79,0.15) 100%)',
                    overlaySvg: `<path d="M68 86 L98 76 Q120 92 142 76 L172 86 L188 192 L158 196 L154 134 L154 226 L86 226 L86 134 L82 196 L52 192 Z" fill="#2D6A4F" fill-opacity="0.76" stroke="#FAF9F6" stroke-width="2"/><path d="M88 214 H152" stroke="#FAF9F6" stroke-width="2" stroke-dasharray="4 3"/>`,
                    combos: [
                        { cat: 'Pantolon', name: 'Koyu Mavi Mom Jean', store: 'Trendyol', url: 'https://www.trendyol.com/sr?q=mom+jean+kadin' },
                        { cat: 'Ayakkabı', name: 'Krem Süet Chelsea Bot', store: 'Hepsiburada', url: 'https://www.hepsiburada.com/ara?q=krem+suet+bot' },
                        { cat: 'Çanta', name: 'Taba Süet Tote Çanta', store: 'Trendyol', url: 'https://www.trendyol.com/sr?q=taba+tote+canta' },
                    ]
                }
            ],
            erkek: [
                {
                    id: 'e-oxford',
                    name: 'Slim Fit Oxford Gömlek',
                    brand: 'Trendyol',
                    category: 'Üst Giyim',
                    fit: 'Slim',
                    stretch: 'Az Esnek',
                    fabric: '%97 Pamuk, %3 Elastan',
                    cut: 'Düğmeli klasik yaka, dar kesim',
                    url: 'https://www.trendyol.com/sr?q=erkek+slim+fit+oxford+gomlek',
                    icon: '👔',
                    tint: 'linear-gradient(180deg, rgba(27,67,50,0.08) 0%, rgba(27,67,50,0.32) 55%, rgba(27,67,50,0.14) 100%)',
                    overlaySvg: `<path d="M76 82 L102 72 L120 88 L138 72 L164 82 L180 198 L156 202 L150 132 L150 232 L90 232 L90 132 L84 202 L60 198 Z" fill="#1B4332" fill-opacity="0.72" stroke="#FAF9F6" stroke-width="2"/><path d="M120 88 L120 232" stroke="#FAF9F6" stroke-width="2"/><path d="M102 72 L120 96 L138 72" fill="none" stroke="#FAF9F6" stroke-width="2.5"/>`,
                    combos: [
                        { cat: 'Pantolon', name: 'Bej Slim Fit Chino Pantolon', store: 'Trendyol', url: 'https://www.trendyol.com/sr?q=erkek+bej+chino+pantolon' },
                        { cat: 'Ayakkabı', name: 'Kahve Süet Loafer', store: 'Hepsiburada', url: 'https://www.hepsiburada.com/ara?q=erkek+kahve+suet+loafer' },
                        { cat: 'Aksesuar', name: 'Deri Kemer & Minimal Saat', store: 'Hepsiburada', url: 'https://www.hepsiburada.com/ara?q=erkek+deri+kemer' },
                    ]
                },
                {
                    id: 'e-keten',
                    name: 'Keten Ceket',
                    brand: 'Hepsiburada',
                    category: 'Ceket / Dış Giyim',
                    fit: 'Regular',
                    stretch: 'Az Esnek',
                    fabric: '%60 Keten, %40 Pamuk',
                    cut: 'Tek sıra düğme, nefes alan kesim',
                    url: 'https://www.hepsiburada.com/ara?q=erkek+keten+ceket',
                    icon: '🧥',
                    tint: 'linear-gradient(180deg, rgba(111,78,55,0.10) 0%, rgba(111,78,55,0.36) 55%, rgba(111,78,55,0.20) 100%)',
                    overlaySvg: `<path d="M70 84 L100 72 L120 108 L140 72 L170 84 L188 200 L160 206 L154 132 L156 250 L84 250 L86 132 L80 206 L52 200 Z" fill="#6F4E37" fill-opacity="0.78" stroke="#FAF9F6" stroke-width="2"/><path d="M100 72 L120 126 L140 72" fill="none" stroke="#FAF9F6" stroke-width="2.5"/><circle cx="120" cy="156" r="3" fill="#FAF9F6"/><circle cx="120" cy="184" r="3" fill="#FAF9F6"/>`,
                    combos: [
                        { cat: 'Üst Giyim', name: 'Beyaz Pamuk Basic Tişört', store: 'Trendyol', url: 'https://www.trendyol.com/sr?q=erkek+beyaz+basic+tisort' },
                        { cat: 'Pantolon', name: 'Lacivert Kumaş Pantolon', store: 'Hepsiburada', url: 'https://www.hepsiburada.com/ara?q=erkek+lacivert+kumas+pantolon' },
                        { cat: 'Ayakkabı', name: 'Beyaz Deri Sneaker', store: 'Trendyol', url: 'https://www.trendyol.com/sr?q=erkek+beyaz+deri+sneaker' },
                    ]
                },
                {
                    id: 'e-bomber',
                    name: 'Oversize Bomber Ceket',
                    brand: 'Trendyol',
                    category: 'Ceket / Dış Giyim',
                    fit: 'Oversize',
                    stretch: 'Az Esnek',
                    fabric: '%100 Naylon Dış / Astarlı',
                    cut: 'Ribana yaka, geniş omuz bomber form',
                    url: 'https://www.trendyol.com/sr?q=erkek+oversize+bomber+ceket',
                    icon: '🧥',
                    tint: 'linear-gradient(180deg, rgba(16,42,31,0.14) 0%, rgba(16,42,31,0.40) 55%, rgba(16,42,31,0.20) 100%)',
                    overlaySvg: `<path d="M64 84 L96 76 Q120 88 144 76 L176 84 L194 196 L160 202 L156 136 L156 226 L84 226 L84 136 L80 202 L46 196 Z" fill="#102A1F" fill-opacity="0.82" stroke="#FAF9F6" stroke-width="2"/><path d="M120 82 L120 226" stroke="#FAF9F6" stroke-width="2.5"/><path d="M84 214 H156" stroke="#E9F2EE" stroke-width="3"/>`,
                    combos: [
                        { cat: 'Pantolon', name: 'Antrasit Kargo Pantolon', store: 'Trendyol', url: 'https://www.trendyol.com/sr?q=erkek+antrasit+kargo+pantolon' },
                        { cat: 'Ayakkabı', name: 'Siyah Chunky Sneaker', store: 'Hepsiburada', url: 'https://www.hepsiburada.com/ara?q=erkek+siyah+sneaker' },
                        { cat: 'Çanta', name: 'Kanvas Sırt Çantası', store: 'Hepsiburada', url: 'https://www.hepsiburada.com/ara?q=erkek+kanvas+sirt+cantasi' },
                    ]
                }
            ],
            unisex: [
                {
                    id: 'u-hoodie',
                    name: 'Heavyweight Oversize Hoodie',
                    brand: 'Trendyol',
                    category: 'Üst Giyim',
                    fit: 'Oversize',
                    stretch: 'Az Esnek',
                    fabric: '%100 Pamuk (3 İplik Şardonlu)',
                    cut: 'Kapüşonlu, düşük omuz geniş kalıp',
                    url: 'https://www.trendyol.com/sr?q=unisex+oversize+hoodie',
                    icon: '🧥',
                    tint: 'linear-gradient(180deg, rgba(27,67,50,0.12) 0%, rgba(27,67,50,0.38) 55%, rgba(27,67,50,0.18) 100%)',
                    overlaySvg: `<path d="M90 80 Q120 42 150 80 L176 92 L192 204 L160 208 L156 138 L158 238 L82 238 L84 138 L80 208 L48 204 L64 92 Z" fill="#1B4332" fill-opacity="0.80" stroke="#FAF9F6" stroke-width="2"/><path d="M96 184 H144 L152 216 H88 Z" fill="none" stroke="#FAF9F6" stroke-width="1.8"/>`,
                    combos: [
                        { cat: 'Pantolon', name: 'Gri Eşofman Altı / Jogger', store: 'Trendyol', url: 'https://www.trendyol.com/sr?q=unisex+gri+jogger' },
                        { cat: 'Ayakkabı', name: 'Retro Beyaz Sneaker', store: 'Hepsiburada', url: 'https://www.hepsiburada.com/ara?q=unisex+retro+sneaker' },
                        { cat: 'Çanta', name: 'Haki Çapraz Bez Çanta', store: 'Trendyol', url: 'https://www.trendyol.com/sr?q=haki+bez+canta' },
                    ]
                },
                {
                    id: 'u-kargo',
                    name: 'Kargo Pantolon',
                    brand: 'Hepsiburada',
                    category: 'Pantolon / Alt Giyim',
                    fit: 'Regular',
                    stretch: 'Az Esnek',
                    fabric: '%98 Pamuk Gabardin, %2 Elastan',
                    cut: 'Çok cepli, ayarlanabilir paça',
                    url: 'https://www.hepsiburada.com/ara?q=unisex+kargo+pantolon',
                    icon: '👖',
                    tint: 'linear-gradient(180deg, rgba(111,78,55,0.08) 0%, rgba(111,78,55,0.34) 60%, rgba(111,78,55,0.28) 100%)',
                    overlaySvg: `<path d="M84 166 H156 L166 322 H130 L120 220 L110 322 H74 Z" fill="#6F4E37" fill-opacity="0.78" stroke="#FAF9F6" stroke-width="2"/><rect x="74" y="218" width="16" height="28" rx="3" fill="none" stroke="#FAF9F6" stroke-width="1.8"/><rect x="150" y="218" width="16" height="28" rx="3" fill="none" stroke="#FAF9F6" stroke-width="1.8"/>`,
                    combos: [
                        { cat: 'Üst Giyim', name: 'Oversize Baskısız Tişört', store: 'Trendyol', url: 'https://www.trendyol.com/sr?q=unisex+oversize+tisort' },
                        { cat: 'Ayakkabı', name: 'Siyah Kanvas Bilekli Ayakkabı', store: 'Hepsiburada', url: 'https://www.hepsiburada.com/ara?q=unisex+kanvas+ayakkabi' },
                        { cat: 'Aksesuar', name: 'Minimal Örgü Bere', store: 'Trendyol', url: 'https://www.trendyol.com/sr?q=unisex+bere' },
                    ]
                },
                {
                    id: 'u-trench',
                    name: 'Basic Trenchcoat',
                    brand: 'Trendyol',
                    category: 'Dış Giyim',
                    fit: 'Oversize',
                    stretch: 'Yok (Esnek Değil)',
                    fabric: '%100 Su İtici Pamuk Gabardin',
                    cut: 'Uzun boy, kuşaklı kruvaze form',
                    url: 'https://www.trendyol.com/sr?q=unisex+basic+trenchcoat',
                    icon: '🧥',
                    tint: 'linear-gradient(180deg, rgba(139,104,79,0.12) 0%, rgba(139,104,79,0.38) 55%, rgba(139,104,79,0.22) 100%)',
                    overlaySvg: `<path d="M70 80 L102 70 L120 108 L138 70 L170 80 L188 206 L160 212 L154 134 L164 316 H76 L86 134 L80 212 L52 206 Z" fill="#8B684F" fill-opacity="0.78" stroke="#FAF9F6" stroke-width="2"/><path d="M84 180 H156" stroke="#FAF9F6" stroke-width="4"/><path d="M102 70 L120 124 L138 70" fill="none" stroke="#FAF9F6" stroke-width="2.5"/>`,
                    combos: [
                        { cat: 'Üst Giyim', name: 'Siyah Balıkçı Yaka Kazak', store: 'Hepsiburada', url: 'https://www.hepsiburada.com/ara?q=unisex+balikci+yaka+kazak' },
                        { cat: 'Pantolon', name: 'Düz Kesim Ham Denim Jean', store: 'Trendyol', url: 'https://www.trendyol.com/sr?q=unisex+duz+kesim+jean' },
                        { cat: 'Ayakkabı', name: 'Koyu Kahve Deri Bot', store: 'Hepsiburada', url: 'https://www.hepsiburada.com/ara?q=unisex+deri+bot' },
                    ]
                }
            ]
        };

        const defaultState = {
            fullName: 'Misafir Kullanıcı',
            stylePref: 'kadin',
            height: 168,
            weight: 58,
            chest: 90,
            waist: 66,
            hip: 94,
            bodyPhoto: '',
            activeProductId: 'k-blazer',
            customProducts: [],
            favorites: [],
            kvkkPhoto: false,
            kvkkAi: false,
            accounts: [],
            loggedInEmail: null,
        };

        let state = loadState();
        let pendingOtp = null;
        let pendingRegData = null;
        let regPrefTemp = 'kadin';
        let regPhotoTemp = '';

        function loadState() {
            try {
                const raw = localStorage.getItem(STORAGE_KEY);
                return raw ? { ...defaultState, ...JSON.parse(raw) } : { ...defaultState };
            } catch {
                return { ...defaultState };
            }
        }

        function persistState() {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
            } catch {
                showToast('Tarayıcı depolama alanı dolu. Daha küçük bir görsel deneyin.');
            }
        }

        function getCatalogForPref() {
            return PRODUCT_CATALOG[state.stylePref] || PRODUCT_CATALOG.kadin;
        }

        function getAllProducts() {
            return [...state.customProducts, ...getCatalogForPref()];
        }

        function getActiveProduct() {
            const all = [...state.customProducts, ...PRODUCT_CATALOG.kadin, ...PRODUCT_CATALOG.erkek, ...PRODUCT_CATALOG.unisex];
            return all.find(p => p.id === state.activeProductId) || getCatalogForPref()[0];
        }

        // --- Toast ---
        let toastTimer = null;
        function showToast(msg) {
            const el = document.getElementById('toast');
            if (!el) return;
            el.textContent = msg;
            el.classList.remove('hidden');
            clearTimeout(toastTimer);
            toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
        }

        // --- Style Preference Switcher ---
        function setStylePref(pref) {
            state.stylePref = pref;
            const list = getCatalogForPref();
            if (!list.some(p => p.id === state.activeProductId)) {
                state.activeProductId = list[0].id;
            }
            persistState();
            renderAll();
            showToast(`Kalıp/stil tercihi "${PREF_LABELS[pref]}" olarak güncellendi.`);
        }

        function calculateBodyShape(chest, waist, hip) {
            if (state.stylePref === 'kadin') {
                if (Math.abs(chest - hip) <= 5 && waist / hip <= 0.78) return 'Kum Saati';
                if (hip - chest >= 6 && waist / hip <= 0.80) return 'Armut';
                if (chest - hip >= 6) return 'Ters Üçgen';
                if (waist / chest >= 0.85 && waist / hip >= 0.85) return 'Elma';
                return 'Dikdörtgen';
            }
            if (chest - waist >= 16 && chest >= hip) return 'Atletik / Ters Üçgen';
            if (waist / chest >= 0.90 && waist / hip >= 0.90) return 'Oval';
            if (hip - chest >= 6) return 'Üçgen';
            return 'Dikdörtgen';
        }

function computeFit(product){
 const shape=calculateBodyShape(state.chest,state.waist,state.hip);
 const cat=/pantolon|alt giyim/i.test(product.category+' '+product.name)?1:/elbise/i.test(product.name)?2:0;
 const cut=product.fit==='Slim'?0:product.fit==='Oversize'?2:1;
 const [a,b]=fit([state.chest,state.waist,state.hip],cat,cut,product.stretch.includes('Yüksek'));
 const parts=axes[cat].map((k,i)=>['Göğüs','Bel','Basen'][k]+' '+(a.delta[i]>0?'+':'')+a.delta[i]+' cm');
 return {rec:a.size,alt:b.size,score:a.score,shape,
 why:product.fit+' kalıp için örnek giysi çevresi ile ölçülerin arasındaki farklar: '+parts.join(', ')+'.',
 warn:(a.tight?'Bazı bölgeler dar gelebilir. ':a.loose?'Beklediğinden bol durabilir. ':'')+'Örnek tablo kullanıldı. Satıcının giysi ölçülerini ayrıntılı hesapta karşılaştır.',
 advice:'Tablodaki en yakın beden '+a.size+'. İkinci seçenek '+b.size+'. Bu sonuç ölçülere dayalı bir tahmindir.'};
}

        // --- Navigation ---
        function switchTab(tabId) {
window.scrollTo(0,0);            document.querySelectorAll('main > section').forEach(s => {
                s.classList.add('hidden');
                s.classList.remove('flex');
            });
            const active = document.getElementById(`tab-${tabId}`);
            if (active) {
                active.classList.remove('hidden');
                active.classList.add('flex');
            }

            document.querySelectorAll('.nav-btn').forEach(btn => {
                if (btn.dataset.tab === tabId) {
                    btn.classList.add('text-forest', 'font-bold');
                    btn.classList.remove('text-slate-400');
                } else {
                    btn.classList.remove('text-forest', 'font-bold');
                    btn.classList.add('text-slate-400');
                }
            });

            renderAll();
        }

        // --- Profile Handlers ---
        function saveProfileState() {
            state.fullName = document.getElementById('inp-fullname').value.trim() || 'Misafir Kullanıcı';
            persistState();
            renderHome();
        }

        function updateMeasurements() {
            state.edited=true;state.height = +document.getElementById('inp-height').value;
            state.weight = +document.getElementById('inp-weight').value;
            state.chest = +document.getElementById('inp-chest').value;
            state.waist = +document.getElementById('inp-waist').value;
            state.hip = +document.getElementById('inp-hip').value;
            persistState();
            renderAll();
        }

async function photo(file){
 if(!file || !/^image\/(png|jpeg|webp)$/i.test(file.type)||file.size>12000000)throw Error('12 MB altında JPEG, PNG veya WebP seçin.');
 const url=URL.createObjectURL(file);
 try{
 const img=new Image();img.src=url;await img.decode();
 const scale=Math.min(1,1000/Math.max(img.width,img.height));
 const canvas=document.createElement('canvas');
 canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));
 canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
 return canvas.toDataURL('image/jpeg',0.8);
 } finally{URL.revokeObjectURL(url)}
}
async function handleBodyPhoto(e){
 if(!state.kvkkPhoto){showToast('Önce fotoğraf iznini onayla.');e.target.value='';return}
 try{const data=await photo(e.target.files[0]);if(state.kvkkPhoto){state.bodyPhoto=data;persistState();renderAll()}}
 catch(err){showToast(err.message)}finally{e.target.value=''}
}

        function removeBodyPhoto() {
            state.bodyPhoto = '';
            persistState();
            renderAll();
            showToast('Tam boy fotoğraf kaldırıldı.');
        }

        // --- Product Handlers ---
        function selectProduct(id) {
            state.activeProductId = id;
            persistState();
            renderAll();
            switchTab('report');
            showToast('Ürün analiz edildi ve beden raporunuz hazırlandı ✓');
        }

async function handleProductImage(e){
 try{const img=document.getElementById('product-preview');img.src=await photo(e.target.files[0]);img.classList.remove('hidden');
 document.getElementById('prod-upload-status').textContent='Görsel hazır. Ölçüleri elle karşılaştırın.'}
 catch(err){showToast(err.message)}finally{e.target.value=''}
}

        function analyzeCustomUrl() {
            const url = document.getElementById('inp-product-url').value.trim();
 if(!safeLink(url)){showToast('https:// ile başlayan bağlantı girin.');return}
 const host=new URL(url).hostname;
 const store=/(^|[.])hepsiburada[.]com$/i.test(host)?'Hepsiburada':/(^|[.])trendyol[.]com$/i.test(host)?'Trendyol':'Mağaza';

            const customId = 'custom-' + Date.now();
            const baseSample = getCatalogForPref()[0];
            const newProd = {
                id: customId,
                name: `${store} Seçili Ürün`,
                brand: store,
                category: 'Üst / Dış Giyim',
                fit: 'Regular',
                stretch: 'Az Esnek',
                fabric: 'Pamuk / Viskon Karışım',
                cut: 'Standart modern kesim',
                url,
                icon: '🛍️',
                tint: baseSample.tint,
                overlaySvg: baseSample.overlaySvg,
                combos: baseSample.combos
            };
            state.customProducts.unshift(newProd);
            state.activeProductId = customId;
            persistState();
            document.getElementById('inp-product-url').value = '';
            switchTab('report');
            showToast('Bağlantı kaydedildi. Örnek tablo kullanıldı.');
        }

        function toggleFavoriteCurrent() {
            const id = state.activeProductId;
            const idx = state.favorites.indexOf(id);
            if (idx === -1) {
                state.favorites.unshift(id);
                showToast('Ürün favorilerinize ve gardırobunuza eklendi ♥');
            } else {
                state.favorites.splice(idx, 1);
                showToast('Ürün favorilerden çıkarıldı.');
            }
            persistState();
            renderReport();renderWardrobe();
        }

        function removeFavorite(id) {
            state.favorites = state.favorites.filter(f => f !== id);
            persistState();
            renderReport();renderWardrobe();
            showToast('Favori kaldırıldı.');
        }

        // --- Settings & Reset ---
        function saveSettingsState() {
            state.kvkkPhoto = document.getElementById('kvkk-photo').checked;
state.kvkkAi=false;
 if(!state.kvkkPhoto){state.bodyPhoto='';renderAll()}
 document.getElementById('photo-consent').checked=state.kvkkPhoto;
 document.getElementById('body-photo-input').disabled=!state.kvkkPhoto;
            persistState();
            showToast('KVKK tercihleriniz güncellendi.');
        }

        function openResetModal() { document.getElementById('reset-modal').classList.remove('hidden'); }
        function closeResetModal() { document.getElementById('reset-modal').classList.add('hidden'); }
        function confirmResetAll() {
[STORAGE_KEY,AI_HISTORY_KEY,'body','closet'].forEach(k=>localStorage.removeItem(k));
 location.reload();

            showToast('Tüm verileriniz sıfırlandı.');
        }

        // --- Render Functions ---
        function renderHome() {
            const shape = calculateBodyShape(state.chest, state.waist, state.hip);
            document.getElementById('home-user-name').textContent = state.fullName;
            document.getElementById('home-measurements-summary').textContent = (state.edited?'':'Örnek profil · ')+`${state.height} cm • ${state.weight} kg • ${state.chest} / ${state.waist} / ${state.hip} cm`;
            document.getElementById('home-body-shape').textContent = shape;
            document.getElementById('home-style-pref').textContent = `Tercih: ${PREF_LABELS[state.stylePref]}`;
document.getElementById('btn-header-auth').textContent='Profilim';

            const recentList = document.getElementById('home-recent-list');
            recentList.innerHTML = getAllProducts().slice(0, 3).map(p => {
                const fit = computeFit(p);
                return `
                    <button onclick="selectProduct('${p.id}')" class="w-full flex items-center justify-between p-3 rounded-2xl bg-cream hover:bg-forest-soft border border-slate-200/70 transition text-left">
                        <div class="flex items-center gap-3 min-w-0">
                            <span class="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-lg shrink-0">${p.icon}</span>
                            <div class="min-w-0">
                                <div class="text-xs font-bold text-forest truncate">${p.name}</div>
                                <div class="text-[10.5px] text-slate-500">${p.brand} • ${p.fit} Kalıp</div>
                            </div>
                        </div>
                        <span class="shrink-0 px-2.5 py-1 rounded-full bg-forest text-white text-[10px] font-bold">
                            %${fit.score} • ${fit.rec}
                        </span>
                    </button>
                `;
            }).join('');
        }

        function renderProfile() {
            document.getElementById('inp-fullname').value = state.fullName;
            document.getElementById('inp-height').value = state.height;
            document.getElementById('inp-weight').value = state.weight;
            document.getElementById('inp-chest').value = state.chest;
            document.getElementById('inp-waist').value = state.waist;
            document.getElementById('inp-hip').value = state.hip;

            document.getElementById('lbl-height').textContent = `${state.height} cm`;
            document.getElementById('lbl-weight').textContent = `${state.weight} kg`;
            document.getElementById('lbl-chest').textContent = `${state.chest} cm`;
            document.getElementById('lbl-waist').textContent = `${state.waist} cm`;
            document.getElementById('lbl-hip').textContent = `${state.hip} cm`;
            document.getElementById('profile-shape-badge').textContent = calculateBodyShape(state.chest, state.waist, state.hip);

            document.querySelectorAll('.pref-btn').forEach(btn => {
                const active = btn.dataset.pref === state.stylePref;
                btn.className = active
                    ? 'pref-btn py-2.5 rounded-xl text-xs font-bold border border-forest bg-forest text-white transition'
                    : 'pref-btn py-2.5 rounded-xl text-xs font-bold border border-slate-300 bg-cream text-slate-700 hover:bg-forest-soft transition';
            });

            const img = document.getElementById('profile-photo-img');
            const ph = document.getElementById('profile-photo-placeholder');
            const btnDel = document.getElementById('btn-del-body-photo');
            if (state.bodyPhoto) {
                img.src = state.bodyPhoto;
                img.classList.remove('hidden');
                ph.classList.add('hidden');
                btnDel.classList.remove('hidden');
            } else {
                img.src = '';
                img.classList.add('hidden');
                ph.classList.remove('hidden');
                btnDel.classList.add('hidden');
            }
        }

        function renderSampleProducts() {
            document.getElementById('product-pref-badge').textContent = `${PREF_LABELS[state.stylePref]} Koleksiyonu`;
            const grid = document.getElementById('sample-products-grid');
            grid.innerHTML = getCatalogForPref().map(p => {
                const isAct = p.id === state.activeProductId;
                return `
                    <div class="bg-white rounded-2xl p-3.5 shadow-card border ${isAct ? 'border-forest ring-1 ring-forest/20' : 'border-slate-200/70'} flex items-center justify-between gap-3">
                        <div class="flex items-center gap-3 min-w-0">
                            <span class="w-11 h-11 rounded-2xl bg-forest-soft flex items-center justify-center text-xl shrink-0">${p.icon}</span>
                            <div class="min-w-0">
                                <div class="text-xs font-bold text-forest truncate">${p.name}</div>
                                <div class="text-[10.5px] text-slate-500">${p.brand} • ${p.fit} • ${p.stretch}</div>
                            </div>
                        </div>
                        <button onclick="selectProduct('${p.id}')" class="shrink-0 px-3 py-2 rounded-xl text-[11px] font-bold transition ${isAct ? 'bg-earth text-white' : 'bg-forest text-white hover:bg-forest-light'}">
                            ${isAct ? 'Seçili' : 'Dene'}
                        </button>
                    </div>
                `;
            }).join('');
        }

        function renderReport() {
            const p = getActiveProduct();
            const fit = computeFit(p);
const link=document.getElementById('source-link');link.href=safeLink(p.url);link.classList.toggle('hidden',!safeLink(p.url));
document.getElementById('fav-toggle').textContent=state.favorites.includes(p.id)?'♥ Favoriden çıkar':'♡ Favorilere ekle';            document.getElementById('report-score').textContent = fit.score;
            document.getElementById('report-rec-size').textContent = fit.rec;
            document.getElementById('report-alt-size').textContent = `Alt: ${fit.alt}`;
            document.getElementById('report-prod-name').textContent = p.name;
            document.getElementById('report-prod-fit').textContent = `${p.fit} Kalıp • ${p.stretch}`;
            document.getElementById('report-why').textContent = fit.why;
            document.getElementById('report-warn').textContent = fit.warn;
            document.getElementById('report-advice').textContent = fit.advice;
            document.getElementById('report-ring').style.strokeDashoffset = 232.48 * (1 - fit.score / 100);
        }

        function renderVton() {
            const p = getActiveProduct();
            const fit = computeFit(p);
            document.getElementById('vton-overlay-icon').textContent = p.icon;
            document.getElementById('vton-overlay-title').textContent = p.name;
            document.getElementById('vton-overlay-size').textContent = `Önerilen: ${fit.rec}`;
            document.getElementById('vton-after-badge').textContent = `Sonra: ${p.name} - ${fit.rec}`;
            document.getElementById('vton-caption').textContent = `${p.name} • ${fit.rec} (%${fit.score})`;

            document.getElementById('vton-color-tint').style.background = p.tint || 'linear-gradient(180deg, rgba(27,67,50,0.12) 0%, rgba(27,67,50,0.36) 60%, rgba(27,67,50,0.18) 100%)';
            document.getElementById('vton-garment-overlay').innerHTML = p.overlaySvg || PRODUCT_CATALOG.kadin[0].overlaySvg;

            const beforeImg = document.getElementById('vton-before-photo');
            const afterImg = document.getElementById('vton-after-photo');
            const beforeSvg = document.getElementById('vton-before-svg');

            if (state.bodyPhoto) {
                beforeImg.src = state.bodyPhoto;
                afterImg.src = state.bodyPhoto;
                beforeImg.classList.remove('hidden');
                afterImg.classList.remove('hidden');
                beforeSvg.classList.add('hidden');
            } else {
                beforeImg.classList.add('hidden');
                afterImg.classList.add('hidden');
                beforeSvg.classList.remove('hidden');
            }

            const comboBox = document.getElementById('vton-combos-list');
            comboBox.innerHTML = p.combos.map(c => `
                <div class="bg-white rounded-2xl p-3.5 shadow-card border border-slate-200/70 flex items-center justify-between gap-2">
                    <div class="min-w-0">
                        <span class="text-[10px] font-bold uppercase tracking-wider text-earth">${c.cat}</span>
                        <div class="text-xs font-bold text-slate-800 truncate">${c.name}</div>
                    </div>
                    <a href="${c.url}" target="_blank" rel="noopener" class="shrink-0 px-3 py-2 rounded-xl text-[11px] font-bold transition ${c.store === 'Trendyol' ? 'bg-earth text-white hover:bg-earth-light' : 'bg-forest text-white hover:bg-forest-light'}">
                        ${c.store}&#39;da İncele ↗
                    </a>
                </div>
            `).join('');
        }

        function renderWardrobe() {
const all=[...state.customProducts,...Object.values(PRODUCT_CATALOG).flat()];
            const favs = state.favorites.map(id => all.find(p => p.id === id)).filter(Boolean);
            document.getElementById('fav-count-pill').textContent = `${favs.length} Ürün`;

            const list = document.getElementById('wardrobe-fav-list');
            if (favs.length === 0) {
                list.innerHTML = `<p class="text-xs text-slate-500 text-center py-4">Henüz favorilere eklenen ürün yok.</p>`;
            } else {
                list.innerHTML = favs.map(p => {
                    const fit = computeFit(p);
                    return `
                        <div class="flex items-center justify-between p-3 rounded-2xl bg-cream border border-slate-200/70">
                            <div class="flex items-center gap-2.5 min-w-0" role="button" tabindex="0" onclick="selectProduct('${p.id}')">
                                <span class="text-lg">${p.icon}</span>
                                <div class="min-w-0">
                                    <div class="text-xs font-bold text-forest truncate">${p.name}</div>
                                    <div class="text-[10.5px] text-slate-500">${fit.rec} Beden • %${fit.score} Uyum</div>
                                </div>
                            </div>
                            <button onclick="removeFavorite('${p.id}')" class="text-[11px] font-bold text-earth hover:underline shrink-0 px-2">Çıkar</button>
                        </div>
                    `;
                }).join('');
            }

            const sel1 = document.getElementById('cmp-select-1');
            const sel2 = document.getElementById('cmp-select-2');
            const optionsHtml = all.map(p => `<option value="${p.id}">${p.name}</option>`).join('');
            if (sel1.innerHTML !== optionsHtml) {
                sel1.innerHTML = optionsHtml;
                sel2.innerHTML = optionsHtml;
                if (all.length > 1) sel2.selectedIndex = 1;
            }
            renderComparison();

            document.getElementById('kvkk-photo').checked = state.kvkkPhoto;
document.getElementById('photo-consent').checked=state.kvkkPhoto;document.getElementById('body-photo-input').disabled=!state.kvkkPhoto;
        }

        function renderComparison() {
            const all = [...state.customProducts,...Object.values(PRODUCT_CATALOG).flat()];
            const p1 = all.find(p => p.id === document.getElementById('cmp-select-1').value) || all[0];
            const p2 = all.find(p => p.id === document.getElementById('cmp-select-2').value) || all[1] || all[0];
            const f1 = computeFit(p1);
            const f2 = computeFit(p2);

            document.getElementById('cmp-result-grid').innerHTML = [
                { p: p1, f: f1, accent: 'border-forest/30 bg-forest-soft' },
                { p: p2, f: f2, accent: 'border-earth/30 bg-earth-soft' },
            ].map(({ p, f, accent }) => `
                <div class="p-3 rounded-2xl border ${accent} flex flex-col gap-1">
                    <div class="text-xs font-bold text-slate-800 truncate">${p.name}</div>
                    <div class="text-[10.5px] text-slate-600">Kalıp: <strong>${p.fit}</strong></div>
                    <div class="text-[10.5px] text-slate-600">Beden: <strong>${f.rec}</strong></div>
                    <div class="text-xs font-extrabold text-forest mt-1">Uyum: %${f.score}</div>
                </div>
            `).join('');
        }

        function renderAll() {
            renderHome();
            renderProfile();
            renderSampleProducts();
            renderReport();
            renderVton();
            renderWardrobe();
        }

        // --- Draggable Before/After Slider ---
        function initCompareSlider() {
            const box = document.getElementById('compare-container');
            const before = document.getElementById('compare-before');
            const handle = document.getElementById('compare-handle');
            let dragging = false;

            function move(clientX) {
                const rect = box.getBoundingClientRect();
                let pct = ((clientX - rect.left) / rect.width) * 100;
                pct = Math.max(5, Math.min(95, pct));
                before.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
                handle.style.left = `${pct}%`;
            }

            box.addEventListener('mousedown', e => { dragging = true; move(e.clientX); });
            window.addEventListener('mousemove', e => { if (dragging) move(e.clientX); });
            window.addEventListener('mouseup', () => dragging = false);

            box.addEventListener('touchstart', e => { dragging = true; move(e.touches[0].clientX); }, { passive: true });
            box.addEventListener('touchmove', e => { if (dragging) move(e.touches[0].clientX); }, { passive: true });
            box.addEventListener('touchend', () => dragging = false);
        }

        // ==================== YEREL STİL ARKADAŞI ====================
        const AI_HISTORY_KEY = 'styloai_chat_history_v1';
        let aiHistory = [];
        let aiBusy = false;

        function loadAiHistory() {
            try {
                const raw = localStorage.getItem(AI_HISTORY_KEY);
                aiHistory = raw ? JSON.parse(raw) : [];
            } catch {
                aiHistory = [];
            }
            if (!aiHistory.length) {
                const p = getActiveProduct();
                const fit = computeFit(p);
                aiHistory = [{
                    role: 'model',
                    text: `Selam ${state.fullName.split(' ')[0]}! Ben senin StyloAI stil arkadaşınım. ✨ Şu an **${p.name}** (${fit.rec} beden, %${fit.score} uyum) açık. Aklına takılan her şeyi bana bir arkadaşına sorar gibi sorabilirsin!`
                }];
            }
        }

        function persistAiHistory() {
            try {
                localStorage.setItem(AI_HISTORY_KEY, JSON.stringify(aiHistory.slice(-24)));
            } catch {}
        }

        function toggleAiChat(open) {
            const modal = document.getElementById('ai-chat-modal');
            if (open) {
                loadAiHistory();
                const p = getActiveProduct();
                const fit = computeFit(p);
                document.getElementById('ai-context-subtitle').textContent = `${fit.shape} • ${p.name} (${fit.rec} beden)`;
                renderAiMessages();
                modal.classList.remove('hidden');
                setTimeout(() => document.getElementById('ai-input')?.focus(), 120);
            } else {
                modal.classList.add('hidden');
            }
        }

        function clearAiChat() {
            localStorage.removeItem(AI_HISTORY_KEY);
            aiHistory = [];
            loadAiHistory();
            renderAiMessages();
            showToast('Sohbet temizlendi.');
        }

        function formatSimpleMarkdown(str) {
            return str
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                .replace(/\n/g, '<br>');
        }

        function renderAiMessages() {
            const box = document.getElementById('ai-messages');
            box.innerHTML = aiHistory.map(m => {
                const isUser = m.role === 'user';
                return `
                    <div class="flex ${isUser ? 'justify-end' : 'justify-start'}">
                        <div class="max-w-[84%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed shadow-sm ${
                            isUser
                                ? 'bg-forest text-white rounded-br-sm'
                                : 'bg-white text-slate-800 border border-slate-200/80 rounded-bl-sm'
                        }">
                            ${formatSimpleMarkdown(m.text)}
                        </div>
                    </div>
                `;
            }).join('');

            if (aiBusy) {
                box.innerHTML += `
                    <div class="flex justify-start">
                        <div class="px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-white border border-slate-200/80 text-xs text-slate-500 flex items-center gap-1.5 shadow-sm">
                            <span class="w-1.5 h-1.5 rounded-full bg-forest animate-bounce"></span>
                            <span class="w-1.5 h-1.5 rounded-full bg-forest animate-bounce" style="animation-delay:0.15s"></span>
                            <span class="w-1.5 h-1.5 rounded-full bg-forest animate-bounce" style="animation-delay:0.3s"></span>
                            <span class="ml-1">düşünüyor...</span>
                        </div>
                    </div>
                `;
            }
            box.scrollTop = box.scrollHeight;
        }

        function sendQuickPrompt(text) {
            document.getElementById('ai-input').value = text;
            handleAiSubmit(new Event('submit'));
        }

        async function handleAiSubmit(e) {
            if (e) e.preventDefault();
            if (aiBusy) return;
            const input = document.getElementById('ai-input');
            const userText = input.value.trim();
            if (!userText) return;

            input.value = '';
            aiHistory.push({ role: 'user', text: userText });
            aiBusy = true;
            document.getElementById('btn-ai-send').disabled = true;
            renderAiMessages();

const p=getActiveProduct(), result=computeFit(p);
const q=userText.toLocaleLowerCase('tr-TR');
const reply=/kombin|ayakkabı|renk/.test(q) ? p.name+' için önerim: '+p.combos.map(c=>c.name).join(', ')+'.' :
/kesim|kalıp|vücut/.test(q) ? result.why+' '+result.warn :
/beden|uyum|yakış|ürün/.test(q) ? result.advice :
'Çevrimdışı stil rehberiyim. Seçtiğin ürün için beden, kesim veya kombin hakkında soru sorabilirsin.';
aiHistory.push({role:'model',text:reply});
aiBusy=false;
document.getElementById('btn-ai-send').disabled=false;
persistAiHistory();renderAiMessages();

        }

        window.onload = function () {
if(!localStorage.getItem(STORAGE_KEY)){
 const old=JSON.parse(localStorage.getItem('body')||'[]');
 ['chest','waist','hip'].forEach((k,i)=>{if(old[i]>=35&&old[i]<=250)state[k]=old[i]});
}
            initCompareSlider();
            renderAll();
            loadAiHistory();
        };
function shareProduct(text){
 switchTab('product');
 document.getElementById('inp-product-url').value=safeLink((text.match(/https:\/\/[^\s]+/i)||[''])[0]);
}
function backTab(){
 for(const id of ['ai-chat-modal','reset-modal']){
 const el=document.getElementById(id);if(!el.classList.contains('hidden')){el.classList.add('hidden');return true}
 }
 if(document.getElementById('tab-home').classList.contains('hidden')){switchTab('home');return true}
 return false;
}
