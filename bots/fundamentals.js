const RcsUtils = require('../work/rcs_utils');
const WEBHOOK = null;

async function action(id, inbound, res) {
    
    if (id == 'stop') {
        const message = `Sorry to see you go 😢. You have been unsubscribed from future RCS messaging. Type 'hello' to opt back in.`
        RcsUtils.sendRCSText(inbound.phone, message, WEBHOOK, () => {
            res.status(200).json({ success: true })
        }) 
    }
    else if (id == 'help') {
        const message = `Type "hello" to start. Type "stop" to stop receving messages.`
        RcsUtils.sendRCSText(inbound.phone, message, WEBHOOK, () => {
            res.status(200).json({ success: true })
        })
    }
    else {
        res.status(200).json({ success: true, message: 'Nothing to do' })
    }
}

module.exports = {
    action,
}