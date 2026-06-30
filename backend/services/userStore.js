const crypto = require("crypto");

let dbConnected = false;
const memoryUsers = [];

function setDbConnected(value) {
  dbConnected = value;
}

function getDbConnected() {
  return dbConnected;
}

async function findUserByEmail(email, UserModel) {
  if (dbConnected && UserModel) {
    return UserModel.findOne({ email });
  }

  return memoryUsers.find((user) => user.email.toLowerCase() === email.toLowerCase());
}

async function createUser(userData, UserModel) {
  if (dbConnected && UserModel) {
    return UserModel.create(userData);
  }

  const user = {
    _id: crypto.randomUUID(),
    ...userData,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  memoryUsers.push(user);
  return user;
}

async function findUserById(id, UserModel) {
  if (dbConnected && UserModel) {
    return UserModel.findById(id).select("-password");
  }

  return memoryUsers.find((user) => user._id.toString() === id.toString());
}

module.exports = {
  memoryUsers,
  setDbConnected,
  getDbConnected,
  findUserByEmail,
  createUser,
  findUserById,
};
