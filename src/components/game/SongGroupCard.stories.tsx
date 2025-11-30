import type { Meta, StoryObj } from '@storybook/react-vite';
import { SongGroupCard } from './SongGroupCard';
import { MockThemeProvider } from '../../../.storybook/MockThemeProvider';

const mockSongs = [
  { id: 1, title: 'Pulp Fiction', year: 1994 },
  { id: 2, title: 'Kill Bill', year: 2003 },
  { id: 3, title: 'Reservoir Dogs', year: 1992 },
  { id: 4, title: 'Django Unchained', year: 2012 },
];

const meta: Meta<typeof SongGroupCard> = {
  title: 'Game/SongGroupCard',
  component: SongGroupCard,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <MockThemeProvider>
        <Story />
      </MockThemeProvider>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof SongGroupCard>;

export const Yellow: Story = {
  args: {
    group: {
      id: '1',
      songs: mockSongs,
      connection: 'Directed by Quentin Tarantino',
      difficulty: 'easy',
      color: 'yellow',
    },
  },
};

export const Green: Story = {
  args: {
    group: {
      id: '2',
      songs: mockSongs,
      connection: 'Songs featuring revenge themes',
      difficulty: 'medium',
      color: 'green',
    },
  },
};

export const Blue: Story = {
  args: {
    group: {
      id: '3',
      songs: mockSongs,
      connection: 'Non-linear storytelling',
      difficulty: 'hard',
      color: 'blue',
    },
  },
};

export const Purple: Story = {
  args: {
    group: {
      id: '4',
      songs: mockSongs,
      connection: 'Songs with memorable soundtracks',
      difficulty: 'hardest',
      color: 'purple',
    },
  },
};

export const LongConnection: Story = {
  args: {
    group: {
      id: '5',
      songs: mockSongs,
      connection: 'Songs that feature characters who undergo significant moral transformations throughout the narrative',
      difficulty: 'hard',
      color: 'blue',
    },
  },
};

export const AllColors: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <SongGroupCard
        group={{
          id: '1',
          songs: mockSongs,
          connection: 'Easy - Yellow',
          difficulty: 'easy',
          color: 'yellow',
        }}
      />
      <SongGroupCard
        group={{
          id: '2',
          songs: mockSongs,
          connection: 'Medium - Green',
          difficulty: 'medium',
          color: 'green',
        }}
      />
      <SongGroupCard
        group={{
          id: '3',
          songs: mockSongs,
          connection: 'Hard - Blue',
          difficulty: 'hard',
          color: 'blue',
        }}
      />
      <SongGroupCard
        group={{
          id: '4',
          songs: mockSongs,
          connection: 'Hardest - Purple',
          difficulty: 'hardest',
          color: 'purple',
        }}
      />
    </div>
  ),
};
