// --- ROOMS DATA FROM WORD DOCUMENT ---
const roomsData = [
  {
    id: "bungalow-2",
    name: "หลัง 2 — บ้านพักเดี่ยวพรีเมียม",
    type: "couple",
    price: 1500,
    capacity: 2,
    breakfast: true,
    view: "ไม่ติดวิวลำธาร (เดินลงไปลำธาร 15 เมตร)",
    tags: ["couple"],
    image: "images/resort5.jpg",
    desc: "บ้านเดี่ยวสำหรับพักผ่อนเป็นคู่สุดเงียบสงบในบรรยากาศเป็นส่วนตัว ล้อมรอบด้วยแมกไม้นานาพันธุ์ เดินลงไปเล่นน้ำริมลำธารได้สบายๆ เพียง 15 เมตร เหมาะสำหรับคู่รักหรือนักเดินทางที่ต้องการความเงียบสงบเป็นส่วนตัว",
    amenities: ["เครื่องปรับอากาศ", "ห้องน้ำในตัว", "เครื่องทำน้ำอุ่น", "ทีวีจอแบน", "ระเบียงส่วนตัวหน้าบ้าน", "เครื่องนอนครบชุด", "กาต้มน้ำร้อน"],
    facebookLink: "https://www.facebook.com/baannairesort/posts/892288732897850"
  },
  {
    id: "bungalow-3",
    name: "หลัง 3 — บ้านพักเดี่ยวพรีเมียม",
    type: "couple",
    price: 1500,
    capacity: 2,
    breakfast: true,
    view: "ไม่ติดวิวลำธาร (เดินลงไปลำธาร 15 เมตร)",
    tags: ["couple"],
    image: "images/resort5.jpg",
    desc: "บ้านพักเดี่ยวทรงโมเดิร์นที่กลมกลืนไปกับธรรมชาติ อบอุ่น สะดวกสบาย ตั้งอยู่ใกล้โซนธรรมชาติที่เดินเพียง 15 เมตรก็ถึงแนวลำธารใส พรั่งพร้อมไปด้วยเฟอร์นิเจอร์และสิ่งอำนวยความสะดวกครบถ้วนสำหรับการเข้าพัก 2 ท่าน",
    amenities: ["เครื่องปรับอากาศ", "ห้องน้ำในตัว", "เครื่องทำน้ำอุ่น", "ทีวีจอแบน", "ระเบียงนั่งเล่น", "เครื่องใช้ในห้องน้ำ"],
    facebookLink: "https://www.facebook.com/baannairesort/posts/892293102897413"
  },
  {
    id: "room-41-42",
    name: "ห้อง 41, 42 — ห้องพักระเบียงวิวลำธาร (8 ท่าน)",
    type: "large-group",
    price: 5000,
    capacity: 8,
    breakfast: true,
    view: "ระเบียงวิวลำธาร",
    tags: ["river-view", "large-group"],
    image: "images/resort6.jpg",
    desc: "ห้องพักระเบียงวิวลำธาร พักได้ 8 ท่าน แบ่งเป็นห้องนอนสำหรับ 4 ท่าน จำนวน 2 ห้อง (มีห้องน้ำในตัวทั้ง 2 ห้อง)\n\n*หมายเหตุ: ไม่ใช่หลังเดี่ยวนะคะ จะมีห้อง 43, 44 อยู่ชั้นล่างครับ",
    amenities: ["แบ่งเป็น 2 ห้องนอน (พักได้ห้องละ 4 ท่าน)", "ห้องน้ำในตัวทั้ง 2 ห้อง", "เครื่องปรับอากาศ", "ทีวีจอแบน", "ระเบียงวิวลำธารกว้างขวาง"],
    facebookLink: "https://www.facebook.com/1557060161245829/posts/3175720992713063/?d=n"
  },
  {
    id: "room-43",
    name: "ห้อง 43 — ห้องพักคู่ริมน้ำใส (ชั้นล่าง)",
    type: "river-view",
    price: 2000,
    capacity: 2,
    breakfast: true,
    view: "ระเบียงวิวลำธารใกล้ชิด (Lower Deck River View)",
    tags: ["couple", "river-view"],
    image: "images/resort6.jpg",
    desc: "ห้องพักริมลำธารชั้นล่าง (อยู่ใต้ห้อง 41, 42) ต้องเดินลงบันไดไปรับไอเย็นของธรรมชาติ ระเบียงส่วนตัวสามารถนั่งจิบเครื่องดื่มและทานอาหารชมวิวธารน้ำไหลได้อย่างใกล้ชิดสุดชิลล์\n\n*กฎระเบียบสำคัญ: ระเบียงไม่สามารถทำปิ้งย่างหรือก่อหมูกระทะได้เนื่องจากควันจะลอยเข้าห้องพักและชั้นบน หากต้องการทำปิ้งย่าง ทางรีสอร์ทจะจัดโต๊ะบริการให้เป็นพิเศษที่ลานอาหารเช้าวิวลำธารแทนครับ",
    amenities: ["เครื่องปรับอากาศ", "ห้องน้ำในตัว", "ระเบียงวิวลำธารใกล้ชิด", "ทีวีจอแบน", "เครื่องทำน้ำอุ่น", "พื้นที่นั่งเล่นระเบียง"],
    facebookLink: "https://www.facebook.com/share/p/19qFZyZg6Y/"
  },
  {
    id: "room-44",
    name: "ห้อง 44 — ห้องพักคู่ริมน้ำใส (ชั้นล่าง)",
    type: "river-view",
    price: 2000,
    capacity: 2,
    breakfast: true,
    view: "ระเบียงวิวลำธารใกล้ชิด (Lower Deck River View)",
    tags: ["couple", "river-view"],
    image: "images/resort6.jpg",
    desc: "ห้องพักแสนอบอุ่นชั้นล่างที่เปิดรับเสียงน้ำไหลตลอดทั้งวัน ระเบียงวิวลำธารเปิดโล่งให้คุณได้สัมผัสธรรมชาติอย่างใกล้ชิดที่สุด\n\n*กฎระเบียบสำคัญ: ระเบียงไม่สามารถทำปิ้งย่างได้เนื่องจากควันจะเข้าห้องพัก หากต้องการทำปิ้งย่างสามารถไปใช้บริการโต๊ะอาหารที่ลานอาหารเช้าส่วนกลางริมน้ำ หรือนั่งทานที่ลานกางเต็นท์ริมน้ำหากวันนั้นว่างได้ครับ",
    amenities: ["เครื่องปรับอากาศ", "ห้องน้ำในตัว", "ระเบียงรับลมริมน้ำ", "ทีวีจอแบน", "เครื่องทำน้ำอุ่น", "แก้วและสิ่งอำนวยความสะดวก"],
    facebookLink: "https://www.facebook.com/share/v/17GopDCkc9/?mibextid=wwXIfr"
  },
  {
    id: "bungalow-5",
    name: "หลัง 5 — บ้านครอบครัวแกรนด์ 2 ชั้น + คาราโอเกะ",
    type: "large-group",
    price: 6000,
    capacity: 14,
    breakfast: true,
    view: "ไม่ติดวิวลำธาร (เดินลงไปลำธาร 15 เมตร)",
    tags: ["large-group"],
    image: "images/resort4.jpg",
    desc: "บ้านเดี่ยว 2 ชั้นขนาดใหญ่ที่สุดของรีสอร์ท เหมาะกับคณะสัมมนา กลุ่มเพื่อน และปาร์ตี้ครอบครัว\n- ชั้นบน: เป็นห้องนอนขนาดใหญ่ มีเตียงใหญ่ถึง 7 เตียง พร้อมห้องน้ำในตัว 2 ห้อง\n- ชั้นล่าง: เป็นห้องโถงทานอาหารขนาดใหญ่ มีห้องสุขา 1 ห้อง\n\n*ไฮไลท์พิเศษ: มีระบบคาราโอเกะและเครื่องเสียงให้บริการภายในบ้าน (เพื่อความสงบเรียบร้อย สามารถใช้เครื่องเสียงคาราโอเกะได้ถึงเวลา 22:00 น.) เดินลงไปเล่นน้ำลำธารได้เพียง 15 เมตร",
    amenities: ["7 เตียงนอนใหญ่ชั้นบน", "3 ห้องน้ำรวม", "เครื่องโฮมเธียเตอร์คาราโอเกะ", "ห้องทานอาหารขนาดใหญ่ชั้นล่าง", "เครื่องปรับอากาศครบครัน", "ระเบียงชมสวนรอบบ้าน"],
    facebookLink: "https://www.facebook.com/share/p/1EPwYsJ27h/?mibextid=wwXIfr"
  },
  {
    id: "building-6",
    name: "หลัง 6 — ห้องพรีเมียมวิวธารน้ำไหล (ตึก 2 ชั้น)",
    type: "river-view",
    price: 2000,
    capacity: 4,
    breakfast: true,
    view: "ระเบียงวิวลำธาร (River Deck View)",
    tags: ["river-view"],
    image: "images/resort3.jpg",
    desc: "ห้องพักสุดคุ้มค่าในตึกสไตล์โมเดิร์น 2 ชั้นริมลำธาร มีทั้งหมด 6 ห้องนอน (พักได้ห้องละ 4 ท่าน) \n- ชั้น 1: ห้องพักหมายเลข 61, 62, 63\n- ชั้น 2: ห้องพักหมายเลข 64, 65, 66\n\n*ความพิเศษ: ห้อง 63 (ชั้นล่างสุด) และห้อง 66 (ชั้นบนสุด) มีระเบียงพร้อมโต๊ะม้านั่งทานอาหารส่วนตัวหน้าห้องพักทันที สำหรับสั่งหมูกระทะมาทานชมสายน้ำไหลได้อย่างฟินๆ",
    amenities: ["2 เตียงคู่ใหญ่ (พักได้ 4 ท่าน)", "ห้องน้ำในตัวพร้อมอ่างล้างหน้า", "เครื่องปรับอากาศ", "ทีวีจอแบนช่องดิจิตอล", "ระเบียงชมวิวริมธารน้ำ", "กระติกน้ำร้อน"],
    facebookLink: "https://www.facebook.com/share/p/1GvKKxJW7w/?mibextid=wwXIfr"
  },
  {
    id: "bungalow-7",
    name: "หลัง 7 — บ้านเดี่ยวลักชัวรีวิวลำธาร (มีอ่างอาบน้ำ)",
    type: "bathtub",
    price: 2500,
    capacity: 4,
    breakfast: true,
    view: "วิวลำธารพาโนรามา (Premium Riverfront with Bathtub)",
    tags: ["river-view", "bathtub"],
    image: "images/resort1.jpg",
    desc: "บ้านเดี่ยวชั้นเดียวริมธารน้ำไหล ตกแต่งสไตล์ Eco-Luxury โดดเด่นด้วยระเบียงหน้าบ้านกว้างขวางวิวลำธาร เหมาะสำหรับการนั่งพักผ่อนชมธรรมชาติ และที่สำคัญมีอ่างอาบน้ำสุดหรูในตัวให้คุณได้นอนแช่น้ำอุ่นผ่อนคลายท่ามกลางธรรมชาติป่าเขา",
    amenities: ["อ่างอาบน้ำหรูในร่ม", "เครื่องปรับอากาศ", "ทีวีจอแบน", "เครื่องทำน้ำอุ่น", "ระเบียงวิวลำธารตรงๆ", "ชุดโต๊ะนั่งเล่นระเบียง", "เครื่องนอนพรีเมียม"],
    facebookLink: "https://www.facebook.com/share/p/16JqVzTY14/?mibextid=wwXIfr"
  },
  {
    id: "bungalow-8",
    name: "หลัง 8 — บ้านเดี่ยวลักชัวรีวิวลำธาร (มีอ่างอาบน้ำ)",
    type: "bathtub",
    price: 2500,
    capacity: 4,
    breakfast: true,
    view: "วิวลำธารพาโนรามา (Premium Riverfront with Bathtub)",
    tags: ["river-view", "bathtub"],
    image: "images/resort1.jpg",
    desc: "บ้านพักริมธารสุดเอ็กซ์คลูซีฟหลังเดี่ยวที่ให้ความเป็นส่วนตัวสูงสุด พร้อมอ่างอาบน้ำผ่อนคลายในตัว วิวระเบียงเปิดโล่งมองเห็นสายน้ำและกิจกรรมล่องแก่งผ่านหน้าบ้านพักได้อย่างสบายใจ เหมาะสำหรับการพักผ่อนแบบครอบครัวขนาดเล็กหรือกลุ่มเพื่อนสนิท 4 ท่าน",
    amenities: ["อ่างอาบน้ำสุดลักชัวรี", "เครื่องปรับอากาศ", "ห้องน้ำดีไซน์หรู", "ระเบียงวิวลำธารเต็มตา", "เครื่องทำน้ำอุ่น", "ทีวีจอแบน", "เฟอร์นิเจอร์ไม้สไตล์ธรรมชาติ"],
    facebookLink: "https://www.facebook.com/100063501942888/posts/1337685681691484/?"
  }
];

