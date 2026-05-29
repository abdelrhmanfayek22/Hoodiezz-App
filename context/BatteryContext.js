import React, { createContext, useState, useEffect } from 'react';
import * as Battery from 'expo-battery';

export const BatteryContext = createContext();

export function BatteryProvider({ children }) {
    const [lowBattery, setLowBattery] = useState(false);
    const [batteryLevel, setBatteryLevel] = useState(1);

    useEffect(() => {
        const updateBattery = async () => {
            const level = await Battery.getBatteryLevelAsync();
            setBatteryLevel(level);
            setLowBattery(level < 0.25);
        };

        updateBattery();
        const subscription = Battery.addBatteryLevelListener(({ batteryLevel: level }) => {
            setBatteryLevel(level);
            setLowBattery(level < 0.25);
        });

        return () => {
            subscription.remove();
        };
    }, []);

    return (
        <BatteryContext.Provider value={{ lowBattery, batteryLevel }}>
            {children}
        </BatteryContext.Provider>
    );
}
