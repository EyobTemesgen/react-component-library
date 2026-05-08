import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './Input';

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = { args: { label: 'Email', placeholder: 'you@example.com' } };
export const WithHelper: Story = { args: { label: 'Username', placeholder: 'eyob_t', helperText: 'Only letters, numbers, and underscores.' } };
export const WithError: Story = { args: { label: 'Password', type: 'password', error: 'Password must be at least 8 characters.' } };
export const WithIcons: Story = { args: { label: 'Search', placeholder: 'Search…', leftAddon: '🔍' } };
export const Disabled: Story = { args: { label: 'Read-only', value: 'Cannot edit', disabled: true } };
