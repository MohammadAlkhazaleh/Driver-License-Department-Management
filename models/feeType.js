import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

export const FeeType = sequelize.define("FeeType",{
    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    feeType:{
        type:DataTypes.STRING,
        allowNull:false,
        field: "fee_type"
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
    tableName:"fee_types",
})
FeeType.associate =(models)=>{
  FeeType.hasMany(models.OrderCharge, {
        foreignKey: "fee_type_id"
    });
}