document.addEventListener('DOMContentLoaded', () => {
    // ==== DOM Elements ====
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');
    const openDownloaderBtn = document.getElementById('openDownloaderBtn');
    const closeDownloaderBtn = document.getElementById('closeDownloaderBtn');
    const downloaderModal = document.getElementById('downloaderModal');
    const videoGrid = document.getElementById('videoGrid');

    // Downloader Elements
    const fetchVideoBtn = document.getElementById('fetchVideoBtn');
    const videoUrlInput = document.getElementById('videoUrlInput');
    const dlLoader = document.getElementById('dlLoader');
    const downloadResult = document.getElementById('downloadResult');
    const resultThumb = document.getElementById('resultThumb');
    const resultTitle = document.getElementById('resultTitle');
    const resultMeta = document.getElementById('resultMeta');

    // ==== Sidebar Toggle ====
    menuToggle.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            sidebar.classList.toggle('mobile-open');
        } else {
            sidebar.classList.toggle('collapsed');
        }
    });

    // ==== Downloader Modal Logic ====
    openDownloaderBtn.addEventListener('click', () => {
        downloaderModal.classList.add('active');
        videoUrlInput.focus();
    });

    closeDownloaderBtn.addEventListener('click', () => {
        downloaderModal.classList.remove('active');
        resetDownloader();
    });

    downloaderModal.addEventListener('click', (e) => {
        if (e.target === downloaderModal) {
            downloaderModal.classList.remove('active');
            resetDownloader();
        }
    });

    fetchVideoBtn.addEventListener('click', () => {
        const url = videoUrlInput.value.trim();
        if (!url) return;

        // Hide result, show loader
        downloadResult.style.display = 'none';
        dlLoader.style.display = 'flex';

        // Simulate fetching details via an API (e.g., YouTube API or a scraper)
        setTimeout(() => {
            dlLoader.style.display = 'none';
            // Set mock info based on URL or random
            resultThumb.src = "https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80";
            resultTitle.innerText = "Amazing 4K Video - High Definition Nature";
            resultMeta.innerText = "StreamLine Original • 14:05";
            downloadResult.style.display = 'block';
        }, 1500);
    });

    function resetDownloader() {
        videoUrlInput.value = '';
        downloadResult.style.display = 'none';
        dlLoader.style.display = 'none';
    }


    // ==== Mock Initial Video Data ====
    const mockVideos = [
        {
            id: 1,
            title: "Building a Modern Web App from Scratch",
            thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            duration: "15:20",
            channel: "DevMaster",
            avatar: "https://ui-avatars.com/api/?name=DM&background=4CAF50&color=fff",
            views: "120K views",
            time: "2 days ago",
            verified: true
        },
        {
            id: 2,
            title: "Top 10 PC Games to Play in 2026",
            thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            duration: "08:45",
            channel: "GamerZone",
            avatar: "https://ui-avatars.com/api/?name=GZ&background=F44336&color=fff",
            views: "89K views",
            time: "5 hours ago",
            verified: false
        },
        {
            id: 3,
            title: "Lofi Hip Hop Radio - Beats to Relax/Study to",
            thumbnail: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            duration: "LIVE",
            channel: "ChillVibes",
            avatar: "https://ui-avatars.com/api/?name=CV&background=9C27B0&color=fff",
            views: "15K watching",
            time: "Now",
            verified: true
        },
        {
            id: 4,
            title: "Mastering CSS Grid and Flexbox",
            thumbnail: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            duration: "24:10",
            channel: "Code Academy",
            avatar: "https://ui-avatars.com/api/?name=CA&background=2196F3&color=fff",
            views: "2M views",
            time: "1 year ago",
            verified: false
        },
        {
            id: 5,
            title: "Space Exploration: Next Frontier",
            thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            duration: "45:00",
            channel: "Cosmic Universe",
            avatar: "https://ui-avatars.com/api/?name=CU&background=607D8B&color=fff",
            views: "500K views",
            time: "3 weeks ago",
            verified: true
        },
        {
            id: 6,
            title: "Delicious 15-Minute Recipe",
            thumbnail: "https://images.unsplash.com/photo-1493770348161-369560ae357d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            duration: "10:30",
            channel: "Chef's Corner",
            avatar: "https://ui-avatars.com/api/?name=CC&background=FF9800&color=fff",
            views: "32K views",
            time: "1 day ago",
            verified: false
        },
        {
            id: 7,
            title: "Understanding Artificial Intelligence in 2026",
            thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            duration: "18:25",
            channel: "TechTrends",
            avatar: "https://ui-avatars.com/api/?name=TT&background=00BCD4&color=fff",
            views: "1.2M views",
            time: "2 months ago",
            verified: true
        },
        {
            id: 8,
            title: "Morning Routine for Maximum Productivity",
            thumbnail: "https://images.unsplash.com/photo-1508344928928-7165b67de128?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            duration: "12:15",
            channel: "LifeHacks",
            avatar: "https://ui-avatars.com/api/?name=LH&background=E91E63&color=fff",
            views: "450K views",
            time: "4 days ago",
            verified: false
        }
    ];

    // ==== Render Videos ====
    function renderVideos() {
        videoGrid.innerHTML = '';
        mockVideos.forEach(video => {
            const verifiedHtml = video.verified ? '<span class="material-icons-round" style="font-size: 14px; margin-left: 4px; color: var(--text-secondary);">check_circle</span>' : '';

            const cardHtml = `
                <div class="video-card">
                    <div class="thumbnail-container">
                        <img src="${video.thumbnail}" alt="${video.title}" class="thumbnail" loading="lazy">
                        <div class="video-duration">${video.duration}</div>
                    </div>
                    <div class="video-info">
                        <img src="${video.avatar}" alt="${video.channel}" class="channel-avatar">
                        <div class="video-details">
                            <h3 class="video-title">${video.title}</h3>
                            <div class="channel-name">
                                ${video.channel}
                                ${verifiedHtml}
                            </div>
                            <div class="video-meta">
                                ${video.views} • ${video.time}
                            </div>
                        </div>
                    </div>
                </div>
            `;
            videoGrid.insertAdjacentHTML('beforeend', cardHtml);
        });
    }

    renderVideos();

    // ==== Category Pill Selection ====
    const pills = document.querySelectorAll('.category-pill');
    pills.forEach(pill => {
        pill.addEventListener('click', () => {
            document.querySelector('.category-pill.active').classList.remove('active');
            pill.classList.add('active');
        });
    });
});
