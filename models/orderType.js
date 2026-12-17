import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

export const OrderType = sequelize.define("OrderType",{
    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    requestType:{
        type:DataTypes.STRING,
        allowNull:false,
        field: "request_type"
    },
    description : {
        type:DataTypes.STRING,
        allowNull:true
    },
    fee:{
            type:DataTypes.DECIMAL(10,2),
            allowNull:false
    }
    
},{
    tableName:"order_types",
})
OrderType.associate =(models)=>{
  OrderType.hasMany(models.Order, {
        foreignKey: "order_type_id"
    });
}