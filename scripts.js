// Variables pour les animations et interactions
const animatedElements = document.querySelectorAll("[data-animate]:not(.stat-number)");
const scrollTopBtn = document.querySelector(".scroll-top");
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.getElementById('mainNav');
const navLinks = document.querySelectorAll('.nav-link');
const header = document.querySelector('.header');

// Gestion du menu mobile
function toggleMobileMenu() {
  const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
  mobileMenuBtn.setAttribute('aria-expanded', !isExpanded);
  mainNav.classList.toggle('active');
  document.body.style.overflow = isExpanded ? '' : 'hidden';
  
  // Animation des barres du bouton hamburger
  mobileMenuBtn.classList.toggle('active');
}

// Fermer le menu mobile lors du clic sur un lien
function closeMobileMenu() {
  mobileMenuBtn.setAttribute('aria-expanded', 'false');
  mainNav.classList.remove('active');
  document.body.style.overflow = '';
  mobileMenuBtn.classList.remove('active');
}

// Gestion du clic sur le bouton du menu mobile
if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', toggleMobileMenu);
}

// Fermer le menu mobile lors du clic sur un lien de navigation
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 992) {
      closeMobileMenu();
    }
  });
});

// Navigation smooth scroll
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href');
    if (targetId && targetId.startsWith('#') && targetId.length > 1) {
      e.preventDefault();
      const target = document.querySelector(targetId);
      if (target) {
        // Calculer la position de défilement en tenant compte du header fixe
        const headerHeight = header.offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    }
  });
});

// Gestion du header au défilement
let lastScroll = 0;
const headerHeight = header.offsetHeight;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  // Ajouter/supprimer la classe 'scrolled' au header
  if (currentScroll > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  
  // Masquer/afficher le header au défilement
  if (currentScroll <= 0) {
    header.style.transform = 'translateY(0)';
    return;
  }
  
  if (currentScroll > lastScroll && currentScroll > headerHeight) {
    // Faire disparaître le header vers le haut lors du défilement vers le bas
    header.style.transform = `translateY(-${headerHeight}px)`;
  } else {
    // Faire réapparaître le header lors du défilement vers le haut
    header.style.transform = 'translateY(0)';
  }
  
  lastScroll = currentScroll;
});

// Gestion du redimensionnement de la fenêtre
window.addEventListener('resize', () => {
  if (window.innerWidth > 992) {
    // Réinitialiser le menu mobile si on passe en mode desktop
    closeMobileMenu();
  }
});

const animationObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.animateDelay || 0;
        setTimeout(() => {
          entry.target.classList.add("is-visible");
        }, Number(delay));
        animationObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
  }
);

animatedElements.forEach((element) => animationObserver.observe(element));

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const id = entry.target.getAttribute("id");
      if (entry.isIntersecting && id) {
        navLinks.forEach((anchor) => {
          anchor.classList.toggle(
            "active",
            anchor.getAttribute("href") === `#${id}`
          );
        });
      }
    });
  },
  {
    threshold: 0.6,
  }
);

document
  .querySelectorAll("section[id]")
  .forEach((section) => sectionObserver.observe(section));

// Animation de la barre de navigation au défilement
const navbar = document.querySelector('.navbar');
let lastScrollNav = 0;

window.addEventListener("scroll", () => {
  const currentScroll = window.scrollY;
  
  // Affichage/masquage du bouton de retour en haut
  if (currentScroll > 400) {
    scrollTopBtn.classList.add("show");
  } else {
    scrollTopBtn.classList.remove("show");
  }
  
  // Animation de la navbar
  if (navbar) {
    if (currentScroll > lastScrollNav && currentScroll > 100) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }
  
  // Effet de réduction de la navbar au défilement
  if (currentScroll > 100) {
    if (currentScroll > lastScrollNav && currentScroll > 200) {
      navbar.style.transform = 'translateY(-100%)';
    } else {
      navbar.style.transform = 'translateY(0)';
    }
  } else {
    navbar.classList.remove('scrolled');
  }
  
  lastScrollNav = currentScroll;
});

// Animation des statistiques
function animateStats() {
  const statNumbers = document.querySelectorAll('.stat-number');
  
  statNumbers.forEach(stat => {
    const target = parseInt(stat.getAttribute('data-count'));
    const suffix = stat.getAttribute('data-suffix') || '';
    const duration = 2000; // 2 secondes
    const startTime = performance.now();
    
    const updateNumber = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const current = Math.floor(progress * target);
      
      stat.textContent = current + suffix;
      
      if (progress < 1) {
        requestAnimationFrame(updateNumber);
      } else {
        stat.textContent = target + suffix; // S'assurer d'atteindre la valeur exacte
      }
    };
    
    // Démarrer l'animation
    requestAnimationFrame(updateNumber);
  });
}

// Observer pour déclencher l'animation des statistiques
const statsObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Démarrer l'animation des statistiques
      animateStats();
      // Arrêter d'observer une fois l'animation déclenchée
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

