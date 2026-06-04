document.addEventListener('DOMContentLoaded', () => {
    // --- Data Management (30 Unique Bikes) ---
    const bikesPerPage = 6;
    let displayedBikesCount = bikesPerPage;
    let currentFilter = { brand: 'all', sort: 'featured', search: '' };

    const bikeData = [
        { id: 1, name: "Panigale V4 S", brand: "Ducati", year: 2024, price: 28900, hp: 214, cc: 1103, speed: 186, img: "images/bike1.jpg", badge: "IN STOCK" },
        { id: 2, name: "M 1000 RR", brand: "BMW", year: 2024, price: 32500, hp: 205, cc: 999, speed: 188, img: "images/bike2.jpg", badge: "LIMITED" },
        { id: 3, name: "YZF-R1M", brand: "Yamaha", year: 2023, price: 26200, hp: 198, cc: 998, speed: 186, img: "images/bike3.jpg", badge: "PREMIUM" },
        { id: 4, name: "RSV4 Factory", brand: "Aprilia", year: 2024, price: 25999, hp: 217, cc: 1099, speed: 191, img: "images/bike4.jpg", badge: "NEW" },
        { id: 5, name: "Ninja H2 Carbon", brand: "Kawasaki", year: 2024, price: 35000, hp: 228, cc: 998, speed: 205, img: "images/bike5.jpg", badge: "TRACK SPEC" },
        { id: 6, name: "CBR1000RR-R", brand: "Honda", year: 2024, price: 28500, hp: 215, cc: 999, speed: 186, img: "images/bike6.jpg", badge: "HRC" },
        { id: 7, name: "Superveloce 800", brand: "MV Agusta", year: 2023, price: 24500, hp: 147, cc: 798, speed: 149, img: "images/bike7.jpg", badge: "RARE" },
        { id: 8, name: "Hayabusa", brand: "Suzuki", year: 2024, price: 19500, hp: 190, cc: 1340, speed: 186, img: "images/bike8.jpg", badge: "ICON" },
        { id: 9, name: "Daytona 765", brand: "Triumph", year: 2022, price: 17500, hp: 128, cc: 765, speed: 160, img: "images/bike9.jpg", badge: "SPECIAL" },
        { id: 10, name: "1290 Super Duke", brand: "KTM", year: 2023, price: 19900, hp: 180, cc: 1301, speed: 180, img: "images/bike10.jpg", badge: "TORQUE" },
        { id: 11, name: "Streetfighter V4", brand: "Ducati", year: 2024, price: 24300, hp: 208, cc: 1103, speed: 180, img: "images/bike11.jpg", badge: "EXOTIC" },
        { id: 12, name: "S 1000 R", brand: "BMW", year: 2023, price: 16900, hp: 165, cc: 999, speed: 155, img: "images/bike12.jpg", badge: "AVAILABLE" },
        { id: 13, name: "MT-10 SP", brand: "Yamaha", year: 2024, price: 17100, hp: 164, cc: 998, speed: 152, img: "images/bike13.jpg", badge: "POPULAR" },
        { id: 14, name: "Z H2 SE", brand: "Kawasaki", year: 2024, price: 18500, hp: 197, cc: 998, speed: 175, img: "images/bike14.jpg", badge: "CHARGED" },
        { id: 15, name: "Tuono V4", brand: "Aprilia", year: 2023, price: 19499, hp: 175, cc: 1077, speed: 175, img: "images/bike15.jpg", badge: "V4 POWER" },
        { id: 16, name: "Brutale 1000 RR", brand: "MV Agusta", year: 2024, price: 37700, hp: 208, cc: 998, speed: 186, img: "images/bike16.jpg", badge: "ELITE" },
        { id: 17, name: "GSX-R1000R", brand: "Suzuki", year: 2023, price: 17900, hp: 199, cc: 999, speed: 186, img: "images/bike17.jpg", badge: "TRACK READY" },
        { id: 18, name: "Speed Triple 1200", brand: "Triumph", year: 2024, price: 18800, hp: 177, cc: 1160, speed: 165, img: "images/bike18.jpg", badge: "TRIPLE" },
        { id: 19, name: "890 Duke R", brand: "KTM", year: 2023, price: 12900, hp: 121, cc: 889, speed: 145, img: "images/bike19.jpg", badge: "SCALPEL" },
        { id: 20, name: "Diavel V4", brand: "Ducati", year: 2024, price: 26900, hp: 168, cc: 1158, speed: 155, img: "images/bike20.jpg", badge: "CRUISER" },
        { id: 21, name: "Ninja ZX-10R", brand: "Kawasaki", year: 2024, price: 17700, hp: 200, cc: 998, speed: 186, img: "images/bike21.jpg", badge: "KRT" },
        { id: 22, name: "Africa Twin", brand: "Honda", year: 2024, price: 14799, hp: 101, cc: 1084, speed: 125, img: "images/bike22.jpg", badge: "ADVENTURE" },
        { id: 23, name: "Tiger 1200", brand: "Triumph", year: 2023, price: 19100, hp: 147, cc: 1160, speed: 135, img: "images/bike23.jpg", badge: "EXPLORE" },
        { id: 24, name: "Katana", brand: "Suzuki", year: 2024, price: 13500, hp: 150, cc: 999, speed: 150, img: "images/bike24.jpg", badge: "LEGEND" },
        { id: 25, name: "RS 660", brand: "Aprilia", year: 2024, price: 11499, hp: 100, cc: 659, speed: 143, img: "images/bike25.jpg", badge: "MIDLIGHT" },
        { id: 26, name: "Monster SP", brand: "Ducati", year: 2024, price: 15595, hp: 111, cc: 937, speed: 140, img: "images/bike26.jpg", badge: "URBAN" },
        { id: 27, name: "S 1000 XR", brand: "BMW", year: 2024, price: 17495, hp: 170, cc: 999, speed: 160, img: "images/bike27.jpg", badge: "CROSSOVER" },
        { id: 28, name: "MT-09 SP", brand: "Yamaha", year: 2024, price: 12299, hp: 117, cc: 890, speed: 140, img: "images/bike28.jpg", badge: "DARK SIDE" },
        { id: 29, name: "Z900 SE", brand: "Kawasaki", year: 2024, price: 11399, hp: 125, cc: 948, speed: 145, img: "images/bike29.jpg", badge: "STREET" },
        { id: 30, name: "Rocket 3 R", brand: "Triumph", year: 2024, price: 23895, hp: 165, cc: 2458, speed: 140, img: "images/bike30.jpg", badge: "MONSTER" }
    ];

    // --- Core UI Elements ---
    const grid = document.getElementById('bike-grid');
    const bikeModal = document.getElementById('bike-modal');
    const modalContent = document.getElementById('modal-content');
    const loadMoreBtn = document.getElementById('load-more');
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('back-to-top');
    const mobileMenu = document.getElementById('mobile-menu');

    // --- Interaction Observer For Reveal Animations ---
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    function attachRevealAnimations() {
        document.querySelectorAll('.fade-in').forEach(el => revealObserver.observe(el));
    }

    // --- Rendering Core ---
    function renderBikes() {
        if (!grid) return;

        // Filtering
        let filteredBikes = bikeData.filter(bike => {
            const matchesSearch = bike.name.toLowerCase().includes(currentFilter.search.toLowerCase()) || 
                                 bike.brand.toLowerCase().includes(currentFilter.search.toLowerCase());
            const matchesBrand = currentFilter.brand === 'all' || bike.brand === currentFilter.brand;
            return matchesSearch && matchesBrand;
        });

        // Sorting
        if (currentFilter.sort === 'low') filteredBikes.sort((a, b) => a.price - b.price);
        else if (currentFilter.sort === 'high') filteredBikes.sort((a, b) => b.price - a.price);
        else if (currentFilter.sort === 'newest') filteredBikes.sort((a, b) => b.year - a.year);

        // Pagination UI
        if (displayedBikesCount >= filteredBikes.length) {
            loadMoreBtn.classList.add('hidden');
        } else {
            loadMoreBtn.classList.remove('hidden');
        }

        const bikesToShow = filteredBikes.slice(0, displayedBikesCount);

        grid.innerHTML = bikesToShow.map((bike, index) => `
            <div class="bike-card fade-in">
                <div class="image-container">
                    <img src="${bike.img}" alt="${bike.name}" loading="lazy" 
                         onerror="this.src='https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1000&auto=format&fit=crop';">
                    <div class="card-overlay">
                        <span class="stock-badge">${bike.badge}</span>
                    </div>
                </div>
                <div class="card-body">
                    <div class="flex justify-between items-center mb-2">
                        <h3 class="card-title">${bike.name}</h3>
                        <span class="card-price">$${bike.price.toLocaleString()}</span>
                    </div>
                    <p class="card-info">${bike.year} • ${bike.brand} • Certified</p>
                    <div class="spec-grid">
                        <div class="spec-item"><div class="spec-label">Power</div><div class="spec-value">${bike.hp} HP</div></div>
                        <div class="spec-item" style="border-left: 1px solid var(--zinc-800);"><div class="spec-label">Engine</div><div class="spec-value">${bike.cc} cc</div></div>
                        <div class="spec-item" style="border-left: 1px solid var(--zinc-800);"><div class="spec-label">Speed</div><div class="spec-value">${bike.speed} mph</div></div>
                    </div>
                    <button class="view-btn" data-id="${bike.id}">Technical Details</button>
                </div>
            </div>
        `).join('');

        // Re-attach modal & reveal listeners
        grid.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', () => openModal(btn.dataset.id));
        });
        attachRevealAnimations();
    }

    function openModal(id) {
        const bike = bikeData.find(b => b.id == id);
        if (!bike) return;

        modalContent.innerHTML = `
            <div class="modal-grid">
                <div style="background: var(--bg-main); overflow: hidden;">
                    <img src="${bike.img}" class="modal-image" onerror="this.src='https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1000&auto=format&fit=crop';">
                </div>
                <div class="modal-details">
                    <div class="hero-badge" style="margin-bottom: 1rem;"><span class="dot"></span> ${bike.brand} PERFORMANCE</div>
                    <h2 class="modal-title" style="font-size: 3rem; margin-bottom: 0.5rem;">${bike.name}</h2>
                    <div class="modal-price" style="margin-bottom: 2rem;">MSRP $${bike.price.toLocaleString()}</div>
                    
                    <p style="color: var(--zinc-400); margin-bottom: 2rem; font-size: 0.9375rem;">
                        This engineered masterpiece represents the pinnacle of ${bike.brand}'s commitment to speed. Each component is optimized for maximum efficiency and visceral emotion.
                    </p>

                    <div class="grid md-grid-cols-2" style="gap: 1.5rem; margin-bottom: 3rem;">
                        <div style="background: var(--zinc-900); padding: 1.5rem; border-radius: 20px; border: 1px solid var(--zinc-800);">
                            <div class="spec-label">Horsepower</div>
                            <div style="color: white; font-size: 1.5rem; font-weight: 800;">${bike.hp} HP</div>
                        </div>
                        <div style="background: var(--zinc-900); padding: 1.5rem; border-radius: 20px; border: 1px solid var(--zinc-800);">
                            <div class="spec-label">Engine Size</div>
                            <div style="color: white; font-size: 1.5rem; font-weight: 800;">${bike.cc} CC</div>
                        </div>
                    </div>

                    <div class="flex flex-col gap-4">
                        <button class="btn btn-primary" style="width: 100%; justify-content: center; border-radius: 16px;" onclick="alert('Inquiry received for ${bike.name}!')">
                            Secure This Machine
                        </button>
                        <button class="btn btn-secondary" style="width: 100%; justify-content: center; border-radius: 16px;">
                            Download Technical Specs
                        </button>
                    </div>
                </div>
            </div>
        `;

        bikeModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // --- Event Listeners ---
    // Fix: Specific selector for the bike modal close button
    bikeModal.querySelector('.modal-close').addEventListener('click', () => {
        bikeModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    // Close modal on overlay click
    bikeModal.addEventListener('click', (e) => {
        if (e.target === bikeModal) {
            bikeModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    document.getElementById('brand-filter').addEventListener('change', (e) => {
        currentFilter.brand = e.target.value;
        displayedBikesCount = bikesPerPage;
        renderBikes();
    });

    document.getElementById('sort-filter').addEventListener('change', (e) => {
        currentFilter.sort = e.target.value;
        renderBikes();
    });

    document.querySelector('.search-input').addEventListener('input', (e) => {
        currentFilter.search = e.target.value;
        displayedBikesCount = bikesPerPage;
        renderBikes();
    });

    loadMoreBtn.addEventListener('click', () => {
        displayedBikesCount += 6;
        renderBikes();
    });

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');

        if (window.scrollY > 500) backToTop.classList.add('visible');
        else backToTop.classList.remove('visible');
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Mobile Menu Toggle
    document.getElementById('mobile-menu-btn').addEventListener('click', () => {
        mobileMenu.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    document.getElementById('close-menu').addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    // Smooth Scroll For Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                mobileMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // --- Stats Counter Animation ---
    const countElement = document.querySelector('.hero-badge span:last-child');
    if (countElement) {
        let count = 0;
        const target = 30;
        const updateCount = () => {
            if (count < target) {
                count++;
                countElement.innerText = `${count} Superbikes Available Today`;
                setTimeout(updateCount, 40);
            }
        };
        updateCount();
    }

    // --- Initialized ---
    renderBikes();
    attachRevealAnimations();
});
