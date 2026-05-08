import type { Meta, StoryObj } from '@storybook/react';
import { Card } from './Card';
import { Badge } from '../Badge/Badge';
import { Button } from '../Button/Button';

const meta: Meta<typeof Card> = { title: 'Components/Card', component: Card, tags: ['autodocs'] };
export default meta;
type Story = StoryObj<typeof Card>;

export const Simple: Story = {
  args: { children: 'This is a basic card with some body content.' },
};

export const WithHeader: Story = {
  args: {
    header: 'User Profile',
    children: 'Card body content goes here.',
    footer: 'Last updated 2 hours ago',
  },
};

export const Clickable: Story = {
  args: {
    header: 'Click me',
    children: 'This card has a hover effect and acts as a button.',
    onClick: () => alert('Card clicked!'),
  },
};

export const RichContent: Story = {
  render: () => (
    <Card
      header={<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        Monthly Summary <Badge variant="success" dot>Active</Badge>
      </div>}
      footer={<div style={{ display: 'flex', justifyContent: 'flex-end' }}><Button size="sm">View Details</Button></div>}
      style={{ maxWidth: 380 }}
    >
      <p style={{ fontSize: 14, color: '#374151', lineHeight: 1.6 }}>
        Revenue grew by 8.2% this month. Active users are up 12% compared to last month.
      </p>
    </Card>
  ),
};
