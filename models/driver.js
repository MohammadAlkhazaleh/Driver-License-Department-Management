import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

export  const Driver = sequelize.define("Driver",{
    id:{
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    personId:{
        type:DataTypes.INTEGER,
        allowNull:false,
        field:"person_id"
    },
    driverLicenseId:{
        type:DataTypes.INTEGER,
        allowNull:false,
        field:"driver_license_id"
    }

},{
    tableName:"drivers"
});
Driver.associate =(models)=>{
 Driver.belongsTo(models.Person,{foreignKey:"person_id"});
 Driver.hasMany(models.DriverLicense,{foreignKey:"driver_license_id"})
}