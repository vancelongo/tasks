import React, { useState } from "react";
import { Button } from "react-bootstrap";

// Define props interfaces for the child components
interface DoublerProps {
    value: number;
    setValue: (newValue: number) => void;
}

interface HalverProps {
    value: number;
    setValue: (newValue: number) => void;
}

function Doubler({ value, setValue }: DoublerProps): React.JSX.Element {
    return (
        <Button
            onClick={() => {
                setValue(2 * value);
            }}
        >
            Double
        </Button>
    );
}

function Halver({ value, setValue }: HalverProps): React.JSX.Element {
    return (
        <Button
            onClick={() => {
                setValue(0.5 * value);
            }}
        >
            Halve
        </Button>
    );
}

export function DoubleHalf(): React.JSX.Element {
    // State is defined in the parent component
    const [value, setValue] = useState<number>(10);

    return (
        <div>
            <h3>Double Half</h3>
            <div>
                The current value is: <span>{value}</span>
            </div>
            {/* Pass both value and setValue as props to children */}
            <Doubler value={value} setValue={setValue}></Doubler>
            <Halver value={value} setValue={setValue}></Halver>
        </div>
    );
}
