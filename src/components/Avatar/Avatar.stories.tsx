import type { Meta, StoryObj } from '@storybook/react';
import { Avatar } from './Avatar';

const meta: Meta<typeof Avatar> = { title: 'Components/Avatar', component: Avatar, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof Avatar>;

export const WithInitials: Story = { args: { name: 'Eyob Temesgen', size: 'md' } };
export const Online:  Story = { args: { name: 'Alice Martin',  size: 'md', status: 'online' } };
export const Away:    Story = { args: { name: 'Bob Chen',      size: 'md', status: 'away' } };
export const Offline: Story = { args: { name: 'Clara Johnson', size: 'md', status: 'offline' } };

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      {(['xs','sm','md','lg','xl'] as const).map(s => <Avatar key={s} name="Eyob Temesgen" size={s} />)}
    </div>
  ),
};

export const Group: Story = {
  render: () => (
    <div style={{ display: 'flex' }}>
      {['Alice Martin','Bob Chen','Clara Johnson','David Kim'].map((n, i) => (
        <div key={n} style={{ marginLeft: i ? -10 : 0, zIndex: 4 - i }}>
          <Avatar name={n} size="md" />
        </div>
      ))}
    </div>
  ),
};
