import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";


export const Order = sequelize.define("Order",{
    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    personId:{
            type:DataTypes.INTEGER,
            allowNull:false,
            field:"person_id"
    },
    orderTypeId:{
        type:DataTypes.INTEGER,
        allowNull:false,
        field:"order_type_id"
    },
    date:{
        type: DataTypes.DATE,
        allowNull:false
    },
    fee:{
        type:DataTypes.DECIMAL(10,2),
        allowNull:false
    },
    status:{
        type:DataTypes.ENUM("pending","cancelled","completed" ,"rejected"),
        allowNull:false
    },
    parentOrderId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    field: "parent_order_id"
}
},{
    tableName:"orders"
})
Order.associate =(models)=>{
Order.belongsTo(models.Person,{foreignKey:"person_id"}),
Order.hasMany(models.Order,{as:"childOrders",foreignKey:"parent_order_id"})
Order.belongsTo(models.Order,{as:"parentOrder",foreignKey:"parent_order_id"})
 Order.belongsTo(models.OrderType, {
        foreignKey: "orderTypeId"
    });
}