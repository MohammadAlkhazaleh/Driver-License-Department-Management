import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

export  const DriverLicense = sequelize.define("DriverLicense",{
    id:{
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    driverId:{
        type:DataTypes.INTEGER,
        allowNull:false,
        field:"driver_id"
    },
      licenseCategoryId:{
        type:DataTypes.INTEGER,
        allowNull:false,
        field:"license_category_id"
    },
    startDate:{
        type:DataTypes.DATE,
        allowNull:false,
        field:"start_date"
    },
    endDate:{
        type:DataTypes.DATE,
        allowNull:false,
        field:"end_date"
    },
    status:{
        type:DataTypes.BOOLEAN,
        allowNull:false
    }
    

},{
    tableName:"driver_licenses"
});
DriverLicense.associate =(models)=>{
 DriverLicense.belongsTo(models.LicenseCategory,{foreignKey:"person_license_category_id"})
 DriverLicense.belongsTo(models.Driver,{foreignKey:"driver_license_id"})

}