// --- HERO BACKGROUND SLIDER ---
const slides = document.querySelectorAll('.hero-slide');
let currentSlide = 0;

function nextSlide() {
  slides[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add('active');
}
setInterval(nextSlide, 4500); // Change image every 4.5 seconds

// --- STICKY NAV BACKGROUND ---
const header = document.getElementById('main-header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// --- RESPONSIVE HAMBURGER MENU ---
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
});

// Close menu when clicking nav link
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
  });
});

// --- ACCOMMODATION CARDS RENDERING ---
const roomsGrid = document.getElementById('rooms-grid');

function renderRooms(filter = 'all') {
  roomsGrid.innerHTML = '';
  
  // Filter rooms
  const filteredRooms = roomsData.filter(room => {
    if (filter === 'all') return true;
    if (filter === 'couple') return room.tags.includes('couple');
    if (filter === 'river-view') return room.tags.includes('river-view');
    if (filter === 'large-group') return room.tags.includes('large-group');
    if (filter === 'bathtub') return room.tags.includes('bathtub');
    return true;
  });

  if (filteredRooms.length === 0) {
    roomsGrid.innerHTML = `<p class="text-center" style="grid-column: 1/-1; padding: 3rem; color: var(--text-muted);">ไม่พบประเภทบ้านพักที่ต้องการ ค้นหาใหม่อีกครั้ง</p>`;
    return;
  }

  filteredRooms.forEach(room => {
    const card = document.createElement('div');
    card.className = 'room-card';
    card.setAttribute('data-id', room.id);
    
    // View icon SVG
    const peopleIcon = `<svg style="width:16px;height:16px;fill:currentColor;" viewBox="0 0 24 24"><path d="M12,5.5A3.5,3.5 0 0,1 15.5,9A3.5,3.5 0 0,1 12,12.5A3.5,3.5 0 0,1 8.5,9A3.5,3.5 0 0,1 12,5.5M5,8C5.56,8 6.08,8.15 6.53,8.42C5.9,9.74 5.9,11.26 6.53,12.58C6.08,12.85 5.56,13 5,13A3,3 0 0,1 2,10A3,3 0 0,1 5,8M19,8A3,3 0 0,1 22,10A3,3 0 0,1 19,13C18.44,13 17.92,12.85 17.47,12.58C18.1,11.26 18.1,9.74 17.47,8.42C17.92,8.15 18.44,8 19,8M5.5,18.25C5.5,16 8,14.5 12,14.5C16,14.5 18.5,16 18.5,18.25V20H5.5V18.25M0,20V19C0,17.11 1.89,15.67 4.5,15.14C3.56,16 3.5,17.25 3.5,18.25V20H0M24,20H20.5V18.25C20.5,17.25 20.44,16 19.5,15.14C22.11,15.67 24,17.11 24,19V20Z"/></svg>`;
    const mealIcon = `<svg style="width:16px;height:16px;fill:currentColor;" viewBox="0 0 24 24"><path d="M11,9H9V2H7V9H5V2H3V9C3,11.12 4.66,12.84 6.75,12.97V22H9.25V12.97C11.34,12.84 13,11.12 13,9V2H11V9M16,6V14H18.5V22H21V2C18.24,2 16,4.24 16,6Z"/></svg>`;

    card.innerHTML = `
      <div class="room-img-container">
        <img src="${room.image}" alt="${room.name}" class="room-img" loading="lazy">
        <span class="room-view-badge">${room.tags.includes('river-view') ? 'วิวลำธาร' : 'ติดสวน/ธรรมชาติ'}</span>
      </div>
      <div class="room-content">
        <div class="room-meta">
          <div class="room-meta-item">
            ${peopleIcon}
            <span>พักได้สูงสุด ${room.capacity} ท่าน</span>
          </div>
          <div class="room-meta-item">
            ${mealIcon}
            <span>ฟรีอาหารเช้า</span>
          </div>
        </div>
        <h3 class="room-title">${room.name}</h3>
        <p class="room-desc">${room.desc}</p>
        
        <div class="room-footer">
          <div class="room-price-container">
            <span class="room-price-label">ราคาเข้าพัก</span>
            <div class="room-price">
              ${room.price.toLocaleString()} 
              <span class="room-price-unit">บาท/คืน</span>
            </div>
          </div>
          <button class="btn btn-primary btn-sm btn-view-details" style="padding: 0.6rem 1.2rem; font-size: 0.85rem; border-radius: var(--radius-sm);">ดูรายละเอียด</button>
        </div>
      </div>
    `;

    // Add modal click listener to the button
    card.querySelector('.btn-view-details').addEventListener('click', () => openRoomModal(room));
    roomsGrid.appendChild(card);
  });
}

