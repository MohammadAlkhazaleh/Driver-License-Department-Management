import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

export const LicenseCategory = sequelize.define("LicenseCategory", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    minAge: {
        type: DataTypes.TINYINT.UNSIGNED,
        allowNull: false,
        field: "min_age"
    },
    licenseValidTime: {
        type: DataTypes.TINYINT.UNSIGNED,
        allowNull: false,
        field: "license_valid_time"
    },
    fee: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    }
}, {
    tableName: "license_category"
});
LicenseCategory.associate = (models) => {
    LicenseCategory.hasMany(models.DriverLicense, { foreignKey: "license_category_id" })
}