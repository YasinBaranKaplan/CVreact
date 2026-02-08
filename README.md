# AI Destekli CV Analiz Aracı

Bu proje, iş arayanların CV'lerini daha verimli şekilde değerlendirmelerine yardımcı olmak için geliştirilmiştir.  
Full-stack mimari üzerine kurulmuş olup, yapay zekâ modelleri ile CV içeriklerini analiz eder ve iş ilanlarıyla uyum oranı çıkarır.

## 🚀 Özellikler
- **CV Yükleme:** Kullanıcı PDF/DOCX formatında CV yükleyebilir.
- **AI Analizi:** CV içeriği doğal dil işleme (NLP) teknikleriyle incelenir.
- **Güçlü/Zayıf Yönler:** Model, CV'de öne çıkan becerileri ve eksik noktaları raporlar.
- **İlan Uyumu:** Kullanıcı bir iş ilanı metni girer → sistem CV ile eşleştirip uyum yüzdesi verir.
- **Dashboard:** Kullanıcı dostu arayüz ile sonuçlar görselleştirilir.

## 🛠️ Teknoloji Stack
- **Frontend:** React + Vite + TypeScript
- **Backend:** Node.js (Express) + Python (Flask API)
- **Database:** PostgreSQL
- **AI/NLP:** scikit-learn, spaCy, Sentence Transformers
- **Deployment:** Docker + Docker Compose

## 📁 Proje Yapısı

Bu proje iki ayrı repository'de organize edilmiştir:

1. **CVreact** (Frontend) - Bu repository
2. **cv-analyzer-backend** (Backend) - Ayrı bir repository

## 🚀 Kurulum

### Gereksinimler
- Node.js 18+
- npm veya yarn

### Adımlar

1. Bağımlılıkları yükleyin:
```bash
npm install
```

2. Environment değişkenlerini ayarlayın:
```bash
# .env dosyası oluşturun
VITE_API_BASE_URL=http://localhost:3000/api
```

3. Development server'ı başlatın:
```bash
npm run dev
```

4. Tarayıcıda açın:
```
http://localhost:5173
```

## 📌 Yol Haritası
1. ✅ CV yükleme ve parsing modülü
2. ✅ NLP tabanlı analiz pipeline
3. ✅ İş ilanı uyum algoritması
4. ✅ Frontend dashboard entegrasyonu
5. ⏳ Deployment ve demo yayını

## 🎯 Hedef
Bu proje, hem full-stack geliştirme becerilerini hem de AI entegrasyonunu göstermek için tasarlanmıştır.  
GitHub üzerinde profesyonel bir vitrin oluşturmayı ve iş görüşmelerinde somut bir örnek sunmayı amaçlar.