// Render all rooms initially
renderRooms('all');

// --- FILTER BUTTONS LOGIC ---
const filterButtons = document.querySelectorAll('.filter-btn');
filterButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    // Remove active class from all buttons
    filterButtons.forEach(b => b.classList.remove('active'));
    // Add active class to clicked button
    e.target.classList.add('active');
    
    const filterValue = e.target.getAttribute('data-filter');
    
    // Add nice fade-out and fade-in animation
    roomsGrid.style.opacity = '0';
    roomsGrid.style.transform = 'translateY(15px)';
    roomsGrid.style.transition = 'all 0.3s ease';
    
    setTimeout(() => {
      renderRooms(filterValue);
      roomsGrid.style.opacity = '1';
      roomsGrid.style.transform = 'translateY(0)';
    }, 280);
  });
});

// --- ROOM DETAIL MODAL LOGIC ---
const roomModal = document.getElementById('room-modal');
const modalClose = document.getElementById('modal-close');
const modalHero = document.getElementById('modal-hero');
const modalTitle = document.getElementById('modal-title');
const modalPrice = document.getElementById('modal-price');
const modalCapacity = document.getElementById('modal-capacity');
const modalBreakfast = document.getElementById('modal-breakfast-badge');
const modalDesc = document.getElementById('modal-desc');
const modalAmenities = document.getElementById('modal-amenities');
const modalFbLink = document.getElementById('modal-fb-link');

