import { useState } from 'react';
import { Alert, Button, Calendar } from 'antd';
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';

function RegisterClasses() {
    const [value, setValue] = useState(() => dayjs('2017-01-25'));
    const [selectedValue, setSelectedValue] = useState(() => dayjs('2017-01-25'));
    
    const onSelect = (newValue: Dayjs) => {
        setValue(newValue);
        setSelectedValue(newValue);
    };

    const onPanelChange = (newValue: Dayjs) => {
        setValue(newValue);
    };

    return(
        <>
            <Alert title={`You selected date: ${selectedValue?.format('YYYY-MM-DD')}`} />
            <Calendar value={value} onSelect={onSelect} onPanelChange={onPanelChange}/>
            <Button>See Classes?</Button>
       </> 
    )
}

export default RegisterClasses