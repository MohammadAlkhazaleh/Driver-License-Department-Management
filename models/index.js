
import sequelize from "../config/db.js";

import { Person } from "./person.js";
import { User } from "./user.js";
import { Employee } from "./employee.js";
import { Order } from "./order.js";
import { OrderType } from "./orderType.js";
import { Test } from "./test.js";
import { TestType } from "./testType.js";
import { OrderCharge } from "./orderCharge.js";
import { FeeType } from "./feeType.js";
import { LicenseCategory } from "./licenseCategory.js";
import { DriverLicense } from "./driverLicense.js";
import { Driver } from "./driver.js";

// تجميع جميع الـ Models
const models = {
  Person,
  User,
  Employee,
  Order,
  OrderType,
  Test,
  TestType,
  OrderCharge,
  FeeType,
  LicenseCategory,
  DriverLicense,
  Driver
};

// تنفيذ العلاقات بعد استيراد جميع الـ Models
Object.values(models).forEach((model) => {
  if (model.associate) {
    model.associate(models);
  }
});

// تصدير جميع الـ Models
export {
  sequelize,
  Person,
  User,
  Employee,
  Order,
  OrderType,
  Test,
  TestType,
  OrderCharge,
  FeeType,
  LicenseCategory,
  DriverLicense,
  Driver
};

export default models;
