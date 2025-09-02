const { addDays, format } = require('date-fns');

function getTimeSlots(totalSlots = 4) {
    const now = new Date();

    // Start from current hour + 3
    const startHour = (now.getHours() + 3) % 24;

    const slots = [];
    for (let i = 0; i < totalSlots; i++) {
        const slot = new Date(now);
        slot.setHours(startHour, i % 2 === 0 ? 0 : 30, 0, 0);
        slots.push(
            slot.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false })
        );
    }

    return slots;
}

/**
 * Get a formatted date object with:
 * - pretty: "Tuesday, October 14th"
 * - start:  ISO string at 13:00 (1PM) local time
 * - end:    ISO string at 14:00 (2PM) local time
 */
function getFutureDate(daysFromNow = 5, startingHour = "13:00", endingHour = "14:00") {
    const futureDate = addDays(new Date(), daysFromNow);

    // Pretty format like "Tuesday, October 14th"
    const pretty = format(futureDate, 'EEEE, MMMM do');

    // Helper: parse time input (string "HH:mm" or number)
    const parseTime = (time) => {
        if (typeof time === "string") {
            const [h, m] = time.split(":").map(Number);
            return { hours: h, minutes: m || 0 };
        } else if (typeof time === "number") {
            return { hours: time, minutes: 0 };
        }
        throw new Error("Invalid time format, must be 'HH:mm' string or number");
    };

    const { hours: startH, minutes: startM } = parseTime(startingHour);
    const { hours: endH, minutes: endM } = parseTime(endingHour);

    // Clone date and set specific hours/minutes
    const startDate = new Date(futureDate);
    startDate.setHours(startH, startM, 0, 0);

    const endDate = new Date(futureDate);
    endDate.setHours(endH, endM, 0, 0);

    // Format as ISO with timezone offset (e.g. "2024-12-24T13:30:00+02:00")
    const toIsoWithOffset = (date) => {
        const tzOffset = -date.getTimezoneOffset();
        const diff = tzOffset >= 0 ? '+' : '-';
        const pad = (n) => String(Math.floor(Math.abs(n))).padStart(2, '0');
        const offset = `${diff}${pad(tzOffset / 60)}:${pad(tzOffset % 60)}`;
        return `${date.toISOString().slice(0, 19)}${offset}`;
    };

    return {
        pretty,
        start: toIsoWithOffset(startDate),
        end: toIsoWithOffset(endDate),
    };
}

function addMinutes(timeStr, minutesToAdd) {
    const [h, m] = timeStr.split(":").map(Number);
    const date = new Date();
    date.setHours(h, m, 0, 0);
    date.setMinutes(date.getMinutes() + minutesToAdd);
  
    return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

module.exports = {
    sleep,
    getFutureDate,
    getTimeSlots,
    addMinutes,
}