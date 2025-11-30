import { Box } from "@mond-design-system/theme";
import { SongTile } from "./SongTile";
import type { Song } from "../../types";

interface SongGridProps {
  songs: Song[];
  selectedSongIds: number[];
  isShaking: boolean;
  onSelectSong: (songId: number) => void;
}

export function SongGrid({
  songs,
  selectedSongIds,
  isShaking,
  onSelectSong,
}: SongGridProps) {
  return (
    <Box display="grid" gap="sm" gridTemplateColumns="repeat(4, 1fr)" responsiveWidth>
      {songs.map((song) => (
        <SongTile
          key={song.id}
          song={song}
          isSelected={selectedSongIds.includes(song.id)}
          isShaking={isShaking}
          onClick={() => onSelectSong(song.id)}
        />
      ))}
    </Box>
  );
}
