/**
 * Data Logger Extension - No Extensions Needed
 */
//% color="#275f6d" icon="\uf1c0" block="Data Logger"
namespace dataLogger {
    let ramStorage: string[][] = [];

    export enum StorageType {
        //% block="RAM"
        RAM,
        //% block="Flash (V2)"
        Flash
    }

    // פונקציות פנימיות לגישה לזיכרון ללא תלות בהרחבות חיצוניות
    /**
     * @shim=settings::writeString
     */
    function flashWrite(key: string, value: string): void { }

    /**
     * @shim=settings::readString
     */
    function flashRead(key: string): string { return "" }

    /**
     * @shim=settings::remove
     */
    function flashRemove(key: string): void { }

    /**
     * Save a value to the table
     */
    //% block="save value %value to col %col row %row in %type"
    //% weight=100
    export function logData(value: string, col: number, row: number, type: StorageType): void {
        if (type == StorageType.RAM) {
            if (!ramStorage[row]) ramStorage[row] = [];
            ramStorage[row][col] = value;
        } else {
            let key = "R" + row + "C" + col;
            flashWrite(key, value);
        }
    }

    /**
     * Read text from the table
     */
    //% block="text from col %col row %row in %type"
    //% weight=90
    export function getData(col: number, row: number, type: StorageType): string {
        if (type == StorageType.RAM) {
            if (ramStorage[row] && ramStorage[row][col] !== undefined) {
                return ramStorage[row][col];
            }
        } else {
            let key = "R" + row + "C" + col;
            let res = flashRead(key);
            return res ? res : "";
        }
        return "";
    }

    /**
     * Read a number from the table
     */
    //% block="number from col %col row %row in %type"
    //% weight=80
    export function getNumData(col: number, row: number, type: StorageType): number {
        let val = getData(col, row, type);
        let num = parseFloat(val);
        return isNaN(num) ? 0 : num;
    }

    /**
     * Clear the chosen storage
     */
    //% block="clear all data in %type"
    //% weight=10
    export function clearData(type: StorageType): void {
        if (type == StorageType.RAM) {
            ramStorage = [];
        } else {
            // ניקוי ידני של תאים נפוצים (דוגמה ל-10 שורות ו-5 עמודות)
            for (let r = 0; r < 10; r++) {
                for (let c = 0; c < 5; c++) {
                    flashRemove("R" + r + "C" + c);
                }
            }
        }
    }
}
