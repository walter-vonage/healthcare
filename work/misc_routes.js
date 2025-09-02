const axios = require('axios');
const RcsUtils = require('./rcs_utils');
const Config = require('../config')

function action(app) {

    // Root
    app.get('/', async (req, res) => {
        res.send('Welcome to ' + Config.data.TITLE + '!');
    })

    // Send RCS message to any number
    app.get('/send/:phone', async (req, res) => {
        const phone = req.params.phone;
        if (phone) {
            RcsUtils.sendRCSText(phone, `Welcome to ${Config.data.TITLE}! 

Keywords are: 

- "intro", "hello" or "start" to start the conversation.
- "help" for instructions. 
- "stop" to stop receiving messages.`, null, () => {
                res.send('You should have a RCS message in this number now.')
            })
        } else {
            res.status(200).json({ success: false, message: 'No phone provided' });
        }
    })
    
}

function generateJWT() {
    if (Config.data.DEV) {
        return Config.data.JWT;
    } else {
        return tokenGenerate(applicationId, privateKey, {
            exp: Math.floor(Date.now() / 1000) + 8 * 60 * 60, // 8 hours
        })
    }
}

module.exports = {
    action
}