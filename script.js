
        const WHATSAPP_NUMBER = "9811107646"; 

function startAudio(){
  const Audio = document.getElementById("bellsAudio"); // ✅ move here
  Audio.currentTime = 0;
  Audio.muted = false;

  Audio.play().then(() => {
    console.log("Playing ✅");
  }).catch(err => {
    console.log("Error ❌", err);
  });
}
function startAudioSequence() {
  const bell = document.getElementById("bellsAudio");
  const mantra = document.getElementById("mantraAudio");

  bell.play().then(() => {
    bell.onended = () => {
      mantra.play();
    };
  });
}
        function enterWebsite() {
            document.getElementById('welcomeScreen').classList.add('hidden');
            document.getElementById('navbar').classList.remove('hidden');
            document.getElementById('mainContent').style.display = 'block';
            document.getElementById('audioControl').classList.remove('hidden');
            startAudioSequence();
            createParticles();
            initScrollReveal();

            
            setTimeout(() => { document.getElementById('welcomeScreen').style.display = 'none'; }, 1000);
        }


        

        function toggleMute() {
    const bell = document.getElementById("bellsAudio");
    const mantra = document.getElementById("mantraAudio");

    const isMuted = !bell.muted;

    bell.muted = isMuted;
    mantra.muted = isMuted;

    if (isMuted) {
        document.getElementById('soundOnIcon').style.display = 'none';
        document.getElementById('soundOffIcon').style.display = 'block';
    } else {
        document.getElementById('soundOnIcon').style.display = 'block';
        document.getElementById('soundOffIcon').style.display = 'none';
    }
}

        function createParticles() {
            const container = document.getElementById('particles');
            for (let i = 0; i < 30; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.animationDelay = Math.random() * 8 + 's';
                particle.style.animationDuration = (Math.random() * 4 + 6) + 's';
                const colors = ['#c9a227', '#e07b39', '#ffd700'];
                particle.style.background = colors[Math.floor(Math.random() * colors.length)];
                container.appendChild(particle);
            }
        }

        function initScrollReveal() {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('active'); });
            }, { threshold: 0.1 });
            document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
        }

        // NEW: Donation Send Function
        function sendDonation(event) {
            event.preventDefault();
            
            const name = document.getElementById('donorName').value;
            const phone = document.getElementById('donorPhone').value;
            const amount = document.getElementById('donationAmount').value;
            const message = document.getElementById('donationMessage').value;

            // Construct the message
            let fullMessage = `🙏 *दान अनुरोध - श्री दिगंबर जैन मंदिर*\n\n`;
            fullMessage += `👤 *नाम:* ${name}\n`;
            fullMessage += `📱 *मोबाइल:* ${phone}\n`;
            if(amount) fullMessage += `💰 *राशि/प्रकार:* ${amount}\n`;
            if (message.trim() !== "") {
    fullMessage += `\n📝 *संदेश:*\n${message}`;
}

            // Create WhatsApp URL
            const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(fullMessage)}`;
            
            // Open WhatsApp in new tab
            window.open(whatsappUrl, '_blank');
        }

        function toggleMobileMenu() {
            document.getElementById('navLinks').classList.toggle('active');
        }

        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('nav-link')) {
                e.preventDefault();
                const targetElement = document.querySelector(e.target.getAttribute('href'));
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                    document.getElementById('navLinks').classList.remove('active');
                }
            }
        });

        let lastScrollY = window.scrollY;
        window.addEventListener('scroll', () => {
            const navbar = document.getElementById('navbar');
            navbar.style.transform = (window.scrollY > lastScrollY && window.scrollY > 100) ? 'translateY(-100%)' : 'translateY(0)';
            lastScrollY = window.scrollY;
        });
        document.querySelectorAll(".compare-container").forEach(container => {
    const overlay = container.querySelector(".compare-overlay");
    const line = container.querySelector(".compare-line");

    let isDragging = false;

    container.addEventListener("mousedown", () => isDragging = true);
    window.addEventListener("mouseup", () => isDragging = false);

    window.addEventListener("mousemove", (e) => {
        if (!isDragging) return;

        const rect = container.getBoundingClientRect();
        let x = e.clientX - rect.left;

        x = Math.max(0, Math.min(x, rect.width));

        const percent = (x / rect.width) * 100;

        overlay.style.width = percent + "%";
        line.style.left = percent + "%";
    });
});
document.getElementById("donorPhone").addEventListener("input", function () {
    this.value = this.value.replace(/[^0-9]/g, '');
});
