// Sample invitation for the landing page demo (/demo). No Supabase record or Google Sheet needed:
// every guest name is accepted and wishes stay in the browser.
export const demo = {
  demo: true,
  theme: "classic",
  religion: "islam",
  greeting: {},
  api: "",

  bride: {
    L: {
      id: 1,
      name: "Arya Pratama",
      child: "Putra pertama",
      father: "Hendra Wijaya",
      mother: "Ratna Sari",
      image: "/src/assets/images/cowo.png",
    },
    P: {
      id: 2,
      name: "Nadia Putri",
      child: "Putri kedua",
      father: "Budi Santoso",
      mother: "Maya Lestari",
      image: "/src/assets/images/cewe.png",
    },
    couple: "/src/assets/images/couple.png",
  },

  time: {
    marriage: {
      year: "2027",
      month: "Juni",
      date: "12",
      day: "Sabtu",
      hours: { start: "08.00", finish: "10.00" },
    },
    reception: {
      year: "2027",
      month: "Juni",
      date: "12",
      day: "Sabtu",
      hours: { start: "11.00", finish: "Selesai" },
    },
    address: "Gedung Serbaguna Harmoni, Jl. Melati No. 10, Jakarta Selatan",
  },

  link: {
    calendar: "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Pernikahan%20Arya%20%26%20Nadia&dates=20270612T010000Z/20270612T080000Z",
    map: "https://www.google.com/maps/search/?api=1&query=Jakarta%20Selatan",
  },

  galeri: [
    { id: 1, image: "/src/assets/images/1.png" },
    { id: 2, image: "/src/assets/images/2.png" },
    { id: 3, image: "/src/assets/images/3.png" },
    { id: 4, image: "/src/assets/images/4.png" },
    { id: 5, image: "/src/assets/images/5.png" },
  ],

  bank: [
    { id: 1, name: "Arya Pratama", icon: "/src/assets/images/bca.png", rekening: "1234567890" },
    { id: 2, name: "Nadia Putri", icon: "/src/assets/images/bri.png", rekening: "0987654321" },
  ],

  audio: "/src/assets/audio/wedding.mp3",

  checkin: true,

  story: [
    { date: "2019", title: "Pertama Bertemu", text: "Kami bertemu di sebuah acara kampus dan langsung akrab karena hobi yang sama." },
    { date: "2022", title: "Mulai Bersama", text: "Setelah lama berteman, kami memutuskan untuk melangkah lebih serius." },
    { date: "2026", title: "Lamaran", text: "Dengan restu kedua keluarga, kami resmi bertunangan." },
  ],

  rundown: [
    { time: "08.00", title: "Akad Nikah", text: "Khusus keluarga dan kerabat dekat" },
    { time: "11.00", title: "Penyambutan Tamu" },
    { time: "11.30", title: "Prosesi Adat" },
    { time: "12.00", title: "Makan Siang & Hiburan" },
    { time: "14.00", title: "Foto Bersama" },
  ],

  stream: {
    url: "https://www.youtube.com/@youtube/streams",
    text: "Bagi yang berhalangan hadir, saksikan akad nikah kami secara langsung.",
  },

  video: "https://www.youtube.com/watch?v=jfKfPfyJRdk",

  coHosts: [
    "Keluarga Besar Bapak Hendra Wijaya",
    "Keluarga Besar Bapak Budi Santoso",
    "Rekan-rekan Kantor",
  ],

  giftAddress: {
    name: "Nadia Putri",
    phone: "0812-0000-0000",
    address: "Jl. Melati No. 10, Kebayoran Baru, Jakarta Selatan 12110",
  },

  wishes: [
    { id: 1, name: "Rizky Ramadhan", status: "Hadir", message: "Selamat menempuh hidup baru, semoga menjadi keluarga yang sakinah, mawaddah, warahmah.", date: "2026-12-08 19:30", color: "#c97b63" },
    { id: 2, name: "Dewi Anggraini", status: "Hadir", message: "Bahagia selalu Arya & Nadia! Ditunggu di hari H.", date: "2026-12-07 10:15", color: "#7a9a6d" },
    { id: 3, name: "Fajar Nugroho", status: "Tidak Hadir", message: "Mohon maaf belum bisa hadir, doa terbaik untuk kalian berdua.", date: "2026-12-05 21:00", color: "#5b7db1" },
  ],
};
