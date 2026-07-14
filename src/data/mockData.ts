import { RecyclingLocation, Challenge, Coupon, RankingUser } from '../types';

export const INITIAL_LOCATIONS: RecyclingLocation[] = [
  {
    id: 'loc-1',
    name: '서울대학교 학생회관 스마트 AI 수거함',
    latitude: 37.4598,
    longitude: 126.9519,
    type: 'smart',
    address: '서울특별시 관악구 관악로 1 서울대학교 학생회관 1층 로비',
    pointsAwarded: 50,
    description: '페트병, 캔을 AI로 인식하여 개당 10포인트를 적립해주는 스마트 자원순환 수거함입니다.'
  },
  {
    id: 'loc-2',
    name: '서울대학교 301동 공학관 플라스틱 배출대',
    latitude: 37.4485,
    longitude: 126.9525,
    type: 'plastic',
    address: '서울특별시 관악구 대학동 서울대학교 제2공학관 1층 출입구 우측',
    pointsAwarded: 30,
    description: '깨끗하게 씻은 플라스틱 배달 용기와 일회용 컵을 전용 분리배출하는 공간입니다.'
  },
  {
    id: 'loc-3',
    name: '신촌 연세대학교 백양관 스마트 자원회수 로봇',
    latitude: 37.5592,
    longitude: 126.9368,
    type: 'smart',
    address: '서울특별시 서대문구 연세로 50 연세대학교 백양관 앞 야외쉼터',
    pointsAwarded: 50,
    description: '바코드가 있는 플라스틱 생수병과 알루미늄 캔 분리배출 시 고효율 압축을 진행하고 포인트를 드립니다.'
  },
  {
    id: 'loc-4',
    name: '고려대학교 인문캠퍼스 중앙광장 분리수거함',
    latitude: 37.5885,
    longitude: 127.0321,
    type: 'bin',
    address: '서울특별시 성북구 안암로 145 고려대학교 중앙광장 지하 출입구 옆',
    pointsAwarded: 20,
    description: '대학생 서포터즈가 관리하는 깨끗한 플라스틱 및 종이 컵 분리수거대입니다.'
  },
  {
    id: 'loc-5',
    name: '이화여대 ECC 지하4층 스마트 캔/페트 수거기',
    latitude: 37.5618,
    longitude: 126.9468,
    type: 'smart',
    address: '서울특별시 서대문구 이화여대길 52 이화여자대학교 ECC B4 엘리베이터 앞',
    pointsAwarded: 50,
    description: '라벨을 제거한 투명 페트병 전용 수거기입니다. 1회 최대 10개까지 투입 가능합니다.'
  },
  {
    id: 'loc-6',
    name: '관악구 대학동 주민센터 에코센터',
    latitude: 37.4702,
    longitude: 126.9385,
    type: 'center',
    address: '서울특별시 관악구 신림로23길 13 대학동 주민센터 1층 자원순환코너',
    pointsAwarded: 100,
    description: '시민들이 폐건전지, 우유팩, 플라스틱 뚜껑을 모아오면 종량제 봉투나 화장지로 교환 및 포인트를 드립니다.'
  },
  {
    id: 'loc-7',
    name: '안암역 3번 출구 도로변 에코 쓰레기통',
    latitude: 37.5862,
    longitude: 127.0294,
    type: 'bin',
    address: '서울특별시 성북구 안암동5가 안암역 3번 출구 앞',
    pointsAwarded: 20,
    description: '길거리 플라스틱 컵 투기를 방지하기 위해 마련된 테이크아웃 컵 전용 수거함입니다.'
  }
];

