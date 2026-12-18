import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MegnumProvider } from '../../provider';
import { StatusTag } from './StatusTag';

describe('StatusTag', () => {
  it('renders status label inside MegnumProvider', () => {
    const { getByText } = render(
      <MegnumProvider>
        <StatusTag status="success">Active</StatusTag>
      </MegnumProvider>,
    );

    expect(getByText('Active')).toBeInTheDocument();
  });
});
