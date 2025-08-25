// Smooth scrolling animation for better UX
document.addEventListener('DOMContentLoaded', function() {
    // Add smooth reveal animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Animate sections on scroll
    const animatedElements = document.querySelectorAll('.section, .timeline-item, .sidebar-section');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Add typing effect to the name
    const nameElement = document.querySelector('.name');
    if (nameElement) {
        const originalText = nameElement.textContent;
        nameElement.textContent = '';
        nameElement.style.borderRight = '2px solid #667eea';
        
        let i = 0;
        const typeWriter = () => {
            if (i < originalText.length) {
                nameElement.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                // Remove cursor after typing is complete
                setTimeout(() => {
                    nameElement.style.borderRight = 'none';
                }, 1000);
            }
        };
        
        // Start typing animation after a short delay
        setTimeout(typeWriter, 500);
    }

    // Add hover effects to timeline items
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });

    // Add click to copy functionality for contact info
    const contactItems = document.querySelectorAll('.contact-item');
    contactItems.forEach(item => {
        item.style.cursor = 'pointer';
        item.addEventListener('click', function() {
            const text = this.querySelector('span').textContent;
            
            // Create a temporary textarea to copy text
            const textarea = document.createElement('textarea');
            textarea.value = text;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            
            // Show feedback
            const originalContent = this.innerHTML;
            this.innerHTML = '<i class="fas fa-check"></i><span>Copied!</span>';
            this.style.color = '#48bb78';
            
            setTimeout(() => {
                this.innerHTML = originalContent;
                this.style.color = '';
            }, 2000);
        });
    });

    // Add parallax effect to background
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallax = document.body;
        const speed = scrolled * 0.5;
        parallax.style.backgroundPosition = `center ${speed}px`;
    });

    // Add skill progress animation
    const skillsCategories = document.querySelectorAll('.skills-category');
    skillsCategories.forEach(category => {
        category.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
            this.style.transition = 'transform 0.3s ease';
            this.style.boxShadow = '0 4px 20px rgba(102, 126, 234, 0.2)';
        });
        
        category.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = '';
        });
    });

    // Add floating animation to profile image
    const profileImage = document.querySelector('.profile-image');
    if (profileImage) {
        let floatDirection = 1;
        setInterval(() => {
            floatDirection *= -1;
            profileImage.style.transform = `translateY(${floatDirection * 5}px)`;
            profileImage.style.transition = 'transform 2s ease-in-out';
        }, 2000);
    }

    // Add research item expand/collapse functionality
    const researchItems = document.querySelectorAll('.research-item');
    researchItems.forEach(item => {
        const ul = item.querySelector('ul');
        if (ul) {
            const originalHeight = ul.scrollHeight;
            ul.style.maxHeight = originalHeight + 'px';
            ul.style.overflow = 'hidden';
            ul.style.transition = 'max-height 0.3s ease';
            
            item.addEventListener('click', function() {
                if (ul.style.maxHeight === '0px') {
                    ul.style.maxHeight = originalHeight + 'px';
                    this.style.opacity = '1';
                } else {
                    ul.style.maxHeight = '0px';
                    this.style.opacity = '0.7';
                }
            });
        }
    });

    // Add theme toggle functionality (optional)
    const createThemeToggle = () => {
        const themeToggle = document.createElement('button');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        themeToggle.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: rgba(255, 255, 255, 0.9);
            border: none;
            border-radius: 50%;
            width: 50px;
            height: 50px;
            cursor: pointer;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
            font-size: 18px;
            color: #667eea;
            z-index: 1000;
            transition: all 0.3s ease;
        `;
        
        document.body.appendChild(themeToggle);
        
        themeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-theme');
            const isDark = document.body.classList.contains('dark-theme');
            this.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        });
    };
    
    // Uncomment the next line if you want a theme toggle button
    // createThemeToggle();

    // Add print functionality
    const addPrintButton = () => {
        const printButton = document.createElement('button');
        printButton.innerHTML = '<i class="fas fa-print"></i>';
        printButton.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: #667eea;
            border: none;
            border-radius: 50%;
            width: 50px;
            height: 50px;
            cursor: pointer;
            box-shadow: 0 4px 20px rgba(102, 126, 234, 0.3);
            font-size: 18px;
            color: white;
            z-index: 1000;
            transition: all 0.3s ease;
        `;
        
        printButton.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
            this.style.boxShadow = '0 6px 30px rgba(102, 126, 234, 0.5)';
        });
        
        printButton.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = '0 4px 20px rgba(102, 126, 234, 0.3)';
        });
        
        printButton.addEventListener('click', function() {
            window.print();
        });
        
        document.body.appendChild(printButton);
    };
    
    addPrintButton();

    // Add loading animation completion
    setTimeout(() => {
        document.body.style.opacity = '1';
        document.body.style.transition = 'opacity 0.5s ease';
    }, 100);
});

// Add CSS for dark theme (if theme toggle is enabled)
const darkThemeStyles = `
    .dark-theme {
        background: linear-gradient(135deg, #1a202c 0%, #2d3748 100%);
    }
    
    .dark-theme .header,
    .dark-theme .main-content,
    .dark-theme .sidebar {
        background: rgba(45, 55, 72, 0.95);
        color: #e2e8f0;
    }
    
    .dark-theme .name {
        color: #e2e8f0;
    }
    
    .dark-theme .section-header h3,
    .dark-theme .sidebar-header h3,
    .dark-theme .timeline-content h4,
    .dark-theme .research-item h4 {
        color: #e2e8f0;
    }
    
    .dark-theme .timeline-content,
    .dark-theme .research-item,
    .dark-theme .activity-item,
    .dark-theme .skills-category {
        background: rgba(74, 85, 104, 0.5);
        color: #cbd5e0;
    }
`;

// Inject dark theme styles
const styleSheet = document.createElement('style');
styleSheet.textContent = darkThemeStyles;
document.head.appendChild(styleSheet);