function openRoomModal(room) {
  modalTitle.textContent = room.name;
  modalPrice.textContent = room.price.toLocaleString();
  modalCapacity.textContent = room.capacity;
  modalBreakfast.textContent = room.breakfast ? "มีให้บริการ" : "ไม่มี";
  modalDesc.textContent = room.desc;
  modalHero.style.backgroundImage = `url('${room.image}')`;
  modalFbLink.setAttribute('href', room.facebookLink);

  // Render amenities list
  modalAmenities.innerHTML = '';
  room.amenities.forEach(amenity => {
    const item = document.createElement('div');
    item.className = 'modal-amenity';
    item.innerHTML = `
      <span class="modal-amenity-icon">🌿</span>
      <span>${amenity}</span>
    `;
    modalAmenities.appendChild(item);
  });

  roomModal.classList.add('active');
  document.body.style.overflow = 'hidden'; // Stop page scroll
}

function closeRoomModal() {
  roomModal.classList.remove('active');
  document.body.style.overflow = 'auto'; // Enable page scroll
}

modalClose.addEventListener('click', closeRoomModal);
roomModal.addEventListener('click', (e) => {
  if (e.target === roomModal) closeRoomModal();
});

// --- INTERACTIVE CAMPING CALCULATOR ---
const inputAdults = document.getElementById('calc-adults');
const inputKids = document.getElementById('calc-kids');
const selectTent = document.getElementById('calc-tent');
const inputTentCount = document.getElementById('calc-tent-count');
const optBreakfast = document.getElementById('calc-breakfast-opt');
const checkboxCards = document.querySelectorAll('.calc-checkbox-card[data-item]');