export const INITIAL_CHALLENGES: Challenge[] = [
  {
    id: 'chal-1',
    title: '매일 에코 출석체크',
    description: '하루에 한 번 출석체크하고 환경 보호의 의지를 다져보세요!',
    points: 10,
    completed: false,
    type: 'daily'
  },
  {
    id: 'chal-2',
    title: 'AI 분리배출 도우미 활용하기',
    description: '분리배출하기 전에 AI 카메라 혹은 대화로 올바른 방법을 조회해보세요.',
    points: 30,
    completed: false,
    type: 'daily'
  },
  {
    id: 'chal-3',
    title: '주변 수거함에서 배출 후 QR 인증',
    description: '에코 지도에 등록된 스마트 수거함 또는 분리수거대에서 QR코드를 스캔하여 배출하세요.',
    points: 100,
    completed: false,
    type: 'daily'
  },
  {
    id: 'chal-4',
    title: '친구에게 올바른 분리배출 지식 공유',
    description: 'AI 도우미가 알려준 꿀팁을 친구에게 공유하여 친환경 문화를 확산하세요.',
    points: 50,
    completed: false,
    type: 'weekly'
  }
];

export const ECO_COUPONS: Coupon[] = [
  {
    id: 'cp-1',
    title: '대학가 카페 텀블러 할인 쿠폰 (1,000원)',
    category: '식음료',
    pointsCost: 1000,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=300',
    description: '서울대, 연세대, 고려대 등 제휴 대학가 인근 카페에서 텀블러 사용 시 추가 1,000원을 할인해드립니다.'
  },
  {
    id: 'cp-2',
    title: '에코백 / 리유저블 텀블러 교환권',
    category: '에코 굿즈',
    pointsCost: 3500,
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=300',
    description: '각 대학 에코센터 또는 구청 자원순환과에서 친환경 광목 에코백 또는 고급 리유저블 컵으로 교환할 수 있습니다.'
  },
  {
    id: 'cp-3',
    title: '친환경 종량제 봉투 20L 교환권',
    category: '생활용품',
    pointsCost: 800,
    image: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&q=80&w=300',
    description: '주민센터에서 생분해 종량제 쓰레기 봉투 20L 한 장과 교환할 수 있는 티켓입니다.'
  },
  {
    id: 'cp-4',
    title: '대중교통 / 따릉이 마일리지 충전권 (3,000원)',
    category: '이동수단',
    pointsCost: 3000,
    image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=300',
    description: '지하철, 시내버스 또는 서울시 공공자전거 따릉이 마일리지로 즉시 충전할 수 있는 모바일 바우처입니다.'
  }
];

export const ECO_RANKINGS: RankingUser[] = [
  { rank: 1, name: '김그린', points: 4250, university: '서울대학교' },
  { rank: 2, name: '최에코', points: 3980, university: '연세대학교' },
  { rank: 3, name: '박환경', points: 3820, university: '고려대학교' },
  { rank: 4, name: '이순환', points: 3510, university: '이화여자대학교' },
  { rank: 5, name: '정지구', points: 3100, university: '한양대학교' },
  { rank: 6, name: '나자연 (나)', points: 1450, university: '서울대학교', isMe: true },
  { rank: 7, name: '홍바다', points: 1320, university: '서강대학교' },
  { rank: 8, name: '조새싹', points: 1100, university: '성균관대학교' }
];

export const ECO_TIPS = [
  {
    id: 1,
    title: '페트병의 3단계 규칙!',
    content: '비우고, 헹구고, 라벨은 떼서 납작하게 압축한 후 투명 페트병 전용 수거함에 배출해주세요.'
  },
  {
    id: 2,
    title: '배달 플라스틱 용기 빨간 국물 지우기',
    content: '햇빛 아래 하루 이틀 놓아두면 플라스틱에 밴 김치 국물이나 고추기름 자국이 자외선 분해로 말끔히 사라져 재활용 가능해집니다!'
  },
  {
    id: 3,
    title: '스마트 배출함으로 소소한 용돈벌기',
    content: '전국의 네프론 등 스마트 수거함을 이용하면 투입한 만큼 개당 10원~50원의 에코포인트나 리워드를 받을 수 있어요.'
  },
  {
    id: 4,
    title: '일회용 컵 홀더는 종이로!',
    content: '플라스틱 일회용 컵을 버릴 때 종이 홀더는 따로 분리해서 종이 수거함에 버리는 세심한 배려가 필요합니다.'
  }
];
