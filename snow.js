(function () {
    const COUNT = 60;  

    const cv = document.createElement('canvas');
    cv.id = 'snowCanvas';
    cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;z-index:-1;pointer-events:none;';
    document.body.appendChild(cv);

    const ctx = cv.getContext('2d');
    const root = document.documentElement;
    const phone = window.matchMedia('(max-width: 650px), (hover: none)');
    let W, H, flakes = [];

    const newFlake = (anyY) => ({
        x: Math.random() * W,
        y: anyY ? Math.random() * H : -5,
        r: 0.5 + Math.random() * 1.4,
        p: Math.random() * 6.28
    });

    function resize() {
        const widthChanged = W !== window.innerWidth;
        W = cv.width = window.innerWidth;
        H = cv.height = window.innerHeight;
        if (widthChanged) flakes = Array.from({ length: COUNT }, () => newFlake(true));
    }

    function draw() {
        requestAnimationFrame(draw);
        ctx.clearRect(0, 0, W, H);
        if (phone.matches || root.getAttribute('data-theme') !== 'dark') return;

        ctx.fillStyle = '#fff';
        ctx.globalAlpha = 0.65;
        flakes.forEach((f, i) => {
            f.p += 0.012;
            f.y += 0.2 + f.r * 0.3;
            f.x = (f.x + Math.sin(f.p) * 0.25 + W) % W;
            if (f.y > H) flakes[i] = newFlake(false);
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, 6.28);
            ctx.fill();
        });
    }

    window.addEventListener('resize', resize);
    resize();
    draw();
})();
