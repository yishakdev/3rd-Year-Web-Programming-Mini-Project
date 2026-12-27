"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert("users", [
      {
        name: "Admin",
        email: "admin@arsiun.edu.et",
        password:
          "$2b$10$e.Pt63rRSPFbSSEdGaXp5.E62PswfXgX6Syo7Ni1MSeKxB04KDK86", // adminPassword@123
        role: "admin",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("users", null, {});
  },
};
