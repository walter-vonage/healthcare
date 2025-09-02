const data = {
    DEV: true,
    TITLE: 'NCS Healthcare',    //  https://business-communications.cloud.google.com/console/partner-console/rbmx/overview?agentId=ncs_le4owfcz_agent
    VERSION: '0.0.1',
    FROM: 'NCSHealthcare',
    SENDER_ID: 'ncs_le4owfcz_agent',
    JWT: `eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJpYXQiOjE3NTY0NjU0NzgsImV4cCI6MTc4ODAwMTQ3OCwianRpIjoiODhSUVRCQVBlbDdPIiwiYXBwbGljYXRpb25faWQiOiI3OTAwOTI5Ni1lMTNmLTQ0NmYtYjRhMi04YjJhODJjZjI0ZWMiLCJzdWIiOiIiLCJhY2wiOiIifQ.THQRgD5v2kKa3VJPF3PaEUftF43ZBMCeIlLvorzZBXt0LLeoR1DcVzdbG8NWwGe1lTdgBZQcRuSwsWgT0EI1nrMYtlG_yOXypVN6pROmQLGrmHLl9OmV1BmKMpdK9KrNzAzYjixZ9bEjcNKn89V_ZvxMlQffjuTDfP4RI6PuGPbEbPzSUFPW6CISgWgHsLBaII8Zq3D5xeYvUqZFWkhr3EsZ04NdFdTcveB16DNB1ozb3TU07bYBgAVlBIZ2MHuh76Gqx3KWl_fQdjou0MlIUul2qLK5CIBejvdTlW4qW8wdfs6-2WOpR8MZYRtKbCK6uK-ywBoEaW5XSE763DfVAw`,
    SERVER: process.env.VCR_INSTANCE_PUBLIC_URL || 'https://e1fc4b6d35ac.ngrok-free.app',
}

module.exports = {
    data
}