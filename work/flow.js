
const STATUS = [];

async function respondTo(inbound, res) {

    const {
        to,
        phone,
        message_type,
        text,
        imageUrl,
        location,
        replyId,
        replyTitle,
        name
    } = inbound

    const textLowercase = text?.toLowerCase();
    const userStatus = getStatus(phone);
    // INTRO: Check if replyId or textLowercase matches "intro_X"
    const matchIntro = (replyId || textLowercase || '').match(/^intro_(\d+)$/);

    if (inbound)            console.log('inbound', inbound)
    if (textLowercase)      console.log('textLowercase', textLowercase)
    if (userStatus)         console.log('userStatus', userStatus)

    if (userStatus && userStatus != '') {

        if (userStatus == 'ai') {
            //  User asked a question to the AI
            setStatus(phone, '')
            //  AI bot
            const bot = require('../bots/ai/index')
            await bot.respondQuestion(inbound, res)
        }
        else {
            res.status(200).json({ success: true, message: 'Nothing to do' })
        }

    } else {

        //  HELP
        if (textLowercase == 'help') {
            const bot = require('../bots/fundamentals');
            bot.action('help', inbound, res);
        }

        //  STOP
        else if (textLowercase == 'stop') {
            const bot = require('../bots/fundamentals');
            bot.action('stop', inbound, res);
        }

        //  INTRO
        else if (textLowercase == 'intro' || textLowercase == 'hello' || textLowercase == 'start') {
            const bot = require('../bots/intro')
            bot.action(inbound, res);
        }
        else if (matchIntro) {
            const bot = require('../bots/intro')
            const option = parseInt(matchIntro[1], 10); 
            bot.options(option, inbound, res);
        }
        else {
            res.status(200).json({ success: true, message: 'Nothing to do' })
        }
        
    }
}


//
//  COMMON FUNCTIONS
//

function setStatus(phone, status) {
    const item = STATUS.find((i) => i.phone == phone);
    if (!item) {
        STATUS.push({
            phone, status
        })
    } else {
        item.status = status
    }
    console.log('set status', STATUS)
}

function getStatus(phone) {
    console.log('get status for ' + phone, STATUS)
    const item = STATUS.find((i) => i.phone == phone);
    if (item) {
        return item.status;
    } else {
        return null
    }
}

module.exports = {
    respondTo,
}




