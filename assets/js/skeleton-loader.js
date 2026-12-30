// Scroll-triggered skeleton loader system
class SkeletonLoader {
    constructor() {
      this.sections = new Map();
      this.observer = null;
      this.init();
    }
  
    init() {
      // Find all skeleton sections
      document.querySelectorAll('[id^="skeleton-section-"]').forEach(skeleton => {
        const sectionId = skeleton.id.replace('skeleton-section-', '');
        const content = document.getElementById(`content-section-${sectionId}`);
  
        if (content) {
          this.sections.set(sectionId, {
            skeleton: skeleton,
            content: content,
            loaded: false
          });
        }
      });
  
      // Set up Intersection Observer
      this.setupObserver();
    }
  
    setupObserver() {
      const options = {
        root: null,
        rootMargin: '0px 0px -20% 0px', // Trigger when section is 20% visible
        threshold: 0.1
      };
  
      this.observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const sectionId = entry.target.id.replace('skeleton-section-', '');
            this.loadSection(sectionId);
          }
        });
      }, options);
  
      // Observe all skeleton sections
      this.sections.forEach((section, id) => {
        this.observer.observe(section.skeleton);
      });
    }
  
    loadSection(sectionId) {
      const section = this.sections.get(sectionId);
      if (!section || section.loaded) return;
  
      section.loaded = true;
  
      // Add loading delay for more realistic effect
      setTimeout(() => {
        // Hide skeleton with fade effect
        section.skeleton.style.opacity = '0';
        section.skeleton.style.transition = 'opacity 0.6s ease-out';
  
        setTimeout(() => {
          section.skeleton.classList.add('hidden');
          section.content.classList.remove('hidden');
  
          // Trigger custom event for section loaded
          document.dispatchEvent(new CustomEvent('sectionLoaded', {
            detail: { sectionId: sectionId, element: section.content }
          }));
        }, 600);
      }, Math.random() * 500 + 1000); // Random delay between 300-800ms
    }
  
  
    // Method to manually load a specific section
    forceLoadSection(sectionId) {
      this.loadSection(sectionId);
    }
  
    // Method to load all sections (useful for testing)
    loadAllSections() {
      this.sections.forEach((section, id) => {
        if (!section.loaded) {
          this.loadSection(id);
        }
      });
    }
  }
  
  // Initialize the skeleton loader system
  let skeletonLoader;
  document.addEventListener('DOMContentLoaded', () => {
    skeletonLoader = new SkeletonLoader();
  });