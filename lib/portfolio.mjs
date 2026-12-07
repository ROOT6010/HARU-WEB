export const services = [
  { id: 'base', slug: 'base-panel', label: '하부장 밑판 교체', short: '밑판 교체', detail: '물이 스며들어 들뜨거나 얼룩진 바닥판', cover: 'cabinet-floor' },
  { id: 'dishwasher', slug: 'dishwasher-cabinet', label: '식기세척기장 리폼', short: '식기세척기장', detail: '가전을 뺀 자리에 맞추는 문짝과 서랍', cover: 'three-drawers' },
  { id: 'doors', slug: 'cabinet-doors', label: '싱크대 문짝 교체', short: '문짝 교체', detail: '기존 수납장에 새로 맞추는 주방의 얼굴', cover: 'white-doors' },
  { id: 'upper', slug: 'upper-cabinet', label: '상부장 리폼', short: '상부장 리폼', detail: '창문을 가리던 상부장 구조를 바꿔 창문을 다시 쓸 수 있게', cover: 'upper-window' },
  { id: 'extend', slug: 'counter-extension', label: '싱크대 연장', short: '싱크대 연장', detail: '비어 있는 자리까지 이어 쓰는 조리대', cover: 'extended-kitchen' },
  { id: 'sink', slug: 'sink-bowl', label: '싱크볼 교체', short: '싱크볼 교체', detail: '주방 리폼과 함께 상담할 수 있어요.', cover: 'window-sink', additional: true }
];