// Results Elements
const resEntrance = document.getElementById('res-entrance');
const resTents = document.getElementById('res-tents');
const resExtras = document.getElementById('res-extras');
const resBreakfast = document.getElementById('res-breakfast');
const resTotal = document.getElementById('res-total');

// State Object for Selected Bedding Items
const selectedExtras = {};

// Handle Checkbox Clicking (Extras)
checkboxCards.forEach(card => {
  card.addEventListener('click', () => {
    const itemKey = card.getAttribute('data-item');
    const itemPrice = parseInt(card.getAttribute('data-price'));
    
    card.classList.toggle('selected');
    
    if (card.classList.contains('selected')) {
      selectedExtras[itemKey] = itemPrice;
    } else {
      delete selectedExtras[itemKey];
    }
    
    calculateCampingPrice();
  });
});

// Handle Breakfast Option Click
optBreakfast.addEventListener('click', () => {
  optBreakfast.classList.toggle('selected');
  calculateCampingPrice();
});

// Event Listeners for inputs
inputAdults.addEventListener('input', calculateCampingPrice);
inputKids.addEventListener('input', calculateCampingPrice);
selectTent.addEventListener('change', () => {
  // If tent is none, hide/show tent count appropriately
  const tentVal = selectTent.value;
  if (tentVal === 'none') {
    inputTentCount.value = 0;
    inputTentCount.disabled = true;
  } else {
    if (parseInt(inputTentCount.value) === 0) {
      inputTentCount.value = 1;
    }
    inputTentCount.disabled = false;
  }
  calculateCampingPrice();
});
inputTentCount.addEventListener('input', calculateCampingPrice);

