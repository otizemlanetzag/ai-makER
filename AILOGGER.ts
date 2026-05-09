/**
 * הרחבה לגישה ישירה לאוגר הנתונים המובנה
 */
//% color="#008080" icon="\uf1c0" block="אוגר נתונים V2"
namespace customDataLog {

    /**
     * קריאת טקסט מתא ספציפי בזיכרון המובנה
     * @param column שם העמודה (טקסט)
     * @param row מספר השורה
     */
    //% block="ערך בעמודה %column שורה %row"
    //% weight=100
    export function getLoggedValue(column: string, row: number): string {
        // ב-V2 הנתונים נשמרים כהגדרות מערכת תחת שמות העמודות
        let key = column + row;
        let val = control.settingsReadString(key);
        return val ? val : "";
    }

    /**
     * החלף את יעד האגירה בין RAM לזיכרון קבוע
     * @param toFlash אם אמת, ישמור לזיכרון הקבוע
     */
    //% block="הפעל שמירה לזיכרון מובנה: %toFlash"
    //% weight=90
    export function setStorageMode(toFlash: boolean): void {
        if (toFlash) {
            datalogger.includeTimestamp(FlashLogTimeFormat.None);
            datalogger.mirrorToSerial(false);
        }
    }
}
