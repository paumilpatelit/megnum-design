// 1. Re-export all Ant Design components, utilities, and types.
//    New Ant Design releases become available automatically after updating `antd`.
export * from 'antd';

// 2. Megnum overrides (explicit named exports shadow `export * from 'antd'`).
export { Button, type ButtonProps } from './overrides';

// 3. Megnum theme and provider.
export { MegnumProvider, type MegnumProviderProps } from './provider';
export { megnumTheme } from './theme';

// 4. Brand-new Megnum-only components.
export { StatusTag, type StatusTagProps, type StatusTagVariant } from './components';
