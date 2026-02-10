import users from "../models/users.js";

export const createUsers = async (req, res) => {
  const user = await users.create(req.body);
  res.json(user);
};

export const updateUsers = async (req, res) => {
  const user = await users.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(user);
};

export const deleteUsers = async (req, res) => {
  await users.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted" });
};

export const getUsers = async (req, res) => {
  const users = await users.find();
  res.json(users);
};
