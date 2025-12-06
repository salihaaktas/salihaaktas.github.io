document.addEventListener('DOMContentLoaded', () => {
    
    const container = document.querySelector('.container');
    const navLinks = document.querySelectorAll('.nav-links a');
    const body = document.querySelector('body');

    // ---------------------------------------------------------
    // 1. GÜÇLENDİRİLMİŞ MOUSE TEKERLEĞİ KODU (Sorunu Çözecek Kısım)
    // ---------------------------------------------------------
    container.addEventListener('wheel', (evt) => {
        evt.preventDefault(); // Sayfanın aşağı inmesini engelle
        let scrollAmount = evt.deltaY + evt.deltaX;
        // ÇARPAN EKLENDİ (* 3): 
        // Tekerlek hareketini 3 katına çıkarıyoruz ki "Snap" (yapışma) etkisini kırsın.
        // Sayfa inatla geri dönmesin diye daha güçlü itiyoruz.
      container.scrollLeft += scrollAmount * 3; 
        
        container.style.scrollBehavior = 'auto';
    });

    // ---------------------------------------------------------
    // 2. MENÜ LİNKLERİNE TIKLAYINCA GİTME
    // ---------------------------------------------------------
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Tıklayınca süzülerek gitsin
                container.style.scrollBehavior = 'smooth';
                container.scrollTo({
                    left: targetSection.offsetLeft
                });
            }
        });
    });

    // ---------------------------------------------------------
    // 3. PEMBE BULUT EFEKTİ
    // ---------------------------------------------------------
    let isDrawing = false;

    document.addEventListener('mousemove', (e) => {
        if (!isDrawing) {
            isDrawing = true;
            createCloud(e.clientX, e.clientY);
            setTimeout(() => { isDrawing = false; }, 40); 
        }
    });

    function createCloud(x, y) {
        const cloud = document.createElement('div');
        cloud.classList.add('cloud-particle');
        
        const sizeRandomizer = Math.random() * 20 - 10; 
        cloud.style.width = (60 + sizeRandomizer) + 'px';
        cloud.style.height = (60 + sizeRandomizer) + 'px';
        cloud.style.left = x + 'px';
        cloud.style.top = y + 'px';
        
        body.appendChild(cloud);

        setTimeout(() => { cloud.remove(); }, 1200);
    }
});