// Each image pair was matched against the original client photographs.
const entries = [
  ['extended-kitchen','extend',58,59,'빈 공간까지 이어진 ㄱ자 싱크대','싱크대 오른쪽 끝에 장이 닿지 않는 공간이 있었어요.','하부장과 상판을 벽 쪽까지 이어 조리대가 한 줄로 연결됐어요.'],
  ['three-drawers','dishwasher',43,44,'식기세척기 자리에 들어온 세 칸 서랍','목재색 하부장 사이에 식기세척기가 들어가 있었어요.','가전을 빼고 같은 폭에 세 칸 서랍을 맞췄어요.'],
  ['cabinet-floor','base',25,26,'얼룩진 싱크대 밑판 교체','배수관 아래 바닥판과 뒷면이 만나는 곳에 얼룩이 남아 있었어요.','가운데 기둥과 배관을 두고 양쪽 바닥판을 새로 맞췄어요.'],
  ['corner-doors','doors',7,8,'ㄱ자 주방의 위아래 문짝 교체','기존 문짝을 걷어낸 뒤 상부장 선반과 하부장 안쪽이 드러난 모습이에요.','상부장은 밝은 색, 하부장은 차분한 색의 문짝으로 마무리했어요.'],
  ['white-doors','doors',54,55,'나무색 하부장을 밝은 문짝으로','나무색 문짝과 흰 가전이 조리대 아래 나란히 있었어요.','하부장 앞면을 밝은 색 문짝으로 맞춰 모서리까지 이어지게 했어요.'],
  ['window-sink','sink',69,70,'창가 조리대의 사각 싱크볼','창 아래 조리대에 모서리가 둥근 싱크볼과 수전이 있었어요.','사각 싱크볼과 곧게 뻗은 수전으로 교체했어요.'],
  ['pipe-cutout','base',11,12,'배관 자리를 남긴 하부장 밑판','안쪽 배관 옆으로 밑판에 물자국이 남아 있었어요.','배관을 확인할 수 있도록 뒤쪽을 비워 두고 새 밑판을 맞췄어요.'],
  ['appliance-to-doors','dishwasher',49,50,'빌트인 식기세척기 자리에 양문 수납장','싱크볼과 오븐 사이에 빌트인 식기세척기가 있었어요.','그 자리에 흰색 양문 수납장을 맞춰 넣었어요.'],
  ['straight-kitchen','doors',5,6,'일자 주방을 정돈한 흰색 도어','색과 무늬가 섞인 싱크대에서 기존 도어를 걷어내는 중이었어요.','주방의 위아래 문짝과 서랍 앞면을 밝은 색으로 맞췄어요.'],
  ['manifold-floor','base',9,10,'분배기 아래 얼룩진 밑판 수리','싱크대 안쪽 분배기 앞의 바닥판에 어두운 얼룩이 있었어요.','배관 둘레에 맞춰 밑판을 교체해 수납 공간을 정리했어요.'],
  ['empty-bay','dishwasher',23,24,'서랍 옆 빈자리를 채운 수납장','기존 서랍과 싱크대 사이에 벽과 바닥이 드러나는 공간이 있었어요.','양옆 장의 높이와 손잡이 선에 맞춰 수납장을 넣었어요.'],
  ['slim-sink','sink',1,2,'기존 상판에 맞춘 사각 싱크볼','나무색 하부장 위에 기존 싱크볼과 짧은 수전이 있었어요.','상판 안에 사각 싱크볼을 넣고 높은 수전을 달았어요.'],
  ['end-counter','extend',64,65,'싱크대 끝의 빈자리로 이어진 상판','싱크대 옆에 조리대와 이어지지 않은 공간이 있었어요.','옆 공간으로 상판을 이어 작업할 면을 넓혔어요.'],
  ['drawer-infill','dishwasher',39,40,'가스레인지 아래에 맞춘 서랍장','가스레인지 아래가 비어 주방 바닥이 그대로 보였어요.','빈 폭에 서랍장을 넣어 옆 수납장과 앞선을 맞췄어요.'],
  ['open-pipes','base',21,22,'배관을 따라 맞춘 새 바닥판','기존 밑판 뒷부분과 배수관 주변에 얼룩이 모여 있었어요.','뒤의 배관 자리를 따내고 새 판을 끼워 넣은 모습이에요.'],
  ['dark-tile-sink','sink',71,72,'진회색 타일 주방의 싱크볼 교체','중앙이 굽은 기존 싱크볼에 손잡이가 달린 수전이 있었어요.','직선형 사각 싱크볼과 수전으로 교체했어요.'],
  ['small-bay','dishwasher',73,74,'좁은 빈자리에 맞춘 흰색 도어','상판 아래 한쪽이 비어 벽면과 바닥이 보였어요.','옆 장의 높이에 맞춰 문짝을 달아 빈 곳을 수납 공간으로 바꿨어요.'],
  ['mosaic-sink','sink',19,20,'모자이크 타일 주방의 싱크볼 교체','상판의 기존 싱크볼과 수전을 분리하는 단계예요.','사각 싱크볼과 높이 올라오는 수전을 설치했어요.']
];
const upperWindowCase = {
  id: 'upper-window', service: 'upper', title: '창문을 다시 쓸 수 있게 리폼한 상부장',
  beforeText: '기존 상부장이 창문 앞을 가려 창문을 제대로 쓸 수 없었어요.',
  afterText: '창문이 드러나도록 상부장 구성을 바꿔, 창문을 다시 열고 쓸 수 있게 리폼했어요.'
};
export const cases = [upperWindowCase, ...entries.map(([id, service, before, after, title, beforeText, afterText]) =>
  ({ id, service, before, after, title, beforeText, afterText }))];
export const caseById = Object.fromEntries(cases.map(item => [item.id, item]));
export const serviceById = Object.fromEntries(services.map(item => [item.id, item]));
export const serviceBySlug = Object.fromEntries(services.map(item => [item.slug, item]));
export const servicePath = service => '/services/' + service.slug;
export const photo = (id, stage = 'after', size = 'large') => {
  const extension = id === 'upper-window' ? 'jpg' : 'webp';
  return '/photos/' + id + '-' + stage + (size === 'small' ? '-sm' : '') + '.' + extension;
};
