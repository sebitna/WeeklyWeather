export interface CityOption {
  label: string;
  value: string;
}

export const CITY_OPTIONS: CityOption[] = [
  { label: '서울 (Seoul)', value: 'Seoul' },
  { label: '부산 (Busan)', value: 'Busan' },
  { label: '제주 (Jeju)', value: 'Jeju' },
  { label: '인천 (Incheon)', value: 'Incheon' },
  { label: '대구 (Daegu)', value: 'Daegu' },
  { label: '광주 (Gwangju)', value: 'Gwangju' },
  { label: '대전 (Daejeon)', value: 'Daejeon' },
  { label: '울산 (Ulsan)', value: 'Ulsan' },
  { label: '수원 (Suwon)', value: 'Suwon' },
  { label: '춘천 (Chuncheon)', value: 'Chuncheon' },
];

export const DEFAULT_CITY = 'Seoul';
