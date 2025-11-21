const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Link = sequelize.define('Link', {
    code: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: { len: [6,8], isAlphanumeric: true }
    },
    url: {
        type: DataTypes.STRING,
        allowNull: false
    },
    totalClicks: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    lastClicked: {
        type: DataTypes.DATE,
        allowNull: true
    }
});

module.exports = Link;
