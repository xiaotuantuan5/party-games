/** 单人游戏：纯前端运行，不需要开房间，最高分存在本机 */

export type SoloGameId = "tarot";

export interface SoloGameMeta {
  id: SoloGameId;
  name: string;
  emoji: string;
  tagline: string;
  tags: string[];
  color: string;
}

export const SOLO_GAMES: Record<SoloGameId, SoloGameMeta> = {
  tarot: {
    id: "tarot",
    name: "塔罗占卜",
    emoji: "🔮",
    tagline: "78 张韦特塔罗，抽牌问问今天的运势",
    tags: ["占卜", "治愈", "单人"],
    color: "#a06eff",
  },
};

export const SOLO_ORDER: SoloGameId[] = ["tarot"];

const bestKey = (id: SoloGameId) => `party.solo.${id}.best`;

export function getBest(id: SoloGameId): number {
  return Number(localStorage.getItem(bestKey(id))) || 0;
}

/** 返回是否破了纪录 */
export function saveBest(id: SoloGameId, score: number): boolean {
  if (score <= getBest(id)) return false;
  localStorage.setItem(bestKey(id), String(score));
  return true;
}
