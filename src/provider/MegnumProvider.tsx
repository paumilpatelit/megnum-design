import React from 'react';
import { ConfigProvider, type ConfigProviderProps, type ThemeConfig } from 'antd';
import { megnumTheme } from '../theme';

export interface MegnumProviderProps extends ConfigProviderProps {
  theme?: ThemeConfig;
}

export const MegnumProvider: React.FC<MegnumProviderProps> = ({
  theme,
  children,
  ...restProps
}) => {
  const mergedTheme: ThemeConfig = {
    ...megnumTheme,
    ...theme,
    token: {
      ...megnumTheme.token,
      ...theme?.token,
    },
    components: {
      ...megnumTheme.components,
      ...theme?.components,
    },
  };

  return (
    <ConfigProvider {...restProps} theme={mergedTheme}>
      {children}
    </ConfigProvider>
  );
};