// Observer la section des statistiques
document.addEventListener('DOMContentLoaded', () => {
  const statsContainer = document.querySelector('.about-stats');
  if (statsContainer) {
    statsObserver.observe(statsContainer);
  }
});

// Gestion de la navigation fluide
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  });
});

// Animation au défilement
const animateOnScroll = () => {
  const elements = document.querySelectorAll('[data-animate]');
  
  elements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    
    if (elementTop < windowHeight - 100) {
      element.classList.add('is-visible');
    }
  });
};

// Gestion du header au scroll
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (header) {
    if (currentScroll > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  
  lastScroll = currentScroll;
});

// Animation au chargement de la page
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
  initGallery();
  animateOnScroll();
});

// Animation au défilement
window.addEventListener('scroll', animateOnScroll);

// Réinitialisation de l'animation lors du redimensionnement
let resizeTimer;
window.addEventListener('resize', () => {
  document.body.classList.add('resize-animation-stopper');
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    document.body.classList.remove('resize-animation-stopper');
  }, 400);
});

// Effet de parallaxe pour la section hero
const hero = document.querySelector('.hero');
if (hero) {
  window.addEventListener('scroll', () => {
    const scrollValue = window.scrollY;
    hero.style.backgroundPositionY = scrollValue * 0.5 + 'px';
  });
}

// Initialisation des animations
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('[data-animate]').forEach(el => {
  observer.observe(el);
});

// Gestion de la galerie
function initGallery() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const loadMoreBtn = document.querySelector('.load-more');
  
  let visibleItems = 6; // Nombre d'éléments visibles initialement
  const itemsPerLoad = 3; // Nombre d'éléments à charger à chaque clic sur "Voir plus"
  
  // Fonction pour filtrer les éléments de la galerie
  function filterGallery(category) {
    let hasVisibleItems = false;
    
    galleryItems.forEach((item, index) => {
      const itemCategory = item.getAttribute('data-category');
      
      if (category === 'all' || itemCategory === category) {
        item.style.display = 'block';
        if (index < visibleItems) {
          item.classList.remove('hidden');
          hasVisibleItems = true;
        } else {
          item.classList.add('hidden');
        }
      } else {
        item.style.display = 'none';
      }
    });
    
    // Afficher ou masquer le bouton "Voir plus"
    if (loadMoreBtn) {
      const totalVisible = Array.from(galleryItems).filter(item => {
        const itemCategory = item.getAttribute('data-category');
        return (category === 'all' || itemCategory === category) && item.style.display !== 'none';
      }).length;
      
      loadMoreBtn.style.display = totalVisible > visibleItems ? 'inline-flex' : 'none';
      
      if (!hasVisibleItems) {
        loadMoreBtn.textContent = 'Aucun élément à afficher';
        loadMoreBtn.disabled = true;
      } else {
        loadMoreBtn.innerHTML = '<i class="fas fa-plus-circle me-2"></i>Voir plus de réalisations';
        loadMoreBtn.disabled = false;
      }
    }
  }
  
  // Gestion des clics sur les boutons de filtre
  if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        // Retirer la classe active de tous les boutons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Ajouter la classe active au bouton cliqué
        button.classList.add('active');
        // Filtrer la galerie en fonction de la catégorie sélectionnée
        const filterValue = button.getAttribute('data-filter');
        filterGallery(filterValue);
      });
    });
  }
  
  // Gestion du clic sur le bouton "Voir plus"
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      visibleItems += itemsPerLoad;
      const activeFilter = document.querySelector('.filter-btn.active');
      const currentFilter = activeFilter ? activeFilter.getAttribute('data-filter') : 'all';
      filterGallery(currentFilter);
      
      // Faire défiler doucement vers le nouvel élément
      const firstNewItem = document.querySelector(`.gallery-item:not(.hidden)[style*="display: block"]:nth-child(${visibleItems - itemsPerLoad + 1})`);
      if (firstNewItem) {
        firstNewItem.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }
  
  // Initialisation de la galerie avec le filtre "Tout"
  filterGallery('all');
  
  // Gestion du clic sur les éléments de la galerie pour l'aperçu
  galleryItems.forEach(item => {
    item.addEventListener('click', (e) => {
      // Empêcher le déclenchement si l'utilisateur clique sur un lien ou un bouton
      if (e.target.tagName === 'A' || e.target.closest('a') || e.target.tagName === 'BUTTON' || e.target.closest('button')) {
        return;
      }
      
      const media = item.querySelector('img, video');
      if (!media) return;
      
      // Créer une lightbox ou ouvrir dans un nouvel onglet selon la préférence
      // Ici, nous allons simplement ouvrir l'image dans un nouvel onglet
      if (media.tagName === 'IMG') {
        window.open(media.src, '_blank');
      } else if (media.tagName === 'VIDEO') {
        // Pour les vidéos, on peut ouvrir le lien de la vidéo ou afficher un lecteur modal
        const source = media.querySelector('source');
        if (source) {
          window.open(source.src, '_blank');
        }
      }
    });
  });
}

