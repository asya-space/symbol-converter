export function initStarsBackground(selector = '#stars') {
    const canvas = document.querySelector(selector);

    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    function resize() {
        canvas.width  = window.innerWidth;
        canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    // Create star objects with random positions and small drift velocities.
    const starCount = 150;
    const stars = [];
    for (let i = 0; i < starCount; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 2 + 0.5,
            /* 
            default moving: 
                vx: (Math.random() - 0.5) * 0.05,
                vy: (Math.random() - 0.5) * 0.05 
            */
            vx: (Math.random() - 0.5) * 0.3, // imitation snow falling
            vy: Math.random() * 1.5 + 0.5,   // christmas mode
            opacity: Math.random() * 0.7 + 0.3,
            direction: Math.random() > 0.5 ? 1 : -1,
            twinkleSpeed: Math.random() * 0.01 + 0.002
        });
    }

    // Track mouse for constellation effect.
    const mouse = { x: null, y: null };
    const trailStars = [];
            
    document.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        trailStars.push({
            x: mouse.x,
            y: mouse.y,
            size: Math.random() * 2 + 1,
            life: 1,
            vx: (Math.random() - 0.5) * 1.5,
            vy: (Math.random() - 0.5) * 1.5
        });

        if (trailStars.length > 200) {
            trailStars.shift();
        }
    })
            
    document.addEventListener('mouseleave', () => {
        mouse.x = mouse.y = null;
    });

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        // Draw stars
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#ffffff';
        for (let i = trailStars.length - 1; i >= 0; i--) {
            const star = trailStars[i];

            star.x += star.vx;
            star.y += star.vy;
            star.life -= 0.01;

            if (star.life <= 0) {
                trailStars.splice(i, 1);
                continue;
            }

            ctx.fillStyle = `rgba(255,255,255,${star.life})`;

            ctx.beginPath();
            ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            ctx.fill();
        }
            
            
        ctx.fillStyle = 'white';

        for (const s of stars) {
            s.x += s.vx;
            s.y += s.vy;

            s.opacity += s.direction * s.twinkleSpeed;

            if (s.opacity > 1 || s.opacity < 0.3) {
                s.direction *= -1;
            }
            // wrap around edges to create continuous motion
            if (s.x < 0) s.x += canvas.width;
            if (s.x > canvas.width) s.x -= canvas.width;
            if (s.y < 0) s.y += canvas.height;
            if (s.y > canvas.height) s.y -= canvas.height;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fill();

            let radius = s.r;
            let alpha = s.opacity;

            if (mouse.x !== null) {
                const dx = s.x - mouse.x;
                const dy = s.y - mouse.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                const maxDistance = 80;
                if (distance < maxDistance) {
                    const effect = 1 - distance / maxDistance;

                    radius += effect * 1.5;
                    alpha += effect * 0.3;

                    ctx.shadowBlur = effect * 15;
                    //ctx.shadowColor = "#ffffff";
                }
            }

            alpha = Math.min(alpha, 1);

            ctx.fillStyle = `rgba(255,255,255,${alpha})`;

            ctx.beginPath();
            ctx.arc(s.x, s.y, radius, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.shadowBlur = 0;
            
        requestAnimationFrame(draw);
    }

    draw();
};