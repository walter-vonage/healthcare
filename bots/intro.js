const Config = require('../config');
const RcsUtils = require('../work/rcs_utils');
const Utils = require('../utils');
const WEBHOOK = null;

const gpLat = 51.33894161561803;
const gpLon = -1.7637663444150826

const now = new Date();
let thisHour = now.getHours();

let todayIn4Hours = Utils.getFutureDate(0, (thisHour + 4), (thisHour + 5));

let tomorrowIn4Hows = Utils.getFutureDate(1);

let futureDate2 = Utils.getFutureDate(2);
let nextDay2 = futureDate2.pretty;

let futureDate3 = Utils.getFutureDate(3);
let nextDay3 = futureDate3.pretty;

const hours = Utils.getTimeSlots(4);

const USER_DATA = [];

async function action(inbound, res) {
    
    const futureDate = Utils.getFutureDate(5, "13:00", "13:30");
    const pretty = futureDate.pretty;
    const from = futureDate.start;
    const to = futureDate.end;

    const gpAddress = '18 High St, Pewsey SN9 5AQ'


    const card = {
        "title": "Appointment",
        "description": "Hi there, thanks for booking a GP appointment at the the surgery we look for to seeing you on " + pretty + " at 10am",
        "media": {
            "height": "TALL",
            "contentInfo": {
                "fileUrl": Config.data.SERVER + "/gp.jpg",
                "forceRefresh": "false"
            }
        },
        "suggestions": [
            {
                "action": {
                    "text": "Add to Calendar",
                    "postbackData": "intro_1",
                        "fallbackUrl": "https://www.google.com/calendar",
                        "createCalendarEventAction": {
                            "startTime": from,
                            "endTime": to,
                            "title": "GP apointment",
                            "description": "Appointment at " + gpAddress
                        }
                }
            },
            {
                "action": {
                    "text": "Directions",
                    "postbackData": "intro_2",
                    "fallbackUrl": "https://maps.app.goo.gl/CwMtiT1XWJ6XycTj7",
                    "viewLocationAction": {
                        "latLong": {
                            "latitude": gpLat, 
                            "longitude": gpLon
                        },
                        "label": "Surgery"
                    }
                }
            },
            {
                "reply": {
                    "text": "Change Apointment",
                    "postbackData": "intro_3",
                }
            },
        ],
    };
    RcsUtils.sendRCSCard(inbound.phone, card, WEBHOOK, () => {
        res.status(200).json({ success: true })
    })

}

async function options(id, inbound, res) {

    if (id == 3) {
        //  Change Appointment
        const message = `No problem, we can get this apoinment changed or cancelled for you which would you like to do`
        const buttons = [
            {
                "reply": {
                    "text": "Change",
                    "postbackData": "intro_4",
                }
            },            
            {
                "reply": {
                    "text": "Cancel",
                    "postbackData": "intro_5",
                }
            },            
        ]
        RcsUtils.sendRCSButtons(inbound.phone, message, buttons, WEBHOOK, () => {
            res.status(200).json({ success: true })
        })
    }
    else if (id == 4) {
        //  Change                
        const message = `Ok we can get that changed for you now what date works best for you?`
        const buttons = [
            {
                "reply": {
                    "text": "Today",
                    "postbackData": "intro_6",
                }
            },            
            {
                "reply": {
                    "text": "Tomorrow",
                    "postbackData": "intro_7",
                }
            },            
            {
                "reply": {
                    "text": nextDay2,
                    "postbackData": "intro_8",
                }
            },            
            {
                "reply": {
                    "text": nextDay3,
                    "postbackData": "intro_9",
                }
            },            
            {
                "reply": {
                    "text": "Other",
                    "postbackData": "intro_10",
                }
            },            
        ]
        RcsUtils.sendRCSButtons(inbound.phone, message, buttons, WEBHOOK, () => {
            res.status(200).json({ success: true })
        })
    }
    else if (id == 5) {
        //  Cancel
        const message = `Ok, we've cancelled that for you now. If you need us iun the future you can message us here visit us online or indeed giove us a call`
        const buttons = [
            {
                "action": {
                    "text": "Vonge RCS website",
                    "postbackData": "vonage_websie",
                    "openUrlAction": {
                        "url": "https://www.vonage.co.uk/communications-apis/messages/features/rcs/"
                    }
                }
            },            
            {
                "reply": {
                    "text": "Call us",
                    "postbackData": "call_vonage",
                    "dialAction": {
                        "phoneNumber": "+447375637447"
                    }
                }
            },            
        ]
        RcsUtils.sendRCSButtons(inbound.phone, message, buttons, WEBHOOK, () => {
            res.status(200).json({ success: true })
        })
    }
    else if (id == 6) {
        //  Change - Today
        setUserInfo(inbound.phone, { day: 'Today' })
        const date = todayIn4Hours.pretty;
        await sendDates(res, inbound, date, hours);        
    }
    else if (id == 7) {
        //  Change - Tomorrow
        setUserInfo(inbound.phone, { day: 'Tomorrow' })
        const date = tomorrowIn4Hows.pretty;
        await sendDates(res, inbound, date, hours);        
    }
    else if (id == 8) {
        //  Change - Next Day 2
        setUserInfo(inbound.phone, { day: 'Day 2' })
        const date = futureDate2.pretty;
        await sendDates(res, inbound, date, hours);
    }
    else if (id == 9) {
        //  Change - Next Day 3
        setUserInfo(inbound.phone, { day: 'Day 3' })
        const date = futureDate3.pretty;
        await sendDates(res, inbound, date, hours);
    }
    else if (id == 10) {
        //  Change - Other
        RcsUtils.sendRCSText(inbound.to, 'Missing flow for Other', WEBHOOK, () => {
            res.status(200).json({ success: true })
        })
    }
    else if (id == 11 || id == 12 || id == 13 || id == 14) {

        if (id == 11) {
            //  rebuild with hours[0]
            thisHour = hours[0];
        } else if (id == 12) {
            //  rebuild with hours[1]
            thisHour = hours[1];
        } else if (id == 13) {
            //  rebuild with hours[2]
            thisHour = hours[2];
        } else if (id == 14) {
            //  rebuild with hours[3]
            thisHour = hours[3];
        }
        console.log('thisHour', thisHour)
        const hourTo = Utils.addMinutes(thisHour, 30);
        todayIn4Hours = Utils.getFutureDate(0, thisHour, hourTo); 
        tomorrowIn4Hows = Utils.getFutureDate(1, thisHour, hourTo);
        futureDate2 = Utils.getFutureDate(2, thisHour, hourTo);
        nextDay2 = futureDate2.pretty;            
        futureDate3 = Utils.getFutureDate(3, thisHour, hourTo);
        nextDay3 = futureDate3.pretty;
        
        //  Change - (It can be: Today, Tomorrow, etc) - hour[0]
        const userData = getUserInfo(inbound.phone);
        let date = todayIn4Hours;   //  Today
        if (userData && userData.day == 'Tomorrow') date = tomorrowIn4Hows;
        if (userData && userData.day == 'Day 2') date = futureDate2;
        if (userData && userData.day == 'Day 3') date = futureDate3;
        const pretty = date.pretty;
        const start = date.start;
        const end = date.end;
        await allBooked(res, inbound, pretty, start, end, thisHour);
    }
    else if (id == 15) {
        //  Change - (It can be: Today, Tomorrow, etc) - Other
        RcsUtils.sendRCSText(inbound.to, 'Missing flow for Other', WEBHOOK, () => {
            res.status(200).json({ success: true })
        })
    }
    else {
        res.status(200).json({ success: true, message: 'Nothing to do' })
    }

}



