import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

export  const Employee = sequelize.define("Employee",{
    id:{
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    personId:{
        type:DataTypes.INTEGER,
        allowNull:false,
        field:"person_id"
    }

},{
    tableName:"employees"
});
Employee.associate =(models)=>{
 Employee.belongsTo(models.Person,{foreignKey:"person_id"})
 Employee.hasOne(models.User,{foreignKey:"employee_id"})
}