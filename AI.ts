/**
 * Smart Predictive AI with Noise Filtering
 */
//% color="#03AA74" icon="\uf110" block="Smart AI"
namespace smartAI {
    let dataHistory: number[] = [];
    let MAX_HISTORY = 10;
    let threshold = 5; // ברירת מחדל לסף רגישות

    /**
     * מגדיר את סף הרגישות (כמה המדידה צריכה להשתנות כדי שה-AI יתייחס אליה)
     * @param value הסף (למשל 5)
     */
    //% block="AI set sensitivity threshold %value"
    export function setThreshold(value: number): void {
        threshold = value;
    }

    /**
     * אוסף מדידה רק אם היא משמעותית מספיק מעבר לסף הרגישות
     */
    //% block="AI collect filtered data %value"
    export function collectData(value: number): void {
        if (dataHistory.length === 0) {
            dataHistory.push(value);
            return;
        }

        let lastValue = dataHistory[dataHistory.length - 1];
        // בדיקה האם השינוי גדול מסף הרגישות (בערך מוחלט)
        if (Math.abs(value - lastValue) >= threshold) {
            dataHistory.push(value);
            if (dataHistory.length > MAX_HISTORY) {
                dataHistory.shift();
            }
        }
    }

    /**
     * חיזוי הערך הבא על בסיס המגמה שנלמדה
     */
    //% block="AI predict next value"
    export function predict(): number {
        let n = dataHistory.length;
        if (n < 2) return n === 1 ? dataHistory[0] : 0;

        let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;
        for (let i = 0; i < n; i++) {
            sumX += i;
            sumY += dataHistory[i];
            sumXY += i * dataHistory[i];
            sumXX += i * i;
        }

        let denominator = (n * sumXX - sumX * sumX);
        if (denominator == 0) return dataHistory[n - 1];

        let slope = (n * sumXY - sumX * sumY) / denominator;
        let intercept = (sumY - slope * sumX) / n;

        return Math.round(slope * n + intercept);
    }

    /**
     * איפוס הזיכרון
     */
    //% block="AI reset memory"
    export function reset(): void {
        dataHistory = [];
    }
}

/**
* Use this file to define custom functions and blocks.
* Read more at https://makecode.microbit.org/blocks/custom
*/

enum MyEnum {
    //% block="one"
    One,
    //% block="two"
    Two
}

/**
 * Custom blocks
 */
//% weight=100 color=#0fbc11 icon=""
namespace custom {
    /**
     * TODO: describe your function here
     * @param n describe parameter here, eg: 5
     * @param s describe parameter here, eg: "Hello"
     * @param e describe parameter here
     */
    //% block
    export function foo(n: number, s: string, e: MyEnum): void {
        // Add code here
    }

    /**
     * TODO: describe your function here
     * @param value describe value here, eg: 5
     */
    //% block
    export function fib(value: number): number {
        return value <= 1 ? value : fib(value -1) + fib(value - 2);
    }
}
