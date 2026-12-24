import type { ImageAsset } from '@/lib/image'
import type { Clinic, DoctorInput, QuestionInput } from '@/lib/clinic'

/** 견본 사진. 만든 방법은 docs/images.md 에 있다. */
const photo = (name: string, width: number, height: number): ImageAsset => ({ url: `/clinic/${name}.webp`, width, height, thumb: `/clinic/${name}-s.webp` })
/** 공간, 입구, 약도는 가로 3:2 */
const wide = (name: string) => photo(name, 1536, 1024)
/** 의료진, 정물, 휴대폰용 공간은 세로 4:5 */
const card = (name: string) => photo(name, 1024, 1280)
/** 같은 자리의 넓은 화면용과 휴대폰용 */
const both = (name: string) => ({ image: wide(name), mobileImage: card(`${name}-m`) })
const at = (hour: number, minute = 0) => hour * 60 + minute

const day = (opensAt: number, closesAt: number, lunch = true) => ({ open: true, opensAt, closesAt, lunch })

export const clinic: Clinic = {
  name: 'Winslow',
  koreanName: '윈슬로 정신건강의학과',
  hero: {
    title: '다 말하지 않아도\n괜찮아요',
    image: photo('field', 1672, 941),
    mobileImage: photo('field-m', 1080, 1440),
  },
  words: {
    line: '적고 싶은 만큼만',
    title: '이런 말로 시작해도 돼요',
    phrases: [
      '잠이 잘 안 와요',
      '자꾸 깨요',
      '아침이 힘들어요',
      '이유 없이 눈물이 나요',
      '가슴이 두근거려요',
      '사람 만나는 게 버거워요',
      '일이 손에 안 잡혀요',
      '별일 아닌데 화가 나요',
      '입맛이 없어요',
      '걱정이 멈추지 않아요',
      '좋아하던 게 시들해요',
      '먹던 약을 이어 가고 싶어요',
      '그냥 이야기하고 싶어요',
      '뭐라고 말해야 할지 모르겠어요',
    ],
  },
  treatments: [
    {
      id: 'first', name: '처음 오는 진료', summary: '지금 가장 불편한 것 하나부터 이야기해요.', minutes: 50, image: card('glass'),
      when: '정신건강의학과가 처음이거나, 다른 병원에 다니다가 옮겨 오실 때예요. 무엇을 골라야 할지 모르겠으면 여기서 시작하세요.',
      steps: ['미리 적어 둔 글 읽기', '요즘 지내는 이야기 듣기', '검사나 약이 필요한지 함께 정하기'],
      caution: '한 번에 다 말하지 않으셔도 돼요. 약을 드시게 되면 까닭과 부작용을 먼저 설명드려요. 지금 드시는 약이 있으면 이름을 알려 주세요.',
    },
    {
      id: 'again', name: '다시 오는 진료', summary: '그동안 어땠는지 듣고 약을 맞춰요.', minutes: 20, image: card('reed'),
      when: '지난번 진료에 이어서 오실 때예요. 이야기할 시간이 더 필요하면 상담 치료를 골라 주세요.',
      steps: ['그동안 지낸 이야기 듣기', '약과 부작용 살피기', '다음에 올 날 정하기'],
      caution: '약을 드시고 졸리거나 어지러우면 참지 말고 알려 주세요. 스스로 갑자기 끊으면 불편한 증상이 생길 수 있어요.',
    },
    {
      id: 'talk', name: '상담 치료', summary: '한 가지 이야기를 시간을 들여 나눠요.', minutes: 50, image: card('coat'),
      when: '약보다 이야기가 먼저 필요하거나, 같은 일로 자주 힘들 때예요. 의사가 직접 상담해요.',
      steps: ['오늘 다룰 이야기 고르기', '천천히 이야기하기', '집에 가서 해 볼 것 정하기'],
      caution: '이야기한 날에는 피곤하거나 기분이 가라앉을 수 있어요. 힘들면 언제든 멈춰도 돼요. 걸리는 기간은 사람마다 달라요.',
    },
    {
      id: 'test', name: '심리검사', summary: '묻고 답하고 적으며 지금 상태를 살펴요.', minutes: 90, image: card('paper'),
      when: '진료를 본 뒤 의사가 권했거나, 지금 상태를 더 자세히 알고 싶을 때예요.',
      steps: ['검사 순서 듣기', '조용한 방에서 검사하기', '결과를 들을 진료 날짜 정하기'],
      caution: '검사 하나로 병을 정하지 않아요. 오래 앉아 있어야 해서 중간에 쉬어도 돼요. 쓰시는 안경이나 보청기를 가져와 주세요.',
    },
    {
      id: 'family', name: '가족 상담', summary: '본인이 오기 어려울 때 가족이 먼저 와요.', minutes: 40, image: card('cup'),
      when: '가까운 사람이 걱정되는데 어떻게 말을 꺼내야 할지 모를 때예요.',
      steps: ['걱정되는 일 듣기', '집에서 할 수 있는 것 정하기', '함께 올 방법 이야기하기'],
      caution: '본인이 다니는 병원에서 한 이야기는 본인 동의 없이 전해 드릴 수 없어요. 약은 본인을 만난 뒤에 처방해요.',
    },
  ],
  fees: [
    { name: '상담 치료 50분', price: '000,000원 (견본)' },
    { name: '종합심리검사', price: '000,000원 (견본)' },
    { name: '가족 상담 40분', price: '000,000원 (견본)' },
    { name: '진단서', price: '00,000원 (견본)' },
    { name: '진료 확인서', price: '0,000원 (견본)' },
  ],
  firstDay: {
    title: '처음 오는 날',
    text: '문을 열고 나갈 때까지 한 시간쯤 걸려요. 무엇이 기다리는지 미리 보고 오세요.',
    scenes: [
      { name: '문 앞', when: '도착', text: '갈대밭 옆 단층 건물이에요. 문은 늘 조금 열려 있어요. 그냥 들어오시면 돼요.', image: wide('house') },
      { name: '접수', when: '5분', text: '이름과 연락처만 확인해요. 왜 왔는지는 여기서 묻지 않아요. 물은 편하게 따라 드세요.', image: wide('water') },
      { name: '기다리는 자리', when: '10분', text: '의자가 모두 창을 보고 있어서 다른 분과 마주 보지 않아요.', ...both('waiting') },
      { name: '혼자 있는 자리', when: '10분', text: '사람이 있는 게 힘들면 말씀해 주세요. 커튼을 칠 수 있는 자리가 하나 있어요.', ...both('alcove') },
      { name: '번호를 부르면', when: '15분', text: '이름 대신 번호로 불러요. 이 문으로 들어오시면 돼요.', image: wide('door') },
      { name: '이야기하는 방', when: '15분', text: '의사와 비스듬히 앉아요. 적어 둔 글이 있으면 읽고 시작해요. 말이 멈추면 기다려요.', ...both('room') },
      { name: '적는 방', when: '필요할 때', text: '말보다 글이 편하면 여기서 적어요. 심리검사도 이 방에서 해요.', image: wide('desk') },
      { name: '나가는 길', when: '1시간', text: '다음에 올지는 그 자리에서 정하지 않아도 돼요. 걸으면서 생각해 보세요.', image: wide('path') },
    ],
  },
  hours: {
    week: [
      { open: false, opensAt: at(10), closesAt: at(14), lunch: false },
      day(at(10), at(19)),
      day(at(10), at(19)),
      day(at(14), at(21), false),
      day(at(10), at(19)),
      day(at(10), at(19)),
      day(at(10), at(14), false),
    ],
    lunch: { from: at(13), to: at(14) },
    closures: [
      { day: '01-01', name: '새해 첫날' },
      { day: '03-01', name: '삼일절' },
      { day: '05-05', name: '어린이날' },
      { day: '08-15', name: '광복절' },
      { day: '10-03', name: '개천절' },
      { day: '10-09', name: '한글날' },
      { day: '12-25', name: '성탄절' },
    ],
  },
  booking: { step: 30, buffer: 10, lead: 120, months: 2 },
  guides: [
    { title: '말이 잘 안 나오면요?', text: '적어 두신 글만 보여 주셔도 돼요. 아무 말 없이 앉아 있다 가셔도 괜찮아요.' },
    { title: '약을 꼭 먹어야 하나요?', text: '꼭 그렇지는 않아요. 필요한지 함께 정해요. 드시게 되면 까닭과 부작용, 줄이는 방법까지 먼저 말씀드려요.' },
    { title: '기록은 누가 보나요?', text: '진료기록은 법에서 정한 경우가 아니면 본인 동의 없이 다른 사람에게 보여 주지 않아요.' },
    { title: '누가 같이 가도 되나요?', text: '네. 기다리는 자리에 함께 계셔도 되고, 원하시면 방에 같이 들어오셔도 돼요.' },
    { title: '못 가게 되면요?', text: '전날까지 전화나 문자를 주세요. 까닭은 말씀하지 않으셔도 돼요.' },
  ],
  location: {
    address: '○○시 ○○구 들판길 18, 1층 (견본 주소)',
    map: wide('map'),
    mapUrl: '',
    x: 61,
    y: 69,
    image: wide('house'),
    guides: [
      { title: '지하철', text: '○○역 3번 출구로 나와 하천 쪽으로 8분쯤 걸어요. 갈대밭 옆 단층 건물이에요.' },
      { title: '차', text: '건물 뒤에 다섯 대까지 세울 수 있어요. 자리가 없으면 맞은편 공영주차장을 써 주세요.' },
      { title: '휠체어와 유아차', text: '입구에 턱이 없고 안쪽 문까지 폭이 넓어요.' },
    ],
  },
  contact: { phone: '010-0000-0000', email: '', owner: '홍길동', businessNumber: '000-00-00000', licenseNumber: '' },
}

