// 土庫國小 115 校園導覽圖 - 媒體資料庫（來自 Google Drive 資料夾 115土庫校景）
// 圖片縮圖/大圖使用 Google Drive thumbnail 端點；影片使用 Google Drive preview iframe 串流播放

const DRIVE_FOLDER_URL = "https://drive.google.com/drive/folders/12uSZmz3FV4mLi8mfr0K3evGZoEG9G34H?usp=sharing";

const ZONES = [
  {
    id: "gate",
    name: {
      zh: "正校門與入口意象",
      en: "Main Gate & Entrance",
      ko: "정문 및 입구 전경"
    },
    shortName: { zh: "正校門", en: "Main Gate", ko: "정문" },
    icon: "🏫",
    color: "#2E7D32",
    description: {
      zh: "包含正校門全景、大門校徽、百年榕樹、雙語牆面與車棚入口動線。",
      en: "Includes main gate panoramas, school emblem, banyan tree, bilingual walls, and bike shed entrance.",
      ko: "정문 전경, 학교 로고, 반얀트리, 이중언어 벽면 및 자전거 보관소 입구 동선을 포함합니다."
    },
    mapPos: { x: 53, y: 71 }
  },
  {
    id: "building",
    name: {
      zh: "教學大樓與走廊空間",
      en: "Teaching Building & Corridors",
      ko: "교학동 및 복도 공간"
    },
    shortName: { zh: "教學大樓", en: "Classrooms", ko: "교학동" },
    icon: "🏛️",
    color: "#1565C0",
    description: {
      zh: "教學大樓外觀、一至二樓東西側走廊、中廊彈跳床、英文走廊與無障礙通道。",
      en: "Building exterior, 1F–2F east & west corridors, central hall trampoline, English corridor, and accessible ramps.",
      ko: "교학동 외관, 1~2층 동·서측 복도, 중앙 홀 트램펄린, 영어 복도 및 무장애 통로를 소개합니다."
    },
    mapPos: { x: 46, y: 36 }
  },
  {
    id: "art",
    name: {
      zh: "校園壁畫與 SDGs 角落",
      en: "Campus Murals & SDGs Corner",
      ko: "교내 벽화 및 SDGs 코너"
    },
    shortName: { zh: "壁畫與SDGs", en: "Murals & SDGs", ko: "벽화·SDGs" },
    icon: "🎨",
    color: "#D84315",
    description: {
      zh: "教室與樓梯間彩繪壁畫、羔羊跪乳意象、SDGs 永續發展牆面與石桌。",
      en: "Classroom and stairwell murals, filial piety art, SDGs sustainability wall, and stone tables.",
      ko: "교실 및 계단 벽화, 효도 조형물, SDGs 지속가능발전 벽면과 돌탁자를 감상할 수 있습니다."
    },
    mapPos: { x: 69, y: 35 }
  },
  {
    id: "playground",
    name: {
      zh: "司令台、操場與遊戲場",
      en: "Stage, Track & Playground",
      ko: "조회대, 운동장 및 놀이터"
    },
    shortName: { zh: "操場與遊戲場", en: "Playground", ko: "운동장·놀이터" },
    icon: "⚽",
    color: "#EF6C00",
    description: {
      zh: "操場跑道、司令台正面與全景、才藝表演台及兒童遊戲場。",
      en: "Running track, main stage panoramas, talent performance stage, and children's playground.",
      ko: "운동장 트랙, 조회대 정면 및 전경, 재능 발표 무대, 어린이 놀이터를 둘러볼 수 있습니다."
    },
    mapPos: { x: 53, y: 55 }
  },
  {
    id: "facilities",
    name: {
      zh: "食農教育與特色館室",
      en: "Agri-Food Ed & Special Rooms",
      ko: "식농 교육 및 특별실"
    },
    shortName: { zh: "食農與館室", en: "Facilities", ko: "특별실·식농" },
    icon: "🌱",
    color: "#00838F",
    description: {
      zh: "食育美學堂、食農教室、社區共讀站、芳敕堂、活動中心、太鼓儲藏室與水塔。",
      en: "Food & aesthetic classroom, agri-food lab, community reading station, activity center, taiko storage, and water tower.",
      ko: "식육 미학당, 식농 교실, 지역 독서실, 활동 센터, 태고 보관실 및 급수탑을 안내합니다."
    },
    mapPos: { x: 16, y: 46 }
  },
  {
    id: "aerial",
    name: {
      zh: "空拍全景與環景影片",
      en: "Aerial Panoramas & Drone Videos",
      ko: "항공 파노라마 및 드론 영상"
    },
    shortName: { zh: "空拍全景", en: "Aerial View", ko: "항공 전경" },
    icon: "🚁",
    color: "#6A1B9A",
    description: {
      zh: "從高空俯瞰土庫國小全區、南北東西向飛行空拍、日夜校景與校園環視。",
      en: "Bird's-eye drone views of the entire campus, directional flyovers, day/night shots, and 360° campus tours.",
      ko: "하늘에서 내려다본 투쿠 초등학교 전경, 동서남북 드론 비행 영상 및 주야간 캠퍼스 전경입니다."
    },
    mapPos: { x: 85, y: 20 }
  }
];

