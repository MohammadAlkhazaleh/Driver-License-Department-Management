import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

export const OrderCharge = sequelize.define("OrderCharge", {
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
    feeTypeId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: "fee_type_id"
    },
    amount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    status: {
        type: DataTypes.ENUM("pending", "paid", "cancelled"),
        allowNull: false,
        defaultValue: "pending"
    },
    paidAt: {
        type: DataTypes.DATE,
        allowNull: false
    },
    testId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: "test_id"
    }

}, {
    tableName: "order_types",
})
OrderCharge.associate = (models) => {
    OrderCharge.belongsTo(models.Order, {
        foreignKey: "order_id"
    });
    OrderCharge.belongsTo(models.FeeType, {
        foreignKey: "fee_type_id"
    })
    OrderCharge.belongsTo(models.Test, {
        foreignKey: "test_id"

    });
}