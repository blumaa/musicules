import { Card, CardBody, Box, Text } from "@mond-design-system/theme";
import type { Song } from "../../types";
import { getTextLengthProps } from "../../utils";

interface SongTileProps {
  song: Song;
  isSelected: boolean;
  isShaking?: boolean;
  onClick: () => void;
}

export function SongTile({
  song,
  isSelected,
  isShaking,
  onClick,
}: SongTileProps) {
  const textLengthProps = getTextLengthProps(song.title);

  return (
    <Card
      aspectRatio="square"
      isSelected={isSelected}
      shake={isShaking && isSelected}
      onClick={onClick}
      hoverable
      variant="elevated"
    >
      <CardBody>
        <Box
          display="flex"
          flexDirection="column"
          alignItems="center"
          justifyContent="center"
          height="full"
        >
          <Text responsive align="center" {...textLengthProps}>
            {song.title}
          </Text>
        </Box>
      </CardBody>
    </Card>
  );
}
