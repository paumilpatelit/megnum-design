import { render } from '@testing-library/react';
import { theme } from 'antd';
import { describe, expect, it } from 'vitest';
import { MegnumProvider } from './MegnumProvider';

function TokenProbe() {
  const { token } = theme.useToken();
  return <span data-testid="primary">{token.colorPrimary}</span>;
}

describe('MegnumProvider', () => {
  it('provides the default Megnum primary token', () => {
    const { getByTestId } = render(
      <MegnumProvider>
        <TokenProbe />
      </MegnumProvider>,
    );

    expect(getByTestId('primary')).toHaveTextContent('#1677ff');
  });

  it('merges custom consumer theme tokens over defaults', () => {
    const { getByTestId } = render(
      <MegnumProvider theme={{ token: { colorPrimary: '#00b96b' } }}>
        <TokenProbe />
      </MegnumProvider>,
    );

    expect(getByTestId('primary')).toHaveTextContent('#00b96b');
  });
});