// Counter Animation for Premium feeling
let currentTotalDisplay = 0;
function animateTotalValue(start, end, duration) {
  if (start === end) return;
  const range = end - start;
  let current = start;
  const increment = end > start ? Math.ceil(range / 20) : Math.floor(range / 20);
  const stepTime = Math.abs(Math.floor(duration / 20));
  
  const timer = setInterval(() => {
    current += increment;
    if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
      clearInterval(timer);
      current = end;
    }
    resTotal.textContent = current.toLocaleString();
  }, stepTime);
}

function calculateCampingPrice() {
  // 1. Gather values
  const adults = Math.max(0, parseInt(inputAdults.value) || 0);
  const kids = Math.max(0, parseInt(inputKids.value) || 0);
  
  const tentCount = Math.max(0, parseInt(inputTentCount.value) || 0);
  const selectedTentOption = selectTent.options[selectTent.selectedIndex];
  const tentUnitPrice = parseInt(selectedTentOption.getAttribute('data-price')) || 0;
  
  const breakfastSelected = optBreakfast.classList.contains('selected');
  
  // 2. Calculations
  // Fees: Adults 150, Kids (7-12) 100
  const entranceCost = (adults * 150) + (kids * 100);
  
  // Tents
  const tentCost = tentUnitPrice * tentCount;
  
  // Extras
  let extrasCost = 0;
  Object.values(selectedExtras).forEach(price => {
    extrasCost += price;
  });
  
  // Breakfast (+100/head)
  const breakfastCost = breakfastSelected ? (adults + kids) * 100 : 0;
  
  // Grand Total
  const grandTotal = entranceCost + tentCost + extrasCost + breakfastCost;
  
  // 3. Render breakdowns
  resEntrance.textContent = `${entranceCost.toLocaleString()} บาท (ผู้ใหญ่ ${adults} / เด็ก ${kids})`;
  resTents.textContent = tentCost > 0 ? `${tentCost.toLocaleString()} บาท (${selectedTentOption.text.split('—')[0]} x${tentCount})` : '0 บาท (ไม่มีเช่าเต็นท์)';
  resExtras.textContent = `${extrasCost.toLocaleString()} บาท`;
  resBreakfast.textContent = breakfastCost > 0 ? `${breakfastCost.toLocaleString()} บาท (รวมอาหารเช้า ${adults + kids} ท่าน)` : '0 บาท (ไม่รับอาหารเช้า)';
  
  // Render total with animated counter
  const previousTotal = currentTotalDisplay;
  currentTotalDisplay = grandTotal;
  
  if (previousTotal !== grandTotal) {
    animateTotalValue(previousTotal, grandTotal, 400);
  } else {
    resTotal.textContent = grandTotal.toLocaleString();
  }
}

// Initial calculation on load
calculateCampingPrice();

// Disable tent count box by default because select starts at "none"
inputTentCount.value = 0;
inputTentCount.disabled = true;

// --- MODERN INTERSECTION OBSERVER FOR SCROLL ANIMATIONS ---
const animatedElements = document.querySelectorAll('.scroll-animate');

const animationObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animated');
      observer.unobserve(entry.target); // Stop tracking once animated
    }
  });
}, {
  threshold: 0.12, // Element is 12% in viewport before animating
  rootMargin: "0px 0px -40px 0px"
});

animatedElements.forEach(el => {
  animationObserver.observe(el);
});