/** 일하는 요일과 시각. 하루를 빼먹으면 쉬는 날이다. 쉬는 시간과 병원이 쉬는 날은 위의 hours 에서 저절로 뺀다. */
const week = (days: Record<number, [from: number, to: number]>): DoctorInput['week'] =>
  Array.from({ length: 7 }, (_, index) => ({ open: index in days, opensAt: days[index]?.[0] ?? at(10), closesAt: days[index]?.[1] ?? at(19) }))

const CAREER = ['자격과 전문 과목을 적는 자리', '수련한 병원을 적는 자리', '학회 활동을 적는 자리']

export const doctors: (DoctorInput & { slug: string })[] = [
  {
    slug: 'seo',
    name: '서은조',
    role: '대표원장',
    line: '먼저 듣고, 천천히 물어요.',
    intro: '처음 오시는 분과 오래 혼자 견딘 분을 주로 만나요. 말이 끊겨도 재촉하지 않아요.',
    photo: card('doctor-seo'),
    career: CAREER,
    treatmentIds: ['first', 'again', 'talk', 'family'],
    week: week({ 1: [at(10), at(19)], 2: [at(10), at(19)], 3: [at(14), at(21)], 5: [at(10), at(19)] }),
    active: true,
  },
  {
    slug: 'moon',
    name: '문태오',
    role: '원장',
    line: '약은 까닭을 알고 드시게 해요.',
    intro: '잠과 불안 때문에 오시는 분을 주로 만나요. 약을 줄이는 때도 처음부터 함께 정해요.',
    photo: card('doctor-moon'),
    career: CAREER,
    treatmentIds: ['first', 'again', 'talk'],
    week: week({ 1: [at(10), at(19)], 3: [at(14), at(21)], 4: [at(10), at(19)], 5: [at(14), at(19)], 6: [at(10), at(14)] }),
    active: true,
  },
  {
    slug: 'lim',
    name: '임하늬',
    role: '심리검사 담당',
    line: '정답이 없는 질문이라고 먼저 말씀드려요.',
    intro: '심리검사를 맡아요. 힘들면 쉬었다가 하고, 두 번에 나누어 하기도 해요.',
    photo: card('doctor-lim'),
    career: CAREER,
    treatmentIds: ['test'],
    week: week({ 2: [at(10), at(19)], 4: [at(10), at(19)], 5: [at(10), at(19)] }),
    active: true,
  },
]

export const questions: (QuestionInput & { id: string })[] = [
  { id: 'contact', label: '어떻게 연락드릴까요?', kind: 'choice', options: ['문자로 주세요', '전화도 괜찮아요'], required: false },
  { id: 'discreet', label: '연락할 때 병원 이름을 말해도 될까요?', kind: 'choice', options: ['괜찮아요', '이름은 빼 주세요'], required: false },
]
