import React from 'react';
import { Tag, theme, type TagProps } from 'antd';

export type StatusTagVariant = 'success' | 'warning' | 'error' | 'info' | 'neutral';

export interface StatusTagProps extends Omit<TagProps, 'color'> {
  status?: StatusTagVariant;
}

export const StatusTag: React.FC<StatusTagProps> = ({
  status = 'neutral',
  style,
  children,
  ...props
}) => {
  const { token } = theme.useToken();

  const colorMap: Record<StatusTagVariant, string> = {
    success: token.colorSuccess,
    warning: token.colorWarning,
    error: token.colorError,
    info: token.colorInfo,
    neutral: token.colorTextSecondary,
  };

  return (
    <Tag
      {...props}
      color={status === 'neutral' ? undefined : colorMap[status]}
      style={{ borderRadius: token.borderRadiusSM, ...style }}
    >
      {children}
    </Tag>
  );
};
