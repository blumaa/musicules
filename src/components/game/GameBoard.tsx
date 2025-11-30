import { Box, Button, Icon, Text } from "@mond-design-system/theme";
import { useGameStore } from "../../store/gameStore";
import { useToast } from "../../providers/useToast";
import { SongGroupCard } from "./SongGroupCard";
import { SongGrid } from "./SongGrid";
import { GameControls } from "./GameControls";
import { GameHeader } from "./GameHeader";
import { MistakesIndicator } from "./MistakesIndicator";
import StatsIcon from "./StatsIcon";
import { useEffect } from "react";
import "./GameBoard.css";

interface GameBoardProps {
  onViewStats?: () => void;
}

export function GameBoard({ onViewStats }: GameBoardProps) {
  const {
    songs,
    foundGroups,
    selectedSongIds,
    mistakes,
    notification,
    gameStatus,
    isShaking,
    puzzleDate,
    selectSong,
    deselectAll,
    submitGuess,
    shuffleSongs,
  } = useGameStore();

  const { showInfo } = useToast();

  const MAX_MISTAKES = 4;
  const MAX_SELECTIONS = 4;

  // Show toast when notification changes
  useEffect(() => {
    if (notification) {
      showInfo(notification);
    }
  }, [notification, showInfo]);

  return (
    <Box>
      <Box display="flex" flexDirection="column" gap="sm">
        <GameHeader
          gameStatus={gameStatus}
          puzzleDate={puzzleDate || undefined}
        />

        {/* Found groups as colored rows */}
        {foundGroups.length > 0 && (
          <div className="found-groups-container">
            {foundGroups.map((group) => (
              <SongGroupCard key={group.id} group={group} />
            ))}
          </div>
        )}

        {/* Remaining song tiles in dynamic grid */}
        {songs.length > 0 && gameStatus === "playing" && (
          <SongGrid
            songs={songs}
            selectedSongIds={selectedSongIds}
            isShaking={isShaking}
            onSelectSong={selectSong}
          />
        )}

        {gameStatus === "playing" ? (
          <MistakesIndicator mistakes={mistakes} maxMistakes={MAX_MISTAKES} />
        ) : (
          onViewStats && (
            <Box display="flex" justifyContent="center">
              <Button variant="ghost" size="sm" onClick={onViewStats}>
                <Box display="flex" flexDirection="column" alignItems="center">
                  <Icon size="lg">
                    <StatsIcon />
                  </Icon>
                  <Text responsive size="xs">
                    Stats
                  </Text>
                </Box>
              </Button>
            </Box>
          )
        )}

        {gameStatus === "playing" && (
          <GameControls
            onSubmit={submitGuess}
            onShuffle={shuffleSongs}
            onDeselect={deselectAll}
            hasSelection={selectedSongIds.length > 0}
            canSubmit={selectedSongIds.length === MAX_SELECTIONS}
          />
        )}
      </Box>
    </Box>
  );
}
