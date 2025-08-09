import { DataTypes, Sequelize } from "sequelize";
import * as sqlite3 from 'sqlite3';

// Creamos la instancia de Sequelize
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './database.sqlite',
    dialectModule: sqlite3
});

export const Attendance = sequelize.define("Attendance", {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    photo: {
        type: DataTypes.STRING,
        allowNull: false
    },
    attended: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
    }
})

export default sequelize;

