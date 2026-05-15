const songs = [
  {
    id: 11,
    title: "It's All Gonna Be Okay",

    artist: "Anirudh",

    image:
      "https://c.saavncdn.com/312/It-s-All-Gonna-Be-Okay-From-U-Turn-Telugu--Telugu-2020-20200618055004-500x500.jpg",

    favorite: false,

    audio:
      "https://www.dropbox.com/scl/fi/jyj4z1plw6w7xaaoutbeu/It-s-All-Gonna-Be-Okay-From-U-Turn-Telugu.m4a?rlkey=pw179ichjziq8xzgphmvosmfx&st=2z1d7pmk&raw=1",
  },
  {
    id: 8,
    title: "Ain't no sunshine",

    artist: "Bill Withers",

    image:
      "https://i.scdn.co/image/ab67616d0000b273f64b9ea8a8a409c6af86134f",

    favorite: false,

    audio:
      "https://www.dropbox.com/scl/fi/9o5v70ac4qb90vlt22x05/Bill-Withers-Ain-t-No-Sunshine-Official-Audio.m4a?rlkey=2301uq0ni7eja6yzubcucysp6&st=tcuorcnw&raw=1",
  },
  {
    id: 12,
    title: "Once Upon a Time",

    artist: "Anirudh",

    image:
      "https://c.saavncdn.com/973/Vikram-Tamil-2022-20220515182605-500x500.jpg",

    favorite: false,

    audio:
      "https://www.dropbox.com/scl/fi/ce5wq0wk0qkv6ul3ln3sw/Once-Upon-A-Time.m4a?rlkey=hoiywhq5lwmj20w969uudprlw&st=arf112yo&raw=1",
  },
  {
    id: 9,
    title: "Starboy",

    artist: "Weeknd",

    image:
      "https://i.scdn.co/image/ab67616d0000b2734718e2b124f79258be7bc452",

    favorite: false,

    audio:
      "https://www.dropbox.com/scl/fi/azc0ajfrmotjtxu5b1ud2/The-Weeknd-Starboy-ft.-Daft-Punk-Official-Video-ft.-Daft-Punk.m4a?rlkey=46yvkbncv4c3jl3s9mq3xl854&st=u1n1159o&raw=1",
  },
  {
    id: 1,
    title: "Hukum",
    artist: "Anirudh",

    image:
    "https://c.saavncdn.com/959/Hukum-Thalaivar-Alappara-From-Jailer-Tamil-2023-20230717071502-500x500.jpg",

    favorite: false,

    audio:
      "https://www.dropbox.com/scl/fi/02frajajtnfysaohhgz05/hukum.m4a?rlkey=dx6j7zh0y0fqyfo5kbf179zsi&st=g2do5t0c&raw=1",
  },

  {
    id: 2,
    title: "Ordinary Person",
    artist: "Anirudh",

    image:
    "https://cdn.district.in/movies-assets/images/cinema/Leo-(2023)%20(3)-cd8d4850-484f-11f0-ac4a-5fdc525f23d4.jpg",

    favorite: false,

    audio:
      "https://www.dropbox.com/scl/fi/rkczyd230vjipxdt26r2g/LEO-Ordinary-Person-Lyric-Thalapathy-Vijay-Anirudh-Ravichander-Lokesh-Kanagaraj-NikhitaGandhi.m4a?rlkey=1uj96xrqtud0msjqbrbzbp2r7&st=qf7dc70l&raw=1",
  },
  {
    id: 7,
    title: "Drop Dead",

    artist: "olivia rodrigo",

    image:
      "https://i.scdn.co/image/ab67616d0000b273c25b53f0a34aa1bb4f77cb3e",

    favorite: false,

    audio:
      "https://www.dropbox.com/scl/fi/5rlztdcektdemjkyjhx1p/Olivia-Rodrigo-drop-dead-Official-Music-Video.m4a?rlkey=ymdv1h0yfzekqlu04c8rfwnmd&st=nuol0gje&raw=1",
  },
  {
    id: 10,
    title: "Die For You",

    artist: "Weeknd",

    image:
      "https://everanta.in/cdn/shop/files/The_Weeknd_Die_For_You_Wall_Poster_Main_Image.webp?v=1759908706&width=416",

    favorite: false,

    audio:
      "https://www.dropbox.com/scl/fi/itsor6uaka5c0sibtjqx3/The-Weeknd-Ariana-Grande-Die-For-You-Remix-Lyric-Video.m4a?rlkey=sfy62sx4tj11p2q59rhlpmwop&st=7oljme10&raw=1",
  },
  {
    id: 3,
    title: "Oorum Blood",
    artist: "Sai Abhyankkar",

    image:
    "https://m.media-amazon.com/images/I/61jYt2QeriL._UXNaN_FMjpg_QL85_.jpg",

    favorite: false,

    audio:
      "https://www.dropbox.com/scl/fi/a1wfrzh7uv9v3sd0qw55m/Oorum-Blood-Dude-Pradeep-Ranganathan-Mamitha-Sai-Abhyankkar-Keerthiswaran-Paal-Dabba-Mythri.m4a?rlkey=r1ehnuykj5bocik85plnq24jz&st=ak7fzy74&raw=1",
  },

  {
    id: 4,
    title: "Badass",

    artist: "Anirudh",

    image:
      "https://c.saavncdn.com/544/Badass-From-Leo-Tamil-2023-20230928162246-500x500.jpg",

    favorite: false,

    audio:
      "https://www.dropbox.com/scl/fi/2zoin5et93cb4blhf2zyn/LEO-Badass-Lyric-Thalapathy-Vijay-Lokesh-Kanagaraj-Anirudh-Ravichander-Sony-Music-South.mp3?rlkey=h0xb06fgop1dbpev6eusf1ifk&st=6gl9tpeb&raw=1",
  },
  {
    id: 5,
    title: "Wasted",

    artist: "Anirudh",

    image:
      "https://improxy.starmakerstudios.com/tools/im/360x/production/cover_img/acc389cf7d45fdc83f6a8fc0c6ed97a5.jpg",

    favorite: false,

    audio:
      "https://www.dropbox.com/scl/fi/ejbse2th5m6l7p4v3odc5/VIKRAM-Wasted-Lyric-Kamal-Haasan-Vijay-Sethupathi-Lokesh-Kanagaraj-Anirudh-Sony-Music-South.mp3?rlkey=r0ebkwxx2knm48eccwtc3gw54&st=nh9j2qci&raw=1",
  },
  {
    id: 6,
    title: "Perfect",

    artist: "Ed Shreeran",

    image:
      "https://i1.sndcdn.com/artworks-000275086832-vuxxb4-t500x500.jpg",

    favorite: false,

    audio:
      "https://www.dropbox.com/scl/fi/ohdkfwwj0ypsjjvl049gt/Ed-Sheeran-Perfect-LatinHype.mp3?rlkey=g67urkfqn78ptg945mitfe66u&st=w3fqu1r1&raw=1",
  },
  
  
  
  
  
];

export default songs;