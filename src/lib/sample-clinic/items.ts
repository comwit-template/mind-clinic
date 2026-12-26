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
      id: 'first', name: '초진', summary: '처음 방문하거나 다른 병원에서 옮겨 오실 때', minutes: 50, image: card('glass'),
      when: '지금 가장 불편한 점부터 듣고 검사나 약이 필요한지 함께 정합니다.',
      steps: ['방문 전 메모가 있으면 함께 읽기', '최근 생활과 증상 확인', '진료 계획 상의'],
      caution: '복용 중인 약이 있다면 이름을 알려 주세요. 약을 처방하기 전에 복용 이유와 부작용을 설명드립니다.',
    },
    {
      id: 'again', name: '재진', summary: '지난 진료에 이어 증상과 복용 중인 약을 확인할 때', minutes: 20, image: card('reed'),
      when: '지난 진료 이후 달라진 점을 듣고 필요하면 약을 조절합니다. 더 긴 대화를 원하시면 상담 치료를 선택할 수 있습니다.',
      steps: ['증상 변화 확인', '복용 중인 약과 부작용 확인', '다음 진료일 상의'],
      caution: '약을 먹고 졸리거나 어지러우면 알려 주세요. 임의로 복용을 중단하면 불편한 증상이 나타날 수 있습니다.',
    },
    {
      id: 'talk', name: '상담 치료', summary: '반복되는 어려움을 의사와 충분히 이야기하고 싶을 때', minutes: 50, image: card('coat'),
      when: '약을 논의하기 전에 상담부터 받을 수 있습니다. 한 번에 한 가지 주제를 다룹니다.',
      steps: ['오늘 다룰 이야기 고르기', '천천히 이야기하기', '일상에서 시도할 방법 찾기'],
      caution: '상담 후 피곤하거나 기분이 가라앉을 수 있습니다. 힘들면 언제든 상담을 멈출 수 있습니다. 전체 상담 기간은 사람마다 다릅니다.',
    },
    {
      id: 'test', name: '심리검사', summary: '의사가 검사를 권했거나 현재 상태를 자세히 알고 싶을 때', minutes: 90, image: card('paper'),
      when: '질문에 말이나 글로 답합니다. 검사 결과는 별도 진료에서 설명드립니다.',
      steps: ['검사 순서 듣기', '조용한 방에서 검사하기', '결과를 들을 진료 날짜 정하기'],
      caution: '검사 하나만으로 진단하지 않습니다. 오래 앉아 있기 힘들면 중간에 쉴 수 있습니다. 안경이나 보청기를 사용하시면 가져와 주세요.',
    },
    {
      id: 'family', name: '가족 상담', summary: '본인이 방문하기 어려워 가족이 먼저 상담할 때', minutes: 40, image: card('cup'),
      when: '걱정스러운 점을 듣고 가족에게 어떻게 말을 꺼낼지 함께 의논합니다.',
      steps: ['걱정되는 일 듣기', '집에서 할 수 있는 것 정하기', '함께 올 방법 이야기하기'],
      caution: '본인 동의 없이 진료 내용을 가족에게 전할 수 없습니다. 약은 본인을 직접 진료한 뒤에 처방합니다.',
    },
  ],
  fees: [
    { name: '상담 치료 50분', price: '미정' },
    { name: '종합심리검사', price: '미정' },
    { name: '가족 상담 40분', price: '미정' },
    { name: '진단서', price: '미정' },
    { name: '진료 확인서', price: '미정' },
  ],
  firstDay: {
    title: '처음 오는 날',
    text: '접수부터 귀가까지 약 1시간이 걸립니다. 접수할 때는 방문 이유를 말씀하지 않으셔도 됩니다.',
    scenes: [
      { name: '문 앞', when: '도착', text: '갈대밭 옆 단층 건물 1층입니다. 입구에 턱이 없어 휠체어와 유아차로 들어올 수 있습니다.', image: wide('house') },
      { name: '접수', when: '5분', text: '접수대에서는 이름과 연락처만 확인합니다.', image: wide('water') },
      { name: '기다리는 자리', when: '10분', text: '다른 분과 마주 앉지 않도록 의자를 모두 창 쪽에 놓았습니다.', ...both('waiting') },
      { name: '혼자 있는 자리', when: '10분', text: '혼자 기다리고 싶다면 접수할 때 말씀해 주세요. 커튼을 칠 수 있는 자리가 하나 있습니다.', ...both('alcove') },
      { name: '번호를 부르면', when: '15분', text: '이름 대신 번호로 부릅니다. 번호를 들으면 진료실로 들어오시면 됩니다.', image: wide('door') },
      { name: '이야기하는 방', when: '15분', text: '미리 적은 메모가 있으면 의사와 함께 읽고 진료를 시작합니다. 한 번에 다 말씀하지 않으셔도 됩니다.', ...both('room') },
      { name: '적는 방', when: '필요할 때', text: '말로 설명하기 어려운 내용은 이곳에서 글로 적을 수 있습니다. 심리검사도 이 방에서 진행합니다.', image: wide('desk') },
      { name: '나가는 길', when: '1시간', text: '다음 방문은 집에 돌아가서 결정하셔도 됩니다.', image: wide('path') },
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
    { title: '말이 잘 안 나오면요?', text: '미리 적은 메모만 보여 주셔도 됩니다. 말없이 앉아 계셔도 괜찮습니다.' },
    { title: '약을 꼭 먹어야 하나요?', text: '약이 필요한지 함께 정합니다. 처방 전에는 복용 이유와 부작용, 약을 줄이는 방법까지 설명드립니다.' },
    { title: '기록은 누가 보나요?', text: '법에서 정한 경우를 제외하고는 본인 동의 없이 다른 사람에게 진료기록을 보여 주지 않습니다.' },
    { title: '누가 같이 가도 되나요?', text: '함께 기다리셔도 좋습니다. 원하시면 진료실에도 같이 들어올 수 있습니다.' },
    { title: '방문이 어려우면 어떻게 하나요?', text: '예약일 전날까지 전화나 문자로 알려 주세요. 이유는 말씀하지 않으셔도 됩니다.' },
  ],
  location: {
    address: '○○시 ○○구 들판길 18, 1층',
    map: wide('map'),
    mapUrl: '',
    x: 61,
    y: 69,
    image: wide('house'),
    guides: [
      { title: '지하철', text: '○○역 3번 출구에서 하천 방향으로 도보 약 8분입니다. 갈대밭 옆 단층 건물을 찾으시면 됩니다.' },
      { title: '주차', text: '건물 뒤에 5대까지 주차할 수 있습니다. 만차 시 맞은편 공영주차장을 이용해 주세요.' },
      { title: '휠체어와 유아차', text: '입구에 턱이 없고 안쪽 문까지 통로가 넓습니다.' },
    ],
  },
  contact: { phone: '010-0000-0000', email: '', owner: '', businessNumber: '', licenseNumber: '' },
}

