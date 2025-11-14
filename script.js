// Slayt Yönetimi
let currentSlide = 1;
const totalSlides = document.querySelectorAll('.slide').length;

// Sayfa yüklendiğinde
document.addEventListener('DOMContentLoaded', function() {
    // Tarihi göster
    setCurrentDate();
    
    // İlk slaytı göster
    showSlide(1);
    
    // Event listener'ları ekle
    setupEventListeners();
    
    // Progress bar'ı güncelle
    updateProgressBar();
});

// Tarih gösterimi
function setCurrentDate() {
    const dateElement = document.getElementById('current-date');
    if (dateElement) {
        const today = new Date();
        const options = { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            weekday: 'long'
        };
        const dateString = today.toLocaleDateString('tr-TR', options);
        dateElement.textContent = dateString;
    }
}

// Slayt gösterimi
function showSlide(n) {
    const slides = document.querySelectorAll('.slide');
    
    // Sınır kontrolü
    if (n > totalSlides) {
        currentSlide = 1;
    } else if (n < 1) {
        currentSlide = totalSlides;
    } else {
        currentSlide = n;
    }
    
    // Tüm slaytları gizle
    slides.forEach(slide => {
        slide.classList.remove('active');
    });
    
    // Aktif slaytı göster
    if (slides[currentSlide - 1]) {
        slides[currentSlide - 1].classList.add('active');
    }
    
    // Slide indicator'ı güncelle
    updateSlideIndicator();
    
    // Progress bar'ı güncelle
    updateProgressBar();
    
    // Navigation butonlarını güncelle
    updateNavigationButtons();
    
    // Slaytı en üste kaydır
    slides[currentSlide - 1].scrollTop = 0;
}

// Sonraki slayt
function nextSlide() {
    showSlide(currentSlide + 1);
}

// Önceki slayt
function prevSlide() {
    showSlide(currentSlide - 1);
}

// Slide indicator güncelleme
function updateSlideIndicator() {
    const currentSlideElement = document.getElementById('currentSlide');
    const totalSlidesElement = document.getElementById('totalSlides');
    
    if (currentSlideElement) {
        currentSlideElement.textContent = currentSlide;
    }
    
    if (totalSlidesElement) {
        totalSlidesElement.textContent = totalSlides;
    }
}

// Progress bar güncelleme
function updateProgressBar() {
    const progressFill = document.getElementById('progressFill');
    if (progressFill) {
        const progress = (currentSlide / totalSlides) * 100;
        progressFill.style.width = progress + '%';
    }
}

// Navigation butonlarını güncelle
function updateNavigationButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    // Butonlar her zaman aktif (döngüsel gezinme için)
    if (prevBtn) {
        prevBtn.disabled = false;
    }
    if (nextBtn) {
        nextBtn.disabled = false;
    }
}

// Event listener'ları kur
function setupEventListeners() {
    // Navigation butonları
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', prevSlide);
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', nextSlide);
    }
    
    // Klavye navigasyonu
    document.addEventListener('keydown', function(e) {
        switch(e.key) {
            case 'ArrowRight':
            case 'ArrowDown':
            case ' ': // Spacebar
                e.preventDefault();
                nextSlide();
                break;
            case 'ArrowLeft':
            case 'ArrowUp':
                e.preventDefault();
                prevSlide();
                break;
            case 'Home':
                e.preventDefault();
                showSlide(1);
                break;
            case 'End':
                e.preventDefault();
                showSlide(totalSlides);
                break;
        }
    });
    
    // Touch/swipe desteği (mobil cihazlar için)
    let touchStartX = 0;
    let touchEndX = 0;
    
    document.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    document.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const swipeThreshold = 50; // Minimum swipe distance
        
        if (touchEndX < touchStartX - swipeThreshold) {
            // Swipe left - next slide
            nextSlide();
        }
        
        if (touchEndX > touchStartX + swipeThreshold) {
            // Swipe right - previous slide
            prevSlide();
        }
    }
    
    // Mouse wheel navigasyonu (opsiyonel)
    let wheelTimeout;
    document.addEventListener('wheel', function(e) {
        clearTimeout(wheelTimeout);
        
        wheelTimeout = setTimeout(function() {
            if (e.deltaY > 0) {
                // Scroll down - next slide
                nextSlide();
            } else if (e.deltaY < 0) {
                // Scroll up - previous slide
                prevSlide();
            }
        }, 150);
    }, { passive: true });
}

// Slayt geçiş animasyonları için ek fonksiyonlar
function addSlideTransitionEffects() {
    const slides = document.querySelectorAll('.slide');
    
    slides.forEach((slide, index) => {
        // Her slayt için özel animasyonlar eklenebilir
        slide.addEventListener('transitionend', function() {
            if (slide.classList.contains('active')) {
                // Aktif slayt animasyonları
                const content = slide.querySelector('.slide-content');
                if (content) {
                    content.style.animation = 'none';
                    setTimeout(() => {
                        content.style.animation = 'fadeInUp 0.6s ease-out';
                    }, 10);
                }
            }
        });
    });
}

// Sayfa görünürlüğü kontrolü (performans için)
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // Sayfa gizlendiğinde animasyonları durdur
        console.log('Presentation paused');
    } else {
        // Sayfa görünür olduğunda devam et
        console.log('Presentation resumed');
    }
});

// URL hash ile belirli bir slayta gitme desteği
window.addEventListener('hashchange', function() {
    const hash = window.location.hash;
    if (hash) {
        const slideNumber = parseInt(hash.replace('#slide-', ''));
        if (!isNaN(slideNumber) && slideNumber >= 1 && slideNumber <= totalSlides) {
            showSlide(slideNumber);
        }
    }
});

// İlk yüklemede hash kontrolü
if (window.location.hash) {
    const hash = window.location.hash;
    const slideNumber = parseInt(hash.replace('#slide-', ''));
    if (!isNaN(slideNumber) && slideNumber >= 1 && slideNumber <= totalSlides) {
        showSlide(slideNumber);
    }
}

// Slayt numarasını URL'ye ekle (isteğe bağlı)
function updateURL() {
    if (history.pushState) {
        history.pushState(null, null, `#slide-${currentSlide}`);
    }
}

// showSlide fonksiyonunu güncelle - URL'yi de güncelle
const originalShowSlide = showSlide;
showSlide = function(n) {
    originalShowSlide(n);
    updateURL();
};

// Print desteği (tüm slaytları yazdırma için)
window.addEventListener('beforeprint', function() {
    const slides = document.querySelectorAll('.slide');
    slides.forEach(slide => {
        slide.classList.add('active');
        slide.style.display = 'block';
        slide.style.pageBreakAfter = 'always';
    });
});

window.addEventListener('afterprint', function() {
    showSlide(currentSlide);
});

// Konsol bilgilendirmesi
console.log('%cModern Rezervasyon ve Vitrin Altyapısı', 'color: #0A4D68; font-size: 20px; font-weight: bold;');
console.log('%cSlayt Navigasyonu:', 'color: #088395; font-size: 14px; font-weight: bold;');
console.log('← → : Slaytlar arasında gezin');
console.log('Home/End : İlk/Son slayta git');
console.log('Spacebar : Sonraki slayt');
console.log(`Toplam ${totalSlides} slayt`);

// Hata yakalama
window.addEventListener('error', function(e) {
    console.error('Slayt sunumunda hata:', e.error);
});

// Performans izleme (isteğe bağlı)
if ('performance' in window) {
    window.addEventListener('load', function() {
        setTimeout(function() {
            const perfData = performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            console.log(`Sayfa yükleme süresi: ${pageLoadTime}ms`);
        }, 0);
    });
}
