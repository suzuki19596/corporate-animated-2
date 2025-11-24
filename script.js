// ========================================
// DOM読み込み完了後の処理
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    // ヘッダースクロール処理
    initHeaderScroll();

    // スムーズスクロール
    initSmoothScroll();

    // モバイルメニュー
    initMobileMenu();

    // フォーム送信処理
    initContactForm();
});

// ========================================
// ヘッダースクロール処理
// ========================================
function initHeaderScroll() {
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });
}

// ========================================
// モバイルメニュー
// ========================================
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            nav.classList.toggle('active');
        });

        // メニューリンククリック時にメニューを閉じる
        document.querySelectorAll('.nav a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                nav.classList.remove('active');
            });
        });
    }
}

// ========================================
// スムーズスクロール
// ========================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') {
                e.preventDefault();
                return;
            }

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerHeight = 80;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================================
// フォーム送信処理
// ========================================
function initContactForm() {
    const form = document.querySelector('.contact-form');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // フォーム送信処理をここに実装
            // 例: fetch APIを使ったバックエンドへの送信など

            // 送信成功メッセージ（デモ用）
            alert('お問い合わせを受け付けました。\n担当者より折り返しご連絡いたします。');
            form.reset();
        });
    }
}
