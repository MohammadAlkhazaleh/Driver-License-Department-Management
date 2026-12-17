import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

export const Test = sequelize.define("Test", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    orderId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: "order_id"
    },
    testTypeId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: "test_type_id"
    },
    date: {
        type: DataTypes.DATE,
        allowNull: false
    },
    mark: {
        type: DataTypes.TINYINT.UNSIGNED,
        allowNull: false
    },
    result: {
        type: DataTypes.BOOLEAN,
        allowNull: false
    }

}, {
    tableName: "tests"
})
Test.associate = (models) => {
    Test.belongsTo(models.Order, {
        foreignKey: "order_id"
    });
    Test.belongsTo(models.TestType, {
        foreignKey: "test_type_id"
    });
}