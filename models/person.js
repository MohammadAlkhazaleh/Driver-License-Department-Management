import { DataTypes } from "sequelize";
import seqeulize from "../config/db.js";


export const Person = seqeulize.define('Person',{
    id:{
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    nationalId:{
        type: DataTypes.STRING,
        allowNull: false,
        unique:true,
        field:"national_id"
    },
    phoneNumber:{
        type: DataTypes.STRING,
        allowNull: false,
        unique:true,
         field: "phone_number"
    },
    nationality:{
        type: DataTypes.STRING,
        allowNull: false
    },
    status:{
        type:DataTypes.ENUM("active","unactive","deleted"),
        allowNull:false,
        defaultValue:"active"
    },
    birthDate:{
        type:DataTypes.DATE,
        allowNull:false,
        field:"birth_date"
    }
    
},{
    tableName:"persons",
    timestamps:true,
    hooks:{
        beforeSave:(person)=>{
            if(person.changed("phoneNumber")&& person.phoneNumber){
              person.phoneNumber = person.phoneNumber.replace(/\s+/g, "").trim();
            }
        }
    }
    
});
    Person.associate =(modles)=>{
        Person.hasOne(modles.Employee,{foreignKey:"person_id"});
        Person.hasMany(modles.Order,{foreignKey:"person_id"})      
    }