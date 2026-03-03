import React, { useState } from "react";
import { Button } from "react-bootstrap";

export function CycleHoliday(): React.JSX.Element {
    // Define the 5 holidays with emojis
    type Holiday = "🎃" | "🦃" | "🎄" | "🐇" | "🎆";

    const [holiday, setHoliday] = useState<Holiday>("🎃");

    // Alphabetical order (by the name of the holiday)
    const alphabeticalTransitions: Record<Holiday, Holiday> = {
        "🎃": "🎄", // Halloween -> Christmas
        "🎄": "🐇", // Christmas -> Easter
        "🐇": "🎆", // Easter -> Independence Day
        "🎆": "🦃", // Independence Day -> Thanksgiving
        "🦃": "🎃", // Thanksgiving -> Halloween
    };

    // Year order (by when they occur in the calendar)
    const yearTransitions: Record<Holiday, Holiday> = {
        "🐇": "🎆", // Easter (March/April) -> Independence Day (July)
        "🎆": "🎃", // Independence Day (July) -> Halloween (Oct)
        "🎃": "🦃", // Halloween (Oct) -> Thanksgiving (Nov)
        "🦃": "🎄", // Thanksgiving (Nov) -> Christmas (Dec)
        "🎄": "🐇", // Christmas (Dec) -> Easter (March/April)
    };

    return (
        <div>
            <div>Holiday: {holiday}</div>
            <Button
                onClick={() => {
                    setHoliday(alphabeticalTransitions[holiday]);
                }}
            >
                Advance by Alphabet
            </Button>
            <Button
                onClick={() => {
                    setHoliday(yearTransitions[holiday]);
                }}
            >
                Advance by Year
            </Button>
        </div>
    );
}
