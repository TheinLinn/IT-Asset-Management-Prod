const { PrismaClient } = require('../generated/prisma');  // adjust path if needed
const prisma = new PrismaClient();

module.exports = prisma;

