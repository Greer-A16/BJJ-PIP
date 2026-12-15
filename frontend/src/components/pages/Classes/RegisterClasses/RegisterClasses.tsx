import { useEffect, useState } from 'react';
import { Alert, Button, Calendar } from 'antd';
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';
import type { CalendarResponse } from '../../../../types/scheduled_class';
import { getScheduledClasses } from '../../../../services/scheduledClassService';
import { useNavigate, useParams } from 'react-router-dom';

function RegisterClasses() {
    const [value, setValue] = useState(dayjs());
    const [selectedValue, setSelectedValue] = useState(dayjs());
    const [calendarData, setCalendarData] = useState<CalendarResponse>({});
    const navigate = useNavigate();

    const { gym_id } = useParams();
    const onSelect = (newValue: Dayjs) => {
        setValue(newValue);
        setSelectedValue(newValue);
    };

    const onPanelChange = async (newValue: Dayjs) => {
        setValue(newValue);
        await fetchMonth(newValue);
    };

    const fetchMonth = async (value: Dayjs ) => {

        if (!gym_id) return;

        const data = await getScheduledClasses(
            gym_id,
            value.year(),
            value.month() + 1
        );

        setCalendarData(data);
    };


    useEffect(() => {
        fetchMonth(dayjs());
    }, []);

    const dateCellRender = (
        date: Dayjs
    ) => {

        const key = date.format(
            "YYYY-MM-DD"
        );

        const classes =
            calendarData[key] || [];

        return (
            <div>
                <div>{date.date()}</div>

                {classes.map((c) => (
                    <div
                        key={
                            c.scheduled_class_id +
                            c.start_time
                        }
                        onClick={() =>
                            navigate(
                                `/gym/${gym_id}/class/${c.scheduled_class_id}/date/${key}`
                            )
                        }
                        style={{
                            fontSize: 10,
                            backgroundColor: "#1677ff",
                            color: "white",
                            marginBottom: 2,
                            padding: 2,
                            borderRadius: 4,
                            cursor: "pointer"
                        }}
                    >
                        {c.start_time} {c.name}
                    </div>
                ))}

            </div>
        );
    };
    return(
        <>
            <Alert title={`You selected date: ${selectedValue?.format('YYYY-MM-DD')}`} />
            <Calendar
                value={value}
                onSelect={onSelect}
                onPanelChange={onPanelChange}
                fullCellRender={(current) =>
                    dateCellRender(current)
                }
            />
            <Button>See Classes?</Button>
       </> 
    )
}

export default RegisterClasses