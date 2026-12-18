import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Button } from './Button';

describe('Button (Megnum override)', () => {
  it('renders an Ant Design button with Megnum tone class', () => {
    const { getByRole } = render(
      <Button type="primary" tone="brand">
        Save
      </Button>,
    );

    const btn = getByRole('button', { name: 'Save' });
    expect(btn).toBeInTheDocument();
    expect(btn).toHaveClass('ant-btn');
    expect(btn).toHaveClass('mg-btn-brand');
  });
});
