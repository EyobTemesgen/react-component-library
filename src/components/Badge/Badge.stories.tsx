import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from './Badge';

const meta: Meta<typeof Badge> = { title: 'Components/Badge', component: Badge, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = { args: { children: 'Default' } };
export const Success: Story = { args: { children: 'Active',  variant: 'success', dot: true } };
export const Warning: Story = { args: { children: 'Pending', variant: 'warning', dot: true } };
export const Danger:  Story = { args: { children: 'Blocked', variant: 'danger',  dot: true } };
export const Info:    Story = { args: { children: 'Beta',    variant: 'info' } };

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
      <Badge>Default</Badge>
      <Badge variant="success" dot>Active</Badge>
      <Badge variant="warning" dot>Pending</Badge>
      <Badge variant="danger"  dot>Blocked</Badge>
      <Badge variant="info">Beta</Badge>
      <Badge variant="success" size="sm">Small</Badge>
    </div>
  ),
};