async function sendDates(res, inbound, date, hours) {
    const message = `Thank these are the times we have avaible on ${date}`
    const buttons = [
        {
            "reply": {
                "text": hours[0],
                "postbackData": "intro_11",
            }
        },            
        {
            "reply": {
                "text": hours[1],
                "postbackData": "intro_12",
            }
        },            
        {
            "reply": {
                "text": hours[2],
                "postbackData": "intro_13",
            }
        },            
        {
            "reply": {
                "text": hours[3],
                "postbackData": "intro_14",
            }
        },            
        {
            "reply": {
                "text": "Other",
                "postbackData": "intro_15",
            }
        },            
    ]
    RcsUtils.sendRCSButtons(inbound.phone, message, buttons, WEBHOOK, () => {
        res.status(200).json({ success: true })
    })
}



async function allBooked(res, inbound, pretty, start, end, hour) {

    //  Inform about the scheduling
    const message = `Great. That's all booked for you now. Here's your new appoinment`;
    RcsUtils.sendRCSText(inbound.phone, message, WEBHOOK, () => {
        console.log('Change - All Booked')
    })

    await Utils.sleep(1000);

    //  Send card with follow up options
    const card = {
        "title": "Appointment",
        "description": "Thanks for booking a GP appointment at the the surgery we look for to seeing you on " + pretty + " at " + hour,
        "media": {
            "height": "TALL",
            "contentInfo": {
                "fileUrl": Config.data.SERVER + "/gp.jpg",
                "forceRefresh": "false"
            }
        },
        "suggestions": [
            {
                "action": {
                    "text": "Add to Calendar",
                    "postbackData": "add_to_cal",
                    "fallbackUrl": "https://www.google.com/calendar",
                    "createCalendarEventAction": {
                        "startTime": start,
                        "endTime": end,
                        "title": "Your GP Appointment",
                        "description": "Scheduled from RCS"
                    }
                }
            },
            {
                "action": {
                    "text": "Directions",
                    "postbackData": "intro_2",
                    "fallbackUrl": "https://maps.app.goo.gl/J9eXnmtcfo4hFtdA7",
                    "viewLocationAction": {
                        "latLong": {
                            "latitude": gpLat,
                            "longitude": gpLon
                        },
                        "label": "Surgery"
                    }
                }
            },
            {
                "reply": {
                    "text": "Change Appointment",
                    "postbackData": "intro_3"
                }
            },
        ],
    }
    RcsUtils.sendRCSCard(inbound.phone, card, WEBHOOK, () => {
        res.status(200).json({ success: true })
    })
}



//
//  COMMON FUNCTIONS
//

function setUserInfo(phone, data) {
    const item = USER_DATA.find((i) => i.phone == phone);
    if (!item) {
        USER_DATA.push({
            phone, data
        })
    } else {
        item.data = data
    }
    console.log('set data', USER_DATA)
}

function getUserInfo(phone) {
    console.log('get data for ' + phone, USER_DATA)
    const item = USER_DATA.find((i) => i.phone == phone);
    if (item) {
        return item.data;
    } else {
        return null
    }
}

module.exports = {
    action,
    options,
}