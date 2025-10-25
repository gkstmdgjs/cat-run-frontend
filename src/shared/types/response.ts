/**
 * 고양이 데이터
 */
export type CatData = {
  no: number;
  name: string;
  ip: string;
  highestScore: number;
  highestScoreAt: string;
}
/**
 * 랭킹 데이터
 */
export type RankData = Array<{
  name: string;
  score: number;
  highestScore: number;
}>
/**
 * 웹소켓 고양이 데이터
 */
export type WSCatData = {
  code: string;
  message: string;
  cat: CatData;
  top5Cats: RankData;
  top5ByCat: RankData;
}