const MEDIA_ITEMS = [
  // === 1. 正校門與入口意象 (gate) ===
  { id: "1XLfCAV2nOEK9neid698mB_WVDbIUfs8s", name: "土庫校門.jpg", type: "image", zone: "gate", folder: "root", size: "467 KB" },
  { id: "1VuIJ_dpbIc-7lPWVclvzKdYUD_3wbUg0", name: "土庫國小正門口.jpg", type: "image", zone: "gate", folder: "root", size: "402 KB" },
  { id: "1dx0j_YOCD4WRVWdldlR67BcXa6zvEuar", name: "土庫國小正校門.jpg", type: "image", zone: "gate", folder: "root", size: "1.7 MB" },
  { id: "1SYqONxFXDghv0BXfQZPdo20AcI4oKSqu", name: "土庫國小正校門全景ok.png", type: "image", zone: "gate", folder: "root", size: "2.5 MB" },
  { id: "16-f8UJRHyLR0a3PQSnzbrg6b27A3yry0", name: "正校門全1.jpg", type: "image", zone: "gate", folder: "root", size: "387 KB" },
  { id: "1_paoouMkpAhzOxsAZpoebHaAk4S9zyf5", name: "正校門全2.jpg", type: "image", zone: "gate", folder: "root", size: "406 KB" },
  { id: "115tOX6muBEPzgWDJlXzZGvhvczR8I47V", name: "校門全景1.jpg", type: "image", zone: "gate", folder: "root", size: "690 KB" },
  { id: "12mmWYzG1oah4rc-tUJsYeVUfYIcgnV2Q", name: "校門全景2.jpg", type: "image", zone: "gate", folder: "root", size: "692 KB" },
  { id: "1OCA-hIZCvWGW0fpQEpCcXyXBVogb5PL9", name: "校門全景3.jpg", type: "image", zone: "gate", folder: "root", size: "652 KB" },
  { id: "1-TCw-CofH5voWoQb9XOR9hUSSHCD7OE-", name: "校門全景4.jpg", type: "image", zone: "gate", folder: "root", size: "829 KB" },
  { id: "1yCSVXdq66jOM7WgjD0Mlu9732wHq4oro", name: "校門全景5.jpg", type: "image", zone: "gate", folder: "root", size: "759 KB" },
  { id: "1x0GXjLmsJq1cKNogsRVZM5xkBYItjdIn", name: "往外看校門.jpg", type: "image", zone: "gate", folder: "root", size: "1.4 MB" },
  { id: "1c9KCdYeLfUKjIlBEv4Zkf6vZuPdNGl7M", name: "大門上的logo.jpg", type: "image", zone: "gate", folder: "root", size: "916 KB" },
  { id: "1-7LW2sHg4F1sWW2ifQFY_gajiY8nsAbL", name: "大門榕樹.jpg", type: "image", zone: "gate", folder: "root", size: "2.1 MB" },
  { id: "1PP5Vb8Z_EgerBClp1ygNe221QHM-mkKB", name: "大門壁畫.jpg", type: "image", zone: "gate", folder: "root", size: "1.7 MB" },
  { id: "1phwfviGRAiFcZieVCVh5dztFz7R0oAkS", name: "正校門雙語牆.jpg", type: "image", zone: "gate", folder: "root", size: "527 KB" },
  { id: "1nEZnA9HkcpCGUCSuf6NPp4vBpxp60ieK", name: "校門口左側雙語字.jpg", type: "image", zone: "gate", folder: "root", size: "1.3 MB" },
  { id: "1Q3ZwIrIjWY26ihEv8wxR1Eq-4kvaulAh", name: "車棚外.jpg", type: "image", zone: "gate", folder: "root", size: "613 KB" },
  { id: "1GYd8iGulJvSo94vFJmuwJ0RIfgYaFsNY", name: "車棚圍牆.jpg", type: "image", zone: "gate", folder: "root", size: "489 KB" },
  { id: "16cdVaIjUiFJzfAwSRWBIWg0OvALuPyRv", name: "校門01.MP4", type: "video", zone: "gate", folder: "空拍", size: "876.5 MB" },
  { id: "1YInGIqFtwrrphr5ABwz-EoujygqX1yxC", name: "土庫雲與前門.MP4", type: "video", zone: "gate", folder: "空拍", size: "447.8 MB" },

  // === 2. 教學大樓與走廊空間 (building) ===
  { id: "1ljgjtwvL5c39MYb2frPJHErxhwIVzXNK", name: "土庫國小教學大樓 (全).jpg", type: "image", zone: "building", folder: "root", size: "248 KB" },
  { id: "1ZxJL3XsWGJDIdkbw6rax4zpTHnRJ1kZa", name: "土庫國小教學大樓(東).jpg", type: "image", zone: "building", folder: "root", size: "419 KB" },
  { id: "1Mkks2Dbu1pPAOLQrUej06iB4A48pmpw2", name: "土庫國小4-6教學大樓後方.JPG", type: "image", zone: "building", folder: "root", size: "2.3 MB" },
  { id: "1hgLOsRVAJNF-rRG85Muk73tTOUzUl5DL", name: "中廊1.jpg", type: "image", zone: "building", folder: "root", size: "666 KB" },
  { id: "1PXlBSjdocO-OOtLBXbqnW1OkPSW5PQbQ", name: "中廊字.jpg", type: "image", zone: "building", folder: "root", size: "366 KB" },
  { id: "1veUx40OfIhRNhwzczDmd-Fn2s1gZts-b", name: "中廊彈跳床.JPG", type: "image", zone: "building", folder: "root", size: "1.2 MB" },
  { id: "1A3mwOardCb_uhQ9fB58QUeWxa43D271h", name: "教學大樓中廊01.jpg", type: "image", zone: "building", folder: "root", size: "392 KB" },
  { id: "1rDnS-mfUAVg3RIROU0-Ynza_-T6KRuOJ", name: "教學大樓中廊02.jpg", type: "image", zone: "building", folder: "root", size: "384 KB" },
  { id: "1QbGP9mZdgjTQBqY0TetYPjEDrZVMzvx-", name: "教學大樓中廊03.jpg", type: "image", zone: "building", folder: "root", size: "397 KB" },
  { id: "1btTRW8uaT5IJg7tDAMn34yaqTN_aA4Yu", name: "教學大樓中廊04.jpg", type: "image", zone: "building", folder: "root", size: "396 KB" },
  { id: "1Qtpow5_31tD3n9X4wXUHaHlIXE86iAmT", name: "教學大樓中廊教學大樓中廊05.jpg", type: "image", zone: "building", folder: "root", size: "347 KB" },
  { id: "1cLWn9JlharFw2xG2ZjkGzLYVASgEkZ3Z", name: "教學大樓中廊06.jpg", type: "image", zone: "building", folder: "root", size: "1.9 MB" },
  { id: "1_9Jf9OK6QryZLm8Ro0vDoLcNSe4_N2Dk", name: "土庫國小教學大樓一樓西側走廊.JPG", type: "image", zone: "building", folder: "root", size: "3 MB" },
  { id: "1t-57O2GZPO4Zx7TzEE0u7PvayF2ZVld8", name: "土庫國小教學大樓2樓東側走廊.JPG", type: "image", zone: "building", folder: "root", size: "2.7 MB" },
  { id: "18LPBBb-P5iI0zZmJLbrd7W0OtcFyZTYH", name: "土庫國小教學大樓2樓東側走廊2.JPG", type: "image", zone: "building", folder: "root", size: "3.1 MB" },
  { id: "108UP0D1ItkeJ_XxjCrwaWlzWJBJtVkn5", name: "東側走廊.jpg", type: "image", zone: "building", folder: "root", size: "610 KB" },
  { id: "1eW2Z5isVsq4B6eR-855MWQuohCTQYRzk", name: "東走廊無障礙.jpg", type: "image", zone: "building", folder: "root", size: "480 KB" },
  { id: "1RoS22ai9JsPB_ngQRFzCXJtHXwe-r5ay", name: "教學大樓洗手台側面.jpg", type: "image", zone: "building", folder: "root", size: "433 KB" },
  { id: "1qbNjwQKEMw92sLmlaktirWX2v_7mW4qt", name: "土庫國小1樓西側走廊壁畫.mp4", type: "video", zone: "building", folder: "root", size: "15.3 MB" },
  { id: "1eE9aQhzHxlccSj0SoOCUrP2-fDQK9pVd", name: "土庫國小2樓西側走廊(雨天).MOV", type: "video", zone: "building", folder: "root", size: "254.6 MB" },
  { id: "1pfWvnVnIohYsknYh_wkWkDD-klyp80Av", name: "土庫國小東側走廊(雨天).MOV", type: "video", zone: "building", folder: "root", size: "209.7 MB" },
  { id: "1UJdS1eDGwKNNVF3OmUEMLzwNrxuxmljm", name: "英文走廊.mp4", type: "video", zone: "building", folder: "影片", size: "22 MB" },

  // === 3. 校園壁畫與 SDGs 角落 (art) ===
  { id: "1rKHQ0Pz1HG07z2WsHVbxhsy9fH0ww2UF", name: "教室壁畫01.jpg", type: "image", zone: "art", folder: "root", size: "4 MB" },
  { id: "1_yozGOygC0qQ_iiEFGgcR1qBCPiG0KgH", name: "教室壁畫02.jpg", type: "image", zone: "art", folder: "root", size: "767 KB" },
  { id: "1hYxcXPbyPxwCccjG6SoyPJh8mQqmoi8c", name: "教室壁畫03.jpg", type: "image", zone: "art", folder: "root", size: "1.8 MB" },
  { id: "1W4-xO3wTd1SsEt7YY0sRQjaM1lHseNUm", name: "教室壁畫04.jpg", type: "image", zone: "art", folder: "root", size: "868 KB" },
  { id: "1XSac2uEFzMzjHCVTtqgCibHaLLQPlCqb", name: "教室壁畫05.jpg", type: "image", zone: "art", folder: "root", size: "750 KB" },
  { id: "1VeNdoUMsH7QWeAbtkd7BDmeLdTdmqVjT", name: "教室壁畫06.jpg", type: "image", zone: "art", folder: "root", size: "794 KB" },
  { id: "1aNxF1ZKsyxJUvFao-VnGnaZau9RZ4tOe", name: "教室壁畫07.jpg", type: "image", zone: "art", folder: "root", size: "483 KB" },
  { id: "1MOvFtfjZClAEGYTOyjF3yPl8wSqjzKK-", name: "教室壁畫08.jpg", type: "image", zone: "art", folder: "root", size: "365 KB" },
  { id: "1gsOiAYmBIQ10PBiDdXpPBv1FCP1KifQ0", name: "壁畫9.jpg", type: "image", zone: "art", folder: "root", size: "524 KB" },
  { id: "1ePdpx-9k-8jJYTbZHhPCqZv3-KSnILda", name: "壁畫10.jpg", type: "image", zone: "art", folder: "root", size: "412 KB" },
  { id: "14k09piPKBAnXn3dc5B-FObAZITKN09UH", name: "壁畫11.jpg", type: "image", zone: "art", folder: "root", size: "590 KB" },
  { id: "1dxFi7bF_Erwoj7zQ2m0eV8810C5Vwxgp", name: "壁畫12.jpg", type: "image", zone: "art", folder: "root", size: "395 KB" },
  { id: "1J4Ofb_KIKbVCPgly9KO52AomqnrfNBV2", name: "東側壁畫.jpg", type: "image", zone: "art", folder: "root", size: "576 KB" },
  { id: "156ZWLYEVfXEHV4NzY8wA6LYU0YX89y5P", name: "羔羊跪乳2.jpg", type: "image", zone: "art", folder: "root", size: "646 KB" },
  { id: "1fisgUZAHCRJJRz5BxKvDSd6xGmwpLKtT", name: "SDGS牆.jpg", type: "image", zone: "art", folder: "root", size: "372 KB" },
  { id: "1XojyFga3mvbH69Hg-6hy22yIHrDDxyXe", name: "SDGS石桌.jpg", type: "image", zone: "art", folder: "root", size: "652 KB" },
  { id: "17PI2wrQ6Z7k4M2tLvcQiI9ehSZoupz42", name: "左樓梯壁畫.mp4", type: "video", zone: "art", folder: "影片", size: "6.9 MB" },
  { id: "1wLExP06RsM25znEfjV8GyI67K5F1iq24", name: "右樓梯壁畫.mp4", type: "video", zone: "art", folder: "影片", size: "5.3 MB" },

  // === 4. 司令台、操場與遊戲場 (playground) ===
  { id: "10Dmxk28PjkwdI-JTER4Cg44pi_EEK5v4", name: "土庫國小操場.jpg", type: "image", zone: "playground", folder: "root", size: "941 KB" },
  { id: "1dgp4Xsu7KM02NALD0eeBJ74_auEmMUV3", name: "跑道石牆.jpg", type: "image", zone: "playground", folder: "root", size: "820 KB" },
  { id: "1S2ED_3qLO4DNZkeLWO1XXZ8Aa0km6pZY", name: "土庫國小司令台01.JPG", type: "image", zone: "playground", folder: "root", size: "367 KB" },
  { id: "1h-cph5N1-wbYlRYs6R9KKGtV_dTfmVdR", name: "土庫國小司令台全景.png", type: "image", zone: "playground", folder: "root", size: "1.9 MB" },
  { id: "1v8jCcbhCwWl1uBKv9ThRChrKLEap0r6a", name: "司令台正面.jpg", type: "image", zone: "playground", folder: "root", size: "450 KB" },
  { id: "1WLNZtB23gpmzLa4tgy2XmaGuzdAwiKYe", name: "司令台全景1.jpg", type: "image", zone: "playground", folder: "root", size: "710 KB" },
  { id: "1aTYXRCeZINpdBSbiQYoFzt7X06WOg_Vj", name: "司令台全景2.jpg", type: "image", zone: "playground", folder: "root", size: "678 KB" },
  { id: "1ZpSmzs6kQcslmWYdeNyVEt_dWuLOUD4O", name: "才藝表演台.jpg", type: "image", zone: "playground", folder: "root", size: "1 MB" },
  { id: "1_Ow3MSuOqDS2Nz4N_W9L3fAdMt_8lgaN", name: "土庫國小遊戲場.jpg", type: "image", zone: "playground", folder: "root", size: "399 KB" },
  { id: "1itKpxVndhK2x7GHITbzzHlp7RGBM_kMb", name: "遊戲場側拍.jpg", type: "image", zone: "playground", folder: "root", size: "1.7 MB" },
  { id: "1NmqHgYYN9U_5BdtdJa2RCvTcqwE7iWKN", name: "土庫國小遊戲場還學校一周.mp4", type: "video", zone: "playground", folder: "root", size: "5.6 MB" },
  { id: "1RZTOmj70HwDpKavJOdIC6eWGiyDFetsM", name: "土庫遊戲場01.MP4", type: "video", zone: "playground", folder: "空拍", size: "630.6 MB" },
  { id: "1qJuF7Edk7bC6WOM2SVO2sd0_Wh5WIfIn", name: "土庫遊戲場02.MP4", type: "video", zone: "playground", folder: "空拍", size: "660.9 MB" },
  { id: "1sIwvy33gvLOBfvt6M4TjJr_EwnNA2Qsz", name: "土庫遊戲場03.MP4", type: "video", zone: "playground", folder: "空拍", size: "562 MB" },
  { id: "1e0icmEfQGMsqMR8JEefCE-9Dd_Nr5bak", name: "土庫校景(球場原地1圈).MP4", type: "video", zone: "playground", folder: "空拍", size: "674.1 MB" },
  { id: "1aoyCzhLGUY6w-kbR-3GzeL3gj980m6J_", name: "土庫俯瞰學生追逐.MP4", type: "video", zone: "playground", folder: "空拍", size: "70.5 MB" },

  // === 5. 食農教育與特色館室 (facilities) ===
  { id: "1iFPtFqWWiczWdindqZVR8LeUpeL3ZqOB", name: "食育美學堂.jpg", type: "image", zone: "facilities", folder: "root", size: "414 KB" },
  { id: "1EBYqZGkLJibttIX1-Ont41ufI8ndETHW", name: "土庫國小食農教室.JPG", type: "image", zone: "facilities", folder: "root", size: "3.6 MB" },
  { id: "1bJNbuLWGgP9AnKnD5VrPB-_f1UyTLerf", name: "土庫國小食農教室旁空地.JPG", type: "image", zone: "facilities", folder: "root", size: "1.7 MB" },
  { id: "1uvQdq3BZe_kyxcvysAfNPtWgZ14dvmY_", name: "社區共讀站.jpg", type: "image", zone: "facilities", folder: "root", size: "832 KB" },
  { id: "17nQbPI_NrG07wwwzZSlIES7qevkx85fs", name: "社區共讀站2.jpg", type: "image", zone: "facilities", folder: "root", size: "413 KB" },
  { id: "1FEMhpq52xlNYCTuHqgEfLEqyA-buFC2l", name: "社區共讀站3.jpg", type: "image", zone: "facilities", folder: "root", size: "595 KB" },
  { id: "1Um4CJbLNpuhtcGrvi5dE26DT_6ONHA_k", name: "社區共讀站4.jpg", type: "image", zone: "facilities", folder: "root", size: "473 KB" },
  { id: "1mHzaqLqko2cS5wFXkapllqC7RlMqncVT", name: "芳敕堂.jpg", type: "image", zone: "facilities", folder: "root", size: "602 KB" },
  { id: "1wHKfMHKp-rbA-1b-n0ypluTdmH_m_aFM", name: "活動中心01.jpg", type: "image", zone: "facilities", folder: "root", size: "884 KB" },
  { id: "1OeLZFRyjzwlIjq8uzX9TZCuGkw7c3D6K", name: "活動中心02.jpg", type: "image", zone: "facilities", folder: "root", size: "867 KB" },
  { id: "1cL-i93LWfOhmUvtszYDD8bNnCc7DBdUP", name: "土庫國小東側儲藏室(太鼓).JPG", type: "image", zone: "facilities", folder: "root", size: "2.8 MB" },
  { id: "1hMoV_S7rEoDR3Lj6JkGHTWKnlwSQNfcx", name: "水塔.jpg", type: "image", zone: "facilities", folder: "root", size: "576 KB" },
  { id: "1gzsRqXdpuS2yGl_nb7kRkAltOdK0cZWS", name: "東側側門水塔.JPG", type: "image", zone: "facilities", folder: "root", size: "2.3 MB" },
  { id: "14h_RMvoJtz3VrD689fJw0yG49gpQ7rut", name: "東側側門水塔通道.JPG", type: "image", zone: "facilities", folder: "root", size: "3.5 MB" },
  { id: "1s6FrhVo_FVMy6KM-OfvhVuPhJxb6ppUw", name: "土庫國小西側空地.JPG", type: "image", zone: "facilities", folder: "root", size: "3.3 MB" },
  { id: "1AgfKF1oeqGq0MElvftmRS__M3ms7lBC6", name: "土庫國小西側空地01.JPG", type: "image", zone: "facilities", folder: "root", size: "3.7 MB" },
  { id: "1GcHYEypFQyX4I27mPRvIAyIUs6wuyA0b", name: "土庫國小西側空地俺.JPG", type: "image", zone: "facilities", folder: "root", size: "3.4 MB" },
  { id: "1--WnWqVnyNuPcUNi1az-3mtDT4dbMio6", name: "土庫國小西側空地案.JPG", type: "image", zone: "facilities", folder: "root", size: "3.5 MB" },
  { id: "1MGGmEEFJCKNfGEWrEGeCP0aIFylMJxpM", name: "土庫國小食育教室到水塔.MOV", type: "video", zone: "facilities", folder: "root", size: "318.2 MB" },

  // === 6. 空拍全景與環景影片 (aerial) ===
  { id: "1tfhTyJR6iEyB7QqzF-70Arn9qKRySluB", name: "俯瞰土庫校景.JPG", type: "image", zone: "aerial", folder: "空拍", size: "25.1 MB" },
  { id: "1KNhr450fkMVrST5hzHTBg-a-l9Fo7inm", name: "夜晚土庫全景.JPG", type: "image", zone: "aerial", folder: "空拍", size: "20.7 MB" },
  { id: "1FGkbOVYnlnnKnOVD3E6SK-CAKVmRPbUl", name: "土庫校園全景(北往南).png", type: "image", zone: "aerial", folder: "空拍", size: "2.4 MB" },
  { id: "1vUdu9MV8aXIP1yLXB2tYRLiaPeGmeg7O", name: "土庫校園全景(北往南)2.png", type: "image", zone: "aerial", folder: "空拍", size: "2.5 MB" },
  { id: "1YUChVSmnHDPJqHu3dTalxWcovYKgrOh0", name: "校景(北往南拍).JPG", type: "image", zone: "aerial", folder: "空拍", size: "25.2 MB" },
  { id: "1guqo5sXkk-XfQ-hMd4bXKE8vs1i8X4Eb", name: "校景(西到東).JPG", type: "image", zone: "aerial", folder: "空拍", size: "24.3 MB" },
  { id: "1PtoXkx6jg98WiLJ8-DuM9nWLuj1augve", name: "校景(南向北拍).JPG", type: "image", zone: "aerial", folder: "空拍", size: "23 MB" },
  { id: "1LGqgGl7NK6MUlIAmwi-Z1qH9r1SfYDpH", name: "FHBSE6867.JPG", type: "image", zone: "aerial", folder: "空拍", size: "5.7 MB" },
  { id: "1tFwwRvwQAP6OQ1boQ39QP5P9_9pfEFKV", name: "IMG_9721.PNG", type: "image", zone: "aerial", folder: "空拍", size: "8.8 MB" },
  { id: "1GN1pKKOHwkJhzLsiQI5wOHmZGZA9nh2S", name: "OFYW4999.JPG", type: "image", zone: "aerial", folder: "空拍", size: "25.6 MB" },
  { id: "1-UAxsbV_c6mEd_Ueg906GiSomhSu_qJI", name: "RTTK6226.JPG", type: "image", zone: "aerial", folder: "空拍", size: "24.3 MB" },
  { id: "1VQIKK-8MhGU6GIpI9BK2enqRaYBuSDxY", name: "彰化竹塘國小校園平面圖.png", type: "image", zone: "aerial", folder: "root", size: "1.5 MB" },
  { id: "1T4f_4txVfhVf7X0PiTNeFT7Jsi6kh2AD", name: "1151127土庫天空.MP4", type: "video", zone: "aerial", folder: "空拍", size: "85.1 MB" },
  { id: "1gumV0LrN_3TO6aEwGu9OTLYTc7EMWBbp", name: "土庫(北往南拍)影片.MP4", type: "video", zone: "aerial", folder: "空拍", size: "852.1 MB" },
  { id: "11AczIhq51TEmXGSQHnWZ63KdmrIuSh3L", name: "土庫(南往北拍)影片.MP4", type: "video", zone: "aerial", folder: "空拍", size: "599.1 MB" },
  { id: "1CpbaeOrnfeZsjKqH3ylCNsypnWS5g0nv", name: "土庫1樓校園0.MP4", type: "video", zone: "aerial", folder: "空拍", size: "521.2 MB" },
  { id: "1pFHn2SwoYgS93n-eF52Jy0FeG99-Ubp1", name: "土庫1樓校園1.MP4", type: "video", zone: "aerial", folder: "空拍", size: "764.5 MB" },
  { id: "1oVMW_j5I2z9jc9lLuhQis7NF9OAXIJCj", name: "土庫1樓校園2.MP4", type: "video", zone: "aerial", folder: "空拍", size: "2.04 GB" },
  { id: "18rXXmcIANpxbbCz77s5PYn3dB-PCZ8Gi", name: "西向東飛.MP4", type: "video", zone: "aerial", folder: "空拍", size: "550.4 MB" },
  { id: "10LkfXfAeVZOJUqCnGCAxM_CcfmJj9ECE", name: "校景(北向南飛).MP4", type: "video", zone: "aerial", folder: "空拍", size: "428.5 MB" },
  { id: "12H1KHaekwVXlp9VKLwkuBaS6ifmOUFNP", name: "校景(北向南飛)2.MP4", type: "video", zone: "aerial", folder: "空拍", size: "253.3 MB" },
  { id: "1818b79Jczlm00iDsR9Aj-y1HO68ly0tg", name: "校景(台19西向東飛).MP4", type: "video", zone: "aerial", folder: "空拍", size: "579.4 MB" },
  { id: "10HvzOf3jbpQmsjZ9qdIT3hA55I1fLtTU", name: "校景(東向西飛).MP4", type: "video", zone: "aerial", folder: "空拍", size: "419.4 MB" },
  { id: "1qyBuIFfyb1WTR7cUmVuHe735m-Ydq8yG", name: "校景(南向北飛).MP4", type: "video", zone: "aerial", folder: "空拍", size: "449.9 MB" },
  { id: "1RSwJpbm_Pz9nBaQvOwBoMrKWHMFJGeku", name: "校景(南向北飛)2.MP4", type: "video", zone: "aerial", folder: "空拍", size: "349.2 MB" },
  { id: "17FoEwcoTtOILkRhpaFYvrWRmhQ4tdypI", name: "校園(西向東飛)2.MP4", type: "video", zone: "aerial", folder: "空拍", size: "453.8 MB" },
  { id: "1AY6JtijdkwUguQB49vSU_rx8330I5xQ_", name: "校園(東向西飛)影片.MP4", type: "video", zone: "aerial", folder: "空拍", size: "657.3 MB" },
  { id: "1VvKaLykIzsQs23e-12RCS4ZqGsr-xghW", name: "校園西向東飛.MP4", type: "video", zone: "aerial", folder: "空拍", size: "550.4 MB" },
  { id: "1fbR3qGQCtrLeIVZCZonHa1otEe6QfoaH", name: "土庫01.mp4", type: "video", zone: "aerial", folder: "影片", size: "25.3 MB" },
  { id: "1Y6_FvnKXN-QJrlX3tYjGP7BWl0IcHjfv", name: "環視校園一圈(慢).mp4", type: "video", zone: "aerial", folder: "影片", size: "16.1 MB" }
];

function getThumbUrl(id, width = 800) {
  return `https://drive.google.com/thumbnail?id=${id}&sz=w${width}`;
}

function getPreviewUrl(id) {
  return `https://drive.google.com/file/d/${id}/preview`;
}

function getViewUrl(id) {
  return `https://drive.google.com/file/d/${id}/view`;
}