// Gestion des témoignages interactifs
const initTestimonials = () => {
  const testimonialCards = document.querySelectorAll('.testimonial-card');
  
  if (testimonialCards.length === 0) return;

  // Animation au survol des étoiles
  testimonialCards.forEach(card => {
    const stars = card.querySelectorAll('.testimonial-rating i');
    
    // Animation au survol des étoiles
    stars.forEach((star, index) => {
      star.addEventListener('mouseenter', () => {
        // Réinitialiser toutes les étoiles
        stars.forEach(s => s.classList.remove('fas', 'fa-star-half-alt'));
        
        // Activer les étoiles jusqu'à celle survolée
        stars.forEach((s, i) => {
          if (i <= index) {
            s.classList.add('fas', 'fa-star');
          } else {
            s.classList.remove('fas', 'fa-star');
            s.classList.add('far', 'fa-star');
          }
        });
      });

      // Réinitialiser au survol de la carte
      card.addEventListener('mouseleave', () => {
        const rating = card.dataset.rating || 5; // Valeur par défaut si non définie
        updateStars(stars, rating);
      });
    });

    // Animation au clic sur une étoile (pourrait être utilisé pour noter)
    stars.forEach((star, index) => {
      star.addEventListener('click', (e) => {
        e.stopPropagation();
        const rating = index + 1;
        card.dataset.rating = rating;
        updateStars(stars, rating);
        
        // Animation de confirmation
        const confirmation = document.createElement('div');
        confirmation.className = 'rating-confirmation';
        confirmation.textContent = 'Merci pour votre avis !';
        card.appendChild(confirmation);
        
        setTimeout(() => {
          confirmation.classList.add('show');
          setTimeout(() => {
            confirmation.classList.remove('show');
            setTimeout(() => confirmation.remove(), 300);
          }, 2000);
        }, 50);
      });
    });

    // Animation au survol de la carte
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-10px)';
      card.style.boxShadow = '0 15px 35px rgba(30, 107, 168, 0.15)';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0)';
      card.style.boxShadow = '0 4px 20px rgba(30, 107, 168, 0.08)';
    });
  });

  // Fonction utilitaire pour mettre à jour les étoiles
  function updateStars(stars, rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    stars.forEach((star, index) => {
      star.className = ''; // Réinitialiser les classes
      
      if (index < fullStars) {
        star.classList.add('fas', 'fa-star');
      } else if (index === fullStars && hasHalfStar) {
        star.classList.add('fas', 'fa-star-half-alt');
      } else {
        star.classList.add('far', 'fa-star');
      }
    });
  }

  // Initialiser les étoiles avec les valeurs par défaut
  testimonialCards.forEach(card => {
    const stars = card.querySelectorAll('.testimonial-rating i');
    const rating = card.dataset.rating || 5; // Valeur par défaut si non définie
    updateStars(stars, rating);
  });
};

// Démarrer l'initialisation des témoignages
document.addEventListener('DOMContentLoaded', () => {
  initTestimonials();
  
  // Animation aléatoire des cartes de témoignages
  const cards = document.querySelectorAll('.testimonial-card');
  cards.forEach((card, index) => {
    // Délai d'animation aléatoire entre 0 et 1 seconde
    const delay = Math.random() * 1000;
    setTimeout(() => {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, delay);
  });
});

// Gestion du formulaire de contact
const contactFormMobile = document.getElementById('contactForm');
if (contactFormMobile) {
  contactFormMobile.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const formFeedbackMobile = document.getElementById('formFeedback');
    
    // Afficher un message de chargement
    formFeedbackMobile.textContent = 'Envoi en cours...';
    formFeedbackMobile.className = 'form-feedback';
    formFeedbackMobile.style.display = 'flex';
    
    // Simulation d'envoi (à remplacer par un vrai appel AJAX)
    setTimeout(function() {
      // Message de succès
      formFeedbackMobile.textContent = 'Votre message a été envoyé avec succès ! Nous vous recontacterons bientôt.';
      formFeedbackMobile.className = 'form-feedback success';
      
      // Réinitialiser le formulaire
      contactFormMobile.reset();
      
      // Cacher le message après 5 secondes
      setTimeout(function() {
        formFeedbackMobile.style.display = 'none';
      }, 5000);
    }, 1500);
  });
}

// Initialisation des tooltips
const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
const tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
  return new bootstrap.Tooltip(tooltipTriggerEl);
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const name = formData.get("name")?.toString().trim();
  const email = formData.get("email")?.toString().trim();
  const message = formData.get("message")?.toString().trim();

  if (!name || !email || !message) {
    formFeedback.textContent =
      "Merci de compléter au minimum votre nom, votre e-mail et votre message.";
    formFeedback.classList.remove("success");
    formFeedback.classList.add("error");
    return;
  }

  formFeedback.textContent =
    "Merci pour votre message ! Un conseiller vous contactera très rapidement.";
  formFeedback.classList.remove("error");
  formFeedback.classList.add("success");
  contactForm.reset();
});
