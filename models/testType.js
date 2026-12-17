import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

export const TestType = sequelize.define("TestType", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    testType: {
        type: DataTypes.STRING,
        allowNull: false,
        field: "test_type"
    },
    description: {
        type: DataTypes.STRING,
        allowNull: true
    },
    fee: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    }

}, {
    tableName: "test_types",
});
TestType.associate = (models) => {
    TestType.hasMany(models.Test, {
        foreignKey: "test_type_id"
    });
}