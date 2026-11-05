document.addEventListener("DOMContentLoaded", function () {


    /* =====================================================
       SCROLL REVEAL
    ===================================================== */
    const revealElements = document.querySelectorAll(".reveal");
    const revealObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (!entry.isIntersecting) return;

                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            });
        },
        { threshold: 0, rootMargin: "0px 0px 0px 0px" }
    );

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });



    /* =====================================================
        MUSIC
    ===================================================== */
    const music = document.getElementById("bgMusic");
    const bgMusicBtn = document.getElementById("bgMusicBtn");

    let musicPlaying = false;

    // 음악 재생
    function playMusic() {
        music.play()
            .then(function () {
                musicPlaying = true;
                bgMusicBtn.classList.add("playing");
            })
            .catch(function () {
                musicPlaying = false;
                bgMusicBtn.classList.remove("playing");
            });
    }

    // 페이지가 열리면 자동 재생 시도
    window.addEventListener("load", function () {
        playMusic();
    });

    // 음악 버튼으로 재생 / 일시정지
    bgMusicBtn.addEventListener("click", function () {
        if (!musicPlaying) {
            playMusic();
        } else {
            music.pause();
            musicPlaying = false;
            bgMusicBtn.classList.remove("playing");
        }
    });

    // 재생 상태 동기화
    music.addEventListener("play", function () {
        musicPlaying = true;
        bgMusicBtn.classList.add("playing");
    });

    music.addEventListener("pause", function () {
        musicPlaying = false;
        bgMusicBtn.classList.remove("playing");
    });



    /* =====================================================
       HERO PARALLAX
    ===================================================== */
    const hero = document.querySelector(".hero");
    const heroImage = document.querySelector(".hero-image");

    let parallaxTicking = false;

    function updateParallax() {

        if (!heroImage) { return; }
        const rect = hero.getBoundingClientRect();
        if ( rect.bottom < 0 || rect.top > window.innerHeight ) {
            parallaxTicking = false;
            return;
        }

        const movement = Math.max( -20, Math.min( 20, -rect.top * .08 ));
        heroImage.style.transform = `translate3d(0, ${movement}px, 0) scale(1.04)`;
        parallaxTicking = false;
    }

    window.addEventListener("scroll", function () {
            if (!parallaxTicking) {
                requestAnimationFrame( updateParallax );
                parallaxTicking = true;
            }
        }, { passive: true }
    );



    /* =====================================================
        꽃잎 파티클
    ===================================================== */
    const layer = document.querySelector(".petal-layer");

    for (let i = 0; i < 18; i++) {
        const petal = document.createElement("span");
        petal.className = "petal";

        // 화면 전체에 고르게 분산
        petal.style.setProperty(
            "--left", `${Math.random() * 140 - 20}%`
        );
        // 꽃잎 크기
        petal.style.setProperty(
            "--size", `${4 + Math.random() * 5}px`
        );
        // 꽃잎마다 다른 낙하 속도
        petal.style.setProperty(
            "--duration", `${18 + Math.random() * 12}s`
        );
        // 애니메이션 시작 시점을 분산
        petal.style.setProperty(
            "--delay", `${-Math.random() * 30}s`
        );
        // 투명도 차이
        petal.style.setProperty(
            "--opacity", `${0.25 + Math.random() * 0.4}`
        );
        // 꽃잎마다 다른 사선 이동 거리
        petal.style.setProperty(
            "--drift", `${-60 - Math.random() * 60}vw`
        );
        layer.appendChild(petal);
    }



    /* =====================================================
        HEART RIBBON SVG DRAWING
    ===================================================== */

    const ribbon = document.querySelector(".draw-ribbon");

    if (ribbon) {
        const paths = ribbon.querySelectorAll(".draw-path");

        /* SVG PATH 초기화 */
        paths.forEach(function (path) {
            const length = path.getTotalLength();

            path.style.strokeDasharray = length;
            path.style.strokeDashoffset = length;
        });

        /* 스크롤 진입 감지 */
        const ribbonObserver =
            new IntersectionObserver(

                function (entries, observer) {
                    entries.forEach(function (entry) {

                        if (!entry.isIntersecting) { return; }

                        /* 드로잉 시작 */
                        paths.forEach(function (path, index) {
                            const length = path.getTotalLength();

                            /* 두 개의 리본이 시간차로 시작 */
                            setTimeout(function () {
                                path.style.transition = "stroke-dashoffset 2.2s cubic-bezier(.65, 0, .35, 1)";
                                path.style.strokeDashoffset = "0";
                            }, index * 150);
                        });

                        /* 한 번만 실행 */
                        observer.unobserve( entry.target );
                    });
                }, { threshold: 0.2, rootMargin: "0px 0px -10% 0px" }
            );
        ribbonObserver.observe( ribbon );
    }



    /* =====================================================
       COUNTDOWN
    ===================================================== */

    const weddingDate = new Date( "2027-04-24T17:00:00+09:00" ).getTime();

    function updateCountdown() {
        let distance = weddingDate - Date.now();

        if (distance < 0) { distance = 0; }

        const days = Math.floor( distance / (1000 * 60 * 60 * 24) );
        const hours = Math.floor( (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60) );
        const minutes = Math.floor( (distance % (1000 * 60 * 60)) / (1000 * 60) );
        const seconds = Math.floor( (distance % (1000 * 60)) / 1000 );

        document.getElementById( "days" ).textContent = String(days).padStart(2, "0");
        document.getElementById( "hours" ).textContent = String(hours).padStart(2, "0");
        document.getElementById( "minutes" ).textContent = String(minutes).padStart(2, "0");
        document.getElementById( "seconds" ).textContent = String(seconds).padStart(2, "0");
    }
    updateCountdown();

    setInterval( updateCountdown, 1000 );



    /* =====================================================
    GALLERY MODAL + SWIPE
    ===================================================== */
    const galleryItems = document.querySelectorAll(".gallery-item");
    const imageModal = document.getElementById("imageModal");
    const modalImage = document.getElementById("modalImage");
    const modalClose = document.getElementById("modalClose");
    const currentImage = document.getElementById("currentImage");
    const totalImage = document.getElementById("totalImage");

    let currentIndex = 0;
    let startX = 0;
    let startY = 0;
    let isAnimating = false;

    totalImage.textContent = String(galleryItems.length).padStart(2, "0");


    /* 이미지 표시 */
    function showImage(index) {

        if (index < 0) index = galleryItems.length - 1;
        if (index >= galleryItems.length) index = 0;

        currentIndex = index;

        const image = galleryItems[currentIndex].querySelector("img");

        modalImage.src = image.src;
        modalImage.alt = image.alt;

        currentImage.textContent = String(currentIndex + 1).padStart(2, "0");
    }


    /* 모달 열기 */
    function openModal(index) {

        showImage(index);

        imageModal.classList.add("active");
        document.body.classList.add("modal-open");
    }


    /* 모달 닫기 */
    function closeModal() {

        imageModal.classList.remove("active");
        document.body.classList.remove("modal-open");
    }


    /* 이미지 슬라이드 */
    function slideImage(direction) {

        if (isAnimating || galleryItems.length <= 1) return;

        isAnimating = true;

        const outClass = direction === "next"
            ? "slide-out-left"
            : "slide-out-right";

        const inClass = direction === "next"
            ? "slide-in-right"
            : "slide-in-left";

        const activeClass = "slide-active";

        // 기존 이미지 이동
        modalImage.classList.remove(activeClass);
        modalImage.classList.add(outClass);

        setTimeout(function () {

            // 다음 이미지 변경
            const nextIndex = direction === "next"
                ? currentIndex + 1
                : currentIndex - 1;

            showImage(nextIndex);

            // 새 이미지 시작 위치
            modalImage.style.transition = "none";
            modalImage.classList.remove(outClass);
            modalImage.classList.add(inClass);

            // 브라우저에 위치 적용
            modalImage.offsetHeight;

            // 슬라이드 애니메이션
            modalImage.style.transition = "";

            requestAnimationFrame(function () {

                modalImage.classList.remove(inClass);
                modalImage.classList.add(activeClass);

                setTimeout(function () {
                    isAnimating = false;
                }, 350);

            });

        }, 350);
    }


    /* 갤러리 클릭 */
    galleryItems.forEach(function (item, index) {

        item.addEventListener("click", function () {
            openModal(index);
        });

    });


    /* 모달 닫기 */
    modalClose.addEventListener("click", closeModal);


    /* 배경 클릭 시 닫기 */
    imageModal.addEventListener("click", function (event) {

        if (event.target === imageModal) {
            closeModal();
        }

    });


    /* =====================================================
    GALLERY SWIPE
    ===================================================== */

    imageModal.addEventListener("touchstart", function (event) {

        if (event.touches.length > 1) return;

        startX = event.touches[0].screenX;
        startY = event.touches[0].screenY;

    }, { passive: true });


    imageModal.addEventListener("touchend", function (event) {

        if (isAnimating || !imageModal.classList.contains("active")) return;

        const touch = event.changedTouches[0];

        const diffX = startX - touch.screenX;
        const diffY = startY - touch.screenY;

        // 세로 스크롤은 무시
        if (Math.abs(diffY) > Math.abs(diffX)) return;

        // 최소 스와이프 거리
        if (Math.abs(diffX) < 50) return;

        if (diffX > 0) {
            // 왼쪽 스와이프 → 다음 이미지
            slideImage("next");
        } else {
            // 오른쪽 스와이프 → 이전 이미지
            slideImage("prev");
        }

    }, { passive: true });



    /* =====================================================
       ESC
    ===================================================== */
    document.addEventListener( "keydown", function (event) {

        if ( !imageModal.classList.contains( "active" ) ) { return; }
        if ( event.key === "Escape" ) { closeModal(); }
        if ( event.key === "ArrowLeft" ) { showImage( currentIndex - 1 ); }
        if ( event.key === "ArrowRight" ) { showImage( currentIndex + 1 ); }
        }
    );



    /* =====================================================
        ADDRESS COPY
    ===================================================== */
    const addressButtons = document.querySelectorAll(".copy-address");
    addressButtons.forEach(function (button) {

        button.addEventListener("click", async function () {

            const address = button.dataset.address;

            try {
                await navigator.clipboard.writeText(address);
                showToast("주소가 복사되었습니다.");

            } catch (error) {

                const textarea = document.createElement("textarea");
                textarea.value = address;

                document.body.appendChild(textarea);
                textarea.select();

                document.execCommand("copy");
                textarea.remove();
                showToast("주소가 복사되었습니다.");
            }
        });
    });



    /* =====================================================
       ACCOUNT COPY
    ===================================================== */
    const copyButtons = document.querySelectorAll( ".copy-account" );
    const toast = document.getElementById( "toast" );

    copyButtons.forEach( function (button) {

        button.addEventListener( "click", async function () {

            const account = button.dataset.account;

                try {
                    await navigator.clipboard.writeText( account );
                    showToast( "계좌번호가 복사되었습니다." );

                } catch (error) {

                    const textarea = document.createElement( "textarea" );
                    textarea.value = account;

                    document.body.appendChild( textarea );
                    textarea.select();

                    document.execCommand( "copy" );
                    textarea.remove();
                    showToast( "계좌번호가 복사되었습니다." );
                }
            });
        }
    );



    /* =====================================================
       TOAST
    ===================================================== */
    function showToast(message) {

        toast.textContent = message;
        toast.classList.add( "active" );

        clearTimeout( showToast.timer );
        showToast.timer = setTimeout( function () {
            toast.classList.remove( "active" ); }, 2000 );
    }



    /* =====================================================
       RSVP
    ===================================================== */
    const rsvpSubmitBtn = document.getElementById("rsvpSubmitBtn");

    if (rsvpSubmitBtn) {
        rsvpSubmitBtn.addEventListener("click", function () {
            window.open(
                "https://docs.google.com/forms/d/e/1FAIpQLSfi1WnuhAGzFApPVPM7W1xDIFL4jC11HKSQrLJYc3aA5lIbdQ/viewform",
                "_blank",
                "noopener,noreferrer"
            );
        });
    }



    /* =====================================================
       PAGE SHOW
    ===================================================== */
    window.addEventListener( "pageshow", function () {
            imageModal.classList.remove( "active" );
            document.body.classList.remove( "modal-open" );
        }
    );

    
});
