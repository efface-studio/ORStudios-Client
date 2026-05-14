import type { Game } from '@/content/games';
import { GameCard } from './GameCard';

export function GamesGrid({ games }: { games: Game[] }) {
  if (games.length === 0) return null;
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {games.map((game, i) => (
        <GameCard key={game.slug} game={game} index={i} />
      ))}
    </div>
  );
}
