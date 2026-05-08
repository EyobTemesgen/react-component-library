import type { Meta, StoryObj } from '@storybook/react';
import { Spinner } from './Spinner';

const meta: Meta<typeof Spinner> = { title: 'Components/Spinner', component: Spinner, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof Spinner>;

export const Default: Story = {};
export const Small:   Story = { args: { size: 'sm' } };
export const Large:   Story = { args: { size: 'lg' } };
export const Colored: Story = { args: { color: '#16a34a', size: 'md' } };

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
      {(['xs','sm','md','lg'] as const).map(s => <Spinner key={s} size={s} />)}
    </div>
  ),
};
