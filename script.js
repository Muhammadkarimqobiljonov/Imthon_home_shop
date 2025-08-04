document.addEventListener("DOMContentLoaded", () => {
  const loginTrigger = document.querySelectorAll(".first_login")[1];
  const modal = document.getElementById("loginModal");
  const closeBtn = document.getElementById("closeLogin");

  loginTrigger.addEventListener("click", () => {
    modal.style.display = "flex";
  });

  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });

  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });

  const loginBtn = document.getElementById("loginBtn");
  loginBtn.addEventListener("click", () => {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    modal.style.display = "none";
  });

  
});



let swiper = new Swiper('.swiper', {
  loop: true,
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev'

  },
  loop: true,
  speed: 900,
  pagination: {
    el: '.swiper-pagination',
    clickable: true,

  },
})

new Swiper('.swiperss', {
    loop: true,
    pagination: {
      el: '.swiperss-pagination',
      clickable: true,
      bulletClass: 'swiperss-pagination-bullet',
      bulletActiveClass: 'swiperss-pagination-bullet-active'
    }
  });


  document.addEventListener("DOMContentLoaded", () => {

  const cards = document.querySelectorAll(".cardss .ratings");
  const modal = document.getElementById("commentModal");
  const closeBtn = document.querySelector(".closer");
  const commentInput = document.getElementById("commentInput");
  const submitBtn = document.getElementById("submitComment");
  const commentList = document.getElementById("commentList");


  cards.forEach(card => {
    card.addEventListener("click", () => {
      modal.style.display = "flex";
      loadComments();
    });
  });

  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });

  window.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });


  submitBtn.addEventListener("click", () => {
    const comment = commentInput.value.trim();
    if (comment !== "") {
      saveComment(comment);
      commentInput.value = "";
      loadComments();
    }
  });

 
  function saveComment(comment) {
    let comments = JSON.parse(localStorage.getItem("comments")) || [];
    comments.push(comment);
    localStorage.setItem("comments", JSON.stringify(comments));
  }


  function loadComments() {
    const comments = JSON.parse(localStorage.getItem("comments")) || [];
    commentList.innerHTML = "";
    comments.forEach(c => {
      const p = document.createElement("p");
      p.textContent = `🗨️ ${c}`;
      commentList.appendChild(p);
    });
  }
});


// =====================  DROPDOWN FILTRLASH & SARALASH  =====================
document.addEventListener("DOMContentLoaded", () => {
  /* ----------  DOM elementlarni tayyorlab olamiz  ---------- */
  const dropdowns        = document.querySelectorAll(".dropdown");
  const priceMenuItems   = dropdowns[0].querySelectorAll(".dropdown-menu div"); // Narx bo‘yicha
  const categoryMenuItems= dropdowns[1].querySelectorAll(".dropdown-menu div"); // Katalog
  const sections         = document.querySelectorAll(".box_sec");              // Har bir karta bloklari
  const allCards         = document.querySelectorAll(".cardss");               // Barcha kartalar - NodeList

  /* --- Har bir kartaning asl tartibini saqlab qo‘yamiz (keyin 'Aralash' uchun) --- */
  allCards.forEach((card, idx) => card.dataset.originalOrder = idx);

  /* ----------  DROPDOWN-larni ochib-yopish  ---------- */
  dropdowns.forEach(d => {
    const toggle = d.querySelector(".dropdown-toggle");
    const menu   = d.querySelector(".dropdown-menu");

    toggle.addEventListener("click", e => {
      e.stopPropagation();
      document.querySelectorAll(".dropdown-menu")
              .forEach(m => (m.style.display = "none"));
      menu.style.display = menu.style.display === "block" ? "none" : "block";
    });

    // Tashqariga bosilsa yopilsin
    window.addEventListener("click", () => (menu.style.display = "none"));
  });

  /* ----------  Narx bo‘yicha saralash  ---------- */
  priceMenuItems.forEach(item => {
    item.addEventListener("click", () => {
      const criterion = item.textContent.trim();       // Aralash | Qimmat | Arzon
      if (criterion === "Aralash") return restoreOriginalOrder();

      // Har bir .box_sec ichidagi kartalarni alohida saralaymiz
      sections.forEach(sec => {
        const cardsArr = Array.from(sec.querySelectorAll(".cardss"));
        cardsArr.sort((a, b) => {
          const priceA = getPrice(a.querySelector(".monthly-pay").textContent);
          const priceB = getPrice(b.querySelector(".monthly-pay").textContent);
          return criterion === "Arzon" ? priceA - priceB : priceB - priceA; // ⬇ yoki ⬆
        });
        cardsArr.forEach((card, order) => sec.appendChild(card)); // DOM-ni qayta tartiblaymiz
      });
    });
  });

  /* ----------  Katalog bo‘yicha filtrlash  ---------- */
  const categoryMap = {
    "Barchasi"        : "all",
    "Erkaklar uchun"  : "Erkaklar",
    "Ayollar uchun"   : "Ayollar",
    "Bolalar uchun"   : "Bolalar",
    "Mebellar"        : "Mebellar",
    "Zargarlik"       : "Zargarlik",
    "Texnika"         : "Texnika"
  };

  categoryMenuItems.forEach(item => {
    item.addEventListener("click", () => {
      const key = item.textContent.trim();
      const id  = categoryMap[key] || "all";

      allCards.forEach(card => {
        card.style.display =
          id === "all" || card.id === id ? "block" : "none";
      });
    });
  });

  /* ----------  Kichik yordamchi funksiyalar  ---------- */
  function getPrice(text) {
    // "250.000 so'm"  ➜  250000   |   "450 $" ➜ 450
    return parseInt(text.replace(/[^\d]/g, ""), 10) || 0;
  }

  function restoreOriginalOrder() {
    // Barcha kartalarni ularning .dataset.originalOrder bo‘yicha joyiga qaytaramiz
    const cardsArr = Array.from(allCards).sort(
      (a, b) => a.dataset.originalOrder - b.dataset.originalOrder
    );
    // Har bir kartani o‘z eski bo‘limiga (yaqin otasiga) qo‘yamiz
    cardsArr.forEach(card => card.parentElement.appendChild(card));
  }
});


  document.addEventListener("DOMContentLoaded", () => {
  // Existing code...

  // Search functionality
  const searchInput = document.querySelector(".input_head input");
  const allCards = document.querySelectorAll(".cardss");

  searchInput.addEventListener("input", () => {
    const searchTerm = searchInput.value.trim().toLowerCase();

    allCards.forEach(card => {
      const productName = card.querySelector(".price-new").textContent.toLowerCase();
      const description = card.querySelector(".description").textContent.toLowerCase();

      // Check if product name or description contains the search term
      if (productName.includes(searchTerm) || description.includes(searchTerm)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});





let buttons = document.querySelectorAll('.buttons')
buttons.forEach(element => {
  element.addEventListener('click', () => {
    alert("Xaridingiz qabul qilindi !")
  })
});