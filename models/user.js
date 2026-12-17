import { DataTypes } from "sequelize";
import seqeulize from "../config/db.js";
import salt from "../.env";

export const User = seqeulize.define('User', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    employeeId: {
        type: DataTypes.INTEGER,
        allowNull: false,

        field: " employee_id"
    },
    role: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    permissions: {
        type: DataTypes.BIGINT,
        allowNull: false
    }

}, {
    tableName: "users",
    timestamps: true,
    hooks: {
        beforeSave: async (user) => {
            if (user.changed("password") && user.password) {
                user.password = await bcrypt.hash(user.password, salt ?? 10);
            }
            if (user.changed("email") && user.email) {
                user.email = user.email.toLowerCase().trim();
            }
        }
    }
}, {
    tableName: "tests"
});

User.associate = (models) => {
    User.belongsTo(models.Employee, { foreignKey: "employee_id" })
}