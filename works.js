/* ============================================================
   배우자교실 포트폴리오 — 내용은 이 파일만 고치면 됩니다.
   - 작품 추가: works 목록 맨 아래에 { ... } 한 덩어리를 복사해서 붙이기
   - 스크린샷 넣기: assets/shots/ 폴더에 이미지를 넣고 thumb 에 파일 경로 적기
   - draft: true 인 항목은 자세히 보기 창에 "초안" 안내가 뜹니다. 확인이 끝나면 false 로 바꾸세요.
   ============================================================ */
window.PORTFOLIO = {
  brand: {
    name: '배우자교실',
    slogan: '배려하는 우리, 자주적인 교실',
    youtube: 'https://www.youtube.com/@bwj_class/',
    instagram: 'https://www.instagram.com/bwj_class/'
  },

  profile: {
    name: '김건',
    role: '초등교사',          // 화면에는 "배우자교실 · 초등교사 김건" 으로 나옵니다 (점·띄어쓰기는 app.js 의 '#status-name' 한 줄)
    intro: '배려하는 우리, 자주적인 교실을 목표로 게임과 학급도구를 만들고, 책을 쓰고, 연수에서 나눕니다.',
    /* 능력치 — 재미로 넣은 값입니다. 0~200 사이 숫자로 마음대로 바꾸세요. 이름도 바꿀 수 있고, 6개를 유지하면 육각형이 됩니다. */
    stats: [
      { label: '아이디어', value: 185 },
      { label: '글쓰기',   value: 170 },
      { label: '경제교육', value: 190 },
      { label: '공감력',   value: 180 },
      { label: '바이브코딩', value: 150 },
      { label: '끈기',     value: 165 }
    ]
  },

  categories: [
    { id: 'game',  label: '게임',     color: 'red' },
    { id: 'class', label: '학급도구', color: 'green' },
    { id: 'work',  label: '업무도구', color: 'blue' }
  ],

  works: [
    {
      id: 'joseon-defense',
      category: 'game',
      title: '조선의 위기 디펜스',
      oneLine: '임진왜란부터 병자호란까지, 친구들과 힘을 합쳐 거점을 지키는 역사 디펜스 게임',
      tags: ['초등 사회', '역사', '디펜스', '협동'],
      url: 'https://kg4909-design.github.io/joseon-defense/',
      thumb: 'assets/shots/joseon-defense.jpg',
      what: '임진왜란·정유재란·정묘호란·병자호란의 위기 순간을 스테이지로 만든 협동 디펜스 게임이에요. 방 코드로 2~4명이 모여 거점을 지키고, 레벨이 오를 때마다 역사 퀴즈가 나와요.',
      lesson: '5학년 사회 역사 영역(조선 시대 임진왜란·병자호란)을 배운 뒤 복습 활동으로 쓰기 좋아요.',
      grade: '권장 5~6학년',
      draft: true
    },
    {
      id: 'haesang-sea',
      category: 'game',
      title: '해상왕의 바다',
      oneLine: '청해진에서 벽란도까지, 동아시아 물길을 여는 동양판 대항해시대',
      tags: ['역사', '항해', '해전', '전략'],
      url: 'https://haesang-sea.kimsky4409.workers.dev/',
      thumb: 'assets/shots/haesang-sea.jpg',
      what: '선단을 꾸리고 항해사를 모아 해전과 도전 과제를 치르며, 청해진에서 벽란도까지 동아시아 바닷길을 넓혀 가는 항해 전략 게임이에요. 도감과 업적으로 모으는 재미도 있어요.',
      lesson: '5학년 사회 역사 영역(통일 신라 장보고와 청해진, 고려의 벽란도 국제 무역)과 이어서 쓸 수 있어요.',
      grade: '권장 5~6학년',
      draft: true
    },
    {
      id: 'manitto',
      category: 'class',
      title: '우리 반 비밀 천사: 마니또',
      oneLine: '서버 없이 담임 선생님 컴퓨터만으로 돌아가는 교실용 마니또 앱',
      tags: ['학급경영', '마니또', '개인정보 보호', 'QR 입장'],
      url: 'https://kg4909-design.github.io/manitto/',
      thumb: 'assets/shots/manitto.jpg',
      what: '반 친구의 비밀 천사가 되어 미션을 하고 서로를 알아 가는 교실 이벤트 앱이에요. 학생 정보는 담임 선생님 컴퓨터에만 보관되고, 기간이 지나면 지워져요.',
      lesson: '창의적 체험활동(자치·자율활동)과 도덕의 배려·존중 활동에 쓸 수 있어요.',
      grade: '권장 3~6학년',
      draft: true
    },
    {
      id: 'class-auction',
      category: 'class',
      title: '우리반 라이브 경매',
      oneLine: '코인으로 입찰하는 실시간 학급 경매·물품 나눔 앱',
      tags: ['경제교육', '경매', '학급 이벤트', '코인'],
      url: 'https://kg4909-design.github.io/class-auction/',
      thumb: 'assets/shots/class-auction.jpg',
      what: '선생님이 지급한 코인으로 입찰하는 실시간 학급 경매 앱이에요. 호가를 올리며 겨루고, 블라인드 박스와 코인 보너스, 화이트 엘리펀트 물품 나눔도 할 수 있어요.',
      lesson: '사회 경제 단원(희소성, 합리적 선택, 가격이 정해지는 과정)과 학급 경제교실 활동에 이어서 쓸 수 있어요.',
      grade: '권장 4~6학년',
      draft: true
    },
    {
      id: 'solomon',
      category: 'work',
      title: '솔로몬 - 학년·업무 배정 시스템',
      oneLine: '학교 규정에 맞춰 순위를 정하고, 선생님들이 차례로 학년과 업무를 고르는 배정 시스템',
      tags: ['업무도구', '학년·업무 배정', '규정 기반', '시뮬레이션'],
      url: 'https://kg4909-design.github.io/assign/',
      thumb: 'assets/shots/solomon.jpg',
      what: '학교 규정에 맞춰 순위를 정하고, 선생님들이 차례로 학년과 업무를 고르는 배정 시스템이에요. 지난해 결과와 같은 결과가 나오는지 시뮬레이션으로 확인할 수 있어요.',
      lesson: '수업용이 아니라 학교 업무용 도구라서 교과 연계는 없어요.',
      grade: '교사·교감용',
      draft: true
    }
  ],

  /* 책 — 책 정보와 구매 링크(buy)는 항상 예스24 기준으로 적습니다. 화면에는 개인저서가 먼저, 공저가 그다음, 각각 최신간이 앞에 오도록 자동 정렬됩니다.
     표지는 assets/books/ 폴더. 더 선명한 표지 파일이 있으면 같은 이름으로 바꿔 넣으세요. */
  books: [
    { id: 'b0', title: '와글와글 초등경제교육', sub: '지혜롭게 \'나\'를 보호하는 우리 반 경제지능 향상 프로젝트', publisher: '크루', date: '2024.01.19', genre: '교육 · 교육학 일반(경제교육 안내서)', cover: 'assets/books/book6.jpg',
      summary: '초등학교 교사가 학급에서 운영한 경제교실 경험을 정리한 실전 안내서예요. 교사와 학부모가 경제교육을 준비할 때 필요한 원칙과 활용 도구, 기초 경제 개념, 학급 단위 활동 예시를 담았어요. 경제 개념을 바탕으로 한 생활지도와 AI, 저작권, 민주시민교육 같은 주제와의 연계도 다뤄요.',
      buy: 'https://www.yes24.com/Product/Goods/124587443' },
    { id: 'b1', title: '어린이 고민 상담소', sub: '나와 똑같은 고민을 가진 친구들의 진짜 마음속 이야기', publisher: '피카주니어(FIKA JUNIOR)', date: '2025.12.15', genre: '어린이 교양 · 자기계발/생활', cover: 'assets/books/book1.jpg',
      summary: '어린이가 일상에서 겪는 실제 고민 44가지를 친구 관계, 학교생활, 공부, 감정, 삶의 다섯 장으로 나눠 담았어요. 책 오른쪽에는 익명의 친구들이 쪽지로 건네는 짧고 솔직한 조언이 있고, 읽는 친구는 그중 마음에 닿는 한마디를 골라 이유를 생각해 봐요. 끝에는 선생님의 따뜻한 조언이 이어져 스스로 마음을 정리하도록 도와줘요.',
      overseas: '대만에도 번역 출간된 책이에요. (행복문화, 2026.06)', overseasUrl: 'https://www.eslite.com/product/10012043902683154556005', buy: 'https://www.yes24.com/Product/Goods/167428382', isNew: true },
    { id: 'b2', title: '열두 달 경제 교실', sub: '부자를 꿈꾸는 어린이를 위한 경제 교육 동화', publisher: '주니어아라크네', date: '2024.07.05', genre: '어린이 경제 교육 동화', cover: 'assets/books/book2.jpg',
      summary: '현직 교사 여덟 명이 함께 쓴 어린이 경제 동화예요. 경제를 잘 몰랐던 아이들이 교실에서 여러 일을 겪으며 돈의 소중함, 올바른 소비, 저축과 투자를 배워요. 한 해 열두 달을 따라 수입과 지출, 창업, 대출과 신용, 보험 같은 이야기를 만나요.',
      buy: 'https://www.yes24.com/Product/Goods/128704881', coAuthor: true },
    { id: 'b3', title: '학교가 즐거운 아이로 키우기', sub: '현장 전문가 교사들의 인성 교육 노하우', publisher: '북하이브', date: '2024.06.20', genre: '교육 · 인성 교육서', cover: 'assets/books/book3.jpg',
      summary: '초·중·고 현직 교사들이 쓴 인성 교육서예요. 인성이 학교생활에 적응하고 즐겁게 지내는 바탕이라고 보고, 자기 주도성, 창의성, 교양, 공동체 의식을 실제 사례와 함께 소개해요. 양육자와 교사가 참고할 대화법과 지도 방법도 담았어요.',
      buy: 'https://www.yes24.com/Product/Goods/127216124', coAuthor: true },
    { id: 'b4', title: '색칠하며 떠나는 독도 여행', sub: '놀이학습으로 독도를 배우자', publisher: '푸른길', date: '2024.04.30', genre: '컬러링북 · 독도 놀이학습서', cover: 'assets/books/book4.jpg',
      summary: '독도의 자연환경을 배경으로 30곳을 골라 그림으로 소개하고 역사 이야기를 곁들인 색칠 놀이책이에요. 색칠하는 동안 자기주도성과 창의력을 키우고, 나만의 독도 여행 앨범도 만들 수 있어요.',
      buy: 'https://www.yes24.com/Product/Goods/126290770', coAuthor: true },
    { id: 'b5', title: '어서 오세요, 좌충우돌 행복 교실입니다', sub: '', publisher: '미다스북스(리틀미다스)', date: '2023.09.13', genre: '에세이 · 교사 글쓰기 프로젝트', cover: 'assets/books/book5.jpg',
      summary: '교사 19명이 글쓰기 프로젝트 \'몽글책 학교\'에서 함께 쓴 책이에요. 평범해 보이지만 저마다 특별한 교실의 일상을 담담하게 기록하고, 교육과 아이들을 향한 따뜻한 시선을 교육·배움·사랑 세 부분으로 나눠 담았어요. (큰글자책은 2024.04 출간)',
      buy: 'https://www.yes24.com/Product/Goods/122153421', coAuthor: true }
  ],


  /* 방송 — url 에 영상 주소를 넣으면 그 주소로 연결됩니다. 비워 두면 유튜브 채널로 연결됩니다. */
  broadcasts: [
    { id: 't1', title: '경제교실 6부작', channel: '재능TV', url: 'https://www.youtube.com/playlist?list=PLHQZQ2seuwxH2rVDgFsee4CJxpt9U5P4y', summary: '재능TV 〈톡톡뉴스제이〉 재생목록. 초등학교 경제교육, 경제교실 활동을 담은 영상 6편이에요.' },
    { id: 't2', title: '우리는 선생님입니다', channel: 'EBS', url: 'https://youtu.be/xwRF7ZGUy18', summary: '' }
  ],

  /* 소개 — 약력 */
  bio: [
    { label: '현재', items: ['경기도교육청 초등교사'] },
    { label: '저서', items: ['『와글와글 초등경제교육』', '『어린이 고민 상담소』', '『학교가 즐거운 아이로 키우기』(공저)', '외 다수'] },
    { label: '연재', items: ['『독서평설 첫걸음』 어린이 상담소 코너 (2027)'] },
    { label: '연수 출강', items: ['〈교실 속 작은 사회, 경제교실 만들기(경제교실 학급경영)〉', '〈나를 위한 책쓰기(책쓰기, 글쓰기 연수)〉'] },
    { label: '방송 출연', items: ['경제교실 6부작(재능TV)', '우리는 선생님입니다(EBS)'] },
    { label: '이력', items: ['전) 한국경제신문 경제교육연구소 자문교사'] },
    { label: '수상', items: ['대한민국 경제교육대상 장려상(2021)'] }
  ]
};
