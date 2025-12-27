require('dotenv').config();
const app = require('./app');
const { testConnection } = require('./config/db');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await testConnection();
        app.listen(PORT, () => {
            console.log('');
            console.log('🚀 Dailoma Backend Server started');
            console.log(`   Port    : ${PORT}`);
            console.log(`   API     : http://localhost:${PORT}/api`);
            console.log(`   Health  : http://localhost:${PORT}/api/health`);
            console.log(`   DB      : ${process.env.DB_NAME} @ ${process.env.DB_HOST}:${process.env.DB_PORT}`);
            console.log('');
        });
    } catch (err) {
        console.error('❌ Server failed to start:', err.message);
        process.exit(1);
    }
};

startServer();