/** 일하는 요일과 시각. 하루를 빼먹으면 쉬는 날이다. 쉬는 시간과 병원이 쉬는 날은 위의 hours 에서 저절로 뺀다. */
const week = (days: Record<number, [from: number, to: number]>): DoctorInput['week'] =>
  Array.from({ length: 7 }, (_, index) => ({ open: index in days, opensAt: days[index]?.[0] ?? at(10), closesAt: days[index]?.[1] ?? at(19) }))

export const doctors: (DoctorInput & { slug: string })[] = [
  {
    slug: 'seo',
    name: '진료실 A',
    role: '진료 담당',
    line: '가족이 먼저 상담할 수 있습니다.',
    intro: '본인이 방문하기 어려운 경우 가족 상담을 선택해 주세요.',
    photo: null,
    career: [],
    treatmentIds: ['first', 'again', 'talk', 'family'],
    week: week({ 1: [at(10), at(19)], 2: [at(10), at(19)], 3: [at(14), at(21)], 5: [at(10), at(19)] }),
    active: true,
  },
  {
    slug: 'moon',
    name: '진료실 B',
    role: '진료 담당',
    line: '토요일에도 진료합니다.',
    intro: '수면이나 불안에 관한 상담과 복용 중인 약에 대한 진료를 받을 수 있습니다.',
    photo: null,
    career: [],
    treatmentIds: ['first', 'again', 'talk'],
    week: week({ 1: [at(10), at(19)], 3: [at(14), at(21)], 4: [at(10), at(19)], 5: [at(14), at(19)], 6: [at(10), at(14)] }),
    active: true,
  },
  {
    slug: 'lim',
    name: '검사실',
    role: '심리검사 담당',
    line: '심리검사는 90분이 걸립니다.',
    intro: '필요한 경우 중간에 쉬거나 두 번에 나눠 검사할 수 있습니다.',
    photo: null,
    career: [],
    treatmentIds: ['test'],
    week: week({ 2: [at(10), at(19)], 4: [at(10), at(19)], 5: [at(10), at(19)] }),
    active: true,
  },
]

export const questions: (QuestionInput & { id: string })[] = [
  { id: 'contact', label: '어떻게 연락드릴까요?', kind: 'choice', options: ['문자로 부탁드립니다', '전화도 괜찮습니다'], required: false },
  { id: 'discreet', label: '연락할 때 병원 이름을 말해도 될까요?', kind: 'choice', options: ['네', '병원 이름은 빼 주세요'], required: false },
]
