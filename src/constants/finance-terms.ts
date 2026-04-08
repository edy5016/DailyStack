export interface FinanceTerm {
  term: string
  description: string
}

export const financeTerms: FinanceTerm[] = [
  { term: '복리', description: '원금뿐 아니라 이자에도 이자가 붙는 방식. 기간이 길수록 단리 대비 수익 차이가 커집니다.' },
  { term: '단리', description: '원금에만 이자가 붙는 방식. 예: 원금 100만원, 연 5% → 매년 5만원 이자.' },
  { term: 'ROI', description: 'Return on Investment(투자 수익률). (수익 - 투자금) / 투자금 × 100으로 계산합니다.' },
  { term: '원리금균등상환', description: '매월 동일한 금액(원금+이자)을 상환하는 방식. 초기에 이자 비중이 높고, 후반에 원금 비중이 높아집니다.' },
  { term: '원금균등상환', description: '매월 동일한 원금을 상환하고, 이자는 잔액에 따라 줄어드는 방식. 초기 상환 부담이 크지만 총 이자가 적습니다.' },
  { term: '만기일시상환', description: '대출 기간 동안 이자만 납부하고, 만기일에 원금 전액을 한 번에 상환하는 방식.' },
  { term: '실수령액', description: '급여에서 4대보험료와 소득세를 공제한 후 실제로 받는 금액.' },
  { term: '4대보험', description: '국민연금, 건강보험, 장기요양보험, 고용보험을 통칭합니다. 근로자와 사업주가 각각 부담합니다.' },
  { term: '비과세', description: '세금이 부과되지 않는 소득 부분. 식대(월 20만원 한도) 등이 해당됩니다.' },
  { term: '부가가치세', description: '재화나 용역의 생산·유통 과정에서 부가되는 가치에 대한 세금. 한국은 10%입니다.' },
  { term: '공급가액', description: '부가가치세를 제외한 순수 물건/서비스 가격.' },
  { term: '과세표준', description: '세금을 매기는 기준이 되는 금액. 총급여에서 각종 공제를 차감한 금액입니다.' },
]
