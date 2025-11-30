import type { Meta, StoryObj } from "@storybook/react-vite";
import { SongTile } from "./SongTile";
import type { Song } from "../../types";

const mockSong: Song = {
  id: 1,
  title: "The Shawshank Redemption",
  year: 1994,
};

const meta: Meta<typeof SongTile> = {
  title: "Game/SongTile",
  component: SongTile,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    isSelected: { control: "boolean" },
    isShaking: { control: "boolean" },
    onClick: { action: "clicked" },
  },
};

export default meta;
type Story = StoryObj<typeof SongTile>;

export const Default: Story = {
  args: {
    song: mockSong,
    isSelected: false,
    isShaking: false,
  },
};

export const Selected: Story = {
  args: {
    song: mockSong,
    isSelected: true,
    isShaking: false,
  },
};

export const Shaking: Story = {
  args: {
    song: mockSong,
    isSelected: true,
    isShaking: true,
  },
};

// Normal text: ≤12 characters (no special props)
export const NormalText: Story = {
  args: {
    song: {
      id: 2,
      title: "The Matrix", // 10 characters
      year: 1999,
    },
    isSelected: false,
    isShaking: false,
  },
};

// Long text: >12 and ≤20 characters (isLongText prop)
export const LongText: Story = {
  args: {
    song: {
      id: 3,
      title: "Jurassic Park", // 13 characters
      year: 1993,
    },
    isSelected: false,
    isShaking: false,
  },
};

// Really long text: >20 characters (isReallyLongText prop)
export const ReallyLongText: Story = {
  args: {
    song: {
      id: 4,
      title: "The Shawshank Redemption", // 24 characters
      year: 1994,
    },
    isSelected: false,
    isShaking: false,
  },
};

