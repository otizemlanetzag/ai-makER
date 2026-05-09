/**
 * Persistent Data Logger for Micro:bit V2
 */
//% color="#d45500" icon="\uf1c0" block="אוגר נתונים קבוע"
namespace persistentLogger {

    /**
     * שמירת נתון בזיכרון הקבוע של המיקרוביט
     * @param value הערך לשמירה
     * @param col מספר העמודה
     * @param row מספר השורה
     */
    //% block="שמור קבוע: ערך %value בעמודה %col שורה %row"
    export function saveToFlash(value: string, col: number, row: number): void {
        let key = "R" + row + "C" + col;
        settings.writeString(key, value);
    }

    /**
     * שליפת נתון מהזיכרון הקבוע (בלוק עגול)
     * @param col מספר העמודה
     * @param row מספר השורה
     */
    //% block="קרא מקבוע: עמודה %col שורה %row"
    //% blockId=get_from_flash
    export function getFromFlash(col: number, row: number): string {
        let key = "R" + row + "C" + col;
        let res = settings.readString(key);
        return res ? res : ""; // מחזיר ריק אם המקום ריק
    }
}
