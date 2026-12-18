import React from 'react';
import { Checkbox } from 'megnum-design';
import type { CheckboxProps } from 'megnum-design';

const onChange: CheckboxProps['onChange'] = (e) => {
  console.log(`checked = ${e.target.checked}`);
};

const App: React.FC = () => <Checkbox onChange={onChange}>Checkbox</Checkbox>;

export default App;
