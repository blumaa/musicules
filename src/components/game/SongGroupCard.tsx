import { Box, Card, Heading, Text } from "@mond-design-system/theme";
import type { Group } from "../../types";
import "./SongGroupCard.css";
import { getTextLengthProps } from "../../utils";
interface SongGroupCardProps {
  group: Group;
}

export function SongGroupCard({ group }: SongGroupCardProps) {
  const textLengthProps = getTextLengthProps(group.connection);
  return (
    <Card className={`song-group-card ${group.color}`}>
      <Box
        display="flex"
        flexDirection="column"
        paddingRight="2"
        paddingLeft="2"
        paddingTop="1"
        paddingBottom="1"
        alignItems="center"
        justifyContent="center"
        height="full"
      >
        <Heading
          level={3}
          responsive
          color="black.900"
          {...textLengthProps}
        >
          {group.connection}
        </Heading>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "4px",
            rowGap: "1px",
          }}
        >
          {group.songs.map((song, index) => {
            return (
              <Text key={song.id} responsive color="black.900">
                {song.title}
                {index < group.songs.length - 1 && ", "}
              </Text>
            );
          })}
        </div>
      </Box>
    </Card>
  );
}
