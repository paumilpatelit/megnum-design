import React from 'react';
import type { TimePickerProps } from 'megnum-design';
import { TimePicker } from 'megnum-design';

const onChange: TimePickerProps['onChange'] = (time, timeString) => {
  console.log(time, timeString);
};

const App: React.FC = () => <TimePicker onChange={onChange} needConfirm />;

export default